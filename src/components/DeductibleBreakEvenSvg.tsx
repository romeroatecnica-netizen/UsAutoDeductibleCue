import React from 'react';
import type {LangCode} from '../config/seo';
import {
  formatCurrency,
  formatSignedCurrency,
  type TranslationDictionary,
} from '../i18n/translations';
import type {
  ClaimsCount,
  HorizonYears,
  SimulatorInputs,
  SimulatorResult,
} from '../utils/autoDeductibleEngine';

interface DeductibleBreakEvenSvgProps {
  inputs: SimulatorInputs;
  result: SimulatorResult;
  t: TranslationDictionary;
  lang: LangCode;
  onSelectClaims?: (claims: ClaimsCount) => void;
}

export const DeductibleBreakEvenSvg: React.FC<DeductibleBreakEvenSvgProps> = ({
  inputs,
  result,
  t,
  lang,
  onSelectClaims,
}) => {
  const width = 760;
  const height = 340;
  const padLeft = 78;
  const padRight = 32;
  const padTop = 30;
  const padBottom = 52;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const horizon: HorizonYears = inputs.horizonYears;
  const points = result.trajectory;

  const maxCostRaw = Math.max(
    100,
    ...points.flatMap((p) => [p.lowCumulativeCost, p.highCumulativeCost]),
  );
  // Round Y max up to a clean step
  const stepUnit = maxCostRaw > 8000 ? 2000 : maxCostRaw > 3000 ? 1000 : 500;
  const yMax = Math.ceil((maxCostRaw * 1.1) / stepUnit) * stepUnit;
  const yTicksCount = 4;

  const xScale = (year: number) => padLeft + (year / horizon) * plotW;
  const yScale = (cost: number) => padTop + plotH - (cost / yMax) * plotH;

  const lowPath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xScale(p.year).toFixed(1)} ${yScale(p.lowCumulativeCost).toFixed(1)}`)
    .join(' ');

  const highPath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xScale(p.year).toFixed(1)} ${yScale(p.highCumulativeCost).toFixed(1)}`)
    .join(' ');

  const activeEndDelta = result.activeMatrixRow.netDeltaLowMinusHigh;
  const highWinsAtHorizon = activeEndDelta >= 0;
  const highLineColor = highWinsAtHorizon ? '#059669' : '#D97706';

  // Exact crossover for active claims count
  const activeCrossoverYears =
    result.breakEvenYears !== null && inputs.focusClaimsCount > 0
      ? result.breakEvenYears * inputs.focusClaimsCount
      : null;
  const showCrossoverDot =
    activeCrossoverYears !== null &&
    activeCrossoverYears >= 0 &&
    activeCrossoverYears <= horizon;

  const crossoverCost =
    showCrossoverDot && activeCrossoverYears !== null
      ? inputs.focusClaimsCount * inputs.lowDeductible +
        result.annualPremiumLow * activeCrossoverYears
      : 0;

  // Reference line for 1-claim break-even when viewing 0 claims
  const showOneClaimRef =
    inputs.focusClaimsCount === 0 &&
    result.breakEvenYears !== null &&
    result.breakEvenYears > 0 &&
    result.breakEvenYears <= horizon;

  const lastPoint = points[points.length - 1];

  return (
    <section
      id="break-even-chart"
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-surface print-avoid-break"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-slate-900">
            {t.chart.heading}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{t.chart.subtitle}</p>
        </div>
        {onSelectClaims && (
          <div className="no-print inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0 self-start">
            {([0, 1, 2] as ClaimsCount[]).map((c) => {
              const active = inputs.focusClaimsCount === c;
              const label =
                c === 1
                  ? `1 ${t.controls.claimSingular}`
                  : `${c} ${t.controls.claimsPlural}`;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => onSelectClaims(c)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-blue-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Legend row (clean unboxed text with color indicators) */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-700 mb-3 tabular-nums">
        <span className="inline-flex items-center gap-2 font-medium">
          <span className="w-4 h-0.5 bg-[#1E40AF] inline-block" aria-hidden="true" />
          {t.chart.lowLineLabel} ({formatCurrency(inputs.lowDeductible, lang)})
        </span>
        <span className="inline-flex items-center gap-2 font-medium">
          <span
            className="w-4 h-0.5 inline-block"
            style={{backgroundColor: highLineColor}}
            aria-hidden="true"
          />
          {t.chart.highLineLabel} ({formatCurrency(inputs.highDeductible, lang)})
        </span>
        <span className="text-slate-500">
          {t.chart.claimsActiveTag}: {inputs.focusClaimsCount}{' '}
          {inputs.focusClaimsCount === 1 ? t.controls.claimSingular : t.controls.claimsPlural}
        </span>
        {lastPoint && (
          <span
            className={`font-semibold ${
              highWinsAtHorizon ? 'text-emerald-700' : 'text-amber-700'
            }`}
          >
            {t.chart.yearPrefix} {horizon}:{' '}
            {formatSignedCurrency(lastPoint.netDelta, lang)}
          </span>
        )}
      </div>

      {/* Zero-CLS fixed aspect-ratio SVG */}
      <div className="w-full aspect-[760/340] bg-slate-50/60 border border-slate-100 rounded-lg overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full block"
          role="img"
          aria-label={t.chart.heading}
        >
          {/* Horizontal gridlines + Y ticks */}
          {Array.from({length: yTicksCount + 1}).map((_, i) => {
            const val = (yMax / yTicksCount) * i;
            const y = yScale(val);
            return (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeWidth={i === 0 ? 1.2 : 1}
                  strokeDasharray={i === 0 ? undefined : '3 3'}
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#475569"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                  className="tabular-nums"
                >
                  {formatCurrency(val, 'en')}
                </text>
              </g>
            );
          })}

          {/* Vertical year gridlines + X ticks */}
          {points.map((p) => {
            const x = xScale(p.year);
            return (
              <g key={p.year}>
                <line
                  x1={x}
                  y1={padTop}
                  x2={x}
                  y2={padTop + plotH}
                  stroke="#E2E8F0"
                  strokeWidth={p.year === 0 ? 1.2 : 1}
                />
                <text
                  x={x}
                  y={padTop + plotH + 20}
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                  className="tabular-nums"
                >
                  {t.chart.yearPrefix} {p.year}
                </text>
              </g>
            );
          })}

          {/* Axis title */}
          <text
            x={padLeft + plotW / 2}
            y={height - 8}
            textAnchor="middle"
            fill="#64748B"
            fontSize="11"
            fontFamily="Public Sans, sans-serif"
          >
            {t.chart.xAxisLabel} (0–{horizon})
          </text>

          {/* 1-Claim Break-Even Reference when 0 claims selected */}
          {showOneClaimRef && result.breakEvenYears !== null && (
            <g>
              <line
                x1={xScale(result.breakEvenYears)}
                y1={padTop}
                x2={xScale(result.breakEvenYears)}
                y2={padTop + plotH}
                stroke="#64748B"
                strokeWidth={1.25}
                strokeDasharray="4 4"
              />
              <rect
                x={Math.min(
                  Math.max(xScale(result.breakEvenYears) - 56, padLeft + 4),
                  width - padRight - 116,
                )}
                y={padTop + 4}
                width={112}
                height={20}
                rx={4}
                fill="#F8FAFC"
                stroke="#CBD5E1"
              />
              <text
                x={Math.min(
                  Math.max(xScale(result.breakEvenYears), padLeft + 60),
                  width - padRight - 60,
                )}
                y={padTop + 17}
                textAnchor="middle"
                fill="#334155"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                1-Claim BE: {result.breakEvenYears.toFixed(2)}y
              </text>
            </g>
          )}

          {/* Low Deductible Trajectory */}
          <path
            d={lowPath}
            fill="none"
            stroke="#1E40AF"
            strokeWidth={2.5}
            strokeLinejoin="round"
          />

          {/* High Deductible Trajectory */}
          <path
            d={highPath}
            fill="none"
            stroke={highLineColor}
            strokeWidth={2.5}
            strokeDasharray="6 3"
            strokeLinejoin="round"
          />

          {/* Data point nodes */}
          {points.map((p) => (
            <g key={`nodes-${p.year}`}>
              <circle
                cx={xScale(p.year)}
                cy={yScale(p.lowCumulativeCost)}
                r={3.5}
                fill="#FFFFFF"
                stroke="#1E40AF"
                strokeWidth={2}
              />
              <circle
                cx={xScale(p.year)}
                cy={yScale(p.highCumulativeCost)}
                r={3.5}
                fill="#FFFFFF"
                stroke={highLineColor}
                strokeWidth={2}
              />
            </g>
          ))}

          {/* Exact Break-Even Crossover Marker */}
          {showCrossoverDot && activeCrossoverYears !== null && (
            <g>
              <line
                x1={xScale(activeCrossoverYears)}
                y1={yScale(crossoverCost)}
                x2={xScale(activeCrossoverYears)}
                y2={padTop + plotH}
                stroke="#0F172A"
                strokeWidth={1.2}
                strokeDasharray="3 3"
              />
              <circle
                cx={xScale(activeCrossoverYears)}
                cy={yScale(crossoverCost)}
                r={6}
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth={2.2}
              />
              <rect
                x={Math.min(
                  Math.max(xScale(activeCrossoverYears) - 64, padLeft + 4),
                  width - padRight - 132,
                )}
                y={Math.max(padTop + 2, yScale(crossoverCost) - 30)}
                width={128}
                height={22}
                rx={4}
                fill="#0F172A"
              />
              <text
                x={Math.min(
                  Math.max(xScale(activeCrossoverYears), padLeft + 68),
                  width - padRight - 68,
                )}
                y={Math.max(padTop + 16, yScale(crossoverCost) - 16)}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10.5"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="600"
              >
                {t.chart.breakEvenLabel}: {activeCrossoverYears.toFixed(2)}y
              </text>
            </g>
          )}
        </svg>
      </div>

      {!result.hasValidSavings || !result.hasValidDeductibleJump ? (
        <p className="text-xs text-amber-700 mt-2.5">{t.chart.noCrossoverNote}</p>
      ) : null}
    </section>
  );
};
