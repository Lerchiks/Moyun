import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { DIALECTS } from "../data/dialects";
import { useLang } from "../lib/i18n";
import { load, save } from "../lib/storage";

export interface JoinHandle {
  prefill: (id: string) => void;
}
interface Draft {
  n: string;
  d: string;
  c: string;
  p: string;
}
const KEY = "moyun-draft";

/** Краудсорсинг: 1 клик из меню, 3 клика через карточку */
export const JoinForm = forwardRef<JoinHandle>(function JoinForm(_, ref) {
  const { t, s, lang } = useLang();
  const [v, setV] = useState<Draft>(() =>
    load<Draft>(KEY, { n: "", d: "", c: "", p: "" }),
  );
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState<{ d?: string; p?: string; k?: string }>({});
  const [ok, setOk] = useState<string | null>(null);
  const phrase = useRef<HTMLTextAreaElement>(null);
  const sel = useRef<HTMLSelectElement>(null);
  const chk = useRef<HTMLInputElement>(null);
  const file = useRef<HTMLInputElement>(null);

  useEffect(() => save(KEY, v), [v]); // WCAG 3.3.7: черновик не теряется
  useImperativeHandle(ref, () => ({
    prefill: (id) => {
      setV((p) => ({ ...p, d: id }));
      document.getElementById("join")?.scrollIntoView();
      setTimeout(() => phrase.current?.focus(), 50);
    },
  }));
  const upd =
    (k: keyof Draft) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setV((p) => ({ ...p, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const ne = {
      d: v.d ? undefined : s.need,
      p: v.p.trim().length > 1 ? undefined : s.needp,
      k: agree ? undefined : s.needk,
    };
    setErr(ne);
    if (ne.d) return sel.current?.focus();
    if (ne.p) return phrase.current?.focus();
    if (ne.k) return chk.current?.focus();
    setOk(s.thx(v.n.trim()));
    setV((p) => ({ ...p, p: "" }));
    if (file.current) file.current.value = "";
  }

  return (
    <section id="join" className="band">
      <div className="wrap join">
        <div>
          <h2>{t("jh")}</h2>
          <p className="lead">{t("jlead")}</p>
          <p className="demo">{t("jnote")}</p>
        </div>
        <form className="fm" noValidate onSubmit={submit}>
          <label>
            <span>{t("j1")}</span>
            <input value={v.n} onChange={upd("n")} autoComplete="name" />
          </label>
          <label>
            <span>{t("j2")}</span>
            <select
              ref={sel}
              value={v.d}
              onChange={upd("d")}
              required
              aria-invalid={!!err.d}
              aria-describedby="jde"
            >
              <option value="">{t("choose")}</option>
              {DIALECTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.zh} · {d.name[lang]}
                </option>
              ))}
            </select>
            <span className="err" id="jde">
              {err.d}
            </span>
          </label>
          <label>
            <span>{t("j3")}</span>
            <input
              value={v.c}
              onChange={upd("c")}
              autoComplete="address-level2"
            />
          </label>
          <label>
            <span>{t("j4")}</span>
            <textarea
              ref={phrase}
              value={v.p}
              onChange={upd("p")}
              required
              aria-invalid={!!err.p}
              aria-describedby="jpe"
            />
            <span className="err" id="jpe">
              {err.p}
            </span>
          </label>
          <label>
            <span>{t("j5")}</span>
            <input ref={file} type="file" accept="audio/*" />
          </label>
          <label className="ck">
            <input
              ref={chk}
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              required
              aria-invalid={!!err.k}
              aria-describedby="jke"
            />
            <span>{t("j6")}</span>
          </label>
          <span className="err" id="jke">
            {err.k}
          </span>
          <button className="btn pri" type="submit">
            {t("jsend")}
          </button>
          <div aria-live="polite">{ok && <p className="ok">{ok}</p>}</div>
        </form>
      </div>
    </section>
  );
});
