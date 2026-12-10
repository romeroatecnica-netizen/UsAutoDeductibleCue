import React from 'react';
import type {LangCode} from '../config/seo';
import {
  formatCurrency,
  formatSignedCurrency,
  type TranslationDictionary,
} from '../i18n/translations';
import type {
  ClaimsCount,
  SimulatorInputs,
  SimulatorResult,
} from '../utils/autoDeductibleEngine';

interface ClaimsMatrixTableProps {
  inputs: SimulatorInputs;
  result: SimulatorResult;
  t: TranslationDictionary;
  lang: LangCode;
  onSelectClaims: (claims: ClaimsCount) => void;
}

export const ClaimsMatrixTable: React.FC<ClaimsMatrixTableProps> = ({
  inputs,
  result,
  t,
  lang,
  onSelectClaims,
}) => {
  return (
    <section
      id="claims-matrix"
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-surface print-avoid-break"
    >
      <div className="mb-4">
        <h2 className="text-base sm:text-lg font-semibold text-slate-900">
          {t.matrix.heading}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{t.matrix.subtitle}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold text-slate-600">
              <th className="py-2.5 pr-3 whitespace-nowrap">{t.matrix.colScenario}</th>
              <th className="py-2.5 px-3 text-right whitespace-nowrap">
                {t.matrix.colLowTotal}
              </th>
              <th className="py-2.5 px-3 text-right whitespace-nowrap">
                {t.matrix.colHighTotal}
              </th>
              <th className="py-2.5 px-3 text-right whitespace-nowrap">
                {t.matrix.colNetDelta}
              </th>
              <th className="py-2.5 pl-3 text-right whitespace-nowrap">
                {t.matrix.colVerdict}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {result.matrixByClaims.map((row) => {
              const isFocused = inputs.focusClaimsCount === row.claimsCount;
              const isPositive = row.netDeltaLowMinusHigh >= 0;
              const claimLabel =
                row.claimsCount === 1
                  ? `1 ${t.controls.claimSingular}`
                  : `${row.claimsCount} ${t.controls.claimsPlural}`;
              return (
                <tr
                  key={row.claimsCount}
                  onClick={() => onSelectClaims(row.claimsCount)}
                  className={`cursor-pointer transition-colors ${
                    isFocused ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <td className="py-3 pr-3 align-top">
                    <div className="font-semibold text-slate-900 tabular-nums">
                      {claimLabel} · {inputs.horizonYears}{' '}
                      {inputs.horizonYears === 1
                        ? t.controls.yearUnit
                        : t.controls.yearsUnit}
                    </div>
                    {isFocused && (
                      <div className="text-xs font-medium text-blue-800 mt-0.5">
                        {t.matrix.activeTag}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right align-top tabular-nums">
                    <div className="font-semibold text-slate-900 font-mono">
                      {formatCurrency(row.lowTotalCost, lang)}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {formatCurrency(row.lowPremiumTotal, lang)} +{' '}
                      {formatCurrency(row.lowDeductibleTotal, lang)}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right align-top tabular-nums">
                    <div className="font-semibold text-slate-900 font-mono">
                      {formatCurrency(row.highTotalCost, lang)}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {formatCurrency(row.highPremiumTotal, lang)} +{' '}
                      {formatCurrency(row.highDeductibleTotal, lang)}
                    </div>
                  </td>
                  <td
                    className={`py-3 px-3 text-right align-top font-semibold font-mono tabular-nums ${
                      isPositive ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {formatSignedCurrency(row.netDeltaLowMinusHigh, lang)}
                  </td>
                  <td className="py-3 pl-3 text-right align-top whitespace-nowrap">
                    <span
                      className={`text-xs font-semibold ${
                        isPositive ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {isPositive ? t.matrix.saveWithHigh : t.matrix.extraCostWithHigh}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
