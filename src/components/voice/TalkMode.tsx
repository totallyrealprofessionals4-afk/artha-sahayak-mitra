import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { detectSensitive } from "@/lib/apply";
import { pick, type Lang } from "@/lib/i18n";
import { speakableSummary, useSpeaker, useVoiceInput, type VoiceSettings } from "@/lib/speech";

type Phase = "listening" | "thinking" | "speaking" | "idle";

/** Hands-free loop: listen → think → speak → listen. Tap the orb to interrupt. */
export function TalkMode({
  lang,
  voiceLang,
  settings,
  busy,
  lastAnswer,
  send,
  onEnd,
}: {
  lang: Lang;
  voiceLang: Lang;
  settings: VoiceSettings;
  busy: boolean;
  lastAnswer: { id: string; text: string } | null;
  send: (text: string) => void;
  onEnd: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [caption, setCaption] = useState("");
  const [warning, setWarning] = useState("");
  const sp = useSpeaker();
  const waitingFor = useRef<string | null>(lastAnswer?.id ?? null);
  const voice = useVoiceInput(voiceLang, (text) => {
    if (detectSensitive(text)) {
      setWarning(
        pick(
          {
            en: "Please never say OTP, PIN, Aadhaar or bank numbers aloud to anyone.",
            hi: "कृपया OTP, PIN, आधार या बैंक नंबर किसी को न बताएँ।",
            bn: "OTP, PIN, আধার বা ব্যাংক নম্বর কাউকে বলবেন না।",
          },
          lang,
        ),
      );
      setPhase("idle");
      return;
    }
    setWarning("");
    setCaption(text);
    setPhase("thinking");
    send(text);
  });
  const listen = () => {
    sp.stop();
    setPhase("listening");
    voice.start();
  };
  useEffect(() => {
    listen();
    return () => {
      voice.stop();
      sp.stop();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!voice.listening && phase === "listening" && voice.error) setPhase("idle");
  }, [voice.listening, voice.error, phase]);
  useEffect(() => {
    if (phase !== "thinking" || busy || !lastAnswer || lastAnswer.id === waitingFor.current) return;
    waitingFor.current = lastAnswer.id;
    setCaption(lastAnswer.text);
    setPhase("speaking");
    sp.play(speakableSummary(lastAnswer.text).short, voiceLang, settings.rate, () => listen());
  }, [phase, busy, lastAnswer]); // eslint-disable-line react-hooks/exhaustive-deps
  const label: Record<Phase, Record<Lang, string>> = {
    listening: { en: "Listening…", hi: "सुन रहा हूँ…", bn: "শুনছি…" },
    thinking: { en: "Thinking…", hi: "सोच रहा हूँ…", bn: "ভাবছি…" },
    speaking: {
      en: "Speaking — tap to interrupt",
      hi: "बोल रहा हूँ — रोकने के लिए दबाएँ",
      bn: "বলছি — থামাতে চাপুন",
    },
    idle: { en: "Tap to talk", hi: "बोलने के लिए दबाएँ", bn: "বলতে চাপুন" },
  };
  const orb =
    phase === "listening"
      ? "bg-destructive "
      : phase === "thinking"
        ? "bg-accent "
        : phase === "speaking"
          ? "bg-primary "
          : "bg-muted-foreground";
  return (
    <div
      role="dialog"
      aria-label="Talk mode"
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-structure p-6 text-structure-foreground"
    >
      <div className="flex w-full justify-end">
        <Button
          variant="ghost"
          size="icon"
          aria-label="End"
          onClick={onEnd}
          className="text-structure-foreground"
        >
          <X />
        </Button>
      </div>
      <button
        type="button"
        onClick={() => (phase === "listening" ? voice.stop() : listen())}
        aria-label={label[phase][lang]}
        className={`size-48 rounded-full ${orb}`}
      />
      <div className="w-full max-w-md space-y-3 text-center">
        <p className="text-2xl font-bold" aria-live="polite">
          {label[phase][lang]}
        </p>
        <p className="max-h-40 overflow-y-auto text-lg">
          {phase === "listening" ? voice.interim : caption}
        </p>
        {voice.error === "nohear" && (
          <p className="font-semibold">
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
        {voice.error === "denied" && (
          <p className="font-semibold">
            {pick(
              {
                en: "The microphone is blocked. Allow it in your browser settings.",
                hi: "माइक्रोफ़ोन बंद है। ब्राउज़र सेटिंग में अनुमति दें।",
                bn: "মাইক্রোফোন বন্ধ। ব্রাউজার সেটিংয়ে অনুমতি দিন।",
              },
              lang,
            )}
          </p>
        )}
        {warning && (
          <p role="alert" className="rounded bg-warning p-2 font-semibold text-warning-foreground">
            {warning}
          </p>
        )}
        <p className="text-sm opacity-80">
          {pick(
            {
              en: "Your voice is not saved.",
              hi: "आपकी आवाज़ सहेजी नहीं जाती।",
              bn: "আপনার কণ্ঠস্বর রাখা হয় না।",
            },
            lang,
          )}
        </p>
        <Button onClick={onEnd} variant="destructive" className="h-16 w-full text-xl">
          {pick({ en: "End", hi: "बंद करें", bn: "শেষ করুন" }, lang)}
        </Button>
      </div>
    </div>
  );
}
