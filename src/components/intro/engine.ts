import type { Lang } from "@/lib/i18n";
import {
  arrivals,
  AUTO_STOP,
  INTRO,
  INTRO_CARDS,
  smashSpeed,
  type IntroKind,
} from "@/lib/intro-content";

type Sprite = { img: HTMLCanvasElement; w: number; h: number };
type Card = {
  s: Sprite;
  kind: IntroKind;
  x: number;
  y: number;
  r: number;
  at: number;
  landed: boolean;
  fly: null | { vx: number; vy: number; vr: number };
};
type Shard = {
  s: Sprite;
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  vr: number;
  vz: number;
  z: number;
  flip: number;
  vf: number;
};

const TEAL = [0, 59, 61] as const,
  RED = [122, 24, 14] as const;
const LOOK: Record<IntroKind, { bg: string; ink: string; soft: string }> = {
  sms: { bg: "#ffffff", ink: "#29231e", soft: "#7a7068" },
  alert: { bg: "#d1301f", ink: "#ffffff", soft: "#ffd9d2" },
  call: { bg: "#1d1f24", ink: "#ffffff", soft: "#aab0ba" },
  win: { bg: "#f5b52e", ink: "#4a1406", soft: "#8a4a10" },
  code: { bg: "#d7ecec", ink: "#0b3a41", soft: "#47757a" },
};

function drawCard(kind: IntroKind, from: string, text: string, w: number, dpr: number): Sprite {
  const img = document.createElement("canvas"),
    c = img.getContext("2d")!;
  const pad = w * 0.075,
    size = w * 0.1,
    head = w * 0.058,
    look = LOOK[kind];
  const font = `700 ${size}px Anek, system-ui, sans-serif`;
  c.font = font;
  const room = w - pad * 2 - (kind === "call" ? w * 0.3 : 0),
    lines: string[] = [""];
  for (const word of text.split(" ")) {
    const next = `${lines[lines.length - 1]} ${word}`.trim();
    if (c.measureText(next).width > room && lines[lines.length - 1]) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  const h = pad * 2 + head * 1.7 + lines.length * size * 1.35;
  img.width = Math.ceil(w * dpr);
  img.height = Math.ceil(h * dpr);
  c.scale(dpr, dpr);
  c.fillStyle = look.bg;
  c.beginPath();
  c.roundRect(0, 0, w, h, kind === "win" ? 5 : w * 0.06);
  c.fill();
  if (kind === "win") {
    c.strokeStyle = look.ink;
    c.lineWidth = 2;
    c.setLineDash([7, 6]);
    c.strokeRect(7, 7, w - 14, h - 14);
    c.setLineDash([]);
  }
  c.textBaseline = "middle";
  c.font = `600 ${head}px system-ui, sans-serif`;
  c.fillStyle = look.soft;
  c.fillText(from, pad, pad + head * 0.6);
  c.font = font;
  c.fillStyle = look.ink;
  lines.forEach((l, i) => c.fillText(l, pad, pad + head * 1.7 + size * (0.7 + i * 1.35)));
  if (kind === "call")
    for (const [x, color] of [
      [0.72, "#2fa35b"],
      [0.88, "#e0412f"],
    ] as const) {
      c.fillStyle = color;
      c.beginPath();
      c.arc(w * x, h / 2, w * 0.065, 0, 7);
      c.fill();
      c.strokeStyle = "#fff";
      c.lineWidth = w * 0.017;
      c.lineCap = "round";
      c.beginPath();
      c.arc(w * x, h / 2 + w * 0.015, w * 0.03, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
    }
  return { img, w, h };
}

/** Short synthesised sounds, only if the visitor turned sound on. */
function createSound() {
  let ctx: AudioContext | null = null;
  const tone = (from: number, to: number, time: number, gain: number, type: OscillatorType) => {
    if (!ctx) return;
    const o = ctx.createOscillator(),
      g = ctx.createGain(),
      t = ctx.currentTime;
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + time);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + time);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + time);
  };
  return {
    toggle(on: boolean) {
      if (on) {
        ctx ??= new AudioContext();
        void ctx.resume();
      } else {
        void ctx?.close();
        ctx = null;
      }
    },
    ping: (i: number) => tone(620 + (i % 5) * 130, 420, 0.09, 0.05, "square"),
    smash() {
      tone(170, 28, 0.9, 0.5, "sine");
      if (!ctx) return;
      const n = ctx.sampleRate,
        b = ctx.createBuffer(1, n, n),
        d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 5;
      const src = ctx.createBufferSource(),
        g = ctx.createGain();
      src.buffer = b;
      g.gain.value = 0.22;
      src.connect(g).connect(ctx.destination);
      src.start();
    },
    close() {
      void ctx?.close();
      ctx = null;
    },
  };
}

type Options = {
  canvas: HTMLCanvasElement;
  button: HTMLElement;
  lang: Lang;
  onSmash: () => void;
  onReveal: () => void;
  onDone: () => void;
};
export type IntroControl = { stop: () => void; skip: () => void; sound: (on: boolean) => void };

export async function runIntro({
  canvas,
  button,
  lang,
  onSmash,
  onReveal,
  onDone,
}: Options): Promise<IntroControl> {
  const word = INTRO.stop[lang];
  await Promise.race([
    document.fonts.load("700 40px Anek", word + INTRO_CARDS.map((c) => c.text[lang]).join("")),
    new Promise((r) => setTimeout(r, 350)),
  ]).catch(() => {});
  const c = canvas.getContext("2d")!;
  const memory = (navigator as { deviceMemory?: number }).deviceMemory ?? 8;
  const dpr = Math.min(window.devicePixelRatio || 1, memory <= 4 ? 1.5 : 2);
  let W = 0,
    H = 0;
  const size = () => {
    W = innerWidth;
    H = innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
  };
  size();
  addEventListener("resize", size);
  const sound = createSound();

  const cw = Math.min(360, Math.max(205, W * 0.56));
  const sprites = INTRO_CARDS.map((x) => ({
    kind: x.kind,
    s: drawCard(x.kind, x.from[lang], x.text[lang], cw, dpr),
  }));
  const count = Math.min(
    memory <= 4 ? 34 : 54,
    Math.max(26, Math.round(((W * H) / (cw * cw * 0.4)) * 2.6)),
  );
  const times = arrivals(count);
  // Golden-ratio scatter: looks random, but always covers the whole screen.
  const cards: Card[] = times.map((at, i) => {
    const pickd = sprites[(i * 5) % sprites.length]!;
    const first = i === 0;
    return {
      ...pickd,
      at,
      landed: false,
      fly: null,
      x: first ? W / 2 : ((i * 0.618034 + 0.13) % 1) * W,
      y: first ? H * 0.34 : ((i * 0.754878 + 0.31) % 1) * H,
      r: first ? -0.04 : (((i * 0.37) % 1) - 0.5) * 0.7,
    };
  });
  let shards: Shard[] = [],
    shake = 0,
    start = performance.now(),
    last = start,
    hit = -1,
    sim = 0,
    revealed = false,
    over = false,
    raf = 0,
    ox = W / 2,
    oy = H / 2;

  const finish = () => {
    if (over) return;
    over = true;
    cancelAnimationFrame(raf);
    removeEventListener("resize", size);
    canvas.removeEventListener("pointerdown", flick);
    sound.close();
    onDone();
  };
  const smash = () => {
    if (hit >= 0 || over) return;
    const b = button.getBoundingClientRect(),
      now = performance.now();
    ox = b.left + b.width / 2;
    oy = b.top + b.height / 2;
    hit = now;
    shake = 34;
    const cols = 4,
      rows = 2;
    for (const k of cards) {
      if ((now - start) / 1000 < k.at || k.fly) continue;
      const cos = Math.cos(k.r),
        sin = Math.sin(k.r);
      for (let i = 0; i < cols * rows; i++) {
        const sw = k.s.w / cols,
          sh = k.s.h / rows,
          sx = (i % cols) * sw,
          sy = Math.floor(i / cols) * sh;
        const lx = sx + sw / 2 - k.s.w / 2,
          ly = sy + sh / 2 - k.s.h / 2,
          x = k.x + lx * cos - ly * sin,
          y = k.y + lx * sin + ly * cos;
        const a = Math.atan2(y - oy, x - ox) + (Math.random() - 0.5) * 0.7,
          v = 500 + Math.random() * 1500;
        shards.push({
          s: k.s,
          sx,
          sy,
          sw,
          sh,
          x,
          y,
          r: k.r,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 500,
          vr: (Math.random() - 0.5) * 14,
          vz: Math.random() < 0.12 ? 2.5 + Math.random() * 3 : Math.random() * 0.8,
          z: 1,
          flip: 0,
          vf: (Math.random() - 0.5) * 16,
        });
      }
    }
    // Nearest to the camera last.
    shards = shards.sort((a, b2) => a.vz - b2.vz);
    sound.smash();
    navigator.vibrate?.([30, 40, 90]);
    onSmash();
  };
  /** Before the big hit, single cards can be knocked away. */
  function flick(e: PointerEvent) {
    if (hit >= 0) return;
    const t = (performance.now() - start) / 1000;
    for (let i = cards.length - 1; i >= 0; i--) {
      const k = cards[i]!;
      if (
        t < k.at ||
        k.fly ||
        Math.abs(e.clientX - k.x) > k.s.w / 2 ||
        Math.abs(e.clientY - k.y) > k.s.h / 2
      )
        continue;
      k.fly = {
        vx: (k.x - e.clientX) * 9 + (Math.random() - 0.5) * 900,
        vy: -900 - Math.random() * 500,
        vr: (Math.random() - 0.5) * 16,
      };
      shake = Math.max(shake, 7);
      navigator.vibrate?.(12);
      return;
    }
  }
  canvas.addEventListener("pointerdown", flick);

  const frame = (now: number) => {
    if (over) return;
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    const t = (now - start) / 1000;
    if (hit < 0 && t > AUTO_STOP) smash();
    const panic = Math.min(1, Math.max(0, (t - 0.8) / 3.4));
    shake *= Math.exp(-dt * (hit >= 0 ? 5 : 9));
    const jx = (Math.random() - 0.5) * shake,
      jy = (Math.random() - 0.5) * shake;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (hit < 0) {
      const mix = panic * 0.9;
      c.fillStyle = `rgb(${TEAL.map((v, i) => Math.round(v + (RED[i]! - v) * mix)).join()})`;
      c.fillRect(0, 0, W, H);
      const zoom = 1 + panic * 0.06;
      c.translate(W / 2 + jx, H / 2 + jy);
      c.scale(zoom, zoom);
      c.translate(-W / 2, -H / 2);
      cards.forEach((k, i) => {
        const age = t - k.at;
        if (age < 0) return;
        if (!k.landed) {
          k.landed = true;
          sound.ping(i);
        }
        if (k.fly) {
          k.fly.vy += 2600 * dt;
          k.x += k.fly.vx * dt;
          k.y += k.fly.vy * dt;
          k.r += k.fly.vr * dt;
          if (k.y > H + 400) return;
        }
        const p = Math.min(1, age / 0.24),
          slam =
            p < 1
              ? 1 + (1 - p) ** 2 * 1.9
              : 1 + Math.sin(Math.min(1, (age - 0.24) / 0.3) * Math.PI) * -0.035;
        if (p === 1 && age - dt < 0.24) shake = Math.max(shake, 5 + panic * 9);
        const buzz =
          k.kind === "call" ? Math.sin(t * 75) * 0.022 * (Math.sin(t * 5) > 0 ? 1 : 0) : 0;
        const nerves = panic * 0.02 * Math.sin(t * 31 + i * 2.1);
        c.save();
        c.globalAlpha = Math.min(1, p * 2.2);
        c.translate(k.x + nerves * 90, k.y);
        c.rotate(k.r + buzz + nerves);
        c.scale(slam, slam);
        c.fillStyle = "rgba(0,0,0,.24)";
        c.beginPath();
        c.roundRect(-k.s.w / 2 + 3, -k.s.h / 2 + 7 * slam, k.s.w, k.s.h, 14);
        c.fill();
        c.drawImage(k.s.img, -k.s.w / 2, -k.s.h / 2, k.s.w, k.s.h);
        c.restore();
      });
    } else {
      const real = (now - hit) / 1000,
        step = dt * smashSpeed(real);
      sim += step;
      const reach = Math.hypot(W, H);
      c.fillStyle = `rgb(${TEAL.join()})`;
      c.fillRect(0, 0, W, H);
      // The page opens from the point of impact.
      const open = Math.max(0, real - 0.8) / 0.75;
      if (open > 0) {
        if (!revealed) {
          revealed = true;
          onReveal();
        }
        c.globalCompositeOperation = "destination-out";
        c.beginPath();
        c.arc(ox, oy, Math.min(1, open * open) * reach, 0, 7);
        c.fill();
        c.globalCompositeOperation = "source-over";
        if (open < 1.1) {
          c.strokeStyle = "#f5b52e";
          c.lineWidth = 26 * Math.max(0, 1.1 - open);
          c.beginPath();
          c.arc(ox, oy, open * open * reach, 0, 7);
          c.stroke();
        }
      }
      c.translate(jx, jy);
      const wave = Math.min(1, sim / 0.16);
      if (wave < 1) {
        c.strokeStyle = `rgba(255,255,255,${(1 - wave) * 0.9})`;
        c.lineWidth = 5 + 40 * (1 - wave);
        c.beginPath();
        c.arc(ox, oy, wave * reach * 0.8, 0, 7);
        c.stroke();
      }
      const drawShard = (s: Shard) => {
        s.vy += 2300 * step;
        s.x += s.vx * step;
        s.y += s.vy * step;
        s.r += s.vr * step;
        s.flip += s.vf * step;
        s.z += s.vz * step * 3;
        if (s.y > H + 300 * s.z || s.z > 9) return;
        c.save();
        c.translate(s.x + (s.x - W / 2) * (s.z - 1) * 0.5, s.y);
        c.rotate(s.r);
        c.scale(s.z * Math.cos(s.flip), s.z);
        c.drawImage(
          s.s.img,
          s.sx * dpr,
          s.sy * dpr,
          s.sw * dpr,
          s.sh * dpr,
          -s.sw / 2,
          -s.sh / 2,
          s.sw,
          s.sh,
        );
        c.restore();
      };
      const near = Math.floor(shards.length * 0.88);
      for (let i = 0; i < near; i++) drawShard(shards[i]!);
      // The word lands on top of the wreckage, then the camera flies through it.
      const inn = Math.min(1, real / 0.13),
        out = Math.max(0, real - 0.72) / 0.38;
      if (out < 1) {
        c.save();
        c.translate(W / 2, H * 0.44);
        c.rotate(-0.05);
        c.font = "700 100px Anek, system-ui, sans-serif";
        const fit = Math.min((W * 0.9) / c.measureText(word).width, (H * 0.42) / 100);
        const k = fit * (1 + (1 - inn) * 0.9 + real * 0.05) * (1 + out ** 3 * 14);
        c.globalAlpha = Math.min(1, inn * 2) * (1 - out ** 2);
        c.scale(k, k);
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillStyle = "#7a180e";
        c.fillText(word, 2.5, 4);
        c.fillStyle = "#f5b52e";
        c.fillText(word, 0, 0);
        c.restore();
      }
      for (let i = near; i < shards.length; i++) drawShard(shards[i]!);
      // One soft flash at the moment of impact.
      if (real < 0.14) {
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        c.fillStyle = `rgba(255,248,230,${0.55 * (1 - real / 0.14)})`;
        c.fillRect(0, 0, W, H);
      }
      if (real > 2.5) {
        finish();
        return;
      }
    }
    raf = requestAnimationFrame(frame);
  };
  start = last = performance.now();
  raf = requestAnimationFrame(frame);
  return {
    stop: smash,
    skip: () => {
      onReveal();
      finish();
    },
    sound: sound.toggle,
  };
}
