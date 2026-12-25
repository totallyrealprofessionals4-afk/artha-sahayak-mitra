import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Bookmark, BookmarkCheck, Printer, Share2 } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { AppShell } from "@/components/AppShell";
import { HelpRequestForm } from "@/components/apply/HelpRequestForm";
import { SaveToAccount } from "@/components/apply/SaveToAccount";
import { Thread } from "@/components/quilt/Thread";
import { ListenButton } from "@/components/ListenButton";
import { ExternalRow, Field, inputClass, RowList, SectionTitle } from "@/components/list";
import { Button } from "@/components/ui/button";
import { detectSensitive, type DbScheme } from "@/lib/apply";
import { buildCatalog, hasOpenChecks, stripVerify } from "@/lib/catalog";
import { copy, formatDay, type CopyKey } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
import {
  docProgress,
  isDocReady,
  setDocReady,
  type Details,
  type Preparation,
} from "@/lib/preparation";
import { usePrefs } from "@/lib/prefs";
import { QUILT, type ArtName } from "@/lib/quilt";
import { WB_DISTRICTS } from "@/lib/scheme-districts";
import { applySchemesQuery, useCatalog } from "@/lib/use-catalog";
import { toggleSaved, useSavedSchemes } from "@/lib/use-local-list";
import { usePreparation } from "@/lib/use-preparation";

export const Route = createFileRoute("/apply/$schemeId")({
  loader: async ({ context, params }) => {
    const find = (list: DbScheme[]) => list.find((s) => s.id === params.schemeId);
    // Only a scheme missing from the bundled list has to wait for the server.
    const scheme =
      find(
        buildCatalog(context.queryClient.getQueryData(applySchemesQuery.queryKey) ?? undefined),
      ) ??
      find(buildCatalog(await context.queryClient.fetchQuery(applySchemesQuery).catch(() => [])));
    if (!scheme) throw notFound();
    return { name: scheme.name.en, description: stripVerify(scheme.short_description.en) };
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.name ?? "Scheme",
      loaderData?.description ?? "Papers needed, steps and official sources.",
    ),
  component: SchemePage,
});

const ART: Record<string, ArtName> = {
  Women: "house",
  "Students and young people": "book",
  Skills: "book",
  Health: "heart",
  Banking: "pot",
  Camps: "boat",
};

function SchemePage() {
  const { lang } = usePrefs();
  const { schemeId } = Route.useParams();
  const { list, offlineCopy } = useCatalog();
  const saved = useSavedSchemes().includes(schemeId);
  const scheme = list.find((s) => s.id === schemeId);
  if (!scheme)
    return (
      <AppShell title={copy("schemes", lang)}>
        <p>{copy("noResults", lang)}</p>
      </AppShell>
    );
  const open = hasOpenChecks(scheme);
  const summary = stripVerify(scheme.short_description[lang], lang);
  return (
    <AppShell
      title={scheme.name[lang]}
      back={{ to: "/schemes", label: copy("schemes", lang) }}
      notice
      wide
      art={ART[scheme.category] ?? "umbrella"}
      band={
        scheme.amount && (
          <p className="mt-3 font-display text-2xl font-bold text-marigold lg:text-4xl">
            {scheme.amount[lang]}
          </p>
        )
      }
    >
      <Steps scheme={scheme} lang={lang} />
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div>
          <p className="text-xl leading-relaxed">{summary}</p>
          {scheme.news && (
            <p className="mt-4 rounded-lg bg-accent px-4 py-3 font-semibold text-accent-foreground">
              {scheme.news[lang]}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              aria-pressed={saved}
              onClick={() => toggleSaved(scheme.id)}
            >
              {saved ? <BookmarkCheck aria-hidden /> : <Bookmark aria-hidden />}
              {copy(saved ? "saved" : "save", lang)}
            </Button>
            <ListenButton
              text={`${scheme.name[lang]}. ${summary} ${stripVerify(scheme.eligibility[lang], lang)}`}
              lang={lang}
            />
          </div>
          <div className="mt-5 rounded-md bg-warning p-3 text-warning-foreground">
            <p>{copy(open ? "unconfirmed" : "rulesChange", lang)}</p>
            {(scheme.last_verified || offlineCopy) && (
              <p className="text-base">
                {scheme.last_verified &&
                  `${copy("updated", lang)}: ${formatDay(scheme.last_verified, lang)}. `}
                {offlineCopy && copy("offlineCopy", lang)}
              </p>
            )}
          </div>
          <SectionTitle>{copy("who", lang)}</SectionTitle>
          <p>{stripVerify(scheme.eligibility[lang], lang)}</p>
          {scheme.income_criteria[lang] && (
            <p className="mt-2">{stripVerify(scheme.income_criteria[lang], lang)}</p>
          )}
          <Papers scheme={scheme} lang={lang} />
          <Submit scheme={scheme} lang={lang} />
        </div>
        <aside className="mt-8 lg:mt-0">
          <OfficialSources scheme={scheme} lang={lang} />
          <div className="mt-8">
            <HelpRequestForm lang={lang} schemeId={scheme.id} />
          </div>
        </aside>
      </div>
      <PrintPack scheme={scheme} lang={lang} />
    </AppShell>
  );
}

/** Where this person is: papers, then submitting, then the receipt. Taken from their own ticks. */
function Steps({ scheme, lang }: { scheme: DbScheme; lang: Lang }) {
  const { value } = usePreparation(scheme.id);
  const p = docProgress(scheme, value);
  const at = value.submitted ? 3 : p.total > 0 && p.ready === p.total ? 1 : 0;
  const steps = [
    { label: QUILT.stepPapers[lang], href: "#papers" },
    { label: QUILT.stepSubmit[lang], href: "#submit" },
    { label: QUILT.stepReceipt[lang], href: "#receipt" },
  ];
  return (
    <nav aria-label={copy("prepTitle", lang)} className="mb-8 lg:mb-12">
      <Thread
        done={value.submitted ? 3 : p.total ? p.ready / p.total : 0}
        total={3}
        label={copy("papersReady", lang, { ready: p.ready, total: p.total })}
      />
      <ol className="mt-1 grid grid-cols-3 gap-2">
        {steps.map((s, i) => (
          <li key={s.href}>
            <a
              href={s.href}
              aria-current={i === at ? "step" : undefined}
              className={`flex min-h-11 items-start gap-1.5 pt-1.5 text-base leading-snug hover:underline ${i === at ? "font-bold text-primary" : "text-muted-foreground"}`}
            >
              {i < at && <span className="text-success">✓</span>}
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function OfficialSources({ scheme, lang }: { scheme: DbScheme; lang: Lang }) {
  const links = scheme.where_to_apply.filter((p) => p.url);
  if (!links.length && scheme.official_url)
    links.push({
      type: "portal",
      label: new URL(scheme.official_url).hostname,
      url: scheme.official_url,
    });
  if (!links.length) return null;
  return (
    <>
      <SectionTitle>{copy("officialSources", lang)}</SectionTitle>
      <RowList>
        {links.map((p) => (
          <ExternalRow key={p.url} href={p.url} title={p.label} note={new URL(p.url).hostname} />
        ))}
      </RowList>
    </>
  );
}

function Papers({ scheme, lang }: { scheme: DbScheme; lang: Lang }) {
  const { value, save } = usePreparation(scheme.id);
  const progress = docProgress(scheme, value);
  return (
    <section id="papers" className="mt-10 scroll-mt-20">
      <SectionTitle>{copy("papers", lang)}</SectionTitle>
      <p role="status" className="text-lg">
        {progress.ready === progress.total && progress.total > 0
          ? QUILT.allReady[lang]
          : progress.ready
            ? copy("papersReady", lang, { ready: progress.ready, total: progress.total })
            : copy("tickPapers", lang)}
      </p>
      <ul className="mt-4 grid gap-4 rounded-2xl bg-accent p-4 sm:grid-cols-2 lg:p-6">
        {scheme.documents[lang].map((text, i) => (
          <li key={i} className="grid">
            <label
              className="paper"
              style={{ "--tilt": `${[-0.9, 0.7, 0.5, -0.6][i % 4]}deg` } as CSSProperties}
            >
              <input
                type="checkbox"
                checked={isDocReady(scheme, value, i)}
                onChange={(e) => save(setDocReady(scheme, value, i, e.target.checked))}
              />
              <svg
                viewBox="0 0 36 36"
                aria-hidden
                className="size-9 shrink-0 rounded-md border-2 border-input"
                fill="none"
                stroke="#a8472c"
                strokeWidth="5"
                strokeLinecap="round"
              >
                <path d="M8 8 L28 28" />
                <path d="M28 8 L8 28" />
              </svg>
              <span className="font-semibold leading-snug">{text}</span>
            </label>
          </li>
        ))}
      </ul>
      <details className="mt-4 border-b border-border pb-3">
        <summary className="flex min-h-12 cursor-pointer items-center font-semibold text-primary">
          {copy("copyDetails", lang)}
        </summary>
        <DetailsForm value={value} lang={lang} onChange={save} />
      </details>
    </section>
  );
}

const FIELDS: Array<{
  key: keyof Details;
  label: CopyKey;
  type?: string;
  mode?: "numeric" | "tel";
  max: number;
}> = [
  { key: "name", label: "name", max: 60 },
  { key: "age", label: "age", mode: "numeric", max: 3 },
  { key: "district", label: "district", max: 60 },
  { key: "family", label: "family", mode: "numeric", max: 2 },
  { key: "phone", label: "phone", type: "tel", mode: "tel", max: 15 },
];
function DetailsForm({
  value,
  lang,
  onChange,
}: {
  value: Preparation;
  lang: Lang;
  onChange: (p: Preparation) => void;
}) {
  const [blocked, setBlocked] = useState(false);
  const set = (key: keyof Details, text: string) => {
    const bad = (key === "name" || key === "district") && detectSensitive(text) !== null;
    setBlocked(bad);
    if (!bad) onChange({ ...value, details: { ...value.details, [key]: text } });
  };
  return (
    <div className="grid gap-4 pb-2">
      <p className="text-base text-muted-foreground">
        {copy("detailsPrivate", lang)} {copy("neverType", lang)}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <Field key={f.key} label={copy(f.label, lang)}>
            <input
              type={f.type ?? "text"}
              {...(f.mode ? { inputMode: f.mode } : {})}
              maxLength={f.max}
              value={value.details[f.key]}
              onChange={(e) => set(f.key, e.target.value)}
              className={inputClass}
              {...(f.key === "district" ? { list: "wb-districts" } : {})}
            />
          </Field>
        ))}
      </div>
      <datalist id="wb-districts">
        {WB_DISTRICTS.map((d) => (
          <option key={d.id} value={d[lang]} />
        ))}
      </datalist>
      {blocked && (
        <p role="alert" className="text-destructive">
          {copy("sensitiveBlocked", lang)}
        </p>
      )}
    </div>
  );
}

function Submit({ scheme, lang }: { scheme: DbScheme; lang: Lang }) {
  const { prep, value, save } = usePreparation(scheme.id);
  const [reference, setReference] = useState(value.submitted?.reference ?? "");
  const [blocked, setBlocked] = useState(false);
  const places = scheme.where_to_apply;
  const mark = () => {
    const kind = detectSensitive(reference);
    if (kind === "otp" || kind === "card") {
      setBlocked(true);
      return;
    }
    setBlocked(false);
    save({
      ...value,
      submitted: { reference: reference.trim(), date: new Date().toISOString().slice(0, 10) },
    });
  };
  const share = async () => {
    const text = [
      scheme.name[lang],
      ...scheme.documents[lang].map(
        (d, i) => `${isDocReady(scheme, value, i) ? "[x]" : "[ ]"} ${d}`,
      ),
      scheme.official_url,
      copy("noAgent", lang),
    ]
      .filter(Boolean)
      .join("\n");
    if (navigator.share) await navigator.share({ text }).catch(() => {});
    else
      window.open(
        `https://wa.me/?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer",
      );
  };
  return (
    <section id="submit" className="mt-8 scroll-mt-20">
      <SectionTitle>{copy("howToApply", lang)}</SectionTitle>
      <ol className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary">
        {scheme.steps[lang].map((s, i) => (
          <li key={i} className="pl-1">
            {s}
          </li>
        ))}
      </ol>
      {places.length > 0 && (
        <p className="mt-4">
          <span className="font-semibold">{copy("whereSubmit", lang)}: </span>
          {places.map((p) => p.label).join(", ")}
        </p>
      )}
      {places.some((p) => p.type === "camp") && (
        <p className="mt-1 text-base text-muted-foreground">{copy("campDates", lang)}</p>
      )}
      <p className="mt-3 font-semibold">
        {scheme.cost === "Free" ? `${copy("free", lang)}${lang === "en" ? "." : "।"} ` : ""}
        {copy("noAgent", lang)}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => void share()}>
          <Share2 aria-hidden />
          {copy("sharePack", lang)}
        </Button>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Printer aria-hidden />
          {lang === "bn" ? "প্রিন্ট বা PDF" : lang === "hi" ? "प्रिंट या PDF" : "Print or PDF"}
        </Button>
      </div>
      <div id="receipt" className="scroll-mt-20" />
      <SectionTitle>{copy("afterSubmit", lang)}</SectionTitle>
      {value.submitted ? (
        <div>
          <p>
            {copy("submittedOn", lang, { date: formatDay(value.submitted.date, lang) })}
            {lang === "en" ? "." : "।"}
          </p>
          {value.submitted.reference && (
            <p className="mt-1">
              {copy("receiptNumber", lang)}:{" "}
              <strong className="break-all">{value.submitted.reference}</strong>
            </p>
          )}
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => save({ ...value, submitted: null })}
          >
            {copy("undoSubmitted", lang)}
          </Button>
        </div>
      ) : (
        <div className="grid max-w-md gap-3">
          <Field label={copy("receiptNumber", lang)} optional={copy("optional", lang)}>
            <input
              maxLength={60}
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              className={inputClass}
            />
          </Field>
          {blocked && (
            <p role="alert" className="text-destructive">
              {copy("sensitiveBlocked", lang)}
            </p>
          )}
          <Button variant="outline" onClick={mark}>
            {copy("markSubmitted", lang)}
          </Button>
        </div>
      )}
      <SaveToAccount scheme={scheme} lang={lang} />
      {prep && (
        <Button
          variant="ghost"
          size="sm"
          className="mt-4 px-0 text-muted-foreground underline underline-offset-4"
          onClick={() => {
            if (window.confirm(copy("removeConfirm", lang))) {
              save(null);
              setReference("");
            }
          }}
        >
          {copy("removePrep", lang)}
        </Button>
      )}
    </section>
  );
}

/** Only visible on paper. The browser's print view also saves a PDF with correct Bengali and Hindi letters. */
function PrintPack({ scheme, lang }: { scheme: DbScheme; lang: Lang }) {
  const { value } = usePreparation(scheme.id);
  const [qr, setQr] = useState("");
  const url = scheme.official_url || scheme.where_to_apply.find((p) => p.url)?.url || "";
  useEffect(() => {
    if (!url) return;
    const make = () => {
      if (!qr)
        void import("qrcode")
          .then((m) => m.default.toDataURL(url, { margin: 1, width: 240 }))
          .then(setQr);
    };
    // Prepare the code once the page is idle, so printing does not wait for it.
    const timer = window.setTimeout(make, 4000);
    window.addEventListener("beforeprint", make);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("beforeprint", make);
    };
  }, [url, qr]);
  return (
    <div id="apply-pack" className="hidden space-y-4 print:block" aria-hidden>
      <p className="text-2xl font-bold">{scheme.name[lang]}</p>
      <table>
        <tbody>
          {FIELDS.map((f) => (
            <tr key={f.key}>
              <td className="pr-4 font-semibold">{copy(f.label, lang)}</td>
              <td>{value.details[f.key] || "__________________"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul>
        {scheme.documents[lang].map((d, i) => (
          <li key={i}>
            {isDocReady(scheme, value, i) ? "☑" : "☐"} {d}
          </li>
        ))}
      </ul>
      <ol className="list-decimal pl-6">
        {scheme.steps[lang].map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
      {qr && <img src={qr} alt="" width={120} height={120} />}
      <p>{url}</p>
      <p className="font-bold">{copy("noAgent", lang)}</p>
      <p>{copy("independent", lang)}</p>
    </div>
  );
}
