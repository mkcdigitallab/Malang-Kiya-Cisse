"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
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
const CHANGE_EVENT = "portfolio:language-change";

export const LANG_BOOT_SCRIPT = `(function(){try{var l=localStorage.getItem(${JSON.stringify(STORAGE_KEY)})||(document.cookie.match(/(?:^|; )portfolio-lang=(fr|en)/)||[])[1];var ok=${JSON.stringify(LANGUAGES)};if(l&&ok.indexOf(l)>-1){document.documentElement.lang=l;if(l!=="fr"){document.documentElement.dataset.languageReady="false";}}else{document.documentElement.dataset.languageReady="true";}}catch(e){document.documentElement.dataset.languageReady="true";}})();`;

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

function getSnapshot(): Lang {
  return document.documentElement.lang === "en" ? "en" : "fr";
}

function getServerSnapshot(): Lang {
  return DEFAULT_LANG;
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const pathname = usePathname();

  useEffect(() => {
    if (document.documentElement.lang === lang) {
      document.documentElement.dataset.languageReady = "true";
    }
  }, [lang]);

  useEffect(() => {
    const path = pathname;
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
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", lang === "fr" ? "fr_SN" : "en_US");
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    const socialImage = new URL(lang === "fr" ? "/opengraph-image" : "/opengraph-image-en", window.location.origin).toString();
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", socialImage);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute("content", socialImage);
  }, [lang, pathname]);

  const setLang = useCallback((next: Lang) => {
    document.documentElement.lang = next;
    document.documentElement.dataset.languageReady = "true";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The active document language still changes when storage is unavailable.
    }
    document.cookie = `${STORAGE_KEY}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  const t = useCallback((path: TranslationKey) => translate(path, lang), [lang]);

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export function useLanguage(): LanguageCtx {
  const ctx = useContext(Ctx);
  if (!ctx) {
    return {
      lang: DEFAULT_LANG,
      setLang: () => {},
      t: (path) => translate(path, DEFAULT_LANG),
    };
  }
  return ctx;
}
