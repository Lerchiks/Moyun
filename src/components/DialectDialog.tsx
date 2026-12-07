import { useEffect, useRef } from "react";
import { CITY, DIALECTS } from "../data/dialects";
import { useLang } from "../lib/i18n";

interface Props {
  id: string | null;
  onClose: () => void;
  onOpen: (id: string) => void;
  onDraw: (id: string) => void;
  onAdd: (id: string) => void;
}

/** Карточка тополекта: второй клик от главной. Форма участия: третий. */
export function DialectDialog({ id, onClose, onOpen, onDraw, onAdd }: Props) {
  const { t, s, lang } = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const d = DIALECTS.find((x) => x.id === id);

  useEffect(() => {
    const dlg = ref.current!;
    if (d && !dlg.open) {
      opener.current = document.activeElement as HTMLElement;
      dlg.showModal();
    }
    if (!d && dlg.open) dlg.close();
  }, [d]);

  return (
    <dialog
      className="dlg"
      ref={ref}
      aria-labelledby="dtitle"
      onClose={() => {
        onClose();
        opener.current?.focus?.();
      }}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {d && (
        <>
          <div className="dh">
            <span className="zh" lang="zh-Hans">
              {d.zh}
            </span>
            <div>
              <h2 id="dtitle" style={{ fontSize: 26, margin: 0 }}>
                {d.name[lang]}
              </h2>
              <span className="demo">{d.py}</span>
            </div>
            <button
              className="x"
              type="button"
              aria-label={t("close")}
              autoFocus
              onClick={() => ref.current!.close()}
            >
              ×
            </button>
          </div>
          <div className="db">
            <p>{d.d[lang]}</p>
            <dl className="dl">
              <dt>{s.speak}</dt>
              <dd>{d.sp}</dd>
              <dt>{s.tones}</dt>
              <dd>
                {d.t} <span className="demo">({d.cont.join(" · ")})</span>
              </dd>
              <dt>{s.ent}</dt>
              <dd>{d.e ? s.kept : s.lost}</dd>
              <dt>{s.hello}</dt>
              <dd>
                {d.hello ? (
                  <>
                    <span lang="zh-Hans" style={{ fontSize: 22 }}>
                      {d.hello[0]}
                    </span>
                    : {d.hello[1]}
                  </>
                ) : (
                  s.nohello
                )}
              </dd>
              {d.cities.length > 0 && (
                <>
                  <dt>{s.where}</dt>
                  <dd>{d.cities.map((c) => CITY[c][lang]).join(", ")}</dd>
                </>
              )}
            </dl>
            {/* этнорелятивная аналогия (Беннет) */}
            <div className="ana">
              <b>{s.ana}</b>
              <br />
              {d.a[lang]}
            </div>
            <h3>{s.rel}</h3>
            <div className="rel">
              {d.rel.map((r) => {
                const x = DIALECTS.find((z) => z.id === r)!;
                return (
                  <button
                    key={r}
                    type="button"
                    className="chip"
                    onClick={() => onOpen(r)}
                  >
                    <span lang="zh-Hans">{x.zh}</span> {x.name[lang]}
                  </button>
                );
              })}
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 18,
              }}
            >
              <button
                className="btn pri"
                type="button"
                onClick={() => {
                  ref.current!.close();
                  onDraw(d.id);
                }}
              >
                {s.draw}
              </button>
              <button
                className="btn"
                type="button"
                onClick={() => {
                  ref.current!.close();
                  onAdd(d.id);
                }}
              >
                {s.add}
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
