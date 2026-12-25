import type { AppLang, Tri } from "./i18n";

/**
 * Five cloths. A language brings its own cloth unless the visitor has picked one in Settings.
 * Colours for the page itself are in src/styles.css under html[data-theme]; the thread colours are here
 * because the artwork is painted on a canvas. No React or DOM, so the native app can use this file.
 */
export type Theme = "bengal" | "sand" | "aurora" | "deccan" | "mist";
const s = (en: string, hi: string, bn: string): Tri => ({ en, hi, bn });

/** Same order as the colour numbers in tools/quilt/make_quilt.py. Index 7 is the quilting on the cloth itself. */
const BASE = [
  "#f6ecd6",
  "#e8ab3d",
  "#d9694a",
  "#dd8f8a",
  "#8fc49f",
  "#45a69d",
  "#a03a36",
  "#1b5c5a",
  "#1d2b2c",
  "#c08455",
  "#cfc9bd",
  "#7d4a34",
];
const dye = (base: string, change: Record<number, string>) => ({
  base,
  threads: BASE.map((c, i) => change[i] ?? c),
});
export const THEMES: Record<
  Theme,
  {
    name: Tri;
    base: string;
    threads: string[];
    /** Ending of the home artwork files. */ art: "" | "-sand" | "-aurora" | "-deccan" | "-mist";
  }
> = {
  bengal: {
    name: s("Bengal teal", "बंगाल का हरा-नीला", "বাংলার সবুজ-নীল"),
    art: "",
    ...dye("#073b3a", {}),
  },
  sand: {
    name: s("Indigo and gold", "नील और सोना", "নীল আর সোনালি"),
    art: "-sand",
    ...dye("#24345b", { 1: "#e8b04a", 2: "#e07f5f", 7: "#3f5082" }),
  },
  aurora: {
    name: s("Midnight blue", "आधी रात का नीला", "মাঝরাতের নীল"),
    art: "-aurora",
    ...dye("#101c35", {
      1: "#7fd4e2",
      2: "#5b8fe0",
      3: "#bdbdf0",
      5: "#4fa3c9",
      6: "#8a7bd8",
      7: "#2b3d66",
    }),
  },
  deccan: {
    name: s("Deccan clay", "दक्कन की मिट्टी", "দাক্ষিণাত্যের মাটি"),
    art: "-deccan",
    ...dye("#7f3422", {
      1: "#f0b860",
      2: "#e59465",
      3: "#e6b08e",
      4: "#bcc78f",
      5: "#d9c9a8",
      6: "#4a1d14",
      7: "#a0513a",
      8: "#30383a",
    }),
  },
  mist: {
    name: s("Mountain mist", "पहाड़ी धुंध", "পাহাড়ি কুয়াশা"),
    art: "-mist",
    ...dye("#24445a", {
      1: "#e0b35c",
      2: "#d58a63",
      3: "#d3a6c6",
      4: "#a9cdb9",
      5: "#8fc0d6",
      6: "#76456b",
      7: "#42677f",
    }),
  },
};
export const THEME_IDS = Object.keys(THEMES) as Theme[];
export const isTheme = (v: unknown): v is Theme => typeof v === "string" && v in THEMES;
export const THEME_FOR: Record<AppLang, Theme> = {
  bn: "bengal",
  hi: "sand",
  en: "aurora",
  mr: "deccan",
  ks: "mist",
};

/** Words on the language cloths, each in its own language. */
export const CLOTHS: Record<
  AppLang,
  { welcome: string; line: string; go: string; pending?: boolean }
> = {
  bn: { welcome: "স্বাগতম", line: "এখন থেকে সবকিছু বাংলায়।", go: "বাংলায় চলুন" },
  hi: { welcome: "स्वागत है", line: "अब से सब कुछ हिंदी में।", go: "हिंदी में आगे बढ़ें" },
  en: {
    welcome: "Welcome",
    line: "Everything from here is in English.",
    go: "Continue in English",
  },
  mr: {
    welcome: "स्वागत आहे",
    line: "मराठी भाषांतर अजून तयार नाही. तोपर्यंत मजकूर हिंदीत दिसेल.",
    go: "पुढे चला",
    pending: true,
  },
  // Only the greeting is Kashmiri. The rest stays in Hindi and English until a Kashmiri writer has checked it.
  ks: {
    welcome: "خۄش آمدید",
    line: "कश्मीरी अनुवाद अभी तैयार नहीं है। तब तक लिखावट हिंदी में दिखेगी। Kashmiri is not ready yet, so pages are in Hindi for now.",
    go: "आगे बढ़ें",
    pending: true,
  },
};
export const CHOOSE = { bn: "আপনার ভাষা বাছুন", hi: "अपनी भाषा चुनें", en: "Choose your language" };
export const LOOK = {
  title: s("Colours of the site", "साइट के रंग", "সাইটের রং"),
  match: s("Match my language", "मेरी भाषा के साथ", "আমার ভাষার সঙ্গে মিলিয়ে"),
  open: s("Open the language cloths", "भाषा वाले कपड़े खोलें", "ভাষার কাপড়গুলি খুলুন"),
  close: s("Close", "बंद करें", "বন্ধ করুন"),
};
