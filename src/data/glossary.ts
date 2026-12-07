import type { GlossItem } from "./types";

export const GLOSSARY: GlossItem[] = [
  {
    k: "topolect",
    zh: "方言",
    py: "fāngyán",
    t: { ru: "Тополект", en: "Topolect" },
    d: {
      ru: "Буквально «речь места». Термин В. Мэйра нейтрален: не решает, «диалект» это или «язык».",
      en: "Literally “speech of a place”. Victor Mair’s term stays neutral on “dialect vs language”.",
    },
    a: {
      ru: "По западному критерию взаимопонимания кантонский и мандарин считаются разными языками; в китайской традиции их объединяет общее письмо и история. Похожая ситуация у разновидностей арабского.",
      en: "By mutual-intelligibility, Cantonese and Mandarin are separate languages; Chinese tradition unites them by script and history, much like varieties of Arabic.",
    },
  },
  {
    k: "putonghua",
    zh: "普通话",
    py: "pǔtōnghuà",
    t: { ru: "Путунхуа", en: "Putonghua" },
    d: {
      ru: "«Общая речь», официальный стандарт КНР на базе пекинского произношения.",
      en: "“Common speech”, the PRC standard based on Beijing pronunciation.",
    },
    a: {
      ru: "Роль похожа на хинди как язык межрегионального общения в Индии.",
      en: "Its role resembles Hindi as a link language across India.",
    },
  },
  {
    k: "tone",
    zh: "声调",
    py: "shēngdiào",
    t: { ru: "Тон", en: "Tone" },
    d: {
      ru: "Высотный рисунок слога, который меняет смысл: mā «мать» и mǎ «лошадь».",
      en: "The pitch pattern of a syllable that changes meaning: mā “mother”, mǎ “horse”.",
    },
    a: {
      ru: "В русском интонация меняет тип фразы («Он пришёл?»), в китайском меняет само слово. Тоны есть и в йоруба, и во вьетнамском.",
      en: "In English pitch marks a question; in Chinese it changes the word itself, as in Yoruba or Vietnamese.",
    },
  },
  {
    k: "checked",
    zh: "入声",
    py: "rùshēng",
    t: { ru: "Входящий тон", en: "Checked tone" },
    d: {
      ru: "Короткий слог, оборванный согласным -p, -t, -k или гортанной смычкой. В мандарине почти исчез, на юге жив.",
      en: "A short syllable cut off by -p, -t, -k or a glottal stop. Mostly lost in Mandarin, alive in the south.",
    },
    a: {
      ru: "На полотне он виден как резкая точка-удар кистью.",
      en: "On the canvas it appears as a sharp dot of the brush.",
    },
  },
  {
    k: "chao",
    zh: "五度标记",
    py: "wǔdù biāojì",
    t: { ru: "Тоновые цифры Чао", en: "Chao tone numbers" },
    d: {
      ru: "Система Чжао Юаньжэня: высота голоса по шкале 1–5. «214»: голос опускается и снова поднимается.",
      en: "Yuen Ren Chao’s system: pitch on a 1–5 scale. “214” dips then rises.",
    },
    a: {
      ru: "Похоже на нотную запись мелодии слога; именно по этим цифрам рисуются мазки.",
      en: "Like musical notation for a syllable; the brushstrokes are drawn from these numbers.",
    },
  },
  {
    k: "shufa",
    zh: "书法",
    py: "shūfǎ",
    t: { ru: "Каллиграфия", en: "Calligraphy" },
    d: {
      ru: "Искусство письма кистью. Стили: 楷 уставной, 行 полускоропись, 草 скоропись, 隶 канцелярский, 篆 печатный.",
      en: "The art of brush writing. Styles: 楷 regular, 行 running, 草 cursive, 隶 clerical, 篆 seal.",
    },
    a: {
      ru: "Ранг искусства такой же, как у иконописи в России или арабской каллиграфии в исламском мире.",
      en: "Its status is like icon painting in Russia or Arabic calligraphy in the Islamic world.",
    },
  },
  {
    k: "hanzi",
    zh: "汉字",
    py: "hànzì",
    t: { ru: "Иероглифы", en: "Hanzi" },
    d: {
      ru: "Знаки обозначают смысл, а не звук, поэтому один текст читают на любом тополекте по-своему.",
      en: "Characters encode meaning rather than sound, so one text can be read aloud in any topolect.",
    },
    a: {
      ru: "Как цифра «7»: её понимают все, а читают «семь», «seven», «sete».",
      en: "Like the digit “7”: read “seven”, “sieben” or “sete”, understood by all.",
    },
  },
  {
    k: "huaqiao",
    zh: "华侨",
    py: "huáqiáo",
    t: { ru: "Хуацяо", en: "Huaqiao" },
    d: {
      ru: "Китайцы, живущие за рубежом. Диаспоры часто говорят не на мандарине, а на юэ, минь или хакка.",
      en: "Overseas Chinese. Diasporas often speak Yue, Min or Hakka rather than Mandarin.",
    },
    a: {
      ru: "Как русскоязычная эмиграция сохраняет дореформенные слова, диаспоры хранят старые формы речи.",
      en: "Like émigré communities everywhere, they often preserve older forms of speech.",
    },
  },
];
