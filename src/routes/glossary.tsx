import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { inputClass } from "@/components/list";
import type { Lang } from "@/lib/i18n";
import { GLOSSARY, LEARN } from "@/lib/learn-content";
import { pageHead } from "@/lib/page-head";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/glossary")({
  head: () =>
    pageHead(
      "Money words",
      "Plain meanings of bank, UPI, insurance and scheme words in Bengali, Hindi and English.",
    ),
  component: GlossaryPage,
});

function GlossaryPage() {
  const { lang } = usePrefs();
  const [query, setQuery] = useState("");
  const q = query.trim().toLocaleLowerCase();
  const shown = GLOSSARY.filter(
    (t) =>
      !q || [...Object.values(t.word), t.means[lang]].join(" ").toLocaleLowerCase().includes(q),
  ).sort((a, b) => a.word[lang].localeCompare(b.word[lang], lang));
  const others = (["bn", "hi", "en"] as Lang[]).filter((l) => l !== lang);
  return (
    <AppShell title={LEARN.glossary[lang]} lead={LEARN.glossaryLead[lang]} wide>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label={LEARN.searchWords[lang]}
        placeholder={LEARN.searchWords[lang]}
        className={`${inputClass} max-w-xl`}
      />
      {shown.length === 0 && <p className="mt-6">{LEARN.noWord[lang]}</p>}
      <dl className="mt-6 lg:columns-2 lg:gap-16">
        {shown.map((t) => (
          <div key={t.id} id={t.id} className="stitch-top break-inside-avoid py-5">
            <dt className="font-display text-2xl font-bold text-primary">{t.word[lang]}</dt>
            <dd>
              <span className="block text-base text-muted-foreground">
                {[...new Set(others.map((l) => t.word[l]))]
                  .filter((w) => w !== t.word[lang])
                  .map((w, i) => (
                    <span key={w} lang={others[i]} className="mr-4">
                      {w}
                    </span>
                  ))}
              </span>
              <span className="mt-1 block text-lg">{t.means[lang]}</span>
            </dd>
          </div>
        ))}
      </dl>
    </AppShell>
  );
}
