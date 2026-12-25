import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { ConsentBox } from "@/components/ConsentBox";
import { ExternalRow, Field, inputClass, Row, RowList, SectionTitle } from "@/components/list";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
import { usePrefs } from "@/lib/prefs";
import { listWorkshopSessions, registerWorkshop } from "@/lib/workshop-registration.functions";
import { registrationSchema } from "@/lib/workshop-registration-schemas";

export const Route = createFileRoute("/workshops")({
  head: () =>
    pageHead(
      "Workshops",
      "Upcoming money and scam-safety workshops in West Bengal. Register privately with the workshop team.",
    ),
  component: WorkshopsPage,
});
type Session = { id: string; title: string; starts_at: string; venue: string };
const when = (value: string, lang: Lang) =>
  new Date(value).toLocaleString(lang === "bn" ? "bn-IN" : lang === "hi" ? "hi-IN" : "en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "short",
  });

const part = (value: string, lang: Lang, o: Intl.DateTimeFormatOptions) =>
  new Date(value).toLocaleDateString(lang === "bn" ? "bn-IN" : lang === "hi" ? "hi-IN" : "en-IN", {
    timeZone: "Asia/Kolkata",
    ...o,
  });

function WorkshopsPage() {
  const { lang } = usePrefs();
  const sessions = useQuery({
    queryKey: ["workshop-sessions"],
    queryFn: () => listWorkshopSessions() as Promise<Session[]>,
    staleTime: 60_000,
    retry: 1,
  });
  const [selected, setSelected] = useState("");
  return (
    <AppShell title={copy("workshops", lang)}>
      <SectionTitle>{copy("upcoming", lang)}</SectionTitle>
      {sessions.isPending && (
        <p role="status" className="py-4 text-muted-foreground">
          {copy("loading", lang)}
        </p>
      )}
      {sessions.isError && (
        <div role="alert" className="py-2">
          <p>{copy("datesError", lang)}</p>
          <Button variant="outline" className="mt-3" onClick={() => void sessions.refetch()}>
            {copy("retry", lang)}
          </Button>
        </div>
      )}
      {sessions.data?.length === 0 && <p>{copy("noDates", lang)}</p>}
      <ul>
        {sessions.data?.map((s) => (
          <li
            key={s.id}
            className="stitch-top grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-5 py-7 lg:grid-cols-[7rem_minmax(0,1fr)]"
          >
            <p aria-hidden className="text-center text-terracotta">
              <span className="block font-display text-5xl font-bold leading-none lg:text-7xl">
                {part(s.starts_at, lang, { day: "numeric" })}
              </span>
              <span className="block font-semibold">
                {part(s.starts_at, lang, { month: "long" })}
              </span>
            </p>
            <div>
              <p className="font-display text-2xl font-bold leading-snug">{s.title}</p>
              <p>{when(s.starts_at, lang)}</p>
              <p className="text-muted-foreground">{s.venue}</p>
              {selected === s.id ? (
                <RegisterForm session={s} lang={lang} />
              ) : (
                <Button variant="outline" className="mt-3" onClick={() => setSelected(s.id)}>
                  {copy("register", lang)}
                </Button>
              )}
            </div>
          </li>
        ))}
      </ul>
      <RowList className="mt-8">
        <Row to="/library" title={copy("library", lang)} />
        <ExternalRow
          href="https://www.instagram.com/p/DfAWGeiiCRA/"
          title={copy("instagram", lang)}
        />
      </RowList>
    </AppShell>
  );
}

function RegisterForm({ session, lang }: { session: Session; lang: Lang }) {
  const register = useServerFn(registerWorkshop);
  const [requestId] = useState(() => crypto.randomUUID());
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  if (reference)
    return (
      <div role="status" className="mt-3 rounded-md bg-accent p-4 text-accent-foreground">
        <p className="font-semibold">{copy("registerDone", lang)}</p>
        <p>{copy("registerNoEmail", lang)}</p>
        <p className="mt-1 break-all text-base">
          {copy("reference", lang)}: {reference}
        </p>
      </div>
    );
  return (
    <form
      noValidate
      className="mt-4 grid max-w-md gap-4"
      onSubmit={async (event) => {
        event.preventDefault();
        const v = new FormData(event.currentTarget);
        const parsed = registrationSchema.safeParse({
          id: requestId,
          sessionId: session.id,
          name: v.get("name"),
          email: v.get("email"),
          phone: v.get("phone"),
          consent,
          website: v.get("website"),
        });
        if (!parsed.success) {
          setMessage(copy("registerInvalid", lang));
          return;
        }
        setBusy(true);
        setMessage("");
        try {
          const r = await register({ data: parsed.data });
          if (r.ok) setReference(r.reference);
          else setMessage(lang === "en" ? r.message : copy("notSent", lang));
        } catch {
          setMessage(copy("notSent", lang));
        } finally {
          setBusy(false);
        }
      }}
    >
      <Field label={copy("name", lang)}>
        <input name="name" autoComplete="name" maxLength={100} className={inputClass} />
      </Field>
      <Field label={copy("email", lang)}>
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          className={inputClass}
        />
      </Field>
      <Field label={copy("phone", lang)} optional={copy("optional", lang)}>
        <input name="phone" type="tel" autoComplete="tel" maxLength={20} className={inputClass} />
      </Field>
      <div hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <ConsentBox checked={consent} onChange={setConsent}>
        {copy("registerConsent", lang)}
      </ConsentBox>
      {message && (
        <p role="alert" className="text-destructive">
          {message}
        </p>
      )}
      <Button disabled={busy}>{copy(busy ? "sending" : "register", lang)}</Button>
    </form>
  );
}
