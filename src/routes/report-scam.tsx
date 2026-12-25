import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { ConsentBox } from "@/components/ConsentBox";
import { Field, inputClass } from "@/components/list";
import { Button } from "@/components/ui/button";
import { reportSchema } from "@/lib/community-schemas";
import { submitReport } from "@/lib/community.functions";
import { copy, type CopyKey } from "@/lib/copy";
import { pick } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/report-scam")({
  head: () => pageHead("Tell us about a scam", "Send scam details privately to the workshop team."),
  component: ReportPage,
});
const TYPES: Array<[string, CopyKey]> = [
  ["upi", "scamUpi"],
  ["bank", "scamBank"],
  ["scheme", "scamScheme"],
  ["online", "scamOnline"],
  ["other", "other"],
];

function ReportPage() {
  const { lang } = usePrefs();
  const send = useServerFn(submitReport);
  const [id] = useState(() => crypto.randomUUID());
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const opt = copy("optional", lang);
  return (
    <AppShell
      title={copy("reportToTeam", lang)}
      back={{ to: "/scams", label: copy("safety", lang) }}
    >
      <p>
        {copy("reportNote", lang)} {copy("lostMoney", lang)}{" "}
        <a href="tel:1930" className="font-semibold text-terracotta underline underline-offset-4">
          1930
        </a>
      </p>
      {reference ? (
        <div role="status" className="mt-6 rounded-md bg-accent p-4 text-accent-foreground">
          <p>{copy("reportDone", lang)}</p>
          <p className="mt-2 break-all text-base">
            {copy("reference", lang)}: {reference}
          </p>
        </div>
      ) : (
        <form
          noValidate
          className="mt-6 grid gap-5"
          onSubmit={async (event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            setError("");
            const parsed = reportSchema.safeParse({
              id,
              category: form.get("category"),
              description: form.get("description"),
              incidentDate: form.get("date"),
              amountLost: form.get("amount") ? Number(form.get("amount")) : null,
              suspectDetails: form.get("suspect"),
              contact: form.get("contact"),
              consent,
              website: form.get("website"),
            });
            if (!parsed.success) {
              setError(copy("reportInvalid", lang));
              return;
            }
            setBusy(true);
            try {
              const r = await send({ data: parsed.data });
              if (r.ok) setReference(r.reference);
              else setError(lang === "en" ? r.message : copy("notSent", lang));
            } catch {
              setError(copy("notSent", lang));
            } finally {
              setBusy(false);
            }
          }}
        >
          <Field label={copy("scamType", lang)}>
            <select name="category" className={inputClass}>
              {TYPES.map(([v, k]) => (
                <option key={v} value={v}>
                  {copy(k, lang)}
                </option>
              ))}
            </select>
          </Field>
          <Field label={copy("whatHappened", lang)}>
            <textarea
              name="description"
              maxLength={5000}
              rows={5}
              className={`${inputClass} h-auto py-2`}
            />
            <span className="text-base text-muted-foreground">{copy("neverType", lang)}</span>
          </Field>
          <Field label={pick({ en: "When?", hi: "कब?", bn: "কবে?" }, lang)} optional={opt}>
            <input name="date" type="date" className={inputClass} />
          </Field>
          <Field label={copy("amountLost", lang)} optional={opt}>
            <input
              name="amount"
              type="number"
              inputMode="decimal"
              min={0}
              max={100000000}
              step="0.01"
              className={inputClass}
            />
          </Field>
          <Field label={copy("suspect", lang)} optional={opt}>
            <input name="suspect" maxLength={500} className={inputClass} />
          </Field>
          <Field label={copy("yourContact", lang)} optional={opt}>
            <input name="contact" maxLength={200} className={inputClass} />
          </Field>
          <div hidden aria-hidden>
            <input name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <ConsentBox checked={consent} onChange={setConsent}>
            {copy("reportConsent", lang)}
          </ConsentBox>
          {error && (
            <p role="alert" className="text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" disabled={busy} className="sm:w-fit sm:px-8">
            {copy(busy ? "sending" : "send", lang)}
          </Button>
        </form>
      )}
    </AppShell>
  );
}
