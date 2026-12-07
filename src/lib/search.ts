import { CITY, TAG } from "../data/dialects";
import type { Dialect } from "../data/types";

/** Синонимы для свободного поиска (Low UAI): город, регион, самоназвание → группа */
const SYN: Record<string, string> = {
  кантон: "yue",
  гонконг: "yue",
  "hong kong": "yue",
  cantonese: "yue",
  香港: "yue",
  广东: "yue",
  лондон: "yue",
  london: "yue",
  юар: "yue",
  africa: "yue",
  африк: "yue",
  шанха: "wu",
  shanghai: "wu",
  上海: "wu",
  париж: "wu",
  paris: "wu",
  巴黎: "wu",
  хоккиен: "min",
  hokkien: "min",
  тайван: "min",
  taiwan: "min",
  台湾: "min",
  福建: "min",
  сингапур: "min",
  singapore: "min",
  新加坡: "min",
  путунхуа: "mandarin",
  пекин: "mandarin",
  beijing: "mandarin",
  北京: "mandarin",
  mandarin: "mandarin",
  普通话: "mandarin",
  мандарин: "mandarin",
  хунан: "xiang",
  hunan: "xiang",
  湖南: "xiang",
  шаньси: "jin",
  shanxi: "jin",
  山西: "jin",
  цзянси: "gan",
  jiangxi: "gan",
  江西: "gan",
  аньхо: "hui",
  anhui: "hui",
  安徽: "hui",
  гуанси: "pinghua",
  guangxi: "pinghua",
  广西: "pinghua",
  индия: "hakka",
  india: "hakka",
  印度: "hakka",
  калькут: "hakka",
};

export interface Filters {
  q: string;
  tags: Set<string>;
  tones: "" | "4" | "6" | "8";
  entering: "" | "0" | "1";
  region: "" | "n" | "c" | "s";
}

const haystack = (d: Dialect) =>
  [
    d.zh,
    d.py,
    d.id,
    ...Object.values(d.name),
    ...Object.values(d.d),
    ...Object.values(d.a),
    ...d.tags.flatMap((t) => Object.values(TAG[t])),
    ...d.cities.flatMap((c) => Object.values(CITY[c])),
  ]
    .join(" ")
    .toLowerCase();

export function search(all: Dialect[], f: Filters): Dialect[] {
  const q = f.q.trim().toLowerCase();
  const num = q.match(/\d+/);
  const syn = q
    ? Object.keys(SYN)
        .filter((k) => q.includes(k))
        .map((k) => SYN[k])
    : [];
  return all.filter((d) => {
    if (f.tones === "4" && d.t > 5) return false;
    if (f.tones === "6" && (d.t < 6 || d.t > 7)) return false;
    if (f.tones === "8" && d.t < 8) return false;
    if (f.entering && String(d.e) !== f.entering) return false;
    if (f.region && d.r !== f.region) return false;
    for (const t of f.tags) if (!d.tags.includes(t)) return false;
    if (!q) return true;
    if (syn.includes(d.id)) return true;
    if (num && +num[0] === d.t) return true;
    const h = haystack(d);
    return q.split(/\s+/).some((w) => w.length > 1 && h.includes(w));
  });
}
