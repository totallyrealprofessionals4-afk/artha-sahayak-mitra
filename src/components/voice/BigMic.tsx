import { useEffect, useState } from "react";
import { Keyboard, Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LANGS, pick, type Lang } from "@/lib/i18n";
import type { VoiceError } from "@/lib/speech";

type Voice = {
  listening: boolean;
  supported: boolean;
  interim: string;
  error: VoiceError;
  start: () => void;
  stop: () => void;
  clearError: () => void;
};
const PERM_KEY = "artha.mic-explained";

export function BigMic({
  lang,
  voiceLang,
  onVoiceLang,
  voice,
  onType,
}: {
  lang: Lang;
  voiceLang: Lang;
  onVoiceLang: (l: Lang) => void;
  voice: Voice;
  onType: () => void;
}) {
  const [explain, setExplain] = useState(false);
  const [explained, setExplained] = useState(true);
  useEffect(() => {
    try {
      setExplained(localStorage.getItem(PERM_KEY) === "1");
    } catch {
      /* ignore */
    }
  }, []);
  const tap = () => {
    if (voice.listening) return voice.stop();
    if (!explained) return setExplain(true);
    voice.start();
  };
  if (!voice.supported || voice.error === "unsupported")
    return (
      <div className="rounded-md bg-muted p-3 text-center">
        <p>
          {pick(
            {
              en: "Voice typing doesn't work in this browser. Please type instead — or try Chrome on Android.",
              hi: "इस ब्राउज़र में बोलकर लिखना नहीं चलता। कृपया टाइप करें — या Android पर Chrome आज़माएँ।",
              bn: "এই ব্রাউজারে বলে লেখা চলে না। টাইপ করুন — অথবা Android-এ Chrome ব্যবহার করুন।",
            },
            lang,
          )}
        </p>
        <Button variant="outline" onClick={onType} className="mt-2">
          <Keyboard />
          {pick({ en: "Type instead", hi: "टाइप करें", bn: "টাইপ করুন" }, lang)}
        </Button>
      </div>
    );
  return (
    <div className="flex flex-col items-center gap-2">
      {explain && (
        <div
          role="dialog"
          className="w-full rounded-md border border-border bg-card p-4 text-center"
        >
          <Mic className="mx-auto size-10 text-primary" />
          <p className="mt-2 text-lg">
            {pick(
              {
                en: "Your phone will ask to use the microphone. Tap “Allow” so I can hear your question. Your voice is not saved.",
                hi: "फोन माइक्रोफ़ोन की अनुमति माँगेगा। “Allow” दबाएँ ताकि मैं आपका सवाल सुन सकूँ। आपकी आवाज़ सहेजी नहीं जाती।",
                bn: "ফোন মাইক্রোফোনের অনুমতি চাইবে। “Allow” চাপুন যাতে আমি আপনার প্রশ্ন শুনতে পারি। আপনার কণ্ঠস্বর রাখা হয় না।",
              },
              lang,
            )}
          </p>
          <Button
            className="mt-3 h-12 w-full text-lg"
            onClick={() => {
              try {
                localStorage.setItem(PERM_KEY, "1");
              } catch {
                /* ignore */
              }
              setExplained(true);
              setExplain(false);
              voice.start();
            }}
          >
            {pick({ en: "OK, continue", hi: "ठीक है, आगे", bn: "ঠিক আছে, এগোন" }, lang)}
          </Button>
        </div>
      )}
      {voice.error === "denied" && (
        <div role="alert" className="w-full rounded-md bg-warning p-3 text-warning-foreground">
          <p className="font-semibold">
            {pick(
              {
                en: "The microphone is blocked. To turn it on:",
                hi: "माइक्रोफ़ोन बंद है। चालू करने के लिए:",
                bn: "মাইক্রোফোন বন্ধ আছে। চালু করতে:",
              },
              lang,
            )}
          </p>
          <ol className="mt-1 list-decimal pl-5 text-sm">
            <li>
              {pick(
                {
                  en: "Tap the lock icon next to the web address.",
                  hi: "वेब पते के पास ताले वाले चिह्न को दबाएँ।",
                  bn: "ওয়েব ঠিকানার পাশে তালার চিহ্নে চাপুন।",
                },
                lang,
              )}
            </li>
            <li>
              {pick(
                {
                  en: "Tap Permissions → Microphone → Allow.",
                  hi: "Permissions → Microphone → Allow दबाएँ।",
                  bn: "Permissions → Microphone → Allow চাপুন।",
                },
                lang,
              )}
            </li>
            <li>
              {pick(
                {
                  en: "Come back and tap the mic again.",
                  hi: "वापस आकर माइक फिर दबाएँ।",
                  bn: "ফিরে এসে আবার মাইক চাপুন।",
                },
                lang,
              )}
            </li>
          </ol>
          <Button variant="ghost" size="sm" onClick={onType}>
            <Keyboard />
            {pick({ en: "Type instead", hi: "टाइप करें", bn: "টাইপ করুন" }, lang)}
          </Button>
        </div>
      )}
      {voice.error === "nohear" && (
        <p role="alert" className="text-center font-semibold text-destructive">
          {pick(
            {
              en: "I couldn't hear you. Please try again closer to the phone.",
              hi: "मैं सुन नहीं पाया। फोन के पास आकर फिर कोशिश करें।",
              bn: "আমি শুনতে পাইনি। ফোনের কাছে এসে আবার চেষ্টা করুন।",
            },
            lang,
          )}
        </p>
      )}
      {voice.listening && (
        <p
          aria-live="polite"
          className="min-h-7 w-full rounded-lg bg-secondary px-3 py-2 text-center text-lg"
        >
          {voice.interim || pick({ en: "Listening…", hi: "सुन रहा हूँ…", bn: "শুনছি…" }, lang)}
        </p>
      )}
      <div className="flex items-center gap-3">
        <div role="group" aria-label="Voice language" className="flex gap-1">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => onVoiceLang(l.code)}
              className={`h-10 rounded-full px-2 text-sm ${voiceLang === l.code ? "bg-primary text-primary-foreground" : "bg-muted"}`}
            >
              {l.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={tap}
          aria-label={
            voice.listening
              ? pick({ en: "Tap to stop", hi: "रोकने के लिए दबाएँ", bn: "থামাতে চাপুন" }, lang)
              : pick(
                  { en: "Speak your question", hi: "अपना सवाल बोलें", bn: "আপনার প্রশ্ন বলুন" },
                  lang,
                )
          }
          className={`grid size-[72px] shrink-0 place-items-center rounded-full ${voice.listening ? "bg-destructive text-destructive-foreground " : "bg-primary text-primary-foreground"}`}
        >
          {voice.listening ? <Square className="size-8" /> : <Mic className="size-9" />}
        </button>
      </div>
      <p className="text-xs text-muted-foreground">
        {voice.listening
          ? pick({ en: "Tap to stop", hi: "रोकने के लिए दबाएँ", bn: "থামাতে চাপুন" }, lang)
          : pick(
              {
                en: "Your voice is not saved.",
                hi: "आपकी आवाज़ सहेजी नहीं जाती।",
                bn: "আপনার কণ্ঠস্বর রাখা হয় না।",
              },
              lang,
            )}
      </p>
    </div>
  );
}
