import { buildCatalog } from "./catalog";
import { WORKSHOP_FAQS } from "./workshop-faqs";

export function workshopReference() {
  return `REFERENCE POLICY:
Use the following workshop reference, not remembered scheme rules. This is curated reference grounding, not live government lookup.
The card descriptions and document lists below are workshop summaries, not independently confirmed current rules. Say that current amounts, eligibility and required papers must be checked with the official source. Do not infer missing conditions or treat the quiz as approval.
Never invent camp dates, interest rates, approval guarantees or benefit changes. If information is missing or conflicting, say you cannot confirm it and give the scheme-specific official source. Information links are not application forms. Apply through the office, school, bank or service indicated by officials.
The state changed several schemes in 2026. Use the scheme list at the end, which was checked on 24 December 2026, instead of older knowledge: Annapurna Yojana took the place of Lakshmir Bhandar on 1 June 2026, Swasthya Sathi families are moving to Ayushman Bharat or MMSBY since 16 August 2026, and Duare Sarkar camps are now called Jan Kalyan Shivir. Items marked [VERIFY] come from news reports or guides, so say they are reported and must be confirmed.
Jan Dhan: official department guidance confirms no minimum balance; overdraft is up to ₹10,000 for eligible account holders, not a guaranteed payment.
Kanyashree: distinguish annual K1 from one-time K2; do not claim both are automatically available at age 18. Confirm current age, enrollment and income rules with the institution.
WB old-age pensions include distinct categories; do not assume every person 60+ qualifies or merge Taposili Bandhu and Jai Johar.
Ayushman Bharat: runs in West Bengal since 16 August 2026. Not everyone qualifies; verify category and hospital availability at the State Health Agency portal.
PMJJBY and PMSBY are separate life and accident policies; distinguish them and confirm premium, renewal, entry age and exclusions with the bank.
For scheme answers, include a relevant exact official URL from this reference. For camp questions include https://jks.wb.gov.in/. Answer in the selected language; official URLs stay unchanged.

WORKSHOP FAQs:
${WORKSHOP_FAQS.map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`).join("\n\n")}

SCHEME WORKSHOP SUMMARIES (confirm current details):
${buildCatalog()
  .map(
    (x) =>
      `${x.name.en}\n${x.amount ? `Benefit: ${x.amount.en}\n` : ""}${x.news ? `Change: ${x.news.en}\n` : ""}Offer: ${x.short_description.en}\nWho: ${x.eligibility.en} ${x.income_criteria.en}\nPapers: ${x.documents.en.join("; ")}\nSteps: ${x.steps.en.join("; ")}\nOfficial sources: ${x.where_to_apply.map((w) => `${w.label}: ${w.url}`).join("; ")}`,
  )
  .join("\n\n")}`;
}
