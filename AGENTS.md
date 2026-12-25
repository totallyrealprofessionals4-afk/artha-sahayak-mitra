<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep age group, interests, language, lesson progress, saved schemes, scam solidarity, and chat history in browser storage only, because the product promises phone-only privacy; keep AI requests server-side.
- Keep workshop focus rotation as a pure IST calendar calculation anchored to October 1, 2026; capture time once per browser session and store editable cycle overrides only in browser storage.
- Age groups live in `src/lib/age-groups.ts` as plain rules shared with the native app. They change order only: never hide content, never decide eligibility, never leave the phone (do not add them to `/api/chat`), and never ask for a birth date.
- Keep per-scheme official sources in shared structured data and assemble assistant references only in server-only modules, so cards, sharing and AI use the same sources without uploading personal progress.
- Keep the non-government statement in the shared app shell: full text in the footer of every page, one line at the top of every scheme and application page (`notice`), so scheme guidance never implies government affiliation.
- Keep streaming Responses calls in the server-only gateway helper with request-local correlation and no automatic retries, so reference-grounded chat retains the existing privacy and cancellation behavior.
- Only explicit scam submissions and workshop registrations are persisted in Cloud; use validated, rate-limited server functions and private administrator RLS so existing phone-only data never migrates.
- Store workshop files in a private bucket with published-row read policies and administrator-only writes; expose temporary download links so unpublished files are not publicly served.
- Use a separate user_roles table and server-side administrator checks for reports and materials; account signup never grants administrator access.
- Create profiles on first authenticated access from safe account display fields, not auth-schema triggers, because managed auth schemas must remain untouched.
- Browse, finder and detail screens use one catalogue from src/lib/catalog.ts (admin table first, workshop summaries for gaps). Keep district names and coverage in shared data.
- Keep real workshop dates in published schedule rows and registrations private to administrators; do not simulate confirmation emails when a verified sender is unavailable.

- Keep the unified private workspace at /admin under the managed authenticated layout; redirect legacy /admin/workshop links there so there is only one administration surface.
- Keep About and founder content in shared editable language data with English fallback; render it through the existing app shell with a wider layout only for About, so the story stays maintainable without changing other screens.
- Scheme facts for Apply and the assistant come from the admin-managed `schemes` table; "[VERIFY]" text is shown as unconfirmed and never stated as fact, so the organizer can correct facts without code.
- Apply Pack is a print view (browser print/save as PDF) rather than a JS PDF library, because embedded PDF fonts cannot render Bengali/Hindi.

- Offline support uses vite-plugin-pwa generateSW (/sw.js) registered only from src/lib/pwa.ts, never in dev/preview; navigations are NetworkFirst with public/offline.html fallback. Keep the precache under about 1.2 MB: it once reached 18 MB and made phones lag.
- Never translate the interface with AI at run time. Bundled text lives in src/lib/copy.ts; Marathi and Kashmiri show Hindi with a notice until reviewed translations are added. Update TRANSLATION_REVIEW.md when adding text.
- mobile/ is a native Expo app that imports src/lib through @shared. Keep these modules free of React, DOM and "@/": i18n, copy, catalog, apply, finder, lessons, preparation, experience, chat-stream, rich-text, privacy-content, about-content and the *-schemas files. It uses /api/v1/* on the website, so keep those routes compatible.
- AI runs only after a person presses Send, Translate or a voice button. Never call it on page load, and keep every core screen usable without it.
- Load the Supabase client with a dynamic import on public pages (see src/lib/session.ts); a static import adds about 55 KB compressed to every page.
- Design: kantha, Bengal's running-stitch quilting. The stitched line (`.stitch`, `Thread`) is the only decorative line; the embroidered artwork is the only illustration style besides the family figures. Tokens are in src/styles.css. Each part of the site has its own cloth and picture (BANDS in AppShell). Pages keep different compositions: patches for schemes, papers on a desk for one scheme, a sewn path for lessons, ruled stories for safety, ribbons for the planner. Anek (one bold weight, src/assets/fonts) for headings and amounts; system fonts for the rest. No emoji, no uppercase labels above headings, no slogans in the header.
- Artwork: tools/quilt/make_quilt.py writes one six-byte record per stitch to src/assets/quilt; src/components/quilt/draw.ts paints it on a canvas once. Never leave a drawing loop running. `prefers-reduced-motion` and the "Keep pictures still" setting must show the finished picture at once. To add a picture, add a motif in the script and run it.
- Every picture with a `door` on the home quilt opens an entry of DOORS in src/lib/quilt.ts, through a real button with a text label.
- The opening is src/components/intro: first visit to "/" only, always skippable, off with reduced motion, abandoned after 4 s on slow connections, replayable from More. The quilt waits for it to end before it is sewn.
- Scheme corrections researched in December 2026 are in src/lib/scheme-updates.ts, laid over database rows whose last_verified is older than UPDATED_ON. Once organisers have checked a scheme, edit its database row with a later last_verified date and it wins. Never remove [VERIFY] without an official source.
- First visit: opening, then the language cloths (src/components/intro/LanguageCloths.tsx), then the page the visitor asked for. The head script in __root.tsx sets html[data-pick="on"] when no language is saved, on every public address, so shared links keep their destination. It is never shown again unless opened from More.
- Themes: src/lib/themes.ts holds the thread colours and which cloth belongs to which language; html[data-theme] blocks in src/styles.css hold the page colours. A colour chosen in More (artha.theme) wins over the language. A new theme needs both, plus artwork in tools/quilt/make_quilt.py. Check text contrast in every theme.
- Marathi and Kashmiri have their own cloths but not their own text yet; the cloth says so before anyone continues. Remove `pending` in themes.ts only when a reviewed translation exists.
- Who this is for: many visitors have little schooling, a cheap phone, a shared connection or a bad experience with agents. The home hero therefore asks one plain question and answers with six large pictures, can be read aloud (the picture being read lights up), says it is free and needs no agent, and offers a call back from a person. Keep words short and spoken, keep touch targets large, never put a benefit amount in the hero as if it were promised, and never describe visitors as poor or needy on the page.
- The desktop menu is a toran (src/components/NavArt.tsx): one cloth flag per section with its own colour and picture, and the open section hangs lower. Phones use the same pictures as sewn patches. Every item keeps its word. The swing plays only on hover or focus.
