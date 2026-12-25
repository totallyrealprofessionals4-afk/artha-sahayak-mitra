# Translation review

Nothing on the website or in the app is translated by AI while people use it. All text is bundled.
The items below still need a person who reads the language well.

| What | Where | Status |
| --- | --- | --- |
| Interface text, Hindi and Bengali | `src/lib/copy.ts` | **New. Not yet reviewed by a native speaker.** |
| Home page text, family finder and scam game, Hindi and Bengali | `src/lib/home-content.ts` | **New. Not yet reviewed.** |
| Opening animation, Hindi and Bengali | `src/lib/intro-content.ts` | **New. Not yet reviewed.** |
| App privacy text, Hindi and Bengali | `APP_PRIVACY` in `src/lib/privacy-content.ts` | **New. Not yet reviewed.** |
| Account page text, Hindi and Bengali | `src/routes/my-applications.tsx` | Rewritten. The old text mixed Hindi letters into Bengali words. **Not yet reviewed.** |
| Offline page | `public/offline.html` | Reworded. **Not yet reviewed.** |
| Marathi | whole app | **Not translated.** Shows Hindi with a notice. |
| Kashmiri | whole app | **Not translated.** Shows Hindi with a notice. |
| Workshop questions and answers | `src/lib/workshop-faqs.ts` | English only, so shown only on the English website. |
| Sign-in page | `src/routes/auth.tsx` | English only. |
| Lessons, schemes, scam examples, About | `src/lib/lessons.ts`, `schemes.ts`, `experience.ts`, `src/content/about.json` | Kept as supplied. No record here of who reviewed them. |

`bun run test` checks that every line exists in all three languages, uses the right script and has matching placeholders. It cannot judge whether a sentence sounds natural.

Added in December 2026 and not yet read by a native speaker: `src/lib/quilt.ts`, `src/lib/learn-content.ts` (glossary, lesson checks, planner), `src/lib/scheme-updates.ts`, and the last three stories plus all warning signs in `src/lib/experience.ts`.

Also unread: `src/lib/themes.ts`, including the Marathi lines and the Kashmiri greeting on the language cloths.

# Changed in 2026, confirm first

The state portals could not be opened while this was written, so these come from news reports and guides. They are shown with a "not confirmed yet" notice.

- Annapurna Yojana replacing Lakshmir Bhandar from 1 June 2026, ₹3,000 a month, ages 25 to 60: https://socialregistry.wb.gov.in/ (guides cite notification 2411-WCD/O/AB-4/2026 of 19 May 2026)
- MMSBY and Ayushman Bharat from 16 August 2026: https://sha.wbhealth.gov.in/
- Old age, widow and disability pensions at ₹1,500 from 1 August 2026: https://socialsecurity.wb.gov.in/. Guides disagree on the minimum age for the widow pension.
- Kanyashree renamed Kanyaratna, new portal address, and larger amounts from the 2027 session: one guide only
- Jan Kalyan Shivir replacing Duare Sarkar: https://jks.wb.gov.in/

Checked against central government pages: PMJJBY (₹436), PMSBY (₹20), Atal Pension Yojana (₹1,000 to ₹5,000, ages 18 to 40, extended to 2030-31).

# Age groups and suggestions (new, not yet read by native speakers)

`src/lib/age-groups.ts`: the age question, five group names, topic titles, reasons and Settings words in Bengali and
Hindi. The age question, group names and topic titles are also in Marathi, the first Marathi on the site beyond the
language cloth, so have a Marathi speaker read them. Kashmiri shows this step in Hindi, as the cloth before it says.
Check above all that the group names (প্রবীণ, वरिष्ठ, ज्येष्ठ, মধ্যবয়সি) sound respectful.

# Scheme facts still to confirm

Eleven schemes in Admin → Schemes contain `[VERIFY]` notes for amounts, income limits and rules. The public sees
"not confirmed" wording for these. Check each one with the official source, correct the text and remove the marker.
After that, copy the same corrections to `src/data/scheme-snapshot.json`, the offline copy built into both apps.
