import { useEffect, useRef } from "react";
import { LAYOUTS, loadArt, painter } from "./draw";
import { usePrefs } from "@/lib/prefs";
import { CLOTH, type ArtName, type Cloth } from "@/lib/quilt";
import { THEMES, type Theme } from "@/lib/themes";

const still = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.hasAttribute("data-calm");

type Props = {
  name: ArtName;
  /** The cloth it is sewn on. Defaults to the visitor's own. */
  cloth?: Cloth;
  /** Another theme's threads, for previews. */
  theme?: Theme;
  /** Drawn on the language cloths, which lie over the page. */
  front?: boolean;
  className?: string;
  /** Sews itself in when first seen. */
  sew?: boolean;
  /** A picture to light up, by its door name. */
  lit?: string | null;
};

/** One embroidered picture. Hidden layouts (display: none) are never downloaded. */
export function StitchArt({
  name,
  cloth = "theme",
  className = "",
  sew = false,
  lit = null,
  theme,
  front = false,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const flash = useRef<(door: string) => void>(() => {});
  const info = LAYOUTS[name];
  const own = usePrefs().theme;
  const dye = theme ?? (cloth === "theme" ? own : "bengal");

  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let gone = false,
      frame = 0,
      width = 0,
      sewn = !sew || still(),
      sewing = false;
    let paint: ReturnType<typeof painter> | null = null;
    const total = info.back + info.groups.reduce((n, g) => n + g.n, 0);
    const starts = info.groups.map(
      (_, i) => info.back + info.groups.slice(0, i).reduce((n, g) => n + g.n, 0),
    );

    const colours = THEMES[dye].threads.map((c, i) =>
      i === 7 && cloth !== "theme" ? CLOTH[cloth].tone : c,
    );
    const draw = async () => {
      const w = canvas.clientWidth;
      if (!w || w === width || sewing) return;
      const data = await loadArt(name).catch(() => null);
      if (!data || gone) return;
      width = w;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round((w * ratio * info.h) / info.w);
      paint = painter(ctx, data, canvas.width / info.w, colours);
      if (sewn) {
        paint(0, total);
        return;
      }
      // The border and ripples run first, then every picture at once, each a little later than the last.
      sewing = true;
      const tracks = [
        { from: 0, n: info.back, delay: 0, time: 1500, done: 0 },
        ...info.groups.map((g, i) => ({
          from: starts[i] ?? 0,
          n: g.n,
          delay: 250 + (i % 11) * 110,
          time: 1300,
          done: 0,
        })),
      ];
      const t0 = performance.now();
      const step = (now: number) => {
        if (gone || !paint) return;
        let busy = false;
        for (const t of tracks) {
          const k = Math.min(1, Math.max(0, (now - t0 - t.delay) / t.time)),
            next = Math.floor(t.n * k * (2 - k));
          paint(t.from + t.done, t.from + next);
          t.done = next;
          if (k < 1) busy = true;
        }
        if (busy) frame = requestAnimationFrame(step);
        else {
          sewn = true;
          sewing = false;
          void draw();
        }
      };
      frame = requestAnimationFrame(step);
    };

    flash.current = (door) => {
      const i = info.groups.findIndex((g) => g.door === door),
        g = info.groups[i],
        from = starts[i];
      if (!g || from === undefined || !paint || !sewn || still()) return;
      cancelAnimationFrame(frame);
      const t0 = performance.now();
      let head = 0,
        tail = 0;
      const step = (now: number) => {
        if (gone || !paint) return;
        const at = ((now - t0) / 520) * g.n,
          h = Math.min(g.n, Math.floor(at)),
          t = Math.min(g.n, Math.max(0, Math.floor(at - g.n * 0.45)));
        paint(from + head, from + h, "#fffaf0");
        paint(from + tail, from + t);
        head = h;
        tail = t;
        if (tail < g.n) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    // Wait for the picture to be on screen, and for the opening to finish on Home.
    let started = false,
      seen = false;
    const root = document.documentElement;
    const start = () => {
      if (started || !seen || root.dataset["intro"] === "on") return;
      if (!front && root.dataset["pick"]) return;
      started = true;
      void draw();
    };
    const look = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        seen = true;
        start();
      }
    });
    look.observe(canvas);
    const opening = new MutationObserver(start);
    opening.observe(root, { attributes: true, attributeFilter: ["data-intro", "data-pick"] });
    const size = new ResizeObserver(() => {
      if (started) void draw();
    });
    size.observe(canvas);
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      look.disconnect();
      opening.disconnect();
      size.disconnect();
    };
  }, [name, cloth, dye, front, sew, info]);

  useEffect(() => {
    if (lit) flash.current(lit);
  }, [lit]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`block w-full ${className}`}
      style={{ aspectRatio: `${info.w} / ${info.h}` }}
    />
  );
}
