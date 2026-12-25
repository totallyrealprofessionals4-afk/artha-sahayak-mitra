import layout from "@/assets/quilt/layout.json";
import type { ArtName } from "@/lib/quilt";

/**
 * Draws the embroidery. Each stitch is six bytes (position, angle, length and thread colour) made by
 * tools/quilt/make_quilt.py. A picture is drawn once and then costs nothing; only new stitches are
 * painted while it is being sewn.
 */
export type Group = { art: string; n: number; door?: string; box?: number[] };
export type Layout = { w: number; h: number; back: number; groups: Group[] };
export const LAYOUTS = layout as unknown as Record<ArtName, Layout>;

const FILES = import.meta.glob<string>("../../assets/quilt/*.bin", {
  query: "?url",
  import: "default",
  eager: true,
});
const loaded = new Map<ArtName, Promise<DataView>>();
export function loadArt(name: ArtName): Promise<DataView> {
  let p = loaded.get(name);
  if (!p) {
    const url = FILES[`../../assets/quilt/${name}.bin`] ?? "";
    p = url.startsWith("data:")
      ? Promise.resolve(
          new DataView(
            Uint8Array.from(atob(url.slice(url.indexOf(",") + 1)), (c) => c.charCodeAt(0)).buffer,
          ),
        )
      : fetch(url).then(async (r) => {
          if (!r.ok) throw new Error("art");
          return new DataView(await r.arrayBuffer());
        });
    p.catch(() => loaded.delete(name));
    loaded.set(name, p);
  }
  return p;
}

export function painter(
  ctx: CanvasRenderingContext2D,
  data: DataView,
  scale: number,
  colours: string[],
) {
  const segment = (i: number, dy: number) => {
    const o = i * 6,
      x = (data.getUint16(o, true) / 32) * scale,
      y = (data.getUint16(o + 2, true) / 32) * scale + dy,
      a = (data.getUint8(o + 4) / 255) * Math.PI,
      half = (Math.max(1, (data.getUint8(o + 5) >> 4) - 2.6) / 2) * scale,
      cx = Math.cos(a) * half,
      cy = Math.sin(a) * half;
    ctx.moveTo(x - cx, y - cy);
    ctx.lineTo(x + cx, y + cy);
  };
  const colourOf = (i: number) => data.getUint8(i * 6 + 5) & 15;
  return (from: number, to: number, glow?: string) => {
    if (to <= from) return;
    ctx.lineCap = "round";
    ctx.lineWidth = 3.2 * scale;
    ctx.strokeStyle = "rgba(0,0,0,.42)";
    ctx.beginPath();
    for (let i = from; i < to; i++) if (colourOf(i) !== 7) segment(i, 1.3 * scale);
    ctx.stroke();
    const used = new Map<number, number[]>();
    for (let i = from; i < to; i++) {
      const c = colourOf(i),
        list = used.get(c);
      if (list) list.push(i);
      else used.set(c, [i]);
    }
    for (const [c, list] of used) {
      ctx.lineWidth = (c === 7 ? 2.2 : 3) * scale;
      ctx.strokeStyle = glow && c !== 7 ? glow : (colours[c] ?? colours[0]!);
      ctx.beginPath();
      for (const i of list) segment(i, 0);
      ctx.stroke();
      if (c === 7) continue;
      // The light side of the thread.
      ctx.lineWidth = 0.9 * scale;
      ctx.strokeStyle = "rgba(255,255,255,.28)";
      ctx.beginPath();
      for (const i of list) segment(i, -0.8 * scale);
      ctx.stroke();
    }
  };
}
