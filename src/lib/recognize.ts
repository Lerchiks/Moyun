import type { Dialect } from "../data/types";

/** Детерминированный псевдослучайный генератор (Park–Miller) */
export function rnd(seed: number) {
  let x = seed % 2147483647 || 1;
  return () => (x = (x * 16807) % 2147483647) / 2147483647;
}
const hash = (s: string) => [...s].reduce((a, c) => a + c.charCodeAt(0), 1);

export interface Score {
  d: Dialect;
  p: number;
}

/**
 * ИМИТАЦИЯ классификатора тополектов.
 * В продукте здесь вызов модели (напр. wav2vec2/Whisper, дообученной на KeSpeech).
 */
export function recognize(
  all: Dialect[],
  seedId: string,
  fileName = "",
): Score[] {
  const base = all.find((d) => d.id === seedId)!;
  const r = rnd(hash(seedId + fileName));
  const raw = all.map((d) => ({
    d,
    v:
      d === base
        ? 2.2 + r()
        : d.rel.includes(base.id) || base.rel.includes(d.id)
          ? 0.6 + r() * 0.6
          : r() * 0.35,
  }));
  const sum = raw.reduce((a, b) => a + b.v, 0);
  return raw
    .sort((a, b) => b.v - a.v)
    .slice(0, 3)
    .map((x) => ({ d: x.d, p: Math.round((x.v / sum) * 100) }));
}

/** Угадываем стартовую группу по имени файла (только для демо) */
export const guessFromFile = (all: Dialect[], name: string) =>
  all[hash(name) % all.length];

/** Огибающая громкости записи: 64 значения 0..1, управляют толщиной мазков */
export async function envelope(file: File, bins = 64): Promise<number[]> {
  try {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ac = new AC();
    const buf = await ac.decodeAudioData(await file.arrayBuffer());
    const ch = buf.getChannelData(0);
    const step = Math.max(8, Math.floor(ch.length / bins));
    const env: number[] = [];
    for (let i = 0; i < bins; i++) {
      let s = 0;
      for (let j = 0; j < step; j += 8) s += (ch[i * step + j] ?? 0) ** 2;
      env.push(Math.sqrt(s / (step / 8)));
    }
    ac.close?.();
    const mx = Math.max(...env) || 1;
    return env.map((v) => v / mx);
  } catch {
    return Array.from(
      { length: bins },
      (_, i) => 0.4 + 0.4 * Math.abs(Math.sin(i * 0.7)),
    );
  }
}
