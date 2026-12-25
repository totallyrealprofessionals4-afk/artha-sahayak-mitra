import { Mic, Square } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { pick, type Lang } from "@/lib/i18n";
import { useVoiceInput } from "@/lib/speech";

/** Optional: answer an age or yes/no question by speaking. Loaded only when the person asks for it. */
export default function VoiceAnswer({
  lang,
  onText,
}: {
  lang: Lang;
  onText: (text: string) => boolean;
}) {
  const [miss, setMiss] = useState<string | null>(null);
  const voice = useVoiceInput(lang, (t) => {
    setMiss(onText(t) ? null : t);
  });
  if (!voice.supported)
    return (
      <p className="text-base text-muted-foreground">
        {pick(
          {
            en: "Voice answers are not available in this browser. Please tap an answer.",
            hi: "इस ब्राउज़र में बोलकर जवाब नहीं दे सकते। जवाब चुनें।",
            bn: "এই ব্রাউজারে বলে উত্তর দেওয়া যায় না। উত্তর বেছে নিন।",
          },
          lang,
        )}
      </p>
    );
  const message =
    voice.listening && voice.interim
      ? voice.interim
      : voice.error === "denied"
        ? pick(
            {
              en: "The microphone is blocked. Allow it in browser settings, or tap an answer.",
              hi: "माइक बंद है। ब्राउज़र सेटिंग में अनुमति दें, या जवाब चुनें।",
              bn: "মাইক বন্ধ আছে। ব্রাউজার সেটিংসে অনুমতি দিন, বা উত্তর বেছে নিন।",
            },
            lang,
          )
        : voice.error === "nohear"
          ? pick(
              {
                en: "Nothing was heard. Please try again.",
                hi: "आवाज़ नहीं सुनाई दी। फिर से कोशिश करें।",
                bn: "শোনা যায়নি। আবার চেষ্টা করুন।",
              },
              lang,
            )
          : miss
            ? pick(
                {
                  en: "Please say yes, no or a number, or tap an answer.",
                  hi: "हाँ, नहीं या संख्या बोलें, या जवाब चुनें।",
                  bn: "হ্যাঁ, না বা একটি সংখ্যা বলুন, বা উত্তর বেছে নিন।",
                },
                lang,
              )
            : null;
  return (
    <div>
      <Button
        type="button"
        size="sm"
        variant={voice.listening ? "destructive" : "outline"}
        onClick={() => (voice.listening ? voice.stop() : voice.start())}
      >
        {voice.listening ? <Square aria-hidden /> : <Mic aria-hidden />}
        {voice.listening
          ? pick(
              {
                en: "Listening. Tap to stop",
                hi: "सुन रहे हैं। रोकने के लिए दबाएँ",
                bn: "শোনা হচ্ছে। থামাতে চাপুন",
              },
              lang,
            )
          : pick({ en: "Answer by voice", hi: "बोलकर जवाब दें", bn: "বলে উত্তর দিন" }, lang)}
      </Button>
      {message && (
        <p role="status" className="mt-2 text-base">
          {message}
        </p>
      )}
    </div>
  );
}
