"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_SEASON,
  SEASONS,
  getPalette,
  type SeasonId,
  type SeasonPalette,
} from "@/lib/seasons";

type SeasonCtx = {
  id: SeasonId;
  palette: SeasonPalette;
  setSeason: (id: SeasonId) => void;
};

const Ctx = createContext<SeasonCtx | null>(null);
const STORAGE_KEY = "portfolio-season";
const CHANGE_EVENT = "portfolio:season-change";

export const SEASON_BOOT_SCRIPT = `(function(){try{var s=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});var ok=${JSON.stringify(SEASONS.map((season) => season.id))};if(s&&ok.indexOf(s)>-1){document.documentElement.dataset.season=s;}else{document.documentElement.dataset.season=${JSON.stringify(DEFAULT_SEASON)};}}catch(e){document.documentElement.dataset.season=${JSON.stringify(DEFAULT_SEASON)};}})();`;

function getSnapshot(): SeasonId {
  const value = document.documentElement.dataset.season as SeasonId | undefined;
  return value && SEASONS.some((season) => season.id === value) ? value : DEFAULT_SEASON;
}

function getServerSnapshot(): SeasonId {
  return DEFAULT_SEASON;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

export default function SeasonProvider({ children }: { children: ReactNode }) {
  const id = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const setSeason = useCallback((next: SeasonId) => {
    document.documentElement.dataset.season = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The active document theme still changes when storage is unavailable.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);
  const palette = getPalette(id);

  return <Ctx.Provider value={{ id, palette, setSeason }}>{children}</Ctx.Provider>;
}

export function useSeason(): SeasonCtx {
  const ctx = useContext(Ctx);
  if (!ctx) {
    return {
      id: DEFAULT_SEASON,
      palette: getPalette(DEFAULT_SEASON),
      setSeason: () => {},
    };
  }
  return ctx;
}
