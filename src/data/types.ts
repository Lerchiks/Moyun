export type Lang = "ru" | "en";
export type L3 = Record<Lang, string>;

export interface Dialect {
  id: string;
  zh: string;
  py: string;
  /** регион: n север, c центр, s юг и побережье */
  r: "n" | "c" | "s";
  /** число тонов */
  t: number;
  /** 1: входящий тон (入声) сохранён */
  e: 0 | 1;
  /** носителей, млн (оценка) */
  sp: string;
  /** кистевой шрифт для полотна */
  font: string;
  /** «Здравствуйте» и транскрипция */
  hello?: [string, string];
  /** тоновые контуры по Чао; одна цифра означает входящий тон */
  cont: number[];
  tags: string[];
  rel: string[];
  cities: string[];
  name: L3;
  d: L3;
  a: L3;
}

export interface GlossItem {
  k: string;
  zh: string;
  py: string;
  t: L3;
  d: L3;
  a: L3;
}
