import { useMemo, useState } from "react";
import { DIALECTS, TAG } from "../data/dialects";
import type { Dialect } from "../data/types";
import { useLang } from "../lib/i18n";
import { search, type Filters } from "../lib/search";

export function DialectCard({
  d,
  why,
  onOpen,
}: {
  d: Dialect;
  why?: string;
  onOpen: (id: string) => void;
}) {
  const { lang, s } = useLang();
  return (
    <button
      type="button"
      className="card"
      aria-label={`${d.name[lang]}: ${s.open}`}
      onClick={() => onOpen(d.id)}
    >
      <span className="zh" lang="zh-Hans" aria-hidden="true">
        {d.zh}
      </span>
      <span>
        <h3>{d.name[lang]}</h3>
        <p>{d.d[lang]}</p>
        {why && <p className="why">{why}</p>}
      </span>
      <span className="meta">
        <span>
          {s.tones}: {d.t}
        </span>
        <span>
          {s.speak}: {d.sp}
        </span>
      </span>
    </button>
  );
}

export function Collection({
  seen,
  onOpen,
}: {
  seen: string[];
  onOpen: (id: string) => void;
}) {
  const { t, s, lang } = useLang();
  const [f, setF] = useState<Filters>({
    q: "",
    tags: new Set(),
    tones: "",
    entering: "",
    region: "",
  });
  const results = useMemo(() => search(DIALECTS, f), [f]);
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) =>
    setF((p) => ({ ...p, [k]: v }));
  const toggleTag = (tag: string) => {
    const n = new Set(f.tags);
    n.has(tag) ? n.delete(tag) : n.add(tag);
    set("tags", n);
  };

  // интеллектуальные рекомендации: связи последнего просмотренного тополекта
  const last = DIALECTS.find((d) => d.id === seen[seen.length - 1]);
  const recs = last
    ? last.rel
        .map((id) => DIALECTS.find((d) => d.id === id)!)
        .filter((d) => !seen.includes(d.id))
        .slice(0, 3)
    : [];

  return (
    <section id="collection" className="band coll">
      <div className="wrap">
        <h2>{t("ch")}</h2>
        <p className="lead">{t("clead")}</p>
        <form
          className="search"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="sr" htmlFor="q">
            {t("qlbl")}
          </label>
          <input
            id="q"
            type="search"
            autoComplete="off"
            placeholder={t("qph")}
            value={f.q}
            onChange={(e) => set("q", e.target.value)}
          />
          <button
            className="btn"
            type="button"
            onClick={() =>
              onOpen(DIALECTS[Math.floor(Math.random() * DIALECTS.length)].id)
            }
          >
            {t("lucky")}
          </button>
        </form>
        <div className="tags" role="group" aria-label={t("tagslbl")}>
          {Object.keys(TAG).map((tag) => (
            <button
              key={tag}
              type="button"
              className="tag"
              aria-pressed={f.tags.has(tag)}
              onClick={() => toggleTag(tag)}
            >
              #{TAG[tag][lang]}
            </button>
          ))}
        </div>
        {/* Строгие фильтры есть, но вторичны (Low UAI) */}
        <details className="flt">
          <summary>{t("flt")}</summary>
          <div className="fgrid">
            <label>
              <span>{t("f1")}</span>
              <select
                value={f.tones}
                onChange={(e) =>
                  set("tones", e.target.value as Filters["tones"])
                }
              >
                <option value="">{t("any")}</option>
                <option value="4">≤ 5</option>
                <option value="6">6–7</option>
                <option value="8">8+</option>
              </select>
            </label>
            <label>
              <span>{t("f2")}</span>
              <select
                value={f.entering}
                onChange={(e) =>
                  set("entering", e.target.value as Filters["entering"])
                }
              >
                <option value="">{t("any")}</option>
                <option value="1">{t("yes")}</option>
                <option value="0">{t("no")}</option>
              </select>
            </label>
            <label>
              <span>{t("f3")}</span>
              <select
                value={f.region}
                onChange={(e) =>
                  set("region", e.target.value as Filters["region"])
                }
              >
                <option value="">{t("any")}</option>
                <option value="n">{t("north")}</option>
                <option value="c">{t("center")}</option>
                <option value="s">{t("south")}</option>
              </select>
            </label>
          </div>
        </details>
        <p className="demo" aria-live="polite">
          {s.found(results.length)}
        </p>
        <div className="grid">
          {results.length ? (
            results.map((d) => <DialectCard key={d.id} d={d} onOpen={onOpen} />)
          ) : (
            <p className="empty">{s.none}</p>
          )}
        </div>
        {last && recs.length > 0 && (
          <>
            <h3 style={{ marginTop: 28 }}>{s.recs}</h3>
            <div className="grid">
              {recs.map((d) => (
                <DialectCard
                  key={d.id}
                  d={d}
                  why={`${s.because} ${last.name[lang]}`}
                  onOpen={onOpen}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
