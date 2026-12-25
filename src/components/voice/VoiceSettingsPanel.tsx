import { SlidersHorizontal } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { LANGS, pick, type Lang } from "@/lib/i18n";
import type { VoiceSettings } from "@/lib/speech";

export function VoiceSettingsPanel({
  lang,
  settings,
  update,
  autoplay,
  setAutoplay,
}: {
  lang: Lang;
  settings: VoiceSettings;
  update: (p: Partial<VoiceSettings>) => void;
  autoplay: boolean;
  setAutoplay: (v: boolean) => void;
}) {
  return (
    <Dialog>
      <DialogTrigger
        aria-label={pick({ en: "Voice settings", hi: "आवाज़ सेटिंग", bn: "ভয়েস সেটিং" }, lang)}
        className="grid size-12 place-items-center rounded-full text-primary active:bg-secondary"
      >
        <SlidersHorizontal className="size-6" />
      </DialogTrigger>
      <DialogContent className="max-w-sm rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {pick({ en: "Voice settings", hi: "आवाज़ सेटिंग", bn: "ভয়েস সেটিং" }, lang)}
          </DialogTitle>
        </DialogHeader>
        <div className="grid gap-5 text-lg">
          <fieldset>
            <legend className="font-semibold">
              {pick({ en: "Voice language", hi: "आवाज़ की भाषा", bn: "ভয়েসের ভাষা" }, lang)}
            </legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => update({ voiceLang: l.code })}
                  className={`h-12 rounded-lg border ${(settings.voiceLang ?? lang) === l.code ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-semibold">
              {pick({ en: "Speed", hi: "गति", bn: "গতি" }, lang)}
            </legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {([0.75, 1, 1.25] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => update({ rate: r })}
                  className={`h-12 rounded-lg border ${settings.rate === r ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                >
                  {r}x
                </button>
              ))}
            </div>
          </fieldset>
          <label className="flex items-center justify-between gap-3">
            {pick(
              {
                en: "Read answers aloud automatically",
                hi: "जवाब अपने-आप पढ़कर सुनाएँ",
                bn: "উত্তর নিজে থেকে পড়ে শোনাও",
              },
              lang,
            )}
            <Switch checked={autoplay} onCheckedChange={setAutoplay} />
          </label>
          <label className="flex items-center justify-between gap-3">
            {pick(
              {
                en: "“Did I hear you right?” check before sending",
                hi: "भेजने से पहले “क्या मैंने सही सुना?” जाँच",
                bn: "পাঠানোর আগে “ঠিক শুনেছি তো?” যাচাই",
              },
              lang,
            )}
            <Switch checked={settings.review} onCheckedChange={(v) => update({ review: v })} />
          </label>
          <p className="text-sm text-muted-foreground">
            {pick(
              {
                en: "Your voice is not saved. Settings stay on this phone.",
                hi: "आपकी आवाज़ सहेजी नहीं जाती। सेटिंग इसी फोन पर रहती है।",
                bn: "আপনার কণ্ঠস্বর রাখা হয় না। সেটিং এই ফোনেই থাকে।",
              },
              lang,
            )}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
