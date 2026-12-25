import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { DbScheme } from "@/lib/apply";
import type { Lang } from "@/lib/i18n";
import { QUILT } from "@/lib/quilt";
import { CHANGES } from "@/lib/scheme-updates";

/** Old name on the left, new one on the right. For people who come looking for what they already know. */
export function Changes({ lang, catalog }: { lang: Lang; catalog: DbScheme[] }) {
  return (
    <section
      id="changes"
      aria-labelledby="changes-title"
      className="mx-auto max-w-6xl scroll-mt-16 px-4 py-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-16 lg:py-24"
    >
      <div>
        <h2
          id="changes-title"
          className="text-[1.9rem] leading-[1.2] lg:text-[3rem] lg:leading-[1.12]"
        >
          {QUILT.changed[lang]}
        </h2>
        <p className="mt-3 text-lg">{QUILT.changesLead[lang]}</p>
        <p className="mt-4 hidden text-base text-muted-foreground lg:block">
          {QUILT.checkedOn[lang]}
        </p>
      </div>
      <ul className="mt-6 lg:mt-0">
        {CHANGES.map((c) => {
          const news = catalog.find((s) => s.id === c.id)?.news;
          return (
            <li key={c.id} className="stitch-top">
              <Link
                to="/apply/$schemeId"
                params={{ schemeId: c.id }}
                className="group grid gap-x-8 py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_1.5rem] sm:items-baseline lg:py-7"
              >
                <span className="text-lg text-muted-foreground">
                  <span className="sr-only">{QUILT.before[lang]}: </span>
                  <s className="decoration-terracotta decoration-2">{c.was[lang]}</s>
                </span>
                <span>
                  <span className="sr-only">{QUILT.now[lang]}: </span>
                  <span className="block font-display text-2xl font-bold leading-snug text-primary group-hover:underline lg:text-[1.9rem]">
                    {c.now[lang]}
                  </span>
                  {news && <span className="mt-1 block">{news[lang]}</span>}
                </span>
                <ArrowRight
                  className="hidden size-6 self-center text-terracotta sm:block"
                  aria-hidden
                />
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-base text-muted-foreground lg:hidden">{QUILT.checkedOn[lang]}</p>
    </section>
  );
}
