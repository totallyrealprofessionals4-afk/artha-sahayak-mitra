import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Bookmark, BookmarkCheck, ChevronDown, ExternalLink } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Finder } from "@/components/schemes/Finder";
import { inputClass } from "@/components/list";
import { Button } from "@/components/ui/button";
import { rankSchemes, type DbScheme, type FinderAnswers } from "@/lib/apply";
import { filterCatalog, stripVerify, type Area } from "@/lib/catalog";
import { CATEGORY_LABEL, categoryLabel, copy, formatDay, localNumber } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
import { usePrefs } from "@/lib/prefs";
import { QUILT } from "@/lib/quilt";
import { useCatalog } from "@/lib/use-catalog";
import { toggleSaved, useSavedSchemes } from "@/lib/use-local-list";

type Search = { find?: boolean; kind?: string; area?: Area | "saved"; sort?: "name" };
/** Cloth colour for each kind of help. */
const PATCH: Record<string, string> = {
  Women: "#8a3f4c",
  "Students and young people": "#1f2f56",
  "Senior citizens": "#7a4a12",
  Pension: "#7a4a12",
  Health: "#a8472c",
  Insurance: "#1f4230",
  Banking: "#0d5954",
  Skills: "#46366b",
  Camps: "#74301d",
};

export const Route = createFileRoute("/schemes")({
  head: () =>
    pageHead(
      "Government schemes",
      "West Bengal and national welfare schemes in plain words, with papers needed, steps and official sources.",
    ),
  // Filters live in the address, so Back returns to the same list.
  validateSearch: (s: Record<string, unknown>): Search => ({
    ...(s["find"] === true || s["find"] === "true" ? { find: true } : {}),
    ...(typeof s["kind"] === "string" && s["kind"] in CATEGORY_LABEL ? { kind: s["kind"] } : {}),
    ...(s["area"] === "wb" || s["area"] === "india" || s["area"] === "saved"
      ? { area: s["area"] }
      : {}),
    ...(s["sort"] === "name" ? { sort: "name" as const } : {}),
  }),
  component: SchemesPage,
});

function SchemesPage() {
  const { lang } = usePrefs();
  const { list, offlineCopy } = useCatalog();
  const saved = useSavedSchemes();
  const navigate = useNavigate();
  const { find, kind, area = "all", sort } = Route.useSearch();
  const [query, setQuery] = useState("");
  const [answers, setAnswers] = useState<FinderAnswers | null>(null);
  const put = (next: Partial<Record<keyof Search, string | undefined>>) =>
    void navigate({
      to: "/schemes",
      search: (old: Search) =>
        Object.fromEntries(
          Object.entries({ ...old, ...next }).filter(([, v]) => v !== undefined),
        ) as Search,
      replace: true,
      resetScroll: false,
    });
  const setFind = (on: boolean) =>
    void navigate({ to: "/schemes", search: on ? { find: true } : {} });

  if (find) {
    return (
      <AppShell
        title={copy(answers ? "resultsTitle" : "findSchemes", lang)}
        notice
        back={{ to: "/schemes", label: copy("schemes", lang) }}
      >
        {answers ? (
          <Results answers={answers} list={list} lang={lang} onRestart={() => setAnswers(null)} />
        ) : (
          <Finder lang={lang} onDone={setAnswers} />
        )}
      </AppShell>
    );
  }

  const inArea =
    area === "saved"
      ? filterCatalog(list, query).filter((s) => saved.includes(s.id))
      : filterCatalog(list, query, area);
  // The old age pension is filed under senior citizens. Someone looking for pensions must see it, and first.
  const old = (s: { id: string }) => kind === "Pension" && s.id === "old-age-pension";
  const shown = inArea
    .filter((s) => !kind || s.category === kind || old(s))
    .sort((a, b) => Number(old(b)) - Number(old(a)));
  if (sort === "name") shown.sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
  const kinds = Object.keys(CATEGORY_LABEL).filter((k) => list.some((s) => s.category === k));
  const chip = (on: boolean) =>
    `min-h-11 shrink-0 rounded-full border px-4 text-base ${on ? "border-primary bg-primary font-semibold text-primary-foreground" : "border-input bg-card hover:border-primary"}`;
  return (
    <AppShell
      title={copy("schemes", lang)}
      notice
      wide
      band={
        <button
          type="button"
          className="btn-saffron mt-4"
          onClick={() => {
            setAnswers(null);
            setFind(true);
          }}
        >
          {copy("findSchemes", lang)}
        </button>
      }
    >
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={copy("searchSchemes", lang)}
        aria-label={copy("searchSchemes", lang)}
        className={`${inputClass} lg:h-15 lg:text-xl`}
      />
      <div
        role="group"
        aria-label={QUILT.explore[lang]}
        className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0"
      >
        <button
          type="button"
          aria-pressed={!kind}
          onClick={() => put({ kind: undefined })}
          className={chip(!kind)}
        >
          {QUILT.allKinds[lang]}
        </button>
        {kinds.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => put({ kind: kind === k ? undefined : k })}
            className={chip(kind === k)}
          >
            {categoryLabel(k, lang)}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div role="group" aria-label={copy("schemes", lang)} className="flex flex-wrap gap-x-5">
          {(["all", "wb", "india", "saved"] as const).map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={area === a}
              onClick={() => put({ area: a === "all" ? undefined : a })}
              className={`relative min-h-11 text-base ${area === a ? "font-bold text-primary" : "text-muted-foreground hover:text-primary"}`}
            >
              {copy(
                a === "wb"
                  ? "westBengal"
                  : a === "india"
                    ? "national"
                    : a === "saved"
                      ? "savedOnly"
                      : "all",
                lang,
              )}
              {area === a && (
                <span
                  aria-hidden
                  className="stitch absolute inset-x-0 bottom-0.5 text-terracotta"
                />
              )}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-base">
          {QUILT.sortFor[lang]}
          <select
            value={sort ?? ""}
            onChange={(e) => put({ sort: e.target.value || undefined })}
            className="h-11 rounded-md border border-input bg-card px-2"
          >
            <option value="">{QUILT.sortMain[lang]}</option>
            <option value="name">{QUILT.sortName[lang]}</option>
          </select>
        </label>
      </div>
      {offlineCopy && (
        <p role="status" className="mt-3 text-base text-muted-foreground">
          {copy("offlineCopy", lang)}
        </p>
      )}
      <p role="status" className="mt-5 font-display text-2xl font-bold">
        {QUILT.count[lang].replace("{n}", localNumber(shown.length, lang))}
      </p>
      {shown.length ? (
        <ul className="mt-3 grid gap-4 lg:grid-cols-2 lg:gap-6">
          {shown.map((s) => (
            <SchemePatch key={s.id} scheme={s} lang={lang} saved={saved.includes(s.id)} />
          ))}
        </ul>
      ) : (
        <div className="py-6">
          <p>{copy(area === "saved" && !query && !kind ? "noSaved" : "noResults", lang)}</p>
          <Button
            variant="outline"
            className="mt-3"
            onClick={() => {
              setQuery("");
              void navigate({ to: "/schemes", search: {}, replace: true });
            }}
          >
            {copy("clearFilters", lang)}
          </Button>
        </div>
      )}
      <p className="mt-8 text-base text-muted-foreground">{copy("rulesChange", lang)}</p>
    </AppShell>
  );
}

function SchemePatch({ scheme, lang, saved }: { scheme: DbScheme; lang: Lang; saved: boolean }) {
  return (
    <li className="overflow-hidden rounded-xl border border-border bg-card">
      <div
        className="flex items-center justify-between gap-3 pl-5 pr-1 text-white"
        style={{ background: PATCH[scheme.category] ?? "#0d5954" }}
      >
        <span className="text-base font-semibold">
          {categoryLabel(scheme.category, lang)}
          <span className="ml-3 font-normal opacity-85">
            {copy(scheme.residence === "wb" ? "westBengal" : "national", lang)}
          </span>
        </span>
        <button
          type="button"
          className="grid size-12 place-items-center"
          aria-pressed={saved}
          aria-label={`${copy("save", lang)}: ${scheme.name[lang]}`}
          onClick={() => toggleSaved(scheme.id)}
        >
          {saved ? (
            <BookmarkCheck className="size-6 text-marigold" aria-hidden />
          ) : (
            <Bookmark className="size-6" aria-hidden />
          )}
        </button>
      </div>
      <Link
        to="/apply/$schemeId"
        params={{ schemeId: scheme.id }}
        className="group block px-5 pt-4 lg:pt-5"
      >
        <span className="block font-display text-2xl font-bold leading-snug group-hover:underline">
          {scheme.name[lang]}
        </span>
        {scheme.amount && (
          <span className="mt-1 block font-display text-xl font-bold text-terracotta">
            {scheme.amount[lang]}
          </span>
        )}
        <span className="mt-2 line-clamp-3 block">
          {stripVerify(scheme.short_description[lang], lang)}
        </span>
      </Link>
      <details className="group/look px-5 pb-2 pt-1">
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-1.5 font-semibold text-primary [&::-webkit-details-marker]:hidden">
          {QUILT.quickLook[lang]}
          <ChevronDown
            className="size-5 transition-transform duration-200 group-open/look:rotate-180"
            aria-hidden
          />
        </summary>
        <div className="stitch-top pb-3 pt-4">
          <p className="font-semibold">{copy("who", lang)}</p>
          <p>{stripVerify(scheme.eligibility[lang], lang)}</p>
          <p className="mt-3 font-semibold">
            {QUILT.papersCount[lang].replace(
              "{n}",
              localNumber(scheme.documents[lang].length, lang),
            )}
          </p>
          <p>{scheme.documents[lang].join(", ")}</p>
          {scheme.official_url && (
            <a
              href={scheme.official_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 break-all font-semibold text-primary underline underline-offset-4"
            >
              {new URL(scheme.official_url).hostname}
              <ExternalLink className="size-4 shrink-0" aria-hidden />
            </a>
          )}
          {scheme.last_verified && (
            <p className="text-base text-muted-foreground">
              {copy("updated", lang)}: {formatDay(scheme.last_verified, lang)}
            </p>
          )}
        </div>
      </details>
    </li>
  );
}

function Results({
  answers,
  list,
  lang,
  onRestart,
}: {
  answers: FinderAnswers;
  list: DbScheme[];
  lang: Lang;
  onRestart: () => void;
}) {
  const matches = rankSchemes(list, answers);
  return (
    <>
      <p>{copy(matches.length ? "resultsNote" : "noMatches", lang)}</p>
      <ol className="mt-3 divide-y divide-border border-y border-border">
        {matches.slice(0, 8).map((m) => (
          <li key={m.scheme.id}>
            <Link
              to="/apply/$schemeId"
              params={{ schemeId: m.scheme.id }}
              className="block py-4 hover:bg-secondary/50"
            >
              <span className="block text-lg font-semibold text-primary underline underline-offset-4">
                {m.scheme.name[lang]}
              </span>
              {m.scheme.amount && (
                <span className="block font-display text-xl font-bold text-terracotta">
                  {m.scheme.amount[lang]}
                </span>
              )}
              <span className="mt-1 block">
                {stripVerify(m.scheme.short_description[lang], lang)}
              </span>
              <span className="mt-1 block text-base text-muted-foreground">
                {m.reasons.map((r) => r[lang]).join(" ")}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button variant="outline" onClick={onRestart}>
          {copy("startAgain", lang)}
        </Button>
        <Button asChild variant="ghost">
          <Link to="/schemes">{copy("clearFilters", lang)}</Link>
        </Button>
      </div>
    </>
  );
}
