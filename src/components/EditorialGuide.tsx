import React from 'react';
import {ChevronDown} from 'lucide-react';
import type {TranslationDictionary} from '../i18n/translations';
import type {RouteId, ScenarioId} from '../utils/autoDeductibleEngine';

interface EditorialGuideProps {
  t: TranslationDictionary;
  activeScenario: ScenarioId | null;
  onSelectRoute: (routeId: RouteId) => void;
  onSelectScenario: (scenarioId: ScenarioId) => void;
}

const PROGRAMMATIC_LINKS: {
  hash: string;
  label: string;
  type: 'route' | 'scenario';
  id: RouteId | ScenarioId;
}[] = [
  {
    hash: '#route=car-insurance-deductible-break-even-calculator',
    label: '#route=car-insurance-deductible-break-even-calculator',
    type: 'route',
    id: 'car-insurance-deductible-break-even-calculator',
  },
  {
    hash: '#route=500-vs-1000-car-insurance-deductible-calculator',
    label: '#route=500-vs-1000-car-insurance-deductible-calculator',
    type: 'route',
    id: '500-vs-1000-car-insurance-deductible-calculator',
  },
  {
    hash: '#route=1000-vs-2000-deductible',
    label: '#route=1000-vs-2000-deductible',
    type: 'route',
    id: '1000-vs-2000-deductible',
  },
  {
    hash: '#route=collision-vs-comprehensive-deductible-calculator',
    label: '#route=collision-vs-comprehensive-deductible-calculator',
    type: 'route',
    id: 'collision-vs-comprehensive-deductible-calculator',
  },
  {
    hash: '#scenario=500_to_1000',
    label: '#scenario=500_to_1000',
    type: 'scenario',
    id: '500_to_1000',
  },
  {
    hash: '#scenario=1000_to_2000',
    label: '#scenario=1000_to_2000',
    type: 'scenario',
    id: '1000_to_2000',
  },
  {
    hash: '#scenario=comprehensive_wildlife_hail',
    label: '#scenario=comprehensive_wildlife_hail',
    type: 'scenario',
    id: 'comprehensive_wildlife_hail',
  },
  {
    hash: '#scenario=low_vehicle_value',
    label: '#scenario=low_vehicle_value',
    type: 'scenario',
    id: 'low_vehicle_value',
  },
];

export const EditorialGuide: React.FC<EditorialGuideProps> = ({
  t,
  onSelectRoute,
  onSelectScenario,
}) => {
  return (
    <section
      id="editorial-guide"
      className="no-print mt-12 border-t border-slate-200 pt-10 space-y-10"
    >
      {/* Programmatic Route & Scenario Index */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          {t.editorial.routesHeading}
        </h2>
        <p className="text-sm text-slate-600 mt-1 mb-4">{t.editorial.routesIntro}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs font-mono">
          {PROGRAMMATIC_LINKS.map((item) => (
            <a
              key={item.hash}
              href={item.hash}
              onClick={(e) => {
                e.preventDefault();
                if (item.type === 'route') {
                  onSelectRoute(item.id as RouteId);
                } else {
                  onSelectScenario(item.id as ScenarioId);
                }
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/70 text-blue-800 hover:border-blue-300 hover:bg-blue-50/60 transition-colors truncate"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Editorial Guides */}
      <div className="grid grid-cols-1 gap-8">
        {t.editorial.sections.map((section, idx) => (
          <article
            key={idx}
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7"
          >
            <h2 className="text-xl font-semibold text-slate-900 mb-3">
              {section.title}
            </h2>
            <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-slate-700 max-w-4xl">
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>
            {section.subheadings && section.subheadings.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-5 border-t border-slate-100">
                {section.subheadings.map((sub, sIdx) => (
                  <div key={sIdx}>
                    <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                      {sub.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">{sub.text}</p>
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Interactive FAQ Accordion */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">
          {t.editorial.faqHeading}
        </h2>
        <div className="divide-y divide-slate-200">
          {t.seo.faqs.map((faq, idx) => (
            <details key={idx} className="group py-3.5" open={idx === 0}>
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-medium text-sm sm:text-base text-slate-900 hover:text-blue-800">
                <span>{faq.q}</span>
                <ChevronDown
                  className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 pr-6">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>

      {/* Transparent Educational & Zero-PII Disclaimer */}
      <div className="bg-slate-100/80 border border-slate-200 rounded-xl p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
          {t.editorial.disclaimerTitle}
        </h3>
        <p className="text-xs leading-relaxed text-slate-600">
          {t.editorial.disclaimerText}
        </p>
      </div>
    </section>
  );
};
