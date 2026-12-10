import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Download,
  FileJson,
  FileSpreadsheet,
  Globe,
  Link2,
  MessageCircle,
  Printer,
  RotateCcw,
  Upload,
} from 'lucide-react';
import {ClaimsMatrixTable} from './components/ClaimsMatrixTable';
import {DeductibleBreakEvenSvg} from './components/DeductibleBreakEvenSvg';
import {EditorialGuide} from './components/EditorialGuide';
import {
  applyDynamicSeo,
  CANONICAL_ORIGIN,
  LANG_META,
  SUPPORTED_LANGS,
  type LangCode,
} from './config/seo';
import {
  formatCurrency,
  formatSignedCurrency,
  TRANSLATIONS,
} from './i18n/translations';
import {
  calculateAutoDeductible,
  decodeSharePayload,
  encodeSharePayload,
  generateCsvExport,
  generateJsonExport,
  parseJsonImport,
  PRESET_SCENARIOS,
  ROUTE_TO_SCENARIO,
  sanitizeInputs,
  US_STATES,
  type ClaimsCount,
  type HorizonYears,
  type RouteId,
  type ScenarioId,
  type SimulatorInputs,
  type StateCode,
} from './utils/autoDeductibleEngine';

const STORAGE_KEY_INPUTS = 'usautodeductiblecue_state_v1';
const STORAGE_KEY_LANG = 'usautodeductiblecue_lang';

function detectInitialLang(): LangCode {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang && (SUPPORTED_LANGS as readonly string[]).includes(urlLang)) {
      return urlLang as LangCode;
    }
    const saved = localStorage.getItem(STORAGE_KEY_LANG);
    if (saved && (SUPPORTED_LANGS as readonly string[]).includes(saved)) {
      return saved as LangCode;
    }
    const navLang = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if ((SUPPORTED_LANGS as readonly string[]).includes(navLang)) {
      return navLang as LangCode;
    }
  } catch {
    // Ignore storage/navigator errors
  }
  return 'en';
}

function resolveHashState(): {
  inputs: SimulatorInputs | null;
  scenario: ScenarioId | null;
} {
  const hash = window.location.hash || '';
  if (hash.startsWith('#ad=')) {
    const decoded = decodeSharePayload(hash.slice(4));
    if (decoded) {
      return {inputs: decoded, scenario: null};
    }
  }
  if (hash.startsWith('#scenario=')) {
    const sc = hash.slice(10) as ScenarioId;
    if (sc in PRESET_SCENARIOS) {
      return {inputs: {...PRESET_SCENARIOS[sc].inputs}, scenario: sc};
    }
  }
  if (hash.startsWith('#route=')) {
    const rt = hash.slice(7) as RouteId;
    if (rt in ROUTE_TO_SCENARIO) {
      const sc = ROUTE_TO_SCENARIO[rt];
      return {inputs: {...PRESET_SCENARIOS[sc].inputs}, scenario: sc};
    }
  }
  return {inputs: null, scenario: null};
}

function detectInitialState(): {
  inputs: SimulatorInputs;
  scenario: ScenarioId | null;
} {
  const fromHash = resolveHashState();
  if (fromHash.inputs) {
    return {inputs: fromHash.inputs, scenario: fromHash.scenario};
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY_INPUTS);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SimulatorInputs>;
      return {inputs: sanitizeInputs(parsed), scenario: null};
    }
  } catch {
    // Ignore invalid storage
  }
  return {
    inputs: {...PRESET_SCENARIOS['500_to_1000'].inputs},
    scenario: '500_to_1000',
  };
}

function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], {type: mimeType});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => detectInitialLang());
  const initialState = useMemo(() => detectInitialState(), []);
  const [inputs, setInputs] = useState<SimulatorInputs>(initialState.inputs);
  const [activeScenario, setActiveScenario] = useState<ScenarioId | null>(
    initialState.scenario,
  );
  const [copyConfirmed, setCopyConfirmed] = useState(false);
  const [importNotice, setImportNotice] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const t = TRANSLATIONS[lang];
  const result = useMemo(() => calculateAutoDeductible(inputs), [inputs]);

  // Sync dynamic SEO, <html lang>, and dir="rtl"|"ltr"
  useEffect(() => {
    applyDynamicSeo(lang, t.seo);
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang, t.seo]);

  // Auto-save inputs to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_INPUTS, JSON.stringify(inputs));
    } catch {
      // Ignore storage quota errors
    }
  }, [inputs]);

  // Listen for hash changes (#route=..., #scenario=..., #ad=...)
  useEffect(() => {
    const onHashChange = () => {
      const resolved = resolveHashState();
      if (resolved.inputs) {
        setInputs(resolved.inputs);
        setActiveScenario(resolved.scenario);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleLanguageChange = (nextLang: LangCode) => {
    setLang(nextLang);
    try {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore URL errors in restricted frames
    }
  };

  const applyScenarioPreset = (scenarioId: ScenarioId, customHash?: string) => {
    const preset = PRESET_SCENARIOS[scenarioId];
    setInputs((prev) => ({
      ...preset.inputs,
      notes: prev.notes,
    }));
    setActiveScenario(scenarioId);
    const nextHash = customHash ?? `#scenario=${scenarioId}`;
    try {
      window.history.replaceState(null, '', nextHash);
    } catch {
      window.location.hash = nextHash;
    }
  };

  const applyRoutePreset = (routeId: RouteId) => {
    const scenarioId = ROUTE_TO_SCENARIO[routeId];
    applyScenarioPreset(scenarioId, `#route=${routeId}`);
  };

  const updateInput = <K extends keyof SimulatorInputs>(
    key: K,
    value: SimulatorInputs[K],
  ) => {
    setActiveScenario(null);
    setInputs((prev) => ({...prev, [key]: value}));
  };

  const handleNumericChange = (
    key:
      | 'lowDeductible'
      | 'highDeductible'
      | 'lowDeductiblePremium'
      | 'highDeductiblePremium'
      | 'availableCashReserve'
      | 'estimatedVehicleValue',
    rawValue: string,
  ) => {
    const parsed = rawValue === '' ? 0 : Math.max(0, Number(rawValue));
    if (Number.isFinite(parsed)) {
      updateInput(key, Math.min(parsed, 1_000_000));
    }
  };

  const buildShareUrl = (): string => {
    const payload = encodeSharePayload(inputs);
    const base =
      window.location.origin && window.location.origin !== 'null'
        ? `${window.location.origin}${window.location.pathname}`
        : `${CANONICAL_ORIGIN}/`;
    const langParam = lang === 'en' ? '' : `?lang=${lang}`;
    return `${base}${langParam}#ad=${payload}`;
  };

  const handleCopyShareLink = async () => {
    const shareUrl = buildShareUrl();
    try {
      window.history.replaceState(null, '', `#ad=${encodeSharePayload(inputs)}`);
    } catch {
      // Ignore history error
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyConfirmed(true);
      window.setTimeout(() => setCopyConfirmed(false), 2400);
    } catch {
      setCopyConfirmed(true);
      window.setTimeout(() => setCopyConfirmed(false), 2400);
    }
  };

  const whatsappHref = useMemo(() => {
    const payload = encodeSharePayload(inputs);
    const canonicalShare = `${CANONICAL_ORIGIN}/${lang === 'en' ? '' : `?lang=${lang}`}#ad=${payload}`;
    const beStr =
      result.breakEvenYears !== null
        ? `${result.breakEvenYears.toFixed(2)} ${t.kpis.yearsShort}`
        : t.kpis.noSavingsOrJump;
    const msg = `${t.actions.whatsappMessagePrefix} ${formatCurrency(inputs.lowDeductible, lang)} -> ${formatCurrency(inputs.highDeductible, lang)} (${inputs.coverageType}) | ${t.kpis.annualSavings}: ${formatCurrency(result.annualPremiumSavings, lang)} | ${t.kpis.breakEvenTime}: ${beStr} | ${canonicalShare}`;
    return `https://wa.me/?text=${encodeURIComponent(msg)}`;
  }, [inputs, lang, result, t]);

  const handleExportCsv = () => {
    const csv = generateCsvExport(inputs, result);
    const dateStamp = new Date().toISOString().slice(0, 10);
    triggerFileDownload(
      `usautodeductiblecue-${dateStamp}.csv`,
      csv,
      'text/csv;charset=utf-8',
    );
  };

  const handleExportJson = () => {
    const json = generateJsonExport(inputs, result);
    const dateStamp = new Date().toISOString().slice(0, 10);
    triggerFileDownload(
      `usautodeductiblecue-${dateStamp}.json`,
      json,
      'application/json;charset=utf-8',
    );
  };

  const handleImportJsonFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const imported = parseJsonImport(text);
      if (imported) {
        setInputs(imported);
        setActiveScenario(null);
        setImportNotice({type: 'ok', text: t.actions.importSuccess});
      } else {
        setImportNotice({type: 'err', text: t.actions.importError});
      }
      window.setTimeout(() => setImportNotice(null), 3000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const activeStateMeta =
    US_STATES.find((s) => s.code === inputs.stateCode) ?? US_STATES[0];
  const scenarioOrder: ScenarioId[] = [
    '500_to_1000',
    '1000_to_2000',
    'comprehensive_wildlife_hail',
    'low_vehicle_value',
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="no-print bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#simulator"
            className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            UsAutoDeductibleCue
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#simulator"
              className="hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.nav.simulator}
            </a>
            <a
              href="#claims-matrix"
              className="hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.nav.matrix}
            </a>
            <a
              href="#break-even-chart"
              className="hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.nav.chart}
            </a>
            <a
              href="#editorial-guide"
              className="hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.nav.guide}
            </a>
          </nav>

          {/* Zone 3: Quick EN-US | ES + 10-language selector + 1 primary action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200"
              role="group"
              aria-label="Quick language toggle"
            >
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-blue-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN-US
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('es')}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'es'
                    ? 'bg-white text-blue-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ES
              </button>
            </div>

            <label className="relative inline-flex items-center">
              <span className="sr-only">Language</span>
              <Globe
                className="w-3.5 h-3.5 text-slate-500 absolute start-2.5 pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={lang}
                onChange={(e) => handleLanguageChange(e.target.value as LangCode)}
                aria-label="Select language"
                className="ps-7 pe-2 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-700 cursor-pointer"
              >
                {SUPPORTED_LANGS.map((code) => (
                  <option key={code} value={code}>
                    {LANG_META[code].label}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              {t.nav.printA4}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Print-Only A4 Summary Header */}
        <div className="print-only mb-5 pb-4 border-b border-slate-300">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                UsAutoDeductibleCue
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">{t.printHeader.subtitle}</p>
            </div>
            <div className="text-end text-xs text-slate-600 tabular-nums">
              <div>
                {t.printHeader.generatedOn}: {new Date().toLocaleDateString()}
              </div>
              <div className="font-mono text-[11px]">{CANONICAL_ORIGIN}</div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3 mt-4 pt-3 border-t border-slate-200 text-xs tabular-nums">
            <div>
              <div className="text-slate-500">{t.controls.coverageLabel}</div>
              <div className="font-semibold text-slate-900">
                {inputs.coverageType === 'collision'
                  ? t.controls.collision
                  : t.controls.comprehensive}{' '}
                ({inputs.stateCode})
              </div>
            </div>
            <div>
              <div className="text-slate-500">
                {t.controls.lowDeductibleLabel.replace(' ($)', '')} /{' '}
                {t.controls.highDeductibleLabel.replace(' ($)', '')}
              </div>
              <div className="font-semibold text-slate-900 font-mono">
                {formatCurrency(inputs.lowDeductible, lang)} →{' '}
                {formatCurrency(inputs.highDeductible, lang)}
              </div>
            </div>
            <div>
              <div className="text-slate-500">{t.controls.horizonLabel}</div>
              <div className="font-semibold text-slate-900">
                {inputs.horizonYears}{' '}
                {inputs.horizonYears === 1 ? t.controls.yearUnit : t.controls.yearsUnit}
              </div>
            </div>
            <div>
              <div className="text-slate-500">
                {t.controls.cashReserveLabel.replace(' ($)', '')} /{' '}
                {t.controls.vehicleValueLabel.replace(' ($)', '')}
              </div>
              <div className="font-semibold text-slate-900 font-mono">
                {formatCurrency(inputs.availableCashReserve, lang)} /{' '}
                {formatCurrency(inputs.estimatedVehicleValue, lang)}
              </div>
            </div>
          </div>
          {inputs.notes.trim() ? (
            <div className="mt-3 pt-2 border-t border-slate-200 text-xs">
              <span className="font-semibold text-slate-800">
                {t.printHeader.notesHeading}:{' '}
              </span>
              <span className="text-slate-700">{inputs.notes.trim()}</span>
            </div>
          ) : null}
        </div>

        {/* Hero Section */}
        <section id="simulator" className="no-print mb-6">
          <p className="text-xs font-medium text-slate-500 mb-1.5">
            {t.hero.kicker}
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 max-w-3xl">
            {t.hero.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            {t.hero.subtitle}
          </p>
        </section>

        {/* 1-Click Scenario Presets */}
        <section className="no-print mb-6">
          <div className="text-xs font-semibold text-slate-600 mb-2">
            {t.presets.label}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {scenarioOrder.map((scenarioId) => {
              const info = t.presets.items[scenarioId];
              const isSelected = activeScenario === scenarioId;
              return (
                <button
                  key={scenarioId}
                  type="button"
                  onClick={() => applyScenarioPreset(scenarioId)}
                  className={`text-start p-3.5 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/70 border-[#1E40AF] text-slate-900'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-semibold truncate">
                    {info.title}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 truncate tabular-nums">
                    {info.detail}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Main 2-Column Simulator Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Policy & Financial Inputs */}
          <aside className="no-print lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h2 className="text-base font-semibold text-slate-900">
                {t.controls.heading}
              </h2>
              <button
                type="button"
                onClick={() => applyScenarioPreset(activeScenario ?? '500_to_1000')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-800 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                {t.controls.resetBtn}
              </button>
            </div>

            {/* Coverage Type Toggle */}
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.controls.coverageLabel}
              </label>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => updateInput('coverageType', 'collision')}
                  className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    inputs.coverageType === 'collision'
                      ? 'bg-white text-blue-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.controls.collision}
                </button>
                <button
                  type="button"
                  onClick={() => updateInput('coverageType', 'comprehensive')}
                  className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    inputs.coverageType === 'comprehensive'
                      ? 'bg-white text-blue-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.controls.comprehensive}
                </button>
              </div>
            </div>

            {/* US State Context */}
            <div>
              <label
                htmlFor="stateCode"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.controls.stateLabel}
              </label>
              <select
                id="stateCode"
                value={inputs.stateCode}
                onChange={(e) => updateInput('stateCode', e.target.value as StateCode)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                {US_STATES.map((st) => (
                  <option key={st.code} value={st.code}>
                    {st.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-500 mt-1">
                {t.controls.stateFactors[activeStateMeta.factorKey]}
              </p>
            </div>

            {/* Low & High Deductibles */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="lowDeductible"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  {t.controls.lowDeductibleLabel}
                </label>
                <input
                  id="lowDeductible"
                  type="number"
                  min={0}
                  step={50}
                  value={inputs.lowDeductible}
                  onChange={(e) => handleNumericChange('lowDeductible', e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
              <div>
                <label
                  htmlFor="highDeductible"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  {t.controls.highDeductibleLabel}
                </label>
                <input
                  id="highDeductible"
                  type="number"
                  min={0}
                  step={50}
                  value={inputs.highDeductible}
                  onChange={(e) => handleNumericChange('highDeductible', e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
            </div>

            {/* Premium Mode & Quotes */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-medium text-slate-700">
                  {t.controls.premiumModeLabel}
                </span>
                <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => updateInput('premiumInputMode', 'annual')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      inputs.premiumInputMode === 'annual'
                        ? 'bg-white text-blue-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.controls.annualMode}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateInput('premiumInputMode', 'monthly')}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      inputs.premiumInputMode === 'monthly'
                        ? 'bg-white text-blue-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.controls.monthlyMode}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="lowDeductiblePremium"
                    className="block text-xs font-medium text-slate-600 mb-1"
                  >
                    {t.controls.lowPremiumLabel}
                  </label>
                  <input
                    id="lowDeductiblePremium"
                    type="number"
                    min={0}
                    step={10}
                    value={inputs.lowDeductiblePremium}
                    onChange={(e) =>
                      handleNumericChange('lowDeductiblePremium', e.target.value)
                    }
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label
                    htmlFor="highDeductiblePremium"
                    className="block text-xs font-medium text-slate-600 mb-1"
                  >
                    {t.controls.highPremiumLabel}
                  </label>
                  <input
                    id="highDeductiblePremium"
                    type="number"
                    min={0}
                    step={10}
                    value={inputs.highDeductiblePremium}
                    onChange={(e) =>
                      handleNumericChange('highDeductiblePremium', e.target.value)
                    }
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
              </div>
            </div>

            {/* Horizon 1-5 Years */}
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.controls.horizonLabel}
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {([1, 2, 3, 4, 5] as HorizonYears[]).map((yr) => {
                  const active = inputs.horizonYears === yr;
                  return (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => updateInput('horizonYears', yr)}
                      className={`py-2 text-xs font-semibold rounded-lg border transition-colors tabular-nums cursor-pointer ${
                        active
                          ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {yr} {yr === 1 ? t.controls.yearUnit : t.controls.yearsUnit}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cash Reserve & Vehicle Value */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="availableCashReserve"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  {t.controls.cashReserveLabel}
                </label>
                <input
                  id="availableCashReserve"
                  type="number"
                  min={0}
                  step={100}
                  value={inputs.availableCashReserve}
                  onChange={(e) =>
                    handleNumericChange('availableCashReserve', e.target.value)
                  }
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
              <div>
                <label
                  htmlFor="estimatedVehicleValue"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  {t.controls.vehicleValueLabel}
                </label>
                <input
                  id="estimatedVehicleValue"
                  type="number"
                  min={0}
                  step={250}
                  value={inputs.estimatedVehicleValue}
                  onChange={(e) =>
                    handleNumericChange('estimatedVehicleValue', e.target.value)
                  }
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
            </div>

            {/* Active Claims Focus */}
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                {t.controls.focusClaimsLabel}
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {([0, 1, 2] as ClaimsCount[]).map((c) => {
                  const active = inputs.focusClaimsCount === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => updateInput('focusClaimsCount', c)}
                      className={`py-2 px-2 text-xs font-semibold rounded-lg border transition-colors tabular-nums cursor-pointer ${
                        active
                          ? 'bg-blue-50 text-blue-900 border-[#1E40AF]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {c} {c === 1 ? t.controls.claimSingular : t.controls.claimsPlural}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Local Notes */}
            <div>
              <label
                htmlFor="localNotes"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                {t.controls.notesLabel}
              </label>
              <textarea
                id="localNotes"
                rows={2}
                maxLength={600}
                value={inputs.notes}
                onChange={(e) => updateInput('notes', e.target.value)}
                placeholder={t.controls.notesPlaceholder}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>
          </aside>

          {/* Right Column: Live KPIs, Cash/Vehicle Diagnostics, SVG Chart, Matrix & Export */}
          <div className="lg:col-span-7 space-y-6">
            {/* 4-Card KPI Strip */}
            <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 print-avoid-break">
              <div className="bg-white border border-slate-200 rounded-xl p-4 print-surface">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpis.annualSavings}
                </div>
                <div
                  className={`mt-1 text-xl font-bold font-mono tabular-nums ${
                    result.annualPremiumSavings > 0
                      ? 'text-emerald-700'
                      : 'text-amber-700'
                  }`}
                >
                  {formatSignedCurrency(result.annualPremiumSavings, lang)}
                </div>
                <div className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                  {formatSignedCurrency(result.monthlyPremiumSavings, lang)}
                  {t.kpis.monthlySavingsSuffix}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4 print-surface">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpis.deductibleJump}
                </div>
                <div className="mt-1 text-xl font-bold font-mono tabular-nums text-slate-900">
                  {formatCurrency(result.deductibleDelta, lang)}
                </div>
                <div className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                  {formatCurrency(inputs.lowDeductible, lang)} →{' '}
                  {formatCurrency(inputs.highDeductible, lang)}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4 print-surface">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpis.breakEvenTime}
                </div>
                {result.breakEvenYears !== null && result.breakEvenMonths !== null ? (
                  <>
                    <div
                      className={`mt-1 text-xl font-bold font-mono tabular-nums ${
                        result.breakEvenWithinHorizon
                          ? 'text-emerald-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {result.breakEvenYears.toFixed(2)} {t.kpis.yearsShort}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5 tabular-nums">
                      {result.breakEvenMonths.toFixed(1)} {t.kpis.monthsUnit} ·{' '}
                      {result.breakEvenWithinHorizon
                        ? t.kpis.withinHorizon
                        : t.kpis.beyondHorizon}
                    </div>
                  </>
                ) : (
                  <div className="mt-1 text-sm font-semibold text-amber-700">
                    {t.kpis.noSavingsOrJump}
                  </div>
                )}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4 print-surface">
                <div className="text-xs font-medium text-slate-500">
                  {t.kpis.activeClaimNetDelta}
                </div>
                <div
                  className={`mt-1 text-xl font-bold font-mono tabular-nums ${
                    result.activeMatrixRow.netDeltaLowMinusHigh >= 0
                      ? 'text-emerald-700'
                      : 'text-amber-700'
                  }`}
                >
                  {formatSignedCurrency(
                    result.activeMatrixRow.netDeltaLowMinusHigh,
                    lang,
                  )}
                </div>
                <div className="text-xs text-slate-600 mt-0.5 tabular-nums">
                  {inputs.focusClaimsCount}{' '}
                  {inputs.focusClaimsCount === 1
                    ? t.controls.claimSingular
                    : t.controls.claimsPlural}{' '}
                  ·{' '}
                  {result.activeMatrixRow.netDeltaLowMinusHigh >= 0
                    ? t.kpis.higherSaves
                    : t.kpis.lowerSaves}
                </div>
              </div>
            </section>

            {/* Emergency Cash Buffer & Vehicle Value Checks */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4 print-avoid-break">
              {/* Cash Buffer Check */}
              <div
                className={`rounded-xl border p-4 sm:p-5 print-surface ${
                  result.cashBufferCoversHighDeductible
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : 'bg-amber-50/50 border-amber-300'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  {result.cashBufferCoversHighDeductible ? (
                    <CheckCircle2
                      className="w-4 h-4 text-[#059669] shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertTriangle
                      className="w-4 h-4 text-[#D97706] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span>{t.diagnostics.cashHeading}</span>
                </div>
                <div
                  className={`mt-1.5 text-sm font-bold ${
                    result.cashBufferCoversHighDeductible
                      ? 'text-[#059669]'
                      : 'text-[#D97706]'
                  }`}
                >
                  {result.cashBufferCoversHighDeductible
                    ? t.diagnostics.cashCovered
                    : t.diagnostics.cashShortfall}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 tabular-nums">
                  {result.cashBufferCoversHighDeductible
                    ? t.diagnostics.cashSurplusDetail
                    : t.diagnostics.cashShortfallDetail}{' '}
                  <strong className="font-mono">
                    {formatCurrency(Math.abs(result.cashBufferGapOrSurplus), lang)}
                  </strong>
                  .
                </p>
              </div>

              {/* Vehicle Value Ratio Check */}
              <div
                className={`rounded-xl border p-4 sm:p-5 print-surface ${
                  result.vehicleValueRatioWarning
                    ? 'bg-amber-50/50 border-amber-300'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  {result.vehicleValueRatioWarning ? (
                    <AlertTriangle
                      className="w-4 h-4 text-[#D97706] shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      className="w-4 h-4 text-[#059669] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span>{t.diagnostics.vehicleHeading}</span>
                </div>
                <div
                  className={`mt-1.5 text-sm font-bold ${
                    result.vehicleValueRatioWarning
                      ? 'text-[#D97706]'
                      : 'text-slate-900'
                  }`}
                >
                  {result.vehicleValueRatioWarning
                    ? t.diagnostics.vehicleWarningTitle
                    : t.diagnostics.vehicleHealthyTitle}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {result.vehicleValueRatioWarning
                    ? t.diagnostics.vehicleWarningDetail
                    : t.diagnostics.vehicleHealthyDetail}
                </p>
                <div className="mt-2.5 pt-2 border-t border-slate-200/70 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-600 tabular-nums">
                  <span>
                    {t.diagnostics.deductibleRatioLabel}:{' '}
                    <strong className="font-mono text-slate-900">
                      {(result.deductibleToVehicleRatio * 100).toFixed(1)}%
                    </strong>
                  </span>
                  <span>
                    {t.diagnostics.premiumRatioLabel}:{' '}
                    <strong className="font-mono text-slate-900">
                      {(result.annualPremiumToVehicleRatio * 100).toFixed(1)}%
                    </strong>
                  </span>
                  <span>
                    {t.diagnostics.netProtectedLabel}:{' '}
                    <strong className="font-mono text-slate-900">
                      {formatCurrency(result.maxLossProtectedAfterDeductible, lang)}
                    </strong>
                  </span>
                </div>
              </div>
            </section>

            {/* DeductibleBreakEvenSvg Chart */}
            <DeductibleBreakEvenSvg
              inputs={inputs}
              result={result}
              t={t}
              lang={lang}
              onSelectClaims={(c) => updateInput('focusClaimsCount', c)}
            />

            {/* 0 / 1 / 2 Claims Matrix */}
            <ClaimsMatrixTable
              inputs={inputs}
              result={result}
              t={t}
              lang={lang}
              onSelectClaims={(c) => updateInput('focusClaimsCount', c)}
            />

            {/* Export, Share & Print Action Bar */}
            <section className="no-print bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.actions.exportCsv}
                </button>

                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileJson className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.actions.exportJson}
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.actions.importJson}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportJsonFile}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    copyConfirmed
                      ? 'bg-emerald-50 text-[#059669] border-emerald-300'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {copyConfirmed ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {copyConfirmed ? t.actions.copiedLink : t.actions.copyShareLink}
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-amber-800 bg-amber-50/70 hover:bg-amber-100/70 border border-amber-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.actions.shareWhatsapp}
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 rounded-lg transition-colors cursor-pointer whitespace-nowrap ms-auto"
                >
                  <Download className="w-3.5 h-3.5 hidden" aria-hidden="true" />
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.actions.printSummary}
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  {t.actions.savedLocally} · {t.actions.privacyHint}
                </span>
                {importNotice && (
                  <span
                    className={`font-medium ${
                      importNotice.type === 'ok'
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {importNotice.text}
                  </span>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* SEO Editorial Guide, Programmatic Links & FAQ */}
        <EditorialGuide
          t={t}
          activeScenario={activeScenario}
          onSelectRoute={applyRoutePreset}
          onSelectScenario={(sc) => applyScenarioPreset(sc)}
        />
      </main>

      {/* Clean Quiet Footer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            UsAutoDeductibleCue ·{' '}
            <a
              href={`${CANONICAL_ORIGIN}/`}
              className="hover:text-slate-800 underline-offset-2 hover:underline"
            >
              usautodeductiblecue.bastelar.com
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#simulator" className="hover:text-slate-800">
              {t.nav.simulator}
            </a>
            <a href="#claims-matrix" className="hover:text-slate-800">
              {t.nav.matrix}
            </a>
            <a href="#editorial-guide" className="hover:text-slate-800">
              {t.nav.guide}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
