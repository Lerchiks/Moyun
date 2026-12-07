import { GLOSSARY } from "../data/glossary";
import { useLang } from "../lib/i18n";

export function Glossary() {
  const { t, lang } = useLang();
  return (
    <section id="glossary" className="band gl">
      <div className="wrap">
        <h2>{t("gh")}</h2>
        <p className="lead">{t("glead")}</p>
        <div className="gls">
          {GLOSSARY.map((g) => (
            <article key={g.k} id={`g-${g.k}`}>
              <h3>
                {g.t[lang]}{" "}
                <span lang="zh-Hans">
                  {g.zh} · {g.py}
                </span>
              </h3>
              <p style={{ margin: 0 }}>{g.d[lang]}</p>
              <p className="an">{g.a[lang]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
