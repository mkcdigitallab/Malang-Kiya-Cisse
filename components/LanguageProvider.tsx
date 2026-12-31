"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LANG,
  LANGUAGES,
  translate,
  type Lang,
  type TranslationKey,
} from "@/lib/i18n";

type LanguageCtx = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (path: TranslationKey) => string;
};

const Ctx = createContext<LanguageCtx | null>(null);

const STORAGE_KEY = "portfolio-lang";

// Inlined in <head> before hydration so the document lang attribute matches
// the user's stored preference (avoids FOUC and wrong screen-reader lang).
export const LANG_BOOT_SCRIPT = `(function(){try{var l=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});var ok=${JSON.stringify(LANGUAGES)};if(l&&ok.indexOf(l)>-1){document.documentElement.lang=l;if(l!=="fr"){document.documentElement.dataset.languageReady="false";}}else{document.documentElement.dataset.languageReady="true";}}catch(e){}})();`;

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    // Sync React state with whatever the boot script already applied to the
    // <html> element. No-op if the boot script didn't find a stored pref.
    const domLang = document.documentElement.lang;
    if (
      (domLang === "fr" || domLang === "en") &&
      domLang !== lang
    ) {
      setLangState(domLang);
    }
    document.documentElement.dataset.languageReady = "true";
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const path = window.location.pathname;
    const projectTitle = path.startsWith("/projets/") ? path.split("/").filter(Boolean).at(-1)?.replaceAll("-", " ") : null;
    const title = path.startsWith("/recruteur")
      ? `${translate("recruiter.title", lang)} | Malang Kiya Cissé`
      : projectTitle
        ? `${projectTitle.replace(/\b\w/g, (letter) => letter.toUpperCase())} | Malang Kiya Cissé`
        : lang === "fr"
          ? "Malang Kiya Cissé — Développeur web & mobile full stack"
          : "Malang Kiya Cissé — Full-stack web & mobile developer";
    const description = path.startsWith("/recruteur")
      ? translate("recruiter.description", lang)
      : lang === "fr"
        ? "Portfolio interactif de Malang Kiya Cissé : projets, technologies et parcours en développement web et mobile."
        : "Interactive portfolio of Malang Kiya Cissé: projects, technologies and web and mobile development journey.";
    document.title = title;
    document.documentElement.lang = lang;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", lang === "fr" ? "fr_SN" : "en_US");
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    document.documentElement.dataset.languageReady = "true";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore — state still updates in-memory.
    }
  }, []);

  const t = useCallback((path: TranslationKey) => translate(path, lang), [lang]);

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useLanguage(): LanguageCtx {
  const ctx = useContext(Ctx);
  if (!ctx) {
    // Safe fallback outside the provider: default language, no-op setter.
    return {
      lang: DEFAULT_LANG,
      setLang: () => {},
      t: (path) => translate(path, DEFAULT_LANG),
    };
  }
  return ctx;
}
