import { useLang } from "../lib/i18n";
import { withTerms } from "./Term";

// Классическая шестифакторная модель Хофстеде (Hofstede Insights)
const HOFSTEDE: [string, number, number, number][] = [
  ["PDI", 80, 93, 40],
  ["IDV", 20, 39, 91],
  ["MAS", 66, 36, 62],
  ["UAI", 30, 95, 46],
  ["LTO", 87, 81, 26],
  ["IVR", 24, 20, 68],
];

export function Method() {
  const { t, s } = useLang();
  return (
    <section id="method" className="band mth">
      <div className="wrap">
        <h2>{t("mh")}</h2>
        <div className="mgrid">
          <div>
            <h3>{t("m1")}</h3>
            <table>
              <thead>
                <tr>
                  <th>{t("mdim")}</th>
                  <th className="n" lang="zh-Hans">
                    中国
                  </th>
                  <th className="n">{t("ru")}</th>
                  <th className="n">{t("us")}</th>
                </tr>
              </thead>
              <tbody>
                {HOFSTEDE.map(([k, cn, ru, us]) => (
                  <tr key={k}>
                    <td>{k}</td>
                    <td className="n">{cn}</td>
                    <td className="n">{ru}</td>
                    <td className="n">{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="demo">{t("msrc")}</p>
            <p>{t("m1t")}</p>
          </div>
          <div>
            <h3>{t("m2")}</h3>
            <div className="scale" aria-hidden="true">
              {["b1", "b2", "b3", "b4", "b5", "b6"].map((k, i) => (
                <span key={k} className={i >= 3 ? "on" : undefined}>
                  {t(k)}
                </span>
              ))}
            </div>
            <p>{withTerms(t("m2t"))}</p>
            <h3>{t("m3")}</h3>
            <p>{t("m3t")}</p>
          </div>
          <div>
            <h3>{t("m4")}</h3>
            <ul className="ck2">
              {s.wc.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
