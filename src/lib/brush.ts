import type { Dialect } from "../data/types";
import { rnd } from "./recognize";

export interface Shape {
  x: number;
  y: number;
  i: number;
  c: number;
}

/** Мазок кисти: наложенные круги переменного радиуса с «рваным» краем */
function brush(
  ctx: CanvasRenderingContext2D,
  pts: [number, number][],
  w: number,
  col: string,
  r: () => number,
) {
  ctx.fillStyle = col;
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    const n = Math.max(2, Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.5);
    for (let j = 0; j < n; j++) {
      const t = j / n,
        p = (i + t) / (pts.length - 1);
      const rr =
        w *
        Math.sin(Math.PI * Math.min(1, p * 1.15 + 0.05)) *
        (0.82 + r() * 0.3);
      ctx.globalAlpha = 0.55 + r() * 0.35;
      ctx.beginPath();
      ctx.arc(
        a[0] + (b[0] - a[0]) * t + (r() - 0.5) * 1.4,
        a[1] + (b[1] - a[1]) * t + (r() - 0.5) * 1.4,
        Math.max(0.6, rr),
        0,
        7,
      );
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

/**
 * Генерация каллиграфического полотна.
 * Каждый тон рисуется мазком по цифрам Чао (55, 214…); одна цифра = входящий тон → короткая точка-удар.
 */
export function paint(
  cv: HTMLCanvasElement,
  d: Dialect,
  env: number[] | null,
  hi: number,
): Shape[] {
  const ctx = cv.getContext("2d")!;
  const W = cv.clientWidth,
    H = cv.clientHeight,
    dpr = devicePixelRatio || 1;
  cv.width = W * dpr;
  cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const css = getComputedStyle(document.documentElement);
  const ink = getComputedStyle(document.body).color,
    seal = css.getPropertyValue("--seal").trim(),
    mute = css.getPropertyValue("--mute").trim() || "#777";
  const r = rnd(d.id.length * 7919 + d.t * 31 + (env ? 17 : 0));
  const n = d.cont.length,
    cx = W / 2,
    cy = H / 2,
    len = Math.min(W, H) * 0.26;
  const shapes: Shape[] = [];

  d.cont.forEach((c, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n + 0.25;
    const x0 = cx + Math.cos(a) * W * 0.33,
      y0 = cy + Math.sin(a) * H * 0.3 - 8;
    const digs = String(c).split("").map(Number),
      checked = digs.length === 1;
    const amp = env ? env[(i * 7) % env.length] : 0.6;
    const w = (checked ? 7 : 3) + amp * 5,
      col = i === hi ? seal : ink;
    if (checked) {
      brush(
        ctx,
        [
          [x0, y0],
          [x0 + len * 0.12, y0 + len * 0.12],
        ],
        w * 1.5,
        col,
        r,
      );
    } else {
      const pts = digs.map(
        (v, k) =>
          [
            x0 - len / 2 + (k * len) / (digs.length - 1),
            y0 + (3 - v) * len * 0.18,
          ] as [number, number],
      );
      const sm: [number, number][] = [];
      for (let k = 0; k < pts.length - 1; k++)
        for (let q = 0; q < 6; q++) {
          const t = q / 6;
          sm.push([
            pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t,
            pts[k][1] +
              (pts[k + 1][1] - pts[k][1]) * t +
              Math.sin(t * Math.PI) * (r() - 0.5) * 5,
          ]);
        }
      sm.push(pts[pts.length - 1]);
      brush(ctx, sm, w, col, r);
    }
    shapes.push({ x: x0, y: y0, i, c });
    ctx.fillStyle = i === hi ? seal : mute;
    ctx.font = '12px "Noto Sans",sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(String(c), x0, y0 + len * 0.42);
  });

  const fs = Math.min(W * 0.17, H * 0.26);
  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `${fs}px "${d.font}","Ma Shan Zheng",serif`;
  ctx.fillText(d.hello ? d.hello[0] : "你好", cx, cy);
  // печать-иньчжан
  ctx.fillStyle = seal;
  ctx.fillRect(W - 62, H - 70, 42, 42);
  ctx.fillStyle = "#fff";
  ctx.font = '22px "Ma Shan Zheng",serif';
  ctx.fillText(d.zh.slice(0, 1), W - 41, H - 48);
  ctx.textBaseline = "alphabetic";
  return shapes;
}
