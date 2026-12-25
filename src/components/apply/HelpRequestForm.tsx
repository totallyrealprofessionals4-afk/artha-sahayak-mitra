import { useServerFn } from "@tanstack/react-start";
import { useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ConsentBox } from "@/components/ConsentBox";
import { Field, inputClass } from "@/components/list";
import { Button } from "@/components/ui/button";
import { submitHelpRequest } from "@/lib/apply.functions";
import { copy } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";

export function HelpRequestForm({ lang, schemeId = "" }: { lang: Lang; schemeId?: string }) {
  const send = useServerFn(submitHelpRequest);
  const { hash } = useLocation();
  const [open, setOpen] = useState(false);
  // "Call me" on Home leads straight to the open form.
  useEffect(() => {
    if (hash !== "call") return;
    setOpen(true);
    requestAnimationFrame(() => document.getElementById("call")?.scrollIntoView());
  }, [hash]);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);
  const [id] = useState(() => crypto.randomUUID());
  if (state === "done")
    return (
      <p role="status" className="rounded-md bg-accent p-4 text-accent-foreground">
        {copy("callDone", lang)}
      </p>
    );
  if (!open)
    return (
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="h-auto w-full whitespace-normal py-3"
      >
        {copy("askTeam", lang)}
      </Button>
    );
  return (
    <form
      noValidate
      className="grid gap-4 border-y border-border py-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setError("");
        const f = new FormData(e.currentTarget);
        const { helpRequestSchema } = await import("@/lib/apply-schemas");
        const parsed = helpRequestSchema.safeParse({
          id,
          firstName: f.get("firstName"),
          phone: f.get("phone"),
          language: f.get("language"),
          preferredTime: f.get("preferredTime"),
          schemeId,
          consent,
          website: f.get("website") ?? "",
        });
        if (!parsed.success) {
          setError(copy("callInvalid", lang));
          return;
        }
        setState("sending");
        try {
          const result = await send({ data: parsed.data });
          if (result.ok) {
            setState("done");
            return;
          }
          setError(lang === "en" ? result.message : copy("notSent", lang));
        } catch {
          setError(copy("notSent", lang));
        }
        setState("idle");
      }}
    >
      <p className="text-lg font-semibold">{copy("askTeam", lang)}</p>
      <Field label={copy("name", lang)}>
        <input name="firstName" maxLength={60} autoComplete="given-name" className={inputClass} />
      </Field>
      <Field label={copy("phone", lang)}>
        <input name="phone" type="tel" maxLength={20} autoComplete="tel" className={inputClass} />
      </Field>
      <Field label={copy("language", lang)}>
        <select name="language" defaultValue={lang} className={inputClass}>
          <option value="bn">বাংলা</option>
          <option value="hi">हिन्दी</option>
          <option value="en">English</option>
        </select>
      </Field>
      <Field label={copy("callTime", lang)} optional={copy("optional", lang)}>
        <input name="preferredTime" maxLength={60} className={inputClass} />
      </Field>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <ConsentBox checked={consent} onChange={setConsent}>
        {copy("callConsent", lang)}
      </ConsentBox>
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" disabled={state === "sending"}>
        {copy(state === "sending" ? "sending" : "send", lang)}
      </Button>
    </form>
  );
}
