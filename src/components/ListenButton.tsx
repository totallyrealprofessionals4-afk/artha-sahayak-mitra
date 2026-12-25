import { Square, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";

/** Reads text aloud with the phone's own voice. The speech code loads on first use. */
export function ListenButton({ text, lang }: { text: string; lang: Lang }) {
  const [on, setOn] = useState(false);
  useEffect(
    () => () => {
      if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    },
    [text],
  );
  useEffect(() => {
    if (!on) return;
    const timer = window.setInterval(() => {
      if (!window.speechSynthesis?.speaking) setOn(false);
    }, 500);
    return () => window.clearInterval(timer);
  }, [on]);
  const toggle = async () => {
    const { speakText, stopSpeaking } = await import("@/lib/speech");
    if (on) {
      stopSpeaking();
      setOn(false);
    } else setOn(speakText(text.replace(/\[VERIFY\]/g, ""), lang));
  };
  return (
    <Button type="button" variant="outline" size="sm" onClick={() => void toggle()}>
      {on ? <Square aria-hidden /> : <Volume2 aria-hidden />}
      {copy(on ? "stop" : "listen", lang)}
    </Button>
  );
}
