import { useEffect, useRef, useState } from "react";
import { DIALECTS } from "../data/dialects";
import type { Dialect } from "../data/types";
import { paint, type Shape } from "../lib/brush";
import { useLang } from "../lib/i18n";
import {
  envelope,
  guessFromFile,
  recognize,
  type Score,
} from "../lib/recognize";
import { withTerms } from "./Term";

interface Props {
  cur: Dialect;
  setCur: (d: Dialect) => void;
  onOpen: (id: string) => void;
}

export function Studio({ cur, setCur, onOpen }: Props) {
  const { t, s, lang } = useLang();
  const fig = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const shapes = useRef<Shape[]>([]);
  const [env, setEnv] = useState<number[] | null>(null);
  const [hi, setHi] = useState(-1);
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(
    null,
  );
  const [res, setRes] = useState<{ scores: Score[]; file?: string }>(() => ({
    scores: recognize(DIALECTS, cur.id),
  }));
  const [fontsTick, setFontsTick] = useState(0);

  useEffect(() => {
    document.fonts?.ready.then(() => setFontsTick((n) => n + 1));
  }, []);
  useEffect(() => setHi(-1), [cur]);

  // перерисовка при смене диалекта, записи, подсветки, языка и размера
  useEffect(() => {
    const draw = () =>
      cv.current && (shapes.current = paint(cv.current, cur, env, hi));
    draw();
    const ro = new ResizeObserver(draw);
    fig.current && ro.observe(fig.current);
    return () => ro.disconnect();
  }, [cur, env, hi, fontsTick, lang]);

  const checkedCount = cur.cont.filter((c) => String(c).length === 1).length;
  const hit = (e: React.MouseEvent) => {
    const rc = cv.current!.getBoundingClientRect();
    const x = e.clientX - rc.left,
      y = e.clientY - rc.top;
    return {
      x,
      y,
      rc,
      h: shapes.current.find((p) => Math.hypot(p.x - x, p.y - y) < 50),
    };
  };

  async function onFile(f?: File) {
    if (!f) return;
    setEnv(await envelope(f));
    const g = guessFromFile(DIALECTS, f.name);
    setCur(g);
    setRes({ scores: recognize(DIALECTS, g.id, f.name), file: f.name });
  }

  return (
    <section id="studio" className="band">
      <div className="wrap studio">
        <figure style={{ margin: 0 }}>
          <div className="fig" ref={fig}>
            <canvas
              ref={cv}
              role="img"
              aria-describedby="alt"
              onMouseMove={(e) => {
                const { x, y, rc, h } = hit(e);
                setTip(
                  h
                    ? {
                        x: Math.min(x + 14, rc.width - 250),
                        y: y + 14,
                        text: `${s.tone} ${h.i + 1} · ${String(h.c).length === 1 ? s.chk : `${s.contour} ${h.c}`}`,
                      }
                    : null,
                );
              }}
              onMouseLeave={() => setTip(null)}
              onClick={(e) => {
                const { h } = hit(e);
                setHi(h ? h.i : -1);
              }}
            />
            {tip && (
              <div
                className="tip"
                aria-hidden="true"
                style={{ display: "block", left: tip.x, top: tip.y }}
              >
                {tip.text}
              </div>
            )}
          </div>
          <figcaption>
            {t("altlbl")}{" "}
            <span id="alt" aria-live="polite">
              {s.alt(cur, cur.cont.length, checkedCount, !!env)}
            </span>
          </figcaption>
          {/* клавиатурная альтернатива наведению на мазки (WCAG 2.1.1) */}
          <div className="tones" role="group" aria-label={t("toneslbl")}>
            {cur.cont.map((c, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={hi === i}
                onClick={() => setHi(hi === i ? -1 : i)}
              >
                {s.tone} {i + 1}: {c}
              </button>
            ))}
          </div>
        </figure>

        <div className="panel">
          <h1>{t("h1")}</h1>
          <p className="lead">{withTerms(t("lead"))}</p>
          <h2 className="sr">{t("pickh")}</h2>
          <div className="chips" role="group" aria-label={t("chipslbl")}>
            {DIALECTS.map((d) => (
              <button
                key={d.id}
                type="button"
                className="chip"
                aria-pressed={d === cur}
                onClick={() => setCur(d)}
              >
                <span lang="zh-Hans">{d.zh}</span> {d.name[lang]}
              </button>
            ))}
          </div>
          <label className="drop" htmlFor="audio">
            <b>{t("upl")}</b>
            <br />
            <span className="demo">{t("upl2")}</span>
          </label>
          <input
            id="audio"
            className="sr"
            type="file"
            accept="audio/*"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button
              className="btn pri"
              type="button"
              onClick={() => setRes({ scores: recognize(DIALECTS, cur.id) })}
            >
              {t("gen")}
            </button>
            <button
              className="btn"
              type="button"
              onClick={() => {
                const o = DIALECTS.filter((d) => d !== cur);
                setCur(o[Math.floor(Math.random() * o.length)]);
              }}
            >
              {t("surprise")}
            </button>
          </div>
          <div className="res" aria-live="polite">
            <b>{s.res}</b>
            {res.file && <p className="demo">{s.fileok(res.file)}</p>}
            {res.scores.map((x) => (
              <div className="bar" key={x.d.id}>
                <span>{x.d.name[lang]}</span>
                <i style={{ width: `${x.p}%` }} />
                <span>{x.p}%</span>
              </div>
            ))}
            <button
              className="btn"
              type="button"
              style={{ marginTop: 8 }}
              onClick={() => onOpen(res.scores[0].d.id)}
            >
              {s.open}: {res.scores[0].d.name[lang]}
            </button>
          </div>
          <p className="demo">{t("demonote")}</p>
        </div>
      </div>
    </section>
  );
}
