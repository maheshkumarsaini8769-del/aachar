import React, { createContext, useContext, useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import enTranslations from '../i18n/en.json';
import hiTranslations from '../i18n/hi.json';
import phraseMap from '../i18n/phrases.json';

const TRANSLATIONS = {
  en: enTranslations,
  hi: hiTranslations
};

export const I18N_STORAGE_KEY = 'marusthali_locale';

// Sort longest phrases first for accurate partial replacements
const SORTED_PHRASE_ENTRIES = Object.entries(phraseMap).sort(
  (a, b) => b[0].length - a[0].length
);

const HAS_DEVANAGARI = /[\u0900-\u097F]/;

const translateTextToHindi = (raw) => {
  if (!raw || typeof raw !== 'string') return raw;
  const trimmed = raw.trim();
  if (!trimmed || HAS_DEVANAGARI.test(trimmed)) return raw;

  if (phraseMap[trimmed]) {
    const leading = raw.match(/^\s*/)?.[0] || '';
    const trailing = raw.match(/\s*$/)?.[0] || '';
    return `${leading}${phraseMap[trimmed]}${trailing}`;
  }

  const lower = trimmed.toLowerCase();
  for (const [en, hi] of SORTED_PHRASE_ENTRIES) {
    if (en.toLowerCase() === lower) {
      const leading = raw.match(/^\s*/)?.[0] || '';
      const trailing = raw.match(/\s*$/)?.[0] || '';
      return `${leading}${hi}${trailing}`;
    }
  }

  let out = raw;
  if (/^Your Support Tickets \(\d+\)$/i.test(trimmed)) {
    return raw.replace(/Your Support Tickets/i, 'आपके सपोर्ट टिकट');
  }
  if (/^View all [\d,]+ reviews$/i.test(trimmed)) {
    return raw.replace(/View all/i, 'सभी देखें').replace(/reviews/i, 'समीक्षाएं');
  }
  if (/^[\d.]+ \/ [\d.]+ rating \([\d,]+ reviews\)$/i.test(trimmed)) {
    return raw.replace(/rating/i, 'रेटिंग').replace(/reviews/i, 'समीक्षाएं');
  }
  if (/^All Orders \(\d+\)$/i.test(trimmed)) {
    return raw.replace(/All Orders/i, 'सभी ऑर्डर्स');
  }
  if (/^\d+ saved items?$/i.test(trimmed)) {
    return raw.replace(/saved items?/i, 'सेव किए गए आइटम');
  }

  for (const [en, hi] of SORTED_PHRASE_ENTRIES) {
    if (en.length >= 6 && out.includes(en)) {
      out = out.split(en).join(hi);
    }
  }

  return out;
};

const I18nContext = createContext({
  locale: 'en',
  setLocale: () => {},
  toggleLocale: () => {},
  t: (key, defaultText) => defaultText || key
});

export const I18nProvider = ({ children }) => {
  const [locale, setLocaleState] = useState(() => {
    try {
      const saved = localStorage.getItem(I18N_STORAGE_KEY);
      if (saved === 'hi' || saved === 'en') return saved;
    } catch {}
    return 'en';
  });

  const originalTextMapRef = useRef(new WeakMap());
  const originalPlaceholderMapRef = useRef(new WeakMap());
  const isTranslatingRef = useRef(false);

  useEffect(() => {
    try {
      localStorage.setItem(I18N_STORAGE_KEY, locale);
      document.documentElement.lang = locale;
    } catch {}
  }, [locale]);

  useLayoutEffect(() => {
    if (typeof document === 'undefined' || !document.body) return;

    const applyDomTranslation = () => {
      if (isTranslatingRef.current) return;
      isTranslatingRef.current = true;
      try {
        const textMap = originalTextMapRef.current;
        const placeholderMap = originalPlaceholderMapRef.current;

        const walker = document.createTreeWalker(
          document.body,
          NodeFilter.SHOW_TEXT,
          {
            acceptNode: (node) => {
              const parent = node.parentElement;
              if (!parent) return NodeFilter.FILTER_REJECT;
              const tag = parent.tagName;
              if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') {
                return NodeFilter.FILTER_REJECT;
              }
              if (parent.closest('[data-no-translate="true"]')) {
                return NodeFilter.FILTER_REJECT;
              }
              if (!node.nodeValue || !node.nodeValue.trim()) {
                return NodeFilter.FILTER_REJECT;
              }
              return NodeFilter.FILTER_ACCEPT;
            }
          }
        );

        const nodes = [];
        let curr;
        while ((curr = walker.nextNode())) {
          nodes.push(curr);
        }

        for (const node of nodes) {
          if (locale === 'hi') {
            if (!textMap.has(node) && !HAS_DEVANAGARI.test(node.nodeValue)) {
              textMap.set(node, node.nodeValue);
            }
            const sourceText = textMap.has(node) ? textMap.get(node) : node.nodeValue;
            const translated = translateTextToHindi(sourceText);
            if (translated !== node.nodeValue) {
              node.nodeValue = translated;
            }
          } else if (textMap.has(node)) {
            const original = textMap.get(node);
            if (node.nodeValue !== original) {
              node.nodeValue = original;
            }
          }
        }

        const inputs = document.querySelectorAll('input[placeholder], textarea[placeholder]');
        inputs.forEach((el) => {
          if (locale === 'hi') {
            const currentPh = el.getAttribute('placeholder') || '';
            if (!placeholderMap.has(el) && !HAS_DEVANAGARI.test(currentPh)) {
              placeholderMap.set(el, currentPh);
            }
            const orig = placeholderMap.has(el) ? placeholderMap.get(el) : currentPh;
            const translated = translateTextToHindi(orig);
            if (translated && translated !== currentPh) {
              el.setAttribute('placeholder', translated);
            }
          } else if (placeholderMap.has(el)) {
            const orig = placeholderMap.get(el);
            if (el.getAttribute('placeholder') !== orig) {
              el.setAttribute('placeholder', orig);
            }
          }
        });
      } finally {
        isTranslatingRef.current = false;
      }
    };

    applyDomTranslation();
    const rafId = requestAnimationFrame(applyDomTranslation);

    let scheduled = false;
    const observer = new MutationObserver(() => {
      if (isTranslatingRef.current || scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        applyDomTranslation();
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [locale]);

  const setLocale = useCallback((nextLocale) => {
    const normalized =
      nextLocale === 'hi' || nextLocale === 'Hindi' || nextLocale === 'हिन्दी' || nextLocale === 'Hindi (हिंदी)'
        ? 'hi'
        : 'en';
    setLocaleState(normalized);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'en' ? 'hi' : 'en'));
  }, []);

  const t = useCallback(
    (key, defaultText = '') => {
      const dict = TRANSLATIONS[locale] || TRANSLATIONS.en;
      return dict[key] || TRANSLATIONS.en[key] || defaultText || key;
    },
    [locale]
  );

  return (
    <I18nContext.Provider value={{ locale, setLocale, toggleLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => useContext(I18nContext);
