export type CoverageType = 'collision' | 'comprehensive';

export type StateCode =
  | 'CA'
  | 'TX'
  | 'FL'
  | 'NY'
  | 'IL'
  | 'NJ'
  | 'MA'
  | 'GA'
  | 'NC'
  | 'OH'
  | 'PA'
  | 'WA'
  | 'AZ'
  | 'OTHER';

export type PremiumInputMode = 'annual' | 'monthly';
export type HorizonYears = 1 | 2 | 3 | 4 | 5;
export type ClaimsCount = 0 | 1 | 2;

export type ScenarioId =
  | '500_to_1000'
  | '1000_to_2000'
  | 'comprehensive_wildlife_hail'
  | 'low_vehicle_value';

export type RouteId =
  | 'car-insurance-deductible-break-even-calculator'
  | '500-vs-1000-car-insurance-deductible-calculator'
  | '1000-vs-2000-deductible'
  | 'collision-vs-comprehensive-deductible-calculator';

export interface SimulatorInputs {
  coverageType: CoverageType;
  stateCode: StateCode;
  lowDeductible: number;
  highDeductible: number;
  premiumInputMode: PremiumInputMode;
  lowDeductiblePremium: number;
  highDeductiblePremium: number;
  horizonYears: HorizonYears;
  availableCashReserve: number;
  estimatedVehicleValue: number;
  focusClaimsCount: ClaimsCount;
  notes: string;
}

export interface ClaimMatrixRow {
  claimsCount: ClaimsCount;
  lowPremiumTotal: number;
  lowDeductibleTotal: number;
  lowTotalCost: number;
  highPremiumTotal: number;
  highDeductibleTotal: number;
  highTotalCost: number;
  /** Positive means higher deductible saves money; negative means higher deductible costs more */
  netDeltaLowMinusHigh: number;
  breaksEvenForScenario: boolean;
}

export interface TrajectoryPoint {
  year: number;
  lowCumulativeCost: number;
  highCumulativeCost: number;
  netDelta: number;
}

export interface SimulatorResult {
  annualPremiumLow: number;
  annualPremiumHigh: number;
  annualPremiumSavings: number;
  monthlyPremiumSavings: number;
  deductibleDelta: number;
  hasValidSavings: boolean;
  hasValidDeductibleJump: boolean;
  breakEvenYears: number | null;
  breakEvenMonths: number | null;
  breakEvenWithinHorizon: boolean;
  matrixByClaims: ClaimMatrixRow[];
  activeMatrixRow: ClaimMatrixRow;
  trajectory: TrajectoryPoint[];
  cashBufferCoversHighDeductible: boolean;
  cashBufferCoversLowDeductible: boolean;
  cashBufferGapOrSurplus: number;
  deductibleToVehicleRatio: number;
  annualPremiumToVehicleRatio: number;
  vehicleValueRatioWarning: boolean;
  maxLossProtectedAfterDeductible: number;
}

export interface StateMeta {
  code: StateCode;
  name: string;
  factorKey: 'coastal_storm' | 'hail_corridor' | 'dense_metro' | 'moderate_mixed';
}

export const US_STATES: StateMeta[] = [
  {code: 'CA', name: 'California (CA)', factorKey: 'dense_metro'},
  {code: 'TX', name: 'Texas (TX)', factorKey: 'hail_corridor'},
  {code: 'FL', name: 'Florida (FL)', factorKey: 'coastal_storm'},
  {code: 'NY', name: 'New York (NY)', factorKey: 'dense_metro'},
  {code: 'IL', name: 'Illinois (IL)', factorKey: 'hail_corridor'},
  {code: 'NJ', name: 'New Jersey (NJ)', factorKey: 'dense_metro'},
  {code: 'MA', name: 'Massachusetts (MA)', factorKey: 'dense_metro'},
  {code: 'GA', name: 'Georgia (GA)', factorKey: 'coastal_storm'},
  {code: 'NC', name: 'North Carolina (NC)', factorKey: 'coastal_storm'},
  {code: 'OH', name: 'Ohio (OH)', factorKey: 'moderate_mixed'},
  {code: 'PA', name: 'Pennsylvania (PA)', factorKey: 'moderate_mixed'},
  {code: 'WA', name: 'Washington (WA)', factorKey: 'moderate_mixed'},
  {code: 'AZ', name: 'Arizona (AZ)', factorKey: 'hail_corridor'},
  {code: 'OTHER', name: 'Other US State', factorKey: 'moderate_mixed'},
];

export interface PresetConfig {
  id: ScenarioId;
  routeId: RouteId;
  inputs: SimulatorInputs;
}

export const PRESET_SCENARIOS: Record<ScenarioId, PresetConfig> = {
  '500_to_1000': {
    id: '500_to_1000',
    routeId: '500-vs-1000-car-insurance-deductible-calculator',
    inputs: {
      coverageType: 'collision',
      stateCode: 'TX',
      lowDeductible: 500,
      highDeductible: 1000,
      premiumInputMode: 'annual',
      lowDeductiblePremium: 940,
      highDeductiblePremium: 800,
      horizonYears: 3,
      availableCashReserve: 1800,
      estimatedVehicleValue: 22500,
      focusClaimsCount: 1,
      notes: '',
    },
  },
  '1000_to_2000': {
    id: '1000_to_2000',
    routeId: '1000-vs-2000-deductible',
    inputs: {
      coverageType: 'collision',
      stateCode: 'CA',
      lowDeductible: 1000,
      highDeductible: 2000,
      premiumInputMode: 'annual',
      lowDeductiblePremium: 1120,
      highDeductiblePremium: 880,
      horizonYears: 5,
      availableCashReserve: 3000,
      estimatedVehicleValue: 31000,
      focusClaimsCount: 1,
      notes: '',
    },
  },
  comprehensive_wildlife_hail: {
    id: 'comprehensive_wildlife_hail',
    routeId: 'collision-vs-comprehensive-deductible-calculator',
    inputs: {
      coverageType: 'comprehensive',
      stateCode: 'FL',
      lowDeductible: 500,
      highDeductible: 1000,
      premiumInputMode: 'annual',
      lowDeductiblePremium: 460,
      highDeductiblePremium: 370,
      horizonYears: 4,
      availableCashReserve: 1200,
      estimatedVehicleValue: 19500,
      focusClaimsCount: 1,
      notes: '',
    },
  },
  low_vehicle_value: {
    id: 'low_vehicle_value',
    routeId: 'car-insurance-deductible-break-even-calculator',
    inputs: {
      coverageType: 'collision',
      stateCode: 'OH',
      lowDeductible: 500,
      highDeductible: 1000,
      premiumInputMode: 'annual',
      lowDeductiblePremium: 580,
      highDeductiblePremium: 470,
      horizonYears: 3,
      availableCashReserve: 600,
      estimatedVehicleValue: 4800,
      focusClaimsCount: 1,
      notes: '',
    },
  },
};

export const ROUTE_TO_SCENARIO: Record<RouteId, ScenarioId> = {
  'car-insurance-deductible-break-even-calculator': '500_to_1000',
  '500-vs-1000-car-insurance-deductible-calculator': '500_to_1000',
  '1000-vs-2000-deductible': '1000_to_2000',
  'collision-vs-comprehensive-deductible-calculator': 'comprehensive_wildlife_hail',
};

function sanitizeNonNegative(val: unknown, fallback: number): number {
  const n = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(n) || n < 0) {
    return fallback;
  }
  return Math.min(n, 1_000_000);
}

export function sanitizeInputs(raw: Partial<SimulatorInputs>): SimulatorInputs {
  const base = PRESET_SCENARIOS['500_to_1000'].inputs;
  const coverageType: CoverageType =
    raw.coverageType === 'comprehensive' ? 'comprehensive' : 'collision';
  const validState = US_STATES.some((s) => s.code === raw.stateCode)
    ? (raw.stateCode as StateCode)
    : base.stateCode;
  const premiumInputMode: PremiumInputMode =
    raw.premiumInputMode === 'monthly' ? 'monthly' : 'annual';
  const horizonRaw = Number(raw.horizonYears);
  const horizonYears: HorizonYears =
    horizonRaw === 1 ||
    horizonRaw === 2 ||
    horizonRaw === 3 ||
    horizonRaw === 4 ||
    horizonRaw === 5
      ? horizonRaw
      : base.horizonYears;
  const claimsRaw = Number(raw.focusClaimsCount);
  const focusClaimsCount: ClaimsCount =
    claimsRaw === 0 || claimsRaw === 1 || claimsRaw === 2
      ? claimsRaw
      : base.focusClaimsCount;

  return {
    coverageType,
    stateCode: validState,
    lowDeductible: sanitizeNonNegative(raw.lowDeductible, base.lowDeductible),
    highDeductible: sanitizeNonNegative(raw.highDeductible, base.highDeductible),
    premiumInputMode,
    lowDeductiblePremium: sanitizeNonNegative(
      raw.lowDeductiblePremium,
      base.lowDeductiblePremium,
    ),
    highDeductiblePremium: sanitizeNonNegative(
      raw.highDeductiblePremium,
      base.highDeductiblePremium,
    ),
    horizonYears,
    availableCashReserve: sanitizeNonNegative(
      raw.availableCashReserve,
      base.availableCashReserve,
    ),
    estimatedVehicleValue: sanitizeNonNegative(
      raw.estimatedVehicleValue,
      base.estimatedVehicleValue,
    ),
    focusClaimsCount,
    notes: typeof raw.notes === 'string' ? raw.notes.slice(0, 600) : '',
  };
}

export function calculateAutoDeductible(inputs: SimulatorInputs): SimulatorResult {
  const multiplier = inputs.premiumInputMode === 'monthly' ? 12 : 1;
  const annualPremiumLow = inputs.lowDeductiblePremium * multiplier;
  const annualPremiumHigh = inputs.highDeductiblePremium * multiplier;
  const annualPremiumSavings = annualPremiumLow - annualPremiumHigh;
  const monthlyPremiumSavings = annualPremiumSavings / 12;
  const deductibleDelta = inputs.highDeductible - inputs.lowDeductible;

  const hasValidSavings = annualPremiumSavings > 0;
  const hasValidDeductibleJump = deductibleDelta > 0;

  const breakEvenYears =
    hasValidSavings && hasValidDeductibleJump
      ? deductibleDelta / annualPremiumSavings
      : null;
  const breakEvenMonths = breakEvenYears !== null ? breakEvenYears * 12 : null;
  const breakEvenWithinHorizon =
    breakEvenYears !== null && breakEvenYears <= inputs.horizonYears;

  const claimsOptions: ClaimsCount[] = [0, 1, 2];
  const matrixByClaims: ClaimMatrixRow[] = claimsOptions.map((claimsCount) => {
    const lowPremiumTotal = annualPremiumLow * inputs.horizonYears;
    const lowDeductibleTotal = claimsCount * inputs.lowDeductible;
    const lowTotalCost = lowPremiumTotal + lowDeductibleTotal;

    const highPremiumTotal = annualPremiumHigh * inputs.horizonYears;
    const highDeductibleTotal = claimsCount * inputs.highDeductible;
    const highTotalCost = highPremiumTotal + highDeductibleTotal;

    const netDeltaLowMinusHigh = lowTotalCost - highTotalCost;
    const breaksEvenForScenario = netDeltaLowMinusHigh >= 0;

    return {
      claimsCount,
      lowPremiumTotal,
      lowDeductibleTotal,
      lowTotalCost,
      highPremiumTotal,
      highDeductibleTotal,
      highTotalCost,
      netDeltaLowMinusHigh,
      breaksEvenForScenario,
    };
  });

  const activeMatrixRow =
    matrixByClaims.find((r) => r.claimsCount === inputs.focusClaimsCount) ??
    matrixByClaims[1];

  // Cumulative trajectory from t = 0 to horizonYears under active focusClaimsCount.
  // Deductible exposure for active claims sits at t = 0 so the linear premium slopes
  // visually intersect right at the exact mathematical break-even point (for 1 claim:
  // deductibleDelta / annualPremiumSavings; for 2 claims: 2 * deductibleDelta / annualPremiumSavings).
  const trajectory: TrajectoryPoint[] = [];
  for (let year = 0; year <= inputs.horizonYears; year += 1) {
    const lowCumulativeCost =
      inputs.focusClaimsCount * inputs.lowDeductible + annualPremiumLow * year;
    const highCumulativeCost =
      inputs.focusClaimsCount * inputs.highDeductible + annualPremiumHigh * year;
    trajectory.push({
      year,
      lowCumulativeCost,
      highCumulativeCost,
      netDelta: lowCumulativeCost - highCumulativeCost,
    });
  }

  const cashBufferCoversHighDeductible =
    inputs.availableCashReserve >= inputs.highDeductible;
  const cashBufferCoversLowDeductible =
    inputs.availableCashReserve >= inputs.lowDeductible;
  const cashBufferGapOrSurplus =
    inputs.availableCashReserve - inputs.highDeductible;

  const deductibleToVehicleRatio =
    inputs.estimatedVehicleValue > 0
      ? inputs.highDeductible / inputs.estimatedVehicleValue
      : 0;
  const annualPremiumToVehicleRatio =
    inputs.estimatedVehicleValue > 0
      ? annualPremiumLow / inputs.estimatedVehicleValue
      : 0;

  // Classic insurance threshold: deductible >= 20% of vehicle ACV or annual physical-damage premium >= 10% of ACV or ACV <= $5,000
  const vehicleValueRatioWarning =
    inputs.estimatedVehicleValue > 0 &&
    (deductibleToVehicleRatio >= 0.2 ||
      annualPremiumToVehicleRatio >= 0.1 ||
      inputs.estimatedVehicleValue <= 5000);

  const maxLossProtectedAfterDeductible = Math.max(
    0,
    inputs.estimatedVehicleValue - inputs.highDeductible,
  );

  return {
    annualPremiumLow,
    annualPremiumHigh,
    annualPremiumSavings,
    monthlyPremiumSavings,
    deductibleDelta,
    hasValidSavings,
    hasValidDeductibleJump,
    breakEvenYears,
    breakEvenMonths,
    breakEvenWithinHorizon,
    matrixByClaims,
    activeMatrixRow,
    trajectory,
    cashBufferCoversHighDeductible,
    cashBufferCoversLowDeductible,
    cashBufferGapOrSurplus,
    deductibleToVehicleRatio,
    annualPremiumToVehicleRatio,
    vehicleValueRatioWarning,
    maxLossProtectedAfterDeductible,
  };
}

export function encodeSharePayload(inputs: SimulatorInputs): string {
  const compact = {
    c: inputs.coverageType === 'comprehensive' ? 'comp' : 'coll',
    s: inputs.stateCode,
    ld: inputs.lowDeductible,
    hd: inputs.highDeductible,
    m: inputs.premiumInputMode === 'monthly' ? 'm' : 'a',
    lp: inputs.lowDeductiblePremium,
    hp: inputs.highDeductiblePremium,
    y: inputs.horizonYears,
    cr: inputs.availableCashReserve,
    vv: inputs.estimatedVehicleValue,
    fc: inputs.focusClaimsCount,
    n: inputs.notes.slice(0, 200),
  };
  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeSharePayload(encoded: string): SimulatorInputs | null {
  try {
    const padded =
      encoded.replace(/-/g, '+').replace(/_/g, '/') +
      '==='.slice((encoded.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Record<string, unknown>;
    return sanitizeInputs({
      coverageType: parsed.c === 'comp' ? 'comprehensive' : 'collision',
      stateCode: parsed.s as StateCode,
      lowDeductible: Number(parsed.ld),
      highDeductible: Number(parsed.hd),
      premiumInputMode: parsed.m === 'm' ? 'monthly' : 'annual',
      lowDeductiblePremium: Number(parsed.lp),
      highDeductiblePremium: Number(parsed.hp),
      horizonYears: Number(parsed.y) as HorizonYears,
      availableCashReserve: Number(parsed.cr),
      estimatedVehicleValue: Number(parsed.vv),
      focusClaimsCount: Number(parsed.fc) as ClaimsCount,
      notes: typeof parsed.n === 'string' ? parsed.n : '',
    });
  } catch {
    return null;
  }
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function generateCsvExport(
  inputs: SimulatorInputs,
  result: SimulatorResult,
): string {
  const rows: (string | number)[][] = [
    ['Section', 'Metric', 'Value'],
    ['Parameters', 'Coverage Type', inputs.coverageType],
    ['Parameters', 'US State', inputs.stateCode],
    ['Parameters', 'Low Deductible (USD)', inputs.lowDeductible],
    ['Parameters', 'High Deductible (USD)', inputs.highDeductible],
    ['Parameters', 'Annual Premium - Low Deductible (USD)', result.annualPremiumLow.toFixed(2)],
    ['Parameters', 'Annual Premium - High Deductible (USD)', result.annualPremiumHigh.toFixed(2)],
    ['Parameters', 'Horizon (Years)', inputs.horizonYears],
    ['Parameters', 'Available Cash Reserve (USD)', inputs.availableCashReserve],
    ['Parameters', 'Estimated Vehicle Value (USD)', inputs.estimatedVehicleValue],
    ['Parameters', 'Focus Claims Count', inputs.focusClaimsCount],
    ['Break-Even', 'Deductible Jump (USD)', result.deductibleDelta.toFixed(2)],
    ['Break-Even', 'Annual Premium Savings (USD)', result.annualPremiumSavings.toFixed(2)],
    [
      'Break-Even',
      'Break-Even Point (Years)',
      result.breakEvenYears !== null ? result.breakEvenYears.toFixed(2) : 'N/A',
    ],
    [
      'Break-Even',
      'Break-Even Point (Months)',
      result.breakEvenMonths !== null ? result.breakEvenMonths.toFixed(1) : 'N/A',
    ],
    [
      'Checks',
      'Cash Buffer Covers High Deductible',
      result.cashBufferCoversHighDeductible ? 'YES' : 'NO',
    ],
    ['Checks', 'Cash Buffer Margin/Gap (USD)', result.cashBufferGapOrSurplus.toFixed(2)],
    [
      'Checks',
      'Deductible-to-Vehicle Value Ratio (%)',
      (result.deductibleToVehicleRatio * 100).toFixed(1),
    ],
    [],
    [
      'Claims Scenario (Horizon)',
      'Low Deductible Total Cost (USD)',
      'High Deductible Total Cost (USD)',
      'Net Delta (Low - High) (USD)',
      'Outcome',
    ],
    ...result.matrixByClaims.map((row) => [
      `${row.claimsCount} Claim(s) in ${inputs.horizonYears} Yr(s)`,
      row.lowTotalCost.toFixed(2),
      row.highTotalCost.toFixed(2),
      row.netDeltaLowMinusHigh.toFixed(2),
      row.netDeltaLowMinusHigh >= 0 ? 'Higher Deductible Saves' : 'Lower Deductible Saves',
    ]),
  ];

  if (inputs.notes.trim()) {
    rows.push([]);
    rows.push(['Notes', inputs.notes.trim()]);
  }

  return rows.map((r) => r.map(escapeCsvCell).join(',')).join('\r\n');
}

export function generateJsonExport(
  inputs: SimulatorInputs,
  result: SimulatorResult,
): string {
  return JSON.stringify(
    {
      app: 'UsAutoDeductibleCue',
      exportedAt: new Date().toISOString(),
      inputs,
      summary: {
        annualPremiumLow: result.annualPremiumLow,
        annualPremiumHigh: result.annualPremiumHigh,
        annualPremiumSavings: result.annualPremiumSavings,
        deductibleDelta: result.deductibleDelta,
        breakEvenYears: result.breakEvenYears,
        breakEvenMonths: result.breakEvenMonths,
        cashBufferCoversHighDeductible: result.cashBufferCoversHighDeductible,
        cashBufferGapOrSurplus: result.cashBufferGapOrSurplus,
        vehicleValueRatioWarning: result.vehicleValueRatioWarning,
      },
      matrixByClaims: result.matrixByClaims,
    },
    null,
    2,
  );
}

export function parseJsonImport(rawText: string): SimulatorInputs | null {
  try {
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    const candidate =
      parsed && typeof parsed === 'object' && 'inputs' in parsed
        ? (parsed.inputs as Partial<SimulatorInputs>)
        : (parsed as Partial<SimulatorInputs>);
    if (!candidate || typeof candidate !== 'object') {
      return null;
    }
    return sanitizeInputs(candidate);
  } catch {
    return null;
  }
}
