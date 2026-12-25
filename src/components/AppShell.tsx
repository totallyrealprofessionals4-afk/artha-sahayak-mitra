import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useSyncExternalStore, type ReactNode } from "react";
import { FLAG, FlagCloth, NavPicture, type NavId } from "@/components/NavArt";
import { StitchArt } from "@/components/quilt/StitchArt";
import logo from "@/assets/logo-112.webp";
import { copy, type CopyKey } from "@/lib/copy";
import { HOME } from "@/lib/home-content";
import { APP_LANGS, isAppLang, type Lang } from "@/lib/i18n";
import { LEARN, PLAN } from "@/lib/learn-content";
import { usePrefs } from "@/lib/prefs";
import { clothColour, type ArtName, type Cloth } from "@/lib/quilt";

type NavItem = { to: string; key: CopyKey; also?: string[] };
const PHONE_NAV: NavItem[] = [
  { to: "/", key: "home" },
  { to: "/schemes", key: "schemes", also: ["/apply/"] },
  { to: "/apply", key: "applications", also: ["/my-applications"] },
  { to: "/lessons", key: "learn" },
  {
    to: "/more",
    key: "more",
    also: [
      "/scams",
      "/report-scam",
      "/workshops",
      "/library",
      "/planner",
      "/glossary",
      "/help",
      "/chat",
      "/about",
      "/privacy",
    ],
  },
];
const DESKTOP_NAV: NavItem[] = [
  { to: "/schemes", key: "schemes", also: ["/apply/"] },
  { to: "/apply", key: "applications", also: ["/my-applications"] },
  { to: "/lessons", key: "learn", also: ["/planner", "/glossary"] },
  { to: "/scams", key: "safety", also: ["/report-scam"] },
  { to: "/workshops", key: "workshops", also: ["/library"] },
  { to: "/more", key: "more", also: ["/help", "/chat", "/about", "/privacy"] },
];
const isActive = (item: NavItem, path: string) =>
  // "/apply" is the list of applications; "/apply/…" is one scheme and belongs to Schemes.
  item.to === "/" || item.to === "/apply"
    ? path === item.to || Boolean(item.also?.includes(path))
    : [item.to, ...(item.also ?? [])].some(
        (p) => path === p || path.startsWith(p.endsWith("/") ? p : `${p}/`),
      );

/** Each part of the site has its own cloth and picture, so people can tell where they are. */
const BANDS: Array<[path: string, cloth: Cloth, art: ArtName]> = [
  ["/schemes", "theme", "house"],
  ["/apply", "theme", "umbrella"],
  ["/my-applications", "theme", "umbrella"],
  ["/lessons", "indigo", "book"],
  ["/glossary", "indigo", "book"],
  ["/planner", "forest", "pot"],
  ["/scams", "maroon", "phone"],
  ["/report-scam", "maroon", "phone"],
  ["/workshops", "brick", "boat"],
  ["/library", "brick", "boat"],
  ["/help", "theme", "sun"],
  ["/chat", "theme", "sun"],
];
const bandFor = (path: string) =>
  BANDS.find(([p]) => path === p || path.startsWith(`${p}/`)) ??
  (["", "theme", "lotus"] satisfies [string, Cloth, ArtName]);

export const NAMES: Record<Lang, string> = {
  en: "Artha Sahayak",
  hi: "अर्थ सहायक",
  bn: "অর্থ সহায়ক",
};

function useOnline() {
  return useSyncExternalStore(
    (fn) => {
      window.addEventListener("online", fn);
      window.addEventListener("offline", fn);
      return () => {
        window.removeEventListener("online", fn);
        window.removeEventListener("offline", fn);
      };
    },
    () => navigator.onLine,
    () => true,
  );
}

export function LanguageSelect() {
  const { appLang, lang, setLang } = usePrefs();
  return (
    <select
      aria-label={copy("language", lang)}
      value={appLang}
      onChange={(e) => {
        if (isAppLang(e.target.value)) setLang(e.target.value);
      }}
      className="h-11 rounded-md border border-input bg-card px-2 text-base font-semibold"
    >
      {APP_LANGS.map((l) => (
        <option key={l.code} value={l.code}>
          {l.label}
        </option>
      ))}
    </select>
  );
}

type Props = {
  title?: string;
  /** Short line under the title. */
  lead?: string;
  back?: { to: string; label: string };
  children: ReactNode;
  /** Pages that talk about schemes repeat the independence notice at the top. */
  notice?: boolean;
  wide?: boolean;
  hideFooter?: boolean;
  /** The page draws its own full-width sections. */
  bleed?: boolean;
  /** Extra content inside the cloth band, under the title. */
  band?: ReactNode;
  /** Another picture for this page. */
  art?: ArtName;
};

export function AppShell({
  title,
  lead,
  back,
  children,
  notice = false,
  wide = false,
  hideFooter = false,
  bleed = false,
  band,
  art,
}: Props) {
  const { lang, appLang, size, setSize } = usePrefs();
  const { pathname } = useLocation();
  const online = useOnline();
  const [, cloth, picture] = bandFor(pathname);
  return (
    <div id="page" className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-3"
      >
        {lang === "bn"
          ? "মূল লেখায় যান"
          : lang === "hi"
            ? "मुख्य सामग्री पर जाएँ"
            : "Skip to content"}
      </a>
      <header className="sticky top-0 z-20 border-b border-border bg-background pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-15 max-w-[1720px] items-center justify-between gap-3 px-4 lg:h-18 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <img src={logo} alt="" width={36} height={36} className="size-9 shrink-0" />
            <span className="truncate font-display text-[1.35rem] font-bold text-primary max-[359px]:text-lg lg:text-2xl">
              {NAMES[lang]}
            </span>
          </Link>
          <nav aria-label={copy("home", lang)} className="toran hidden lg:flex">
            {DESKTOP_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive(item, pathname) ? "page" : undefined}
                className="toran-flag"
              >
                <FlagCloth id={item.key as NavId} />
                <NavPicture id={item.key as NavId} className="toran-picture" />
                <span>{copy(item.key, lang)}</span>
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-pressed={size > 0}
              aria-label={`${lang === "bn" ? "অ" : lang === "hi" ? "अ" : "A"}+ ${HOME.bigger[lang]}`}
              title={HOME.bigger[lang]}
              onClick={() => setSize(size ? 0 : 1)}
              className={`h-11 min-w-11 rounded-md border px-2 font-bold max-[359px]:hidden ${size ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card"}`}
            >
              {lang === "bn" ? "অ" : lang === "hi" ? "अ" : "A"}+
            </button>
            <LanguageSelect />
          </div>
        </div>
      </header>

      {!online && (
        <p
          role="status"
          className="bg-warning px-4 py-2 text-center text-base text-warning-foreground"
        >
          {copy("offline", lang)}
        </p>
      )}
      {(appLang === "mr" || appLang === "ks") && (
        <aside
          aria-label={copy("language", lang)}
          className="bg-secondary px-4 py-2 text-center text-base"
        >
          {copy("languagePending", lang)}
        </aside>
      )}

      <main id="content" tabIndex={-1} lang={lang} className="flex-1 outline-none">
        {title && (
          <div className="text-structure-foreground" style={{ background: clothColour(cloth) }}>
            <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_7.5rem] items-center gap-x-3 px-4 sm:grid-cols-[minmax(0,1fr)_14rem] lg:min-h-68 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-x-10">
              <div className="py-5 lg:py-8">
                {back && (
                  <Link
                    to={back.to}
                    className="-ml-1 inline-flex min-h-11 items-center gap-1 opacity-90 hover:underline"
                  >
                    <ArrowLeft className="size-5" aria-hidden />
                    {back.label}
                  </Link>
                )}
                <h1 className="max-w-3xl text-[1.9rem] leading-[1.18] lg:text-[3.25rem] lg:leading-[1.1]">
                  {title}
                </h1>
                {lead && <p className="mt-2 max-w-2xl text-lg opacity-95 lg:text-xl">{lead}</p>}
                {notice && <p className="mt-2 text-base opacity-85">{copy("independent", lang)}</p>}
                {band}
              </div>
              <StitchArt
                key={`${cloth}${art ?? picture}`}
                name={art ?? picture}
                cloth={cloth}
                sew
                className="band-art"
              />
            </div>
            <div aria-hidden className="stitch text-marigold" />
            <div aria-hidden className="h-1.5" />
          </div>
        )}
        {bleed ? (
          children
        ) : (
          <div className="mx-auto max-w-6xl px-4 pb-14 pt-6 lg:pb-20 lg:pt-10">
            <div className={wide ? "" : "max-w-2xl"}>{children}</div>
          </div>
        )}
      </main>

      {!hideFooter && (
        <footer className="bg-structure pb-8 text-structure-foreground">
          <div aria-hidden className="pt-1.5">
            <div className="stitch text-marigold" />
          </div>
          <div className="mx-auto max-w-6xl px-4 pt-8 lg:grid lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-14 lg:pt-12">
            <div>
              <p className="font-display text-2xl font-bold">{NAMES[lang]}</p>
              <p className="mt-2 font-semibold">{copy("independent", lang)}</p>
              <p className="mt-1 opacity-90">{copy("limits", lang)}</p>
            </div>
            {[
              [
                ["/schemes", copy("schemes", lang)],
                ["/lessons", copy("lessonsTitle", lang)],
                ["/planner", PLAN.title[lang]],
                ["/glossary", LEARN.glossary[lang]],
              ],
              [
                ["/scams", copy("safety", lang)],
                ["/workshops", copy("workshops", lang)],
                ["/about", copy("about", lang)],
                ["/privacy", copy("privacy", lang)],
              ],
            ].map((links, i) => (
              <ul key={i} className={`grid grid-cols-2 lg:block ${i ? "" : "mt-5 lg:mt-0"}`}>
                {links.map(([to = "/", label]) => (
                  <li key={to}>
                    <Link to={to} className="inline-flex min-h-11 items-center hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </footer>
      )}
      <div
        className={`h-[calc(4rem+env(safe-area-inset-bottom))] shrink-0 lg:hidden ${hideFooter ? "" : "bg-structure"}`}
        aria-hidden
      />

      <nav
        aria-label={copy("more", lang)}
        className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="mx-auto flex max-w-2xl">
          {PHONE_NAV.map((item) => {
            const active = isActive(item, pathname);
            return (
              <li key={item.to} className="flex-1 outline-none">
                <Link
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-16 flex-col items-center justify-center gap-0.5 text-sm max-[359px]:text-xs ${active ? "font-bold text-primary" : "text-muted-foreground"}`}
                >
                  <span
                    className="patch-tab"
                    data-on={active || undefined}
                    style={{ background: FLAG[item.key as NavId] }}
                  >
                    <NavPicture id={item.key as NavId} className="size-full" />
                  </span>
                  {copy(item.key, lang)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
