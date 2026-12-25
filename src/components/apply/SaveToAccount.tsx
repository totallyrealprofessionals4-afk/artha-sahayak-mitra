import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Field, inputClass } from "@/components/list";
import { Button } from "@/components/ui/button";
import { detectSensitive, type DbScheme } from "@/lib/apply";
import { saveMyApplication } from "@/lib/apply.functions";
import { applicationStatuses } from "@/lib/apply-schemas";
import { STATUS_LABEL } from "@/lib/application-status";
import { copy } from "@/lib/copy";
import { pick, type Lang } from "@/lib/i18n";
import { hasStoredSession } from "@/lib/session";

/** For people with an account: keep the reference, status and reminder online. Optional. */
export function SaveToAccount({ scheme, lang }: { scheme: DbScheme; lang: Lang }) {
  const save = useServerFn(saveMyApplication);
  const [signedIn, setSignedIn] = useState(false);
  const [form, setForm] = useState({
    reference: "",
    status: "not_started" as (typeof applicationStatuses)[number],
    reminder_date: "",
  });
  const [state, setState] = useState<"idle" | "busy" | "done" | "error" | "blocked">("idle");
  useEffect(() => {
    if (!hasStoredSession()) return;
    void import("@/integrations/supabase/client")
      .then(({ supabase }) => supabase.auth.getSession())
      .then(({ data }) => setSignedIn(Boolean(data.session)));
  }, []);
  if (!signedIn) return null;
  return (
    <details className="mt-6 border-y border-border py-1">
      <summary className="flex min-h-12 cursor-pointer items-center font-semibold text-primary">
        {pick(
          { en: "Save to my account", hi: "मेरे खाते में सहेजें", bn: "আমার অ্যাকাউন্টে রাখুন" },
          lang,
        )}
      </summary>
      <form
        className="grid max-w-md gap-4 pb-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const kind = detectSensitive(form.reference);
          if (kind === "otp" || kind === "card") {
            setState("blocked");
            return;
          }
          setState("busy");
          try {
            await save({
              data: {
                scheme_id: scheme.id,
                reference: form.reference,
                status: form.status,
                reminder_date: form.reminder_date || null,
                note: "",
              },
            });
            setState("done");
          } catch {
            setState("error");
          }
        }}
      >
        <p className="text-base text-muted-foreground">
          {pick(
            {
              en: "By saving, you agree we store this scheme, reference number, status and reminder date in your account. You can delete it any time.",
              hi: "सहेजने पर आप सहमत हैं कि हम यह योजना, रसीद नंबर, स्थिति और याद दिलाने की तारीख आपके खाते में रखें। कभी भी हटा सकते हैं।",
              bn: "সংরক্ষণ করলে আপনি রাজি যে এই প্রকল্প, রেফারেন্স নম্বর, অবস্থা ও মনে করানোর তারিখ আপনার অ্যাকাউন্টে থাকবে। যেকোনো সময় মুছতে পারেন।",
            },
            lang,
          )}
        </p>
        <Field label={copy("receiptNumber", lang)}>
          <input
            maxLength={60}
            value={form.reference}
            onChange={(e) => setForm({ ...form, reference: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label={pick({ en: "Status", hi: "स्थिति", bn: "অবস্থা" }, lang)}>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as typeof form.status })}
            className={inputClass}
          >
            {applicationStatuses.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s][lang]}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label={pick(
            { en: "Reminder date", hi: "याद दिलाने की तारीख", bn: "মনে করানোর তারিখ" },
            lang,
          )}
          optional={copy("optional", lang)}
        >
          <input
            type="date"
            value={form.reminder_date}
            onChange={(e) => setForm({ ...form, reminder_date: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Button type="submit" disabled={state === "busy"}>
          {copy(state === "busy" ? "sending" : "save", lang)}
        </Button>
        {state === "done" && (
          <p role="status">
            {copy("saved", lang)}.{" "}
            <Link to="/my-applications" className="underline">
              {copy("accountApps", lang)}
            </Link>
          </p>
        )}
        {state === "error" && (
          <p role="alert" className="text-destructive">
            {copy("notSent", lang)}
          </p>
        )}
        {state === "blocked" && (
          <p role="alert" className="text-destructive">
            {copy("sensitiveBlocked", lang)}
          </p>
        )}
      </form>
    </details>
  );
}
