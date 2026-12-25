import { Pause, Play, RotateCcw, Square, Volume2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { pick, type Lang } from "@/lib/i18n";
import { speakableSummary, useSpeaker, type VoiceSettings } from "@/lib/speech";

export function SpeakerControls({
  text,
  lang,
  settings,
  update,
}: {
  text: string;
  lang: Lang;
  settings: VoiceSettings;
  update: (p: Partial<VoiceSettings>) => void;
}) {
  const sp = useSpeaker();
  const [full, setFull] = useState(false);
  const { short, truncated } = speakableSummary(text);
  const play = (all = full) => sp.play(all ? text : short, lang, settings.rate);
  const btn = "rounded-md px-3 text-base";
  return (
    <div className="mt-2 space-y-2">
      <div className="flex flex-wrap gap-2">
        {sp.state === "idle" && (
          <Button variant="secondary" className={btn} onClick={() => play()}>
            <Volume2 className="size-5" />
            {pick({ en: "Listen", hi: "सुनें", bn: "শুনুন" }, lang)}
          </Button>
        )}
        {sp.state === "playing" && (
          <Button variant="secondary" className={btn} onClick={sp.pause}>
            <Pause className="size-5" />
            {pick({ en: "Pause", hi: "रोकें", bn: "থামান" }, lang)}
          </Button>
        )}
        {sp.state === "paused" && (
          <Button variant="secondary" className={btn} onClick={sp.resume}>
            <Play className="size-5" />
            {pick({ en: "Play", hi: "चलाएँ", bn: "চালান" }, lang)}
          </Button>
        )}
        {sp.state !== "idle" && (
          <Button variant="secondary" className={btn} onClick={sp.stop}>
            <Square className="size-5" />
            {pick({ en: "Stop", hi: "बंद", bn: "বন্ধ" }, lang)}
          </Button>
        )}
        {sp.state !== "idle" && (
          <Button variant="secondary" className={btn} onClick={sp.repeat}>
            <RotateCcw className="size-5" />
            {pick({ en: "Repeat", hi: "दोहराएँ", bn: "আবার" }, lang)}
          </Button>
        )}
        {sp.state !== "idle" && (
          <Button
            variant="outline"
            className={btn}
            onClick={() => {
              const next = settings.rate === 0.75 ? 1 : settings.rate === 1 ? 1.25 : 0.75;
              update({ rate: next });
              sp.play(full ? text : short, lang, next);
            }}
          >
            {settings.rate}x
          </Button>
        )}
        {truncated && !full && (
          <Button
            variant="ghost"
            className={btn}
            onClick={() => {
              setFull(true);
              play(true);
            }}
          >
            {pick({ en: "Read full answer", hi: "पूरा जवाब सुनें", bn: "পুরো উত্তর শুনুন" }, lang)}
          </Button>
        )}
      </div>
      {sp.state !== "idle" && sp.sentences.length > 1 && (
        <p aria-live="polite" className="rounded-lg bg-muted p-3 text-base">
          {sp.sentences.map((s, i) => (
            <span key={i} className={i === sp.index ? "bg-warning" : ""}>
              {s}{" "}
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
