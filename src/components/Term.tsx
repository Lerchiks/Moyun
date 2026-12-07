import {
  Fragment,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { GLOSSARY } from "../data/glossary";
import { useLang } from "../lib/i18n";

/** Термин с подсказкой (WCAG 1.4.13: не исчезает при наведении, закрывается Esc) */
export function Term({ k, children }: { k: string; children: ReactNode }) {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const id = useId();
  const box = useRef<HTMLSpanElement>(null);
  const g = GLOSSARY.find((x) => x.k === k)!;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <span
      ref={box}
      style={{ position: "relative" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="term"
        aria-expanded={open}
        aria-describedby={open ? id : undefined}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((o) => !o)}
      >
        {children}
      </button>
      {open && (
        <span
          className="pop"
          id={id}
          role="tooltip"
          style={{
            left: 0,
            top: "100%",
            width: "min(320px,80vw)",
            display: "block",
          }}
        >
          <b>
            {g.t[lang]} <span lang="zh-Hans">{g.zh}</span>
          </b>
          {g.d[lang]}
          <br />
          <span style={{ color: "var(--jade)", fontSize: 14 }}>
            {g.a[lang]}
          </span>
        </span>
      )}
    </span>
  );
}

/** Слова-термины для каждого языка → ключ глоссария */
const TERMS: Record<string, string> = {
  тоны: "tone",
  tones: "tone",
  声调: "tone",
  "«входящий тон»": "checked",
  "checked tone": "checked",
  入声: "checked",
  диаспоры: "huaqiao",
  diasporas: "huaqiao",
  海外华人: "huaqiao",
  тополект: "topolect",
  topolect: "topolect",
  方言: "topolect",
};

/** Превращает строку в узлы, оборачивая известные термины в <Term> */
export function withTerms(text: string): ReactNode {
  const words = Object.keys(TERMS).filter((w) => text.includes(w));
  if (!words.length) return text;
  const re = new RegExp(
    `(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
  );
  const used = new Set<string>();
  return text.split(re).map((part, i) => {
    if (TERMS[part] && !used.has(part)) {
      used.add(part);
      return (
        <Term key={i} k={TERMS[part]}>
          {part}
        </Term>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
