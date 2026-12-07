import { DIALECTS } from "../data/dialects";
import { useLang } from "../lib/i18n";
import { SECTIONS } from "./Header";

/** Карта сайта: любой объект коллекции в 1 клик */
export function Footer({ onOpen }: { onOpen: (id: string) => void }) {
  const { t, lang } = useLang();
  return (
    <footer className="band">
      <div className="wrap">
        <h2 style={{ fontSize: 20 }}>{t("map")}</h2>
        <div className="map">
          <div>
            <h3 style={{ fontSize: 15 }}>{t("n2")}</h3>
            <ul>
              {DIALECTS.map((d) => (
                <li key={d.id}>
                  <a
                    href={`#d-${d.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpen(d.id);
                    }}
                  >
                    {d.name[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: 15 }}>{t("sect")}</h3>
            <ul>
              {SECTIONS.filter(([id]) => id !== "collection").map(([id, k]) => (
                <li key={id}>
                  <a href={`#${id}`}>{t(k)}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="demo">{t("foot")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
