import { useEffect, useState } from "react";
import type { Lang } from "../data/types";
import { useLang } from "../lib/i18n";

export const SECTIONS = [
  ["studio", "n1"],
  ["collection", "n2"],
  ["village", "n3"],
  ["glossary", "n4"],
  ["join", "n5"],
  ["method", "n6"],
] as const;

const LANGS: [Lang, string, string][] = [
  ["ru", "RU", "ru"],
  ["en", "EN", "en"],
];

export function Header() {
  const { t, lang, setLang } = useLang();
  const [active, setActive] = useState("studio");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((x) => x.isIntersecting && setActive(x.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id);
      el && io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <>
      <a className="skip" href="#main">
        {t("skip")}
      </a>
      <header>
        <div className="hd">
          <a className="logo" href="#studio">
            <span className="seal" aria-hidden="true">
              墨
            </span>
            <span>
              {t("brand")}{" "}
              <span
                lang="zh-Hans"
                style={{ color: "var(--mute)", fontWeight: 400 }}
              >
                墨韵
              </span>
            </span>
          </a>
          {/* Low PDI: все разделы на одном уровне, без вложенных меню */}
          <nav aria-label={t("navlabel")}>
            <ul>
              {SECTIONS.map(([id, key]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "true" : undefined}
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lang" role="group" aria-label={t("langlabel")}>
            {LANGS.map(([l, label, tag]) => (
              <button
                key={l}
                type="button"
                lang={tag}
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>
    </>
  );
}
