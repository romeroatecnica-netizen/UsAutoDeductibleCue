import type {LangCode, SeoPayload} from '../config/seo';
import type {ScenarioId, StateMeta} from '../utils/autoDeductibleEngine';

export interface GuideSection {
  title: string;
  paragraphs: string[];
  subheadings?: {title: string; text: string}[];
}

export interface TranslationDictionary {
  seo: SeoPayload;
  nav: {
    simulator: string;
    matrix: string;
    chart: string;
    guide: string;
    printA4: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  presets: {
    label: string;
    items: Record<ScenarioId, {title: string; detail: string}>;
  };
  controls: {
    heading: string;
    coverageLabel: string;
    collision: string;
    comprehensive: string;
    stateLabel: string;
    stateFactors: Record<StateMeta['factorKey'], string>;
    lowDeductibleLabel: string;
    highDeductibleLabel: string;
    premiumModeLabel: string;
    annualMode: string;
    monthlyMode: string;
    lowPremiumLabel: string;
    highPremiumLabel: string;
    horizonLabel: string;
    yearUnit: string;
    yearsUnit: string;
    cashReserveLabel: string;
    vehicleValueLabel: string;
    focusClaimsLabel: string;
    claimSingular: string;
    claimsPlural: string;
    notesLabel: string;
    notesPlaceholder: string;
    resetBtn: string;
  };
  kpis: {
    annualSavings: string;
    monthlySavingsSuffix: string;
    deductibleJump: string;
    breakEvenTime: string;
    noSavingsOrJump: string;
    withinHorizon: string;
    beyondHorizon: string;
    monthsUnit: string;
    yearsShort: string;
    activeClaimNetDelta: string;
    higherSaves: string;
    lowerSaves: string;
  };
  diagnostics: {
    cashHeading: string;
    cashCovered: string;
    cashShortfall: string;
    cashSurplusDetail: string;
    cashShortfallDetail: string;
    vehicleHeading: string;
    vehicleWarningTitle: string;
    vehicleHealthyTitle: string;
    vehicleWarningDetail: string;
    vehicleHealthyDetail: string;
    deductibleRatioLabel: string;
    premiumRatioLabel: string;
    netProtectedLabel: string;
  };
  chart: {
    heading: string;
    subtitle: string;
    lowLineLabel: string;
    highLineLabel: string;
    breakEvenLabel: string;
    xAxisLabel: string;
    yAxisLabel: string;
    yearPrefix: string;
    claimsActiveTag: string;
    noCrossoverNote: string;
  };
  matrix: {
    heading: string;
    subtitle: string;
    colScenario: string;
    colLowTotal: string;
    colHighTotal: string;
    colNetDelta: string;
    colVerdict: string;
    premiumSub: string;
    deductibleSub: string;
    activeTag: string;
    saveWithHigh: string;
    extraCostWithHigh: string;
  };
  actions: {
    savedLocally: string;
    exportCsv: string;
    exportJson: string;
    importJson: string;
    importError: string;
    importSuccess: string;
    copyShareLink: string;
    copiedLink: string;
    shareWhatsapp: string;
    whatsappMessagePrefix: string;
    printSummary: string;
    privacyHint: string;
  };
  printHeader: {
    subtitle: string;
    generatedOn: string;
    coverageSummary: string;
    notesHeading: string;
  };
  editorial: {
    routesHeading: string;
    routesIntro: string;
    sections: GuideSection[];
    faqHeading: string;
    disclaimerTitle: string;
    disclaimerText: string;
  };
}

const EN_DICT: TranslationDictionary = {
  seo: {
    title: 'UsAutoDeductibleCue — Car Insurance Deductible Break-Even Calculator',
    description:
      'Compare $500 vs. $1,000 or $1,000 vs. $2,000 US auto insurance deductibles across Collision and Comprehensive coverage, 0/1/2 claims, 1–5 year horizon, and cash buffer check.',
    howToName: 'How to calculate your US car insurance deductible break-even point',
    howToSteps: [
      {
        name: 'Choose coverage type and deductible jump',
        text: 'Select Collision or Comprehensive coverage, your US state context, and compare a lower deductible ($500) against a higher deductible ($1,000 or $2,000).',
      },
      {
        name: 'Enter quoted premiums and planning horizon',
        text: 'Input annual or monthly premiums for both deductible tiers and choose a 1 to 5 year evaluation window.',
      },
      {
        name: 'Check cash buffer, vehicle value, and 0/1/2 claims',
        text: 'Confirm your emergency cash reserve covers the higher deductible and review net cost outcomes across 0, 1, or 2 covered claims.',
      },
    ],
    faqs: [
      {
        q: 'Is it worth raising my car insurance deductible from $500 to $1,000?',
        a: 'Divide the $500 deductible increase by your annual premium savings. For example, saving $140/year gives a break-even point of 3.57 years (42.9 months). If you go 4+ claim-free years and hold $1,000 in cash, the higher deductible comes out ahead.',
      },
      {
        q: 'What happens if I file 1 or 2 covered claims during my 1–5 year horizon?',
        a: 'Each covered claim adds the deductible difference out-of-pocket. With a $500 jump and $140/year savings, 1 claim in 3 years creates an $80 net extra cost, while 2 claims create a $580 net extra cost compared with keeping the $500 deductible.',
      },
      {
        q: 'How do Collision and Comprehensive deductibles differ?',
        a: 'Collision applies to impacts with another car, guardrail, or object. Comprehensive covers non-collision perils like hail, deer or wildlife strikes, theft, vandalism, glass, and falling tree limbs. Many US drivers carry a lower Comprehensive deductible in hail or wildlife corridors.',
      },
      {
        q: 'When should I check vehicle value against my deductible and premium?',
        a: 'When a high deductible exceeds 20% of your vehicle actual cash value (ACV) or the annual physical-damage premium exceeds 10% of ACV, raising the deductible—or reviewing whether Collision/Comprehensive remains cost-effective—becomes especially important.',
      },
      {
        q: 'Does UsAutoDeductibleCue store or upload my insurance data?',
        a: 'No. Calculations, localStorage auto-save, CSV/JSON exports, share links, and A4 print views run 100% locally in your browser with zero servers and zero AI API calls. Never enter SSNs, VINs, policy numbers, or bank details.',
      },
    ],
  },
  nav: {
    simulator: 'Simulator',
    matrix: 'Claims Matrix',
    chart: 'Break-Even Chart',
    guide: 'Guide & FAQ',
    printA4: 'Print A4',
  },
  hero: {
    kicker: 'US Auto Deductible Break-Even Simulator · 100% Client-Side',
    title: 'Should You Raise Your Car Insurance Deductible?',
    subtitle:
      'Compare $500 vs. $1,000 or $1,000 vs. $2,000 deductibles across Collision and Comprehensive coverage, 0 / 1 / 2 covered claims over 1–5 years, and verify your emergency cash buffer.',
  },
  presets: {
    label: 'Quick Scenarios',
    items: {
      '500_to_1000': {
        title: '$500 -> $1,000 Collision',
        detail: '$140/yr savings · 3-Yr Horizon',
      },
      '1000_to_2000': {
        title: '$1,000 -> $2,000 Collision',
        detail: '$240/yr savings · 5-Yr Horizon',
      },
      comprehensive_wildlife_hail: {
        title: 'Comprehensive (Hail / Wildlife)',
        detail: '$500 -> $1,000 · Cash Check',
      },
      low_vehicle_value: {
        title: 'Low Vehicle Value / Tight Cash',
        detail: '$4,800 Car · $600 Cash Buffer',
      },
    },
  },
  controls: {
    heading: 'Policy & Financial Assumptions',
    coverageLabel: 'Coverage Type',
    collision: 'Collision',
    comprehensive: 'Comprehensive',
    stateLabel: 'US State Context',
    stateFactors: {
      coastal_storm: 'Coastal storm & flood exposure can affect Comprehensive quotes.',
      hail_corridor: 'Hail & wildlife frequency strongly shapes Comprehensive deductible pricing.',
      dense_metro: 'Higher urban repair & labor rates often widen Collision premium spreads.',
      moderate_mixed: 'Moderate claim density; carrier rating tiers and driving record still drive spread.',
    },
    lowDeductibleLabel: 'Lower Deductible ($)',
    highDeductibleLabel: 'Higher Deductible ($)',
    premiumModeLabel: 'Quote Entry Mode',
    annualMode: 'Annual ($/yr)',
    monthlyMode: 'Monthly ($/mo)',
    lowPremiumLabel: 'Lower-Deductible Quote ($)',
    highPremiumLabel: 'Higher-Deductible Quote ($)',
    horizonLabel: 'Planning Horizon (1–5 Years)',
    yearUnit: 'Year',
    yearsUnit: 'Years',
    cashReserveLabel: 'Available Emergency Cash Buffer ($)',
    vehicleValueLabel: 'Estimated Vehicle Value / ACV ($)',
    focusClaimsLabel: 'Active Chart Claim Scenario',
    claimSingular: 'Claim',
    claimsPlural: 'Claims',
    notesLabel: 'Local Planning Notes (No SSN, VIN, or Policy #)',
    notesPlaceholder: 'Optional note (e.g., carrier quote comparison, renewal month)...',
    resetBtn: 'Reset Preset',
  },
  kpis: {
    annualSavings: 'Annual Premium Savings',
    monthlySavingsSuffix: '/mo',
    deductibleJump: 'Extra Deductible Risk',
    breakEvenTime: 'Break-Even Time (1 Claim)',
    noSavingsOrJump: 'No positive break-even',
    withinHorizon: 'Inside horizon',
    beyondHorizon: 'Exceeds horizon',
    monthsUnit: 'mo',
    yearsShort: 'yrs',
    activeClaimNetDelta: 'Horizon Net Outcome',
    higherSaves: 'Higher deductible saves',
    lowerSaves: 'Lower deductible saves',
  },
  diagnostics: {
    cashHeading: 'Emergency Cash Buffer Check',
    cashCovered: 'Cash Buffer Covered',
    cashShortfall: 'Cash Buffer Shortfall',
    cashSurplusDetail: 'Your liquid reserve covers the higher deductible with a surplus of',
    cashShortfallDetail:
      'Your cash reserve falls short of the higher deductible, creating high-APR credit risk of',
    vehicleHeading: 'Vehicle Value & Coverage Check',
    vehicleWarningTitle: 'Review Coverage vs. Vehicle Value',
    vehicleHealthyTitle: 'Healthy Deductible-to-Value Ratio',
    vehicleWarningDetail:
      'The higher deductible or annual physical-damage premium is elevated relative to vehicle ACV. Check whether self-insuring or adjusting coverage makes sense.',
    vehicleHealthyDetail:
      'Your vehicle residual value comfortably exceeds the deductible exposure after an out-of-pocket claim.',
    deductibleRatioLabel: 'Deductible / Vehicle ACV',
    premiumRatioLabel: 'Annual Quote / Vehicle ACV',
    netProtectedLabel: 'Max Value Protected Above Deductible',
  },
  chart: {
    heading: 'Cumulative Out-of-Pocket Trajectory (DeductibleBreakEvenSvg)',
    subtitle:
      'Total cumulative premiums plus out-of-pocket deductibles across the selected horizon.',
    lowLineLabel: 'Lower Deductible',
    highLineLabel: 'Higher Deductible',
    breakEvenLabel: 'Break-Even',
    xAxisLabel: 'Years',
    yAxisLabel: 'Cumulative Cost (USD)',
    yearPrefix: 'Yr',
    claimsActiveTag: 'Active scenario',
    noCrossoverNote: 'Enter a higher deductible with lower premium to plot break-even crossover.',
  },
  matrix: {
    heading: '0, 1 & 2 Covered Claims Net Cost Matrix',
    subtitle:
      'Cumulative premiums plus claim deductibles over the full planning horizon. Positive delta means the higher deductible finishes ahead.',
    colScenario: 'Claim Scenario',
    colLowTotal: 'Lower Deductible Total',
    colHighTotal: 'Higher Deductible Total',
    colNetDelta: 'Net Difference',
    colVerdict: 'Outcome',
    premiumSub: 'Premiums',
    deductibleSub: 'Deductibles',
    activeTag: 'Focused',
    saveWithHigh: 'Higher saves',
    extraCostWithHigh: 'Higher costs more',
  },
  actions: {
    savedLocally: 'Auto-saved in browser',
    exportCsv: 'Export CSV',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    importError: 'Invalid scenario JSON file.',
    importSuccess: 'Scenario imported.',
    copyShareLink: 'Copy Share Link',
    copiedLink: 'Link Copied',
    shareWhatsapp: 'WhatsApp',
    whatsappMessagePrefix: 'US Auto Deductible Break-Even Check:',
    printSummary: 'Print A4 Summary',
    privacyHint: 'Zero uploads · LocalStorage only · Do not enter SSN, VIN, or policy numbers.',
  },
  printHeader: {
    subtitle: 'US Car Insurance Deductible Break-Even Summary Report',
    generatedOn: 'Generated',
    coverageSummary: 'Coverage & Financial Parameters',
    notesHeading: 'Planning Notes',
  },
  editorial: {
    routesHeading: 'Direct Scenario & Route Guides',
    routesIntro:
      'Load pre-configured US deductible comparisons directly into the simulator above:',
    sections: [
      {
        title: 'How to Calculate Your Car Insurance Deductible Break-Even Point (0, 1 & 2 Claims)',
        paragraphs: [
          'Raising a Collision or Comprehensive deductible trades guaranteed annual premium savings for higher out-of-pocket exposure if you file a covered claim. The exact break-even point is simple: divide the deductible increase (High Deductible minus Low Deductible) by the annual premium savings.',
          'For example, stepping from a $500 deductible to a $1,000 deductible adds $500 of out-of-pocket exposure. If your insurer lowers your annual premium by $140, the break-even time is $500 / $140 = 3.57 years (about 43 months). Over a 3-year horizon with 0 claims you pocket $420, while 1 covered claim leaves you $80 behind and 2 claims leave you $580 behind.',
        ],
        subheadings: [
          {
            title: 'Why the 1–5 Year Horizon Matters',
            text: 'Auto insurance rates, vehicle depreciation, and driving patterns change. If break-even takes longer than 4 or 5 years—which often happens with small Comprehensive premium discounts—raising the deductible rarely compensates for a single hail or windshield-related claim.',
          },
          {
            title: 'Reading the 0 / 1 / 2 Claims Matrix',
            text: 'Zero-claim scenarios always favor the higher deductible whenever the premium drops. Testing 1 and 2 claims reveals whether your premium discount is strong enough to absorb real-world fender benders or storm damage without erasing years of savings.',
          },
        ],
      },
      {
        title: 'Emergency Cash Buffer, Vehicle Value, Collision vs. Comprehensive & State Factors',
        paragraphs: [
          'Never raise a deductible above what your liquid emergency fund can pay tomorrow without using a 20%+ APR credit card or high-cost loan. One month of revolving interest on a $1,000 repair bill can wipe out an entire year of premium savings.',
          'For older cars, compare both the deductible and annual physical-damage premium against the vehicle actual cash value (ACV). When a $1,000 deductible exceeds 20% of a $4,800 car value, or annual Collision plus Comprehensive costs exceed 10% of ACV, evaluate whether higher deductibles or dropping physical damage altogether makes more sense (once any auto loan or lease lienholder requirement is satisfied).',
        ],
        subheadings: [
          {
            title: 'Collision vs. Comprehensive Deductibles',
            text: 'Collision covers crashes with vehicles or stationary objects and typically carries larger premium spreads when moving from $500 to $1,000 or $2,000. Comprehensive covers theft, hail, flood, fire, and animal strikes—often offering smaller dollar savings per deductible tier, making a lower Comprehensive deductible easier to justify in storm or deer-heavy states.',
          },
          {
            title: 'Why Quotes Vary by US State',
            text: 'State insurance rules, repair shop labor costs, hail frequency (TX, IL, AZ), coastal storm exposure (FL, NC, GA), and urban traffic density (CA, NY, NJ, MA) all change how much a carrier discounts a higher deductible. Always plug exact numbers from your renewal quote.',
          },
        ],
      },
      {
        title: 'Reading DeductibleBreakEvenSvg, Exporting CSV/JSON & Printing A4 Locally',
        paragraphs: [
          'The DeductibleBreakEvenSvg chart plots cumulative cost (claim deductibles plus cumulative premiums) from Year 0 through your selected horizon. Where the higher-deductible line crosses below the lower-deductible line marks your exact break-even threshold.',
          'Every edit auto-saves in browser localStorage. You can export the complete assumptions and 0/1/2-claim matrix to CSV or JSON, generate a compact #ad=... share link or WhatsApp summary, or print a clean A4 sheet with menus and controls hidden.',
        ],
      },
    ],
    faqHeading: 'Frequently Asked Questions',
    disclaimerTitle: 'Educational Transparency & Privacy Notice',
    disclaimerText:
      '100% client-side US auto insurance deductible break-even simulator comparing low vs. high deductible across Collision or Comprehensive coverage, 0/1/2 covered claim scenarios over a 1–5 year horizon, emergency cash buffer vs. vehicle value context, static SVG trajectory chart (DeductibleBreakEvenSvg), CSV/JSON export, shareable links, and clean A4 printable summary. Educational insurance-cost planning utility only — actual insurer premiums, deductible discounts, claim surcharges, state rating factors, and coverage terms depend on your carrier quote and policy contract; verify exact quotes and deductibles with your insurer or licensed insurance agent. Never enter SSNs, VINs, policy numbers, driver license IDs, real names, exact addresses, bank details/routing numbers, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend or AI API calls.',
  },
};

const ES_DICT: TranslationDictionary = {
  seo: {
    title: 'UsAutoDeductibleCue — Calculadora Break-Even Deducible Seguro de Auto EE. UU.',
    description:
      'Compara deducibles de seguro de auto en EE. UU. ($500 vs $1,000 o $1,000 vs $2,000) en Collision y Comprehensive, 0/1/2 siniestros, horizonte 1–5 años y reserva de efectivo.',
    howToName: 'Cómo calcular el punto de equilibrio del deducible de tu seguro de auto en EE. UU.',
    howToSteps: [
      {
        name: 'Elige cobertura y salto de deducible',
        text: 'Selecciona Collision o Comprehensive, tu estado en EE. UU. y compara un deducible bajo ($500) frente a uno alto ($1,000 o $2,000).',
      },
      {
        name: 'Introduce primas y horizonte de 1 a 5 años',
        text: 'Ingresa las primas anuales o mensuales de cada deducible y elige un horizonte de evaluación de 1 a 5 años.',
      },
      {
        name: 'Verifica liquidez, valor del coche y 0/1/2 siniestros',
        text: 'Comprueba si tu reserva en efectivo cubre el deducible alto y revisa el coste neto con 0, 1 o 2 partes cubiertos.',
      },
    ],
    faqs: [
      {
        q: '¿Conviene subir el deducible del seguro de auto de $500 a $1,000?',
        a: 'Divide el salto de deducible ($500) entre el ahorro anual de prima. Si ahorras $140 al año, el punto de equilibrio es de 3.57 años (42.9 meses) sin siniestros cubiertos, siempre que tengas $1,000 en reserva líquida.',
      },
      {
        q: '¿Qué pasa si doy 1 o 2 partes cubiertos en el horizonte de 1 a 5 años?',
        a: 'Cada siniestro cubierto suma la diferencia de deducible de tu bolsillo. Con un salto de $500 y $140/año de ahorro, en 3 años con 1 parte hay un sobrecoste neto de $80 y con 2 partes de $580 frente al deducible de $500.',
      },
      {
        q: '¿En qué se diferencian los deducibles de Collision y Comprehensive?',
        a: 'Collision cubre choques contra otros vehículos u objetos; Comprehensive cubre granizo, colisiones con fauna, robo, incendio o caída de objetos. Es habitual mantener un deducible más bajo en Comprehensive en zonas de granizo o fauna.',
      },
      {
        q: '¿Cuándo debo comparar el deducible con el valor residual del vehículo?',
        a: 'Si el deducible alto supera el 20% del valor estimado del coche (ACV) o la prima anual supera el 10% de ese valor, conviene revisar si compensa mantener coberturas de daños propios (siempre cumpliendo exigencias de financiación/leasing).',
      },
      {
        q: '¿Se suben mis datos a algún servidor?',
        a: 'No. Todo funciona al 100% en tu navegador con guardado en localStorage, exportación CSV/JSON, enlace compartible e impresión A4. Nunca introduzcas SSN, VIN, números de póliza ni datos bancarios.',
      },
    ],
  },
  nav: {
    simulator: 'Simulador',
    matrix: 'Matriz 0/1/2',
    chart: 'Gráfico Break-Even',
    guide: 'Guía y FAQ',
    printA4: 'Imprimir A4',
  },
  hero: {
    kicker: 'Simulador Break-Even Seguro Auto EE. UU. · 100 % en el Navegador',
    title: '¿Te Conviene Subir el Deducible de tu Seguro de Auto?',
    subtitle:
      'Compara deducibles de $500 vs. $1,000 o $1,000 vs. $2,000 en Collision y Comprehensive, evalúa 0 / 1 / 2 siniestros en 1–5 años y valida tu reserva de efectivo.',
  },
  presets: {
    label: 'Escenarios Rápidos',
    items: {
      '500_to_1000': {
        title: 'Deducible $500 -> $1,000 (Collision)',
        detail: '$140/año ahorro · Horizonte 3 años',
      },
      '1000_to_2000': {
        title: 'Deducible $1,000 -> $2,000 (Collision)',
        detail: '$240/año ahorro · Horizonte 5 años',
      },
      comprehensive_wildlife_hail: {
        title: 'Comprehensive (Granizo / Fauna / Robo)',
        detail: '$500 -> $1,000 · Chequeo de liquidez',
      },
      low_vehicle_value: {
        title: 'Vehículo de Bajo Valor / Caja Ajustada',
        detail: 'Coche $4,800 · Reserva $600',
      },
    },
  },
  controls: {
    heading: 'Parámetros de Póliza y Liquidez',
    coverageLabel: 'Tipo de Cobertura',
    collision: 'Collision (Colisión)',
    comprehensive: 'Comprehensive (Daños / Robo)',
    stateLabel: 'Contexto Estatal (EE. UU.)',
    stateFactors: {
      coastal_storm: 'La exposición a tormentas costeras e inundaciones influye en Comprehensive.',
      hail_corridor: 'El riesgo de granizo y fauna condiciona mucho la prima de Comprehensive.',
      dense_metro: 'Los costes de taller urbanos suelen ampliar la diferencia de prima en Collision.',
      moderate_mixed: 'Frecuencia moderada; aseguradora e historial siguen marcando el descuento.',
    },
    lowDeductibleLabel: 'Deducible Bajo ($)',
    highDeductibleLabel: 'Deducible Alto ($)',
    premiumModeLabel: 'Formato de Prima',
    annualMode: 'Anual ($/año)',
    monthlyMode: 'Mensual ($/mes)',
    lowPremiumLabel: 'Prima Deducible Bajo ($)',
    highPremiumLabel: 'Prima Deducible Alto ($)',
    horizonLabel: 'Horizonte (1–5 Años)',
    yearUnit: 'Año',
    yearsUnit: 'Años',
    cashReserveLabel: 'Reserva de Efectivo Disponible ($)',
    vehicleValueLabel: 'Valor Estimado del Vehículo / ACV ($)',
    focusClaimsLabel: 'Escenario Activo en Gráfico',
    claimSingular: 'Siniestro',
    claimsPlural: 'Siniestros',
    notesLabel: 'Notas Locales (Sin SSN, VIN ni Nº de Póliza)',
    notesPlaceholder: 'Nota opcional (ej. comparación de renovación, aseguradora)...',
    resetBtn: 'Restablecer',
  },
  kpis: {
    annualSavings: 'Ahorro Anual de Prima',
    monthlySavingsSuffix: '/mes',
    deductibleJump: 'Salto de Deducible',
    breakEvenTime: 'Break-Even (1 Parte)',
    noSavingsOrJump: 'Sin equilibrio positivo',
    withinHorizon: 'Dentro del horizonte',
    beyondHorizon: 'Supera el horizonte',
    monthsUnit: 'meses',
    yearsShort: 'años',
    activeClaimNetDelta: 'Resultado Neto Horizonte',
    higherSaves: 'Deducible alto ahorra',
    lowerSaves: 'Deducible bajo ahorra',
  },
  diagnostics: {
    cashHeading: 'Comprobación de Reserva de Efectivo',
    cashCovered: 'Reserva Cubierta',
    cashShortfall: 'Brecha de Liquidez',
    cashSurplusDetail: 'Tu reserva líquida cubre el deducible superior con un margen de',
    cashShortfallDetail:
      'Tu efectivo disponible es inferior al deducible alto; existe riesgo de financiar a TAE alta por',
    vehicleHeading: 'Relación con Valor del Vehículo',
    vehicleWarningTitle: 'Revisar Cobertura frente al Valor',
    vehicleHealthyTitle: 'Relación Deducible / Valor Saludable',
    vehicleWarningDetail:
      'El deducible alto o la prima anual de daños propios es elevada frente al valor estimado del coche. Evalúa si compensa ajustar deducible o cobertura.',
    vehicleHealthyDetail:
      'El valor residual del vehículo supera holgadamente la exposición del deducible ante un siniestro.',
    deductibleRatioLabel: 'Deducible / Valor Vehículo',
    premiumRatioLabel: 'Prima Anual / Valor Vehículo',
    netProtectedLabel: 'Valor Máximo Protegido Tras Deducible',
  },
  chart: {
    heading: 'Trayectoria Acumulada (DeductibleBreakEvenSvg)',
    subtitle:
      'Suma acumulada de primas más deducibles pagados durante el horizonte seleccionado.',
    lowLineLabel: 'Deducible Bajo',
    highLineLabel: 'Deducible Alto',
    breakEvenLabel: 'Break-Even',
    xAxisLabel: 'Años',
    yAxisLabel: 'Coste Acumulado (USD)',
    yearPrefix: 'Año',
    claimsActiveTag: 'Escenario activo',
    noCrossoverNote: 'Introduce un deducible alto con prima menor para trazar el punto de equilibrio.',
  },
  matrix: {
    heading: 'Matriz de Coste Total Neto (0, 1 y 2 Siniestros Cubiertos)',
    subtitle:
      'Primas acumuladas más deducibles de siniestros en el horizonte elegido. Un delta positivo indica ahorro neto con el deducible alto.',
    colScenario: 'Escenario de Siniestros',
    colLowTotal: 'Coste Total Deducible Bajo',
    colHighTotal: 'Coste Total Deducible Alto',
    colNetDelta: 'Diferencia Neta',
    colVerdict: 'Resultado',
    premiumSub: 'Primas',
    deductibleSub: 'Deducibles',
    activeTag: 'Activo',
    saveWithHigh: 'Ahorro con alto',
    extraCostWithHigh: 'Sobrecoste con alto',
  },
  actions: {
    savedLocally: 'Guardado en navegador',
    exportCsv: 'Exportar CSV',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    importError: 'Archivo JSON de escenario no válido.',
    importSuccess: 'Escenario importado.',
    copyShareLink: 'Copiar Enlace',
    copiedLink: 'Enlace Copiado',
    shareWhatsapp: 'WhatsApp',
    whatsappMessagePrefix: 'Simulación Break-Even Seguro Auto EE. UU.:',
    printSummary: 'Imprimir Resumen A4',
    privacyHint: 'Sin servidores · Solo localStorage · No introduzcas SSN, VIN ni nº de póliza.',
  },
  printHeader: {
    subtitle: 'Informe Resumen Break-Even Deducible Seguro de Auto EE. UU.',
    generatedOn: 'Generado el',
    coverageSummary: 'Cobertura y Parámetros Financieros',
    notesHeading: 'Notas de Planificación',
  },
  editorial: {
    routesHeading: 'Accesos Directos por Escenario y Ruta',
    routesIntro: 'Carga comparativas preconfiguradas directamente en el simulador:',
    sections: [
      {
        title: 'Cómo Calcular el Break-Even del Deducible y Leer la Matriz de 0, 1 y 2 Partes (1–5 Años)',
        paragraphs: [
          'Subir el deducible en Collision o Comprehensive intercambia un ahorro garantizado en la prima anual por un mayor desembolso si ocurre un siniestro cubierto. El punto de equilibrio exacto se obtiene dividiendo el incremento de deducible (Deducible Alto menos Deducible Bajo) entre el ahorro anual de prima.',
          'Por ejemplo, pasar de $500 a $1,000 añade $500 de riesgo por siniestro. Si tu aseguradora reduce la prima $140 al año, tardarás $500 / $140 = 3.57 años (42.9 meses) en empatar ante un parte. En un horizonte de 3 años, con 0 siniestros ahorras $420, pero con 1 parte quedas $80 por detrás y con 2 partes $580 por detrás.',
        ],
        subheadings: [
          {
            title: 'Por qué un ahorro modesto exige más años sin partes',
            text: 'Si el descuento por subir el deducible es pequeño ($80–$100/año), necesitarás 5 años o más sin siniestros para compensar un solo parte, superando el horizonte habitual de renovación.',
          },
          {
            title: 'Cómo interpretar la matriz de 0, 1 y 2 reclamaciones',
            text: 'Con 0 siniestros el deducible alto siempre gana mientras reduzca la prima. Contrastar 1 y 2 siniestros muestra cuánta tolerancia real tienes antes de que un golpe o granizada borre los ahorros acumulados.',
          },
        ],
      },
      {
        title: 'Liquidez Disponible frente a Deuda Cara, Valor del Vehículo, Collision vs. Comprehensive y Estados',
        paragraphs: [
          'Antes de subir el deducible, comprueba que tu reserva de efectivo (availableCashReserve) cubre el deducible alto sin recurrir a tarjeta de crédito o financiación de alta TAE. Financiar $500–$1,000 al 24% TAE puede anular el ahorro de la póliza.',
          'Además, evalúa el valor residual del vehículo (estimatedVehicleValue): cuando un deducible de $1,000 representa el 20% o más de un coche de $4,800, o la prima anual supera el 10% del valor, conviene revisar la rentabilidad de mantener daños propios (respetando requisitos si existe préstamo o leasing).',
        ],
        subheadings: [
          {
            title: 'Collision vs. Comprehensive',
            text: 'Collision cubre colisiones contra vehículos u objetos y suele ofrecer descuentos más amplios al subir a $1,000 o $2,000. Comprehensive cubre robo, granizo, inundación, incendio y fauna; sus descuentos suelen ser menores, por lo que muchos conductores mantienen deducibles más bajos en Comprehensive.',
          },
          {
            title: 'Factores Estatales en EE. UU.',
            text: 'Cada estado (CA, TX, FL, NY, OH, etc.) presenta costes de reparación, densidad de tráfico, granizo o tormentas distintas, además de criterios propios de cada aseguradora. Usa siempre cifras reales de tu cotización.',
          },
        ],
      },
      {
        title: 'Cómo Leer DeductibleBreakEvenSvg, Exportar CSV/JSON, Compartir e Imprimir en A4',
        paragraphs: [
          'El gráfico DeductibleBreakEvenSvg muestra la trayectoria acumulada de coste (deducibles de siniestros + primas acumuladas) entre el Año 0 y tu horizonte de 1 a 5 años. El cruce de líneas señala el punto exacto de equilibrio.',
          'Todos los datos se guardan automáticamente en localStorage. Puedes descargar CSV o JSON, copiar un enlace compartible (#ad=...) o enviarlo por WhatsApp, e imprimir una hoja A4 limpia sin menús.',
        ],
      },
    ],
    faqHeading: 'Preguntas Frecuentes',
    disclaimerTitle: 'Aviso Educativo y Privacidad Local',
    disclaimerText:
      '100% client-side US auto insurance deductible break-even simulator comparing low vs. high deductible across Collision or Comprehensive coverage, 0/1/2 covered claim scenarios over a 1–5 year horizon, emergency cash buffer vs. vehicle value context, static SVG trajectory chart (DeductibleBreakEvenSvg), CSV/JSON export, shareable links, and clean A4 printable summary. Educational insurance-cost planning utility only — actual insurer premiums, deductible discounts, claim surcharges, state rating factors, and coverage terms depend on your carrier quote and policy contract; verify exact quotes and deductibles with your insurer or licensed insurance agent. Never enter SSNs, VINs, policy numbers, driver license IDs, real names, exact addresses, bank details/routing numbers, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend or AI API calls.',
  },
};

interface CompactLangOverride {
  seoTitle: string;
  seoDesc: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  nav: TranslationDictionary['nav'];
  presetsLabel: string;
  controlsHeading: string;
  coverageLabel: string;
  collision: string;
  comprehensive: string;
  stateLabel: string;
  lowDeductibleLabel: string;
  highDeductibleLabel: string;
  premiumModeLabel: string;
  annualMode: string;
  monthlyMode: string;
  lowPremiumLabel: string;
  highPremiumLabel: string;
  horizonLabel: string;
  yearUnit: string;
  yearsUnit: string;
  cashReserveLabel: string;
  vehicleValueLabel: string;
  focusClaimsLabel: string;
  claimSingular: string;
  claimsPlural: string;
  notesLabel: string;
  resetBtn: string;
  annualSavings: string;
  deductibleJump: string;
  breakEvenTime: string;
  activeClaimNetDelta: string;
  cashHeading: string;
  cashCovered: string;
  cashShortfall: string;
  vehicleHeading: string;
  chartHeading: string;
  matrixHeading: string;
  exportCsv: string;
  exportJson: string;
  importJson: string;
  copyShareLink: string;
  copiedLink: string;
  printSummary: string;
  faqHeading: string;
}

function buildLocalizedDict(o: CompactLangOverride): TranslationDictionary {
  return {
    ...EN_DICT,
    seo: {
      ...EN_DICT.seo,
      title: o.seoTitle,
      description: o.seoDesc,
    },
    nav: o.nav,
    hero: {
      kicker: o.heroKicker,
      title: o.heroTitle,
      subtitle: o.heroSubtitle,
    },
    presets: {
      ...EN_DICT.presets,
      label: o.presetsLabel,
    },
    controls: {
      ...EN_DICT.controls,
      heading: o.controlsHeading,
      coverageLabel: o.coverageLabel,
      collision: o.collision,
      comprehensive: o.comprehensive,
      stateLabel: o.stateLabel,
      lowDeductibleLabel: o.lowDeductibleLabel,
      highDeductibleLabel: o.highDeductibleLabel,
      premiumModeLabel: o.premiumModeLabel,
      annualMode: o.annualMode,
      monthlyMode: o.monthlyMode,
      lowPremiumLabel: o.lowPremiumLabel,
      highPremiumLabel: o.highPremiumLabel,
      horizonLabel: o.horizonLabel,
      yearUnit: o.yearUnit,
      yearsUnit: o.yearsUnit,
      cashReserveLabel: o.cashReserveLabel,
      vehicleValueLabel: o.vehicleValueLabel,
      focusClaimsLabel: o.focusClaimsLabel,
      claimSingular: o.claimSingular,
      claimsPlural: o.claimsPlural,
      notesLabel: o.notesLabel,
      resetBtn: o.resetBtn,
    },
    kpis: {
      ...EN_DICT.kpis,
      annualSavings: o.annualSavings,
      deductibleJump: o.deductibleJump,
      breakEvenTime: o.breakEvenTime,
      activeClaimNetDelta: o.activeClaimNetDelta,
    },
    diagnostics: {
      ...EN_DICT.diagnostics,
      cashHeading: o.cashHeading,
      cashCovered: o.cashCovered,
      cashShortfall: o.cashShortfall,
      vehicleHeading: o.vehicleHeading,
    },
    chart: {
      ...EN_DICT.chart,
      heading: o.chartHeading,
      lowLineLabel: o.lowDeductibleLabel.replace(' ($)', ''),
      highLineLabel: o.highDeductibleLabel.replace(' ($)', ''),
    },
    matrix: {
      ...EN_DICT.matrix,
      heading: o.matrixHeading,
    },
    actions: {
      ...EN_DICT.actions,
      exportCsv: o.exportCsv,
      exportJson: o.exportJson,
      importJson: o.importJson,
      copyShareLink: o.copyShareLink,
      copiedLink: o.copiedLink,
      printSummary: o.printSummary,
    },
    editorial: {
      ...EN_DICT.editorial,
      faqHeading: o.faqHeading,
    },
  };
}

export const TRANSLATIONS: Record<LangCode, TranslationDictionary> = {
  en: EN_DICT,
  es: ES_DICT,
  fr: buildLocalizedDict({
    seoTitle: 'UsAutoDeductibleCue — Calculateur Seuil de Rentabilité Franchise Auto US',
    seoDesc:
      'Comparez les franchises auto US ($500 vs $1 000 ou $1 000 vs $2 000) en Collision et Comprehensive, 0/1/2 sinistres sur 1 à 5 ans et réserve de trésorerie.',
    heroKicker: 'Simulateur Franchise Auto US · 100 % Local dans le Navigateur',
    heroTitle: 'Faut-il Augmenter Votre Franchise Assurance Auto ?',
    heroSubtitle:
      'Comparez $500 vs $1 000 ou $1 000 vs $2 000 en Collision et Comprehensive sur 1 à 5 ans avec 0, 1 ou 2 sinistres.',
    nav: {
      simulator: 'Simulateur',
      matrix: 'Matrice 0/1/2',
      chart: 'Graphique',
      guide: 'Guide & FAQ',
      printA4: 'Imprimer A4',
    },
    presetsLabel: 'Scénarios Rapides',
    controlsHeading: 'Paramètres de Police et Trésorerie',
    coverageLabel: 'Type de Garantie',
    collision: 'Collision',
    comprehensive: 'Comprehensive',
    stateLabel: 'État US',
    lowDeductibleLabel: 'Franchise Basse ($)',
    highDeductibleLabel: 'Franchise Haute ($)',
    premiumModeLabel: 'Saisie des Primes',
    annualMode: 'Annuel ($/an)',
    monthlyMode: 'Mensuel ($/mois)',
    lowPremiumLabel: 'Prime Franchise Basse ($)',
    highPremiumLabel: 'Prime Franchise Haute ($)',
    horizonLabel: 'Horizon (1–5 Ans)',
    yearUnit: 'An',
    yearsUnit: 'Ans',
    cashReserveLabel: 'Réserve de Trésorerie ($)',
    vehicleValueLabel: 'Valeur Estimée du Véhicule ($)',
    focusClaimsLabel: 'Scénario Actif (Sinistres)',
    claimSingular: 'Sinistre',
    claimsPlural: 'Sinistres',
    notesLabel: 'Notes Locales (Sans SSN, VIN ou Nº de Police)',
    resetBtn: 'Réinitialiser',
    annualSavings: 'Économie Annuelle de Prime',
    deductibleJump: 'Écart de Franchise',
    breakEvenTime: 'Seuil de Rentabilité (1 Sinistre)',
    activeClaimNetDelta: 'Résultat Net sur Horizon',
    cashHeading: 'Vérification Réserve de Trésorerie',
    cashCovered: 'Trésorerie Couverte',
    cashShortfall: 'Déficit de Trésorerie',
    vehicleHeading: 'Ratio Valeur du Véhicule',
    chartHeading: 'Trajectoire Cumulée (DeductibleBreakEvenSvg)',
    matrixHeading: 'Matrice Coût Net Total (0, 1 et 2 Sinistres)',
    exportCsv: 'Exporter CSV',
    exportJson: 'Exporter JSON',
    importJson: 'Importer JSON',
    copyShareLink: 'Copier le Lien',
    copiedLink: 'Lien Copié',
    printSummary: 'Imprimer A4',
    faqHeading: 'Questions Fréquentes',
  }),
  de: buildLocalizedDict({
    seoTitle: 'UsAutoDeductibleCue — US-Kfz-Selbstbeteiligung Break-Even-Rechner',
    seoDesc:
      'Vergleichen Sie US-Kfz-Selbstbeteiligungen ($500 vs. $1.000 oder $1.000 vs. $2.000) für Collision & Comprehensive, 0/1/2 Schäden über 1–5 Jahre und Barreserve.',
    heroKicker: 'US-Kfz-Selbstbeteiligung Simulator · 100 % Lokal im Browser',
    heroTitle: 'Lohnt sich eine Höhere Kfz-Selbstbeteiligung?',
    heroSubtitle:
      'Vergleichen Sie $500 vs. $1.000 oder $1.000 vs. $2.000 für Collision und Comprehensive bei 0, 1 oder 2 Schäden über 1–5 Jahre.',
    nav: {
      simulator: 'Simulator',
      matrix: 'Schadenmatrix',
      chart: 'Verlauf',
      guide: 'Leitfaden',
      printA4: 'A4 Drucken',
    },
    presetsLabel: 'Schnell-Szenarien',
    controlsHeading: 'Tarif- und Liquiditätsannahmen',
    coverageLabel: 'Deckungsart',
    collision: 'Collision',
    comprehensive: 'Comprehensive',
    stateLabel: 'US-Bundesstaat',
    lowDeductibleLabel: 'Niedrige Selbstbeteiligung ($)',
    highDeductibleLabel: 'Hohe Selbstbeteiligung ($)',
    premiumModeLabel: 'Prämienmodus',
    annualMode: 'Jährlich ($/Jahr)',
    monthlyMode: 'Monatlich ($/Monat)',
    lowPremiumLabel: 'Prämie Niedrige SB ($)',
    highPremiumLabel: 'Prämie Hohe SB ($)',
    horizonLabel: 'Zeitraum (1–5 Jahre)',
    yearUnit: 'Jahr',
    yearsUnit: 'Jahre',
    cashReserveLabel: 'Verfügbare Barreserve ($)',
    vehicleValueLabel: 'Geschätzter Fahrzeugwert ($)',
    focusClaimsLabel: 'Aktives Schadenszenario',
    claimSingular: 'Schaden',
    claimsPlural: 'Schäden',
    notesLabel: 'Lokale Notizen (Keine SSN, VIN oder Policen-Nr.)',
    resetBtn: 'Zurücksetzen',
    annualSavings: 'Jährliche Prämienersparnis',
    deductibleJump: 'Mehr-Selbstbeteiligung',
    breakEvenTime: 'Break-Even-Zeit (1 Schaden)',
    activeClaimNetDelta: 'Netto-Ergebnis im Zeitraum',
    cashHeading: 'Liquiditäts-Check',
    cashCovered: 'Barreserve Ausreichend',
    cashShortfall: 'Liquiditätslücke',
    vehicleHeading: 'Fahrzeugwert-Verhältnis',
    chartHeading: 'Kumulierte Kostenkurve (DeductibleBreakEvenSvg)',
    matrixHeading: 'Nettokosten-Matrix (0, 1 & 2 Schäden)',
    exportCsv: 'CSV Exportieren',
    exportJson: 'JSON Exportieren',
    importJson: 'JSON Importieren',
    copyShareLink: 'Link Kopieren',
    copiedLink: 'Kopiert',
    printSummary: 'A4 Drucken',
    faqHeading: 'Häufige Fragen',
  }),
  pt: buildLocalizedDict({
    seoTitle: 'UsAutoDeductibleCue — Calculadora Break-Even Franquia Seguro Auto EUA',
    seoDesc:
      'Compare franquias de seguro auto nos EUA ($500 vs $1.000 ou $1.000 vs $2.000) em Collision e Comprehensive, 0/1/2 sinistros, 1–5 anos e reserva em dinheiro.',
    heroKicker: 'Simulador de Franquia Auto EUA · 100 % no Navegador',
    heroTitle: 'Vale a Pena Aumentar a Franquia do Seguro Auto?',
    heroSubtitle:
      'Compare $500 vs. $1.000 ou $1.000 vs. $2.000 em Collision e Comprehensive com 0, 1 ou 2 sinistros em 1–5 anos.',
    nav: {
      simulator: 'Simulador',
      matrix: 'Matriz 0/1/2',
      chart: 'Gráfico',
      guide: 'Guia & FAQ',
      printA4: 'Imprimir A4',
    },
    presetsLabel: 'Cenários Rápidos',
    controlsHeading: 'Parâmetros da Apólice e Caixa',
    coverageLabel: 'Tipo de Cobertura',
    collision: 'Collision',
    comprehensive: 'Comprehensive',
    stateLabel: 'Estado dos EUA',
    lowDeductibleLabel: 'Franquia Baixa ($)',
    highDeductibleLabel: 'Franquia Alta ($)',
    premiumModeLabel: 'Modo de Prêmio',
    annualMode: 'Anual ($/ano)',
    monthlyMode: 'Mensal ($/mês)',
    lowPremiumLabel: 'Prêmio Franquia Baixa ($)',
    highPremiumLabel: 'Prêmio Franquia Alta ($)',
    horizonLabel: 'Horizonte (1–5 Anos)',
    yearUnit: 'Ano',
    yearsUnit: 'Anos',
    cashReserveLabel: 'Reserva de Emergência ($)',
    vehicleValueLabel: 'Valor Estimado do Veículo ($)',
    focusClaimsLabel: 'Cenário Ativo no Gráfico',
    claimSingular: 'Sinistro',
    claimsPlural: 'Sinistros',
    notesLabel: 'Notas Locais (Sem SSN, VIN ou Apólice)',
    resetBtn: 'Redefinir',
    annualSavings: 'Economia Anual de Prêmio',
    deductibleJump: 'Aumento de Franquia',
    breakEvenTime: 'Break-Even (1 Sinistro)',
    activeClaimNetDelta: 'Resultado Líquido no Horizonte',
    cashHeading: 'Verificação de Reserva de Caixa',
    cashCovered: 'Reserva Coberta',
    cashShortfall: 'Déficit de Caixa',
    vehicleHeading: 'Relação com Valor do Veículo',
    chartHeading: 'Trajetória Acumulada (DeductibleBreakEvenSvg)',
    matrixHeading: 'Matriz de Custo Líquido (0, 1 e 2 Sinistros)',
    exportCsv: 'Exportar CSV',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    copyShareLink: 'Copiar Link',
    copiedLink: 'Link Copiado',
    printSummary: 'Imprimir A4',
    faqHeading: 'Perguntas Frequentes',
  }),
  ar: buildLocalizedDict({
    seoTitle: 'UsAutoDeductibleCue — حاسبة نقطة التعادل للخصم التأميني للسيارات في أمريكا',
    seoDesc:
      'قارن خصومات تأمين السيارات الأمريكية (500 مقابل 1000 أو 1000 مقابل 2000 دولار) لتغطية Collision وComprehensive عبر 0 و1 و2 مطالبات وأفق 1–5 سنوات.',
    heroKicker: 'محاكي نقطة التعادل لتأمين السيارات في أمريكا · يعمل محلياً بالكامل',
    heroTitle: 'هل يستحق رفع نسبة التحمل في تأمين سيارتك؟',
    heroSubtitle:
      'قارن 500 مقابل 1000 أو 1000 مقابل 2000 دولار في Collision وComprehensive عبر 0 أو 1 أو 2 مطالبات خلال 1–5 سنوات وتحقق من الاحتياطي النقدي.',
    nav: {
      simulator: 'المحاكي',
      matrix: 'مصفوفة المطالبات',
      chart: 'الرسم البياني',
      guide: 'الدليل والأسئلة',
      printA4: 'طباعة A4',
    },
    presetsLabel: 'سيناريوهات سريعة',
    controlsHeading: 'بيانات البوليصة والسيولة',
    coverageLabel: 'نوع التغطية',
    collision: 'Collision',
    comprehensive: 'Comprehensive',
    stateLabel: 'الولاية الأمريكية',
    lowDeductibleLabel: 'التحمل المنخفض ($)',
    highDeductibleLabel: 'التحمل المرتفع ($)',
    premiumModeLabel: 'إدخال القسط',
    annualMode: 'سنوي ($/سنة)',
    monthlyMode: 'شهري ($/شهر)',
    lowPremiumLabel: 'قسط التحمل المنخفض ($)',
    highPremiumLabel: 'قسط التحمل المرتفع ($)',
    horizonLabel: 'الأفق الزمني (1–5 سنوات)',
    yearUnit: 'سنة',
    yearsUnit: 'سنوات',
    cashReserveLabel: 'الاحتياطي النقدي المتاح ($)',
    vehicleValueLabel: 'القيمة التقديرية للمركبة ($)',
    focusClaimsLabel: 'سيناريو المطالبات النشط',
    claimSingular: 'مطالبة',
    claimsPlural: 'مطالبات',
    notesLabel: 'ملاحظات محلية (بدون SSN أو VIN أو رقم بوليصة)',
    resetBtn: 'إعادة ضبط',
    annualSavings: 'الوفورات السنوية في القسط',
    deductibleJump: 'زيادة التحمل',
    breakEvenTime: 'نقطة التعادل (مطالبة واحدة)',
    activeClaimNetDelta: 'صافي النتيجة خلال الأفق',
    cashHeading: 'فحص الاحتياطي النقدي',
    cashCovered: 'الاحتياطي كافٍ',
    cashShortfall: 'عجز في السيولة',
    vehicleHeading: 'نسبة التحمل إلى قيمة المركبة',
    chartHeading: 'المسار التراكمي للتكلفة (DeductibleBreakEvenSvg)',
    matrixHeading: 'مصفوفة صافي التكلفة (0 و1 و2 مطالبات)',
    exportCsv: 'تصدير CSV',
    exportJson: 'تصدير JSON',
    importJson: 'استيراد JSON',
    copyShareLink: 'نسخ الرابط',
    copiedLink: 'تم النسخ',
    printSummary: 'طباعة A4',
    faqHeading: 'الأسئلة الشائعة',
  }),
  hi: buildLocalizedDict({
    seoTitle: 'UsAutoDeductibleCue — यूएस ऑटो इंश्योरेंस डिडक्टिबल ब्रेक-ईवन कैलकुलेटर',
    seoDesc:
      'Collision और Comprehensive कवरेज, 0/1/2 क्लेम, 1–5 वर्ष के क्षितिज और नकद बफर जांच के साथ $500 बनाम $1,000 या $1,000 बनाम $2,000 डिडक्टिबल की तुलना करें।',
    heroKicker: 'यूएस ऑटो डिडक्टिबल ब्रेक-ईवन सिम्युलेटर · 100% ब्राउज़र में',
    heroTitle: 'क्या कार बीमा डिडक्टिबल बढ़ाना फायदेमंद है?',
    heroSubtitle:
      '1–5 वर्षों में 0, 1 या 2 क्लेम के साथ Collision और Comprehensive में $500 बनाम $1,000 या $2,000 की तुलना करें।',
    nav: {
      simulator: 'सिम्युलेटर',
      matrix: 'क्लेम मैट्रिक्स',
      chart: 'ब्रेक-ईवन चार्ट',
      guide: 'गाइड और FAQ',
      printA4: 'A4 प्रिंट',
    },
    presetsLabel: 'त्वरित परिदृश्य',
    controlsHeading: 'पॉलिसी और नकद विवरण',
    coverageLabel: 'कवरेज प्रकार',
    collision: 'Collision',
    comprehensive: 'Comprehensive',
    stateLabel: 'यूएस राज्य',
    lowDeductibleLabel: 'कम डिडक्टिबल ($)',
    highDeductibleLabel: 'उच्च डिडक्टिबल ($)',
    premiumModeLabel: 'प्रीमियम मोड',
    annualMode: 'वार्षिक ($/वर्ष)',
    monthlyMode: 'मासिक ($/माह)',
    lowPremiumLabel: 'कम डिडक्टिबल प्रीमियम ($)',
    highPremiumLabel: 'उच्च डिडक्टिबल प्रीमियम ($)',
    horizonLabel: 'अवधि (1–5 वर्ष)',
    yearUnit: 'वर्ष',
    yearsUnit: 'वर्ष',
    cashReserveLabel: 'उपलब्ध आपातकालीन नकद ($)',
    vehicleValueLabel: 'अनुमानित वाहन मूल्य ($)',
    focusClaimsLabel: 'सक्रिय चार्ट क्लेम परिदृश्य',
    claimSingular: 'क्लेम',
    claimsPlural: 'क्लेम',
    notesLabel: 'स्थानीय नोट्स (SSN, VIN या पॉलिसी # न डालें)',
    resetBtn: 'रीसेट करें',
    annualSavings: 'वार्षिक प्रीमियम बचत',
    deductibleJump: 'अतिरिक्त डिडक्टिबल जोखिम',
    breakEvenTime: 'ब्रेक-ईवन समय (1 क्लेम)',
    activeClaimNetDelta: 'अवधि शुद्ध परिणाम',
    cashHeading: 'आपातकालीन नकद बफर जांच',
    cashCovered: 'नकद बफर पर्याप्त',
    cashShortfall: 'नकद कमी',
    vehicleHeading: 'वाहन मूल्य अनुपात जांच',
    chartHeading: 'संचयी लागत वक्र (DeductibleBreakEvenSvg)',
    matrixHeading: 'शुद्ध लागत मैट्रिक्स (0, 1 और 2 क्लेम)',
    exportCsv: 'CSV निर्यात',
    exportJson: 'JSON निर्यात',
    importJson: 'JSON आयात',
    copyShareLink: 'लिंक कॉपी करें',
    copiedLink: 'कॉपी हो गया',
    printSummary: 'A4 प्रिंट करें',
    faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
  }),
  ru: buildLocalizedDict({
    seoTitle: 'UsAutoDeductibleCue — Калькулятор безубыточности франшизы автострахования США',
    seoDesc:
      'Сравните франшизы автострахования США ($500 против $1,000 или $1,000 против $2,000) для Collision и Comprehensive, 0/1/2 страховых случаев и горизонта 1–5 лет.',
    heroKicker: 'Симулятор франшизы авто США · 100% локально в браузере',
    heroTitle: 'Стоит ли повышать франшизу автостраховки?',
    heroSubtitle:
      'Сравните $500 и $1,000 или $1,000 и $2,000 по Collision и Comprehensive при 0, 1 или 2 убытках за 1–5 лет.',
    nav: {
      simulator: 'Симулятор',
      matrix: 'Матрица 0/1/2',
      chart: 'График',
      guide: 'Гид и FAQ',
      printA4: 'Печать A4',
    },
    presetsLabel: 'Быстрые сценарии',
    controlsHeading: 'Параметры полиса и резерва',
    coverageLabel: 'Тип покрытия',
    collision: 'Collision',
    comprehensive: 'Comprehensive',
    stateLabel: 'Штат США',
    lowDeductibleLabel: 'Низкая франшиза ($)',
    highDeductibleLabel: 'Высокая франшиза ($)',
    premiumModeLabel: 'Ввод премии',
    annualMode: 'В год ($/год)',
    monthlyMode: 'В месяц ($/мес)',
    lowPremiumLabel: 'Премия низкой франшизы ($)',
    highPremiumLabel: 'Премия высокой франшизы ($)',
    horizonLabel: 'Горизонт (1–5 лет)',
    yearUnit: 'Год',
    yearsUnit: 'Лет',
    cashReserveLabel: 'Доступный денежный резерв ($)',
    vehicleValueLabel: 'Оценочная стоимость авто ($)',
    focusClaimsLabel: 'Активный сценарий убытков',
    claimSingular: 'Случай',
    claimsPlural: 'Случая',
    notesLabel: 'Локальные заметки (без SSN, VIN и № полиса)',
    resetBtn: 'Сбросить',
    annualSavings: 'Годовая экономия на премии',
    deductibleJump: 'Рост франшизы',
    breakEvenTime: 'Точка безубыточности (1 убыток)',
    activeClaimNetDelta: 'Чистый итог за период',
    cashHeading: 'Проверка денежного резерва',
    cashCovered: 'Резерв достаточен',
    cashShortfall: 'Дефицит резерва',
    vehicleHeading: 'Соотношение со стоимостью авто',
    chartHeading: 'Накопленная стоимость (DeductibleBreakEvenSvg)',
    matrixHeading: 'Матрица чистых затрат (0, 1 и 2 убытка)',
    exportCsv: 'Экспорт CSV',
    exportJson: 'Экспорт JSON',
    importJson: 'Импорт JSON',
    copyShareLink: 'Копировать ссылку',
    copiedLink: 'Скопировано',
    printSummary: 'Печать A4',
    faqHeading: 'Частые вопросы',
  }),
  zh: buildLocalizedDict({
    seoTitle: 'UsAutoDeductibleCue — 美国汽车保险免赔额盈亏平衡计算器',
    seoDesc:
      '对比美国车险免赔额（$500 vs $1,000 或 $1,000 vs $2,000），涵盖 Collision 与 Comprehensive、0/1/2 次理赔、1–5 年周期及现金缓冲检查。',
    heroKicker: '美国车险免赔额盈亏平衡模拟器 · 100% 浏览器本地运行',
    heroTitle: '提高汽车保险免赔额是否划算？',
    heroSubtitle:
      '对比 Collision 与 Comprehensive 下 $500 与 $1,000 或 $1,000 与 $2,000 免赔额在 1–5 年内 0/1/2 次理赔的净成本。',
    nav: {
      simulator: '模拟器',
      matrix: '理赔矩阵',
      chart: '平衡图表',
      guide: '指南与问答',
      printA4: '打印 A4',
    },
    presetsLabel: '快速场景',
    controlsHeading: '保单与财务参数',
    coverageLabel: '险种类型',
    collision: 'Collision（碰撞险）',
    comprehensive: 'Comprehensive（综合险）',
    stateLabel: '美国州份',
    lowDeductibleLabel: '低免赔额 ($)',
    highDeductibleLabel: '高免赔额 ($)',
    premiumModeLabel: '保费输入方式',
    annualMode: '年缴 ($/年)',
    monthlyMode: '月缴 ($/月)',
    lowPremiumLabel: '低免赔额保费 ($)',
    highPremiumLabel: '高免赔额保费 ($)',
    horizonLabel: '评估周期 (1–5 年)',
    yearUnit: '年',
    yearsUnit: '年',
    cashReserveLabel: '可用应急现金储备 ($)',
    vehicleValueLabel: '车辆估值 / ACV ($)',
    focusClaimsLabel: '图表理赔次数情景',
    claimSingular: '次理赔',
    claimsPlural: '次理赔',
    notesLabel: '本地备注（勿填 SSN、VIN 或保单号）',
    resetBtn: '重置预设',
    annualSavings: '年度保费节省',
    deductibleJump: '免赔额增量风险',
    breakEvenTime: '盈亏平衡时间（1次理赔）',
    activeClaimNetDelta: '周期净差额',
    cashHeading: '应急现金缓冲检查',
    cashCovered: '现金储备充足',
    cashShortfall: '现金储备不足',
    vehicleHeading: '免赔额与车值比检查',
    chartHeading: '累计支出轨迹图 (DeductibleBreakEvenSvg)',
    matrixHeading: '0 / 1 / 2 次理赔净成本矩阵',
    exportCsv: '导出 CSV',
    exportJson: '导出 JSON',
    importJson: '导入 JSON',
    copyShareLink: '复制分享链接',
    copiedLink: '已复制',
    printSummary: '打印 A4 摘要',
    faqHeading: '常见问题',
  }),
  ja: buildLocalizedDict({
    seoTitle: 'UsAutoDeductibleCue — 米国自動車保険 免責金額 損益分岐シミュレーター',
    seoDesc:
      '米国の自動車保険の免責金額（$500 vs $1,000、$1,000 vs $2,000）を Collision と Comprehensive、0/1/2 回請求、1〜5年期間、現金準備額で比較します。',
    heroKicker: '米国自動車保険 免責金額シミュレーター · ブラウザ完結型',
    heroTitle: '自動車保険の免責金額を引き上げるべきですか？',
    heroSubtitle:
      'Collision と Comprehensive の $500 vs $1,000 や $1,000 vs $2,000 を 1〜5年間・請求 0/1/2 回で比較し、緊急資金を確認できます。',
    nav: {
      simulator: 'シミュレーター',
      matrix: '請求マトリクス',
      chart: '推移チャート',
      guide: 'ガイド・FAQ',
      printA4: 'A4印刷',
    },
    presetsLabel: 'クイックシナリオ',
    controlsHeading: '保険条件・資金設定',
    coverageLabel: '補償タイプ',
    collision: 'Collision（衝突）',
    comprehensive: 'Comprehensive（車両損害）',
    stateLabel: '米国州コンテキスト',
    lowDeductibleLabel: '低い免責金額 ($)',
    highDeductibleLabel: '高い免責金額 ($)',
    premiumModeLabel: '保険料入力形式',
    annualMode: '年額 ($/年)',
    monthlyMode: '月額 ($/月)',
    lowPremiumLabel: '低免責の保険料 ($)',
    highPremiumLabel: '高免責の保険料 ($)',
    horizonLabel: '評価期間 (1〜5年)',
    yearUnit: '年',
    yearsUnit: '年',
    cashReserveLabel: '緊急現金準備額 ($)',
    vehicleValueLabel: '推定車両価値 / ACV ($)',
    focusClaimsLabel: 'チャート表示の請求回数',
    claimSingular: '回請求',
    claimsPlural: '回請求',
    notesLabel: 'ローカルメモ（SSN・VIN・証券番号は入力不可）',
    resetBtn: 'リセット',
    annualSavings: '年間保険料の節約額',
    deductibleJump: '免責増加額',
    breakEvenTime: '損益分岐点（1回請求）',
    activeClaimNetDelta: '期間内の純差額',
    cashHeading: '緊急現金バッファ確認',
    cashCovered: '現金準備あり',
    cashShortfall: '現金不足',
    vehicleHeading: '車両価値との比率チェック',
    chartHeading: '累積コスト推移 (DeductibleBreakEvenSvg)',
    matrixHeading: '0・1・2回請求の純コスト比較表',
    exportCsv: 'CSV出力',
    exportJson: 'JSON出力',
    importJson: 'JSON読込',
    copyShareLink: '共有リンクをコピー',
    copiedLink: 'コピー完了',
    printSummary: 'A4サマリー印刷',
    faqHeading: 'よくある質問',
  }),
};

export function formatCurrency(amount: number, lang: LangCode = 'en'): string {
  const localeMap: Record<LangCode, string> = {
    en: 'en-US',
    es: 'es-US',
    fr: 'fr-FR',
    de: 'de-DE',
    pt: 'pt-BR',
    ar: 'ar-EG',
    hi: 'hi-IN',
    ru: 'ru-RU',
    zh: 'zh-CN',
    ja: 'ja-JP',
  };
  try {
    return new Intl.NumberFormat(localeMap[lang], {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(Math.round(amount));
  } catch {
    return `$${Math.round(amount).toLocaleString('en-US')}`;
  }
}

export function formatSignedCurrency(amount: number, lang: LangCode = 'en'): string {
  const rounded = Math.round(amount);
  const absFormatted = formatCurrency(Math.abs(rounded), lang);
  if (rounded > 0) return `+${absFormatted}`;
  if (rounded < 0) return `-${absFormatted}`;
  return absFormatted;
}
