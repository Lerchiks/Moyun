import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { STR, UI, type Str } from "../data/i18n";
import type { Lang } from "../data/types";
import { load, save } from "./storage";

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** строка интерфейса по ключу */
  t: (key: string) => string;
  /** динамические строки и функции-шаблоны */
  s: Str;
}

const LangCtx = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const l = load<string>("moyun-l", "ru");
    return l === "en" ? "en" : "ru";
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    save("moyun-l", lang);
  }, [lang]);
  const t = (key: string) => UI[lang][key] ?? UI.ru[key] ?? key;
  return (
    <LangCtx.Provider value={{ lang, setLang, t, s: STR[lang] as Str }}>
      {children}
    </LangCtx.Provider>
  );
}

export function useLang(): Ctx {
  const c = useContext(LangCtx);
  if (!c) throw new Error("useLang вне LangProvider");
  return c;
}
