export const CANONICAL_ORIGIN = 'https://usautodeductiblecue.bastelar.com';

export const SUPPORTED_LANGS = [
  'en',
  'es',
  'fr',
  'de',
  'pt',
  'ar',
  'hi',
  'ru',
  'zh',
  'ja',
] as const;

export type LangCode = (typeof SUPPORTED_LANGS)[number];

export interface LangMeta {
  code: LangCode;
  label: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
}

export const LANG_META: Record<LangCode, LangMeta> = {
  en: {code: 'en', label: 'English (US)', shortLabel: 'EN-US', dir: 'ltr'},
  es: {code: 'es', label: 'Español', shortLabel: 'ES', dir: 'ltr'},
  fr: {code: 'fr', label: 'Français', shortLabel: 'FR', dir: 'ltr'},
  de: {code: 'de', label: 'Deutsch', shortLabel: 'DE', dir: 'ltr'},
  pt: {code: 'pt', label: 'Português', shortLabel: 'PT', dir: 'ltr'},
  ar: {code: 'ar', label: 'العربية', shortLabel: 'AR', dir: 'rtl'},
  hi: {code: 'hi', label: 'हिन्दी', shortLabel: 'HI', dir: 'ltr'},
  ru: {code: 'ru', label: 'Русский', shortLabel: 'RU', dir: 'ltr'},
  zh: {code: 'zh', label: '中文', shortLabel: 'ZH', dir: 'ltr'},
  ja: {code: 'ja', label: '日本語', shortLabel: 'JA', dir: 'ltr'},
};

export function getCanonicalUrlForLang(lang: LangCode): string {
  return lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export interface SeoPayload {
  title: string;
  description: string;
  howToName: string;
  howToSteps: {name: string; text: string}[];
  faqs: {q: string; a: string}[];
}

export function applyDynamicSeo(lang: LangCode, seo: SeoPayload): void {
  const meta = LANG_META[lang];
  const canonicalUrl = getCanonicalUrlForLang(lang);

  document.documentElement.lang = lang === 'en' ? 'en-US' : lang;
  document.documentElement.dir = meta.dir;
  document.title = seo.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) {
      el.content = content;
    }
  };

  setMeta('meta[name="description"]', seo.description);
  setMeta('meta[property="og:title"]', seo.title);
  setMeta('meta[property="og:description"]', seo.description);
  setMeta('meta[property="og:url"]', canonicalUrl);
  setMeta('meta[name="twitter:title"]', seo.title);
  setMeta('meta[name="twitter:description"]', seo.description);

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.href = canonicalUrl;
  }

  // Ensure all hreflang tags always point strictly to CANONICAL_ORIGIN
  SUPPORTED_LANGS.forEach((code) => {
    const link = document.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${code}"]`,
    );
    if (link) {
      link.href = getCanonicalUrlForLang(code);
    }
  });
  const xDefault = document.querySelector<HTMLLinkElement>(
    'link[rel="alternate"][hreflang="x-default"]',
  );
  if (xDefault) {
    xDefault.href = `${CANONICAL_ORIGIN}/`;
  }

  const jsonLdScript = document.getElementById('usauto-jsonld');
  if (jsonLdScript) {
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: 'UsAutoDeductibleCue',
          url: canonicalUrl,
          inLanguage: lang === 'en' ? 'en-US' : lang,
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'All',
          description: seo.description,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'HowTo',
          name: seo.howToName,
          inLanguage: lang === 'en' ? 'en-US' : lang,
          step: seo.howToSteps.map((s) => ({
            '@type': 'HowToStep',
            name: s.name,
            text: s.text,
          })),
        },
        {
          '@type': 'FAQPage',
          inLanguage: lang === 'en' ? 'en-US' : lang,
          mainEntity: seo.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a,
            },
          })),
        },
      ],
    };
    jsonLdScript.textContent = JSON.stringify(structuredData);
  }
}
