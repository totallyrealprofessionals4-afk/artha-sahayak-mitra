import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "./i18n";
import { cleanForSpeech, splitSentences } from "./apply";

export const LOCALE: Record<Lang, string> = { en: "en-IN", hi: "hi-IN", bn: "bn-IN" };

// ---------- Voice settings (per device) ----------
export type VoiceSettings = { voiceLang: Lang | null; rate: 0.75 | 1 | 1.25; review: boolean };
const SETTINGS_KEY = "artha.voice";
const DEFAULT_SETTINGS: VoiceSettings = { voiceLang: null, rate: 1, review: false };
export function readVoiceSettings(): VoiceSettings {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? "{}") };
  } catch {
    return DEFAULT_SETTINGS;
  }
}
export function useVoiceSettings() {
  const [settings, setSettings] = useState<VoiceSettings>(DEFAULT_SETTINGS);
  useEffect(() => {
    setSettings(readVoiceSettings());
  }, []);
  const update = useCallback((patch: Partial<VoiceSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
        /* phone-only */
      }
      return next;
    });
  }, []);
  return [settings, update] as const;
}

// ---------- Speech input ----------
type Alt = { transcript: string };
type Result = ArrayLike<Alt> & { isFinal: boolean };
type RecognitionEvent = { resultIndex: number; results: ArrayLike<Result> };
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
function getRecognitionCtor(): (new () => Recognition) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, unknown>;
  return (
    ((w["SpeechRecognition"] ?? w["webkitSpeechRecognition"]) as
      (new () => Recognition) | undefined) ?? null
  );
}
export type VoiceError = "denied" | "nohear" | "unsupported" | null;

/** Listens in the chosen language, shows live text, and stops after ~2 s of silence. Audio is never stored. */
export function useVoiceInput(lang: Lang, onFinal: (text: string) => void, silenceMs = 2000) {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const [interim, setInterim] = useState("");
  const [error, setError] = useState<VoiceError>(null);
  const ref = useRef<Recognition | null>(null);
  const finalText = useRef("");
  const timer = useRef<number | undefined>(undefined);
  const onFinalRef = useRef(onFinal);
  onFinalRef.current = onFinal;

  useEffect(() => {
    setSupported(getRecognitionCtor() !== null);
    return () => {
      window.clearTimeout(timer.current);
      ref.current?.abort();
    };
  }, []);

  const stop = useCallback(() => {
    window.clearTimeout(timer.current);
    ref.current?.stop();
  }, []);

  const start = useCallback(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) {
      setSupported(false);
      setError("unsupported");
      return;
    }
    stopSpeaking();
    setError(null);
    setInterim("");
    finalText.current = "";
    const rec = new Ctor();
    ref.current = rec;
    rec.lang = LOCALE[lang];
    rec.continuous = false;
    rec.interimResults = true; // Android Chrome repeats words in continuous mode
    const armSilence = () => {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => rec.stop(), silenceMs);
    };
    rec.onresult = (event) => {
      let done = "";
      let live = "";
      for (let i = 0; i < event.results.length; i++) {
        const r = event.results[i]!;
        const text = r[0]?.transcript ?? "";
        if (r.isFinal) done += (done ? " " : "") + text.trim();
        else live += text;
      }
      finalText.current = done || finalText.current;
      setInterim((done + " " + live).trim());
      if (!done && live) finalText.current = live.trim();
      armSilence();
    };
    rec.onerror = (e) =>
      setError(
        e.error === "not-allowed" || e.error === "service-not-allowed"
          ? "denied"
          : e.error === "no-speech" || e.error === "audio-capture"
            ? "nohear"
            : "nohear",
      );
    rec.onend = () => {
      window.clearTimeout(timer.current);
      setListening(false);
      const text = finalText.current.trim();
      setInterim("");
      if (text) onFinalRef.current(text);
    };
    try {
      rec.start();
      setListening(true);
      armSilence();
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => rec.stop(), 8000);
    } catch {
      setError("nohear");
    }
  }, [lang, silenceMs]);

  return { listening, supported, interim, error, start, stop, clearError: () => setError(null) };
}

// ---------- Speech output ----------
const audioCache = new Map<string, string[]>();
let activeToken = 0;

function pickVoice(lang: Lang) {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.replace("_", "-") === LOCALE[lang]) ??
    voices.find((v) => v.lang.startsWith(lang))
  );
}

/** Plays text sentence by sentence (fast start), reports the current sentence, and supports pause/resume/stop. */
export function useSpeaker() {
  const [sentences, setSentences] = useState<string[]>([]);
  const [index, setIndex] = useState(-1);
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");
  const token = useRef(0);
  const last = useRef<{ text: string; lang: Lang; rate: number } | null>(null);

  const stop = useCallback(() => {
    if (token.current === activeToken) {
      window.speechSynthesis?.cancel();
    }
    token.current = -1;
    setState("idle");
    setIndex(-1);
  }, []);

  const play = useCallback((text: string, lang: Lang, rate = 1, onDone?: () => void) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      onDone?.();
      return false;
    }
    window.speechSynthesis.cancel();
    const key = `${lang}:${text}`;
    const parts = audioCache.get(key) ?? splitSentences(cleanForSpeech(text, lang));
    audioCache.set(key, parts);
    last.current = { text, lang, rate };
    const my = ++activeToken;
    token.current = my;
    setSentences(parts);
    setState("playing");
    const voice = pickVoice(lang);
    const speakAt = (i: number) => {
      if (token.current !== my) return;
      if (i >= parts.length) {
        setState("idle");
        setIndex(-1);
        onDone?.();
        return;
      }
      setIndex(i);
      const u = new SpeechSynthesisUtterance(parts[i]!);
      u.lang = LOCALE[lang];
      u.rate = 0.92 * rate;
      if (voice) u.voice = voice;
      u.onend = () => speakAt(i + 1);
      u.onerror = () => speakAt(i + 1);
      window.speechSynthesis.speak(u);
    };
    speakAt(0);
    return true;
  }, []);

  const pause = useCallback(() => {
    window.speechSynthesis.pause();
    setState("paused");
  }, []);
  const resume = useCallback(() => {
    window.speechSynthesis.resume();
    setState("playing");
  }, []);
  const repeat = useCallback(() => {
    if (last.current) play(last.current.text, last.current.lang, last.current.rate);
  }, [play]);

  useEffect(() => {
    const leave = () => window.speechSynthesis?.cancel();
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      if (token.current === activeToken) window.speechSynthesis?.cancel();
    };
  }, []);

  return { sentences, index, state, play, pause, resume, stop, repeat };
}

/** Long answers are summarised for speaking: the first few sentences, with an option to read everything. */
export function speakableSummary(
  text: string,
  maxChars = 450,
): { short: string; truncated: boolean } {
  if (text.length <= maxChars) return { short: text, truncated: false };
  const parts = splitSentences(text);
  let out = "";
  for (const p of parts) {
    if ((out + " " + p).length > maxChars) break;
    out += (out ? " " : "") + p;
  }
  return { short: out || text.slice(0, maxChars), truncated: true };
}

// Backwards-compatible helpers used by older screens.
export function speakText(text: string, lang: Lang) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(cleanForSpeech(text, lang));
  u.lang = LOCALE[lang];
  u.rate = 0.92 * readVoiceSettings().rate;
  const v = pickVoice(lang);
  if (v) u.voice = v;
  window.speechSynthesis.speak(u);
  return true;
}
/** False only when the phone lists its voices and none can read this language. */
export function canSpeak(lang: Lang) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const voices = window.speechSynthesis.getVoices();
  return !voices.length || voices.some((v) => v.lang.toLowerCase().startsWith(lang));
}
/** Reads several pieces in a row and says which one is being read, so the page can point at it. */
export function speakParts(parts: string[], lang: Lang, onPart: (index: number | null) => void) {
  if (!canSpeak(lang)) return false;
  window.speechSynthesis.cancel();
  parts.forEach((text, i) => {
    const u = new SpeechSynthesisUtterance(cleanForSpeech(text, lang));
    u.lang = LOCALE[lang];
    u.rate = 0.88 * readVoiceSettings().rate;
    const v = pickVoice(lang);
    if (v) u.voice = v;
    u.onstart = () => onPart(i);
    u.onerror = () => onPart(null);
    if (i === parts.length - 1) u.onend = () => onPart(null);
    window.speechSynthesis.speak(u);
  });
  return true;
}
export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}
