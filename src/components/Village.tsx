import { useState } from "react";
import { CITY, DIALECTS } from "../data/dialects";
import { useLang } from "../lib/i18n";

const CX = 300,
  CY = 300;
const cities = Object.keys(CITY);
const pos: Record<string, [number, number]> = {};
DIALECTS.forEach((d, i) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / DIALECTS.length;
  pos[d.id] = [CX + Math.cos(a) * 125, CY + Math.sin(a) * 125];
});
cities.forEach((c, i) => {
  const a = -Math.PI / 2 + ((i + 0.5) * 2 * Math.PI) / cities.length;
  pos[c] = [CX + Math.cos(a) * 255, CY + Math.sin(a) * 255];
});

const links: { a: string; b: string; d: string; dash?: boolean }[] = [];
DIALECTS.forEach((d) => {
  d.cities.forEach((c) => {
    const [p, q] = [pos[d.id], pos[c]];
    links.push({
      a: d.id,
      b: c,
      d: `M${p[0]},${p[1]} Q${CX},${CY} ${q[0]},${q[1]}`,
    });
  });
  d.rel.forEach((r) => {
    if (d.id < r) {
      const [p, q] = [pos[d.id], pos[r]];
      links.push({
        a: d.id,
        b: r,
        d: `M${p[0]},${p[1]} L${q[0]},${q[1]}`,
        dash: true,
      });
    }
  });
});

/** «Глобальная деревня» Маклюэна: тополекты ↔ города диаспор */
export function Village({ onOpen }: { onOpen: (id: string) => void }) {
  const { t, s, lang } = useLang();
  const [sel, setSel] = useState<string | null>(null);
  const dSel = DIALECTS.find((x) => x.id === sel);
  const activate = (id: string) =>
    DIALECTS.some((d) => d.id === id) ? onOpen(id) : setSel(id);

  return (
    <section id="village" className="band">
      <div className="wrap vil">
        <div className="vfig">
          <svg viewBox="0 0 600 600" role="group" aria-labelledby="vh">
            <circle cx={CX} cy={CY} r={125} fill="none" stroke="var(--line)" />
            <circle
              cx={CX}
              cy={CY}
              r={255}
              fill="none"
              stroke="var(--line)"
              strokeDasharray="2 6"
            />
            {links.map((l, i) => {
              const on = sel != null && (l.a === sel || l.b === sel);
              return (
                <path
                  key={i}
                  className={`ln${on ? " on" : sel ? " dim" : ""}`}
                  d={l.d}
                  strokeDasharray={l.dash ? "3 4" : undefined}
                />
              );
            })}
            {DIALECTS.map((d) => {
              const [x, y] = pos[d.id];
              return (
                <g
                  key={d.id}
                  className="nd"
                  tabIndex={0}
                  role="button"
                  aria-label={d.name[lang]}
                  onMouseEnter={() => setSel(d.id)}
                  onFocus={() => setSel(d.id)}
                  onClick={() => onOpen(d.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpen(d.id);
                    }
                  }}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r={26}
                    fill="var(--paper)"
                    stroke="var(--ink)"
                    strokeWidth={1.5}
                  />
                  <text
                    x={x}
                    y={y + 7}
                    textAnchor="middle"
                    lang="zh-Hans"
                    style={{
                      font: "20px 'Ma Shan Zheng','Noto Sans SC',serif",
                    }}
                  >
                    {d.zh.slice(0, 1)}
                  </text>
                </g>
              );
            })}
            {cities.map((c) => {
              const [x, y] = pos[c],
                a = Math.atan2(y - CY, x - CX);
              const anchor =
                Math.cos(a) > 0.3
                  ? "start"
                  : Math.cos(a) < -0.3
                    ? "end"
                    : "middle";
              const dy = Math.sin(a) > 0.5 ? 16 : Math.sin(a) < -0.5 ? -8 : 4;
              return (
                <g
                  key={c}
                  className="nd"
                  tabIndex={0}
                  role="button"
                  aria-label={CITY[c][lang]}
                  onMouseEnter={() => setSel(c)}
                  onFocus={() => setSel(c)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      activate(c);
                    }
                  }}
                >
                  <circle cx={x} cy={y} r={7} fill="var(--seal)" />
                  <text x={x + Math.cos(a) * 14} y={y + dy} textAnchor={anchor}>
                    {CITY[c][lang]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div>
          <h2 id="vh">{t("vh")}</h2>
          <p className="lead">{t("vlead")}</p>
          <div className="vinfo" aria-live="polite">
            {!sel && t("vhint")}
            {dSel && (
              <>
                <h3>
                  <span lang="zh-Hans">{dSel.zh}</span> · {dSel.name[lang]}
                </h3>
                <p>{dSel.a[lang]}</p>
                <button
                  className="btn"
                  type="button"
                  onClick={() => onOpen(dSel.id)}
                >
                  {s.open}
                </button>
              </>
            )}
            {sel && !dSel && (
              <>
                <h3>{CITY[sel][lang]}</h3>
                <p>
                  {s.vs}:{" "}
                  {DIALECTS.filter((x) => x.cities.includes(sel))
                    .map((x) => x.name[lang])
                    .join(", ")}
                </p>
                {DIALECTS.filter((x) => x.cities.includes(sel)).map((x) => (
                  <button
                    key={x.id}
                    className="btn"
                    type="button"
                    style={{ margin: "4px 4px 0 0" }}
                    onClick={() => onOpen(x.id)}
                  >
                    {x.name[lang]}
                  </button>
                ))}
              </>
            )}
          </div>
          {/* текстовая альтернатива схеме (WCAG 1.1.1) */}
          <details style={{ marginTop: 12 }}>
            <summary style={{ minHeight: 44, cursor: "pointer" }}>
              {t("vlist")}
            </summary>
            <ul>
              {DIALECTS.map((d) => (
                <li key={d.id}>
                  <b>{d.name[lang]}</b>:{" "}
                  {d.cities.length
                    ? d.cities.map((c) => CITY[c][lang]).join(", ")
                    : s.nocity}
                  ; {s.rel.toLowerCase()}:{" "}
                  {d.rel
                    .map((r) => DIALECTS.find((x) => x.id === r)!.name[lang])
                    .join(", ")}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}
