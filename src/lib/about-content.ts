import content from "../content/about.json";
import type { Lang } from "./i18n";

export type AboutCopy = typeof content.languages.en;

// Field-level fallback also covers empty strings and missing blocks in future edits.
export function resolveAboutCopy(variant?: Partial<AboutCopy>): AboutCopy {
  const english = content.languages.en;
  return {
    ...english,
    ...Object.fromEntries(
      Object.entries(variant ?? {}).filter(
        ([, value]) => typeof value === "string" && value.trim(),
      ),
    ),
    blocks: english.blocks.map((block, index) => ({
      heading: variant?.blocks?.[index]?.heading?.trim() || block.heading,
      paragraphs: block.paragraphs.map(
        (paragraph, paragraphIndex) =>
          variant?.blocks?.[index]?.paragraphs?.[paragraphIndex]?.trim() || paragraph,
      ),
    })),
    help: english.help.map((point, index) => variant?.help?.[index]?.trim() || point),
  };
}

export const getAboutCopy = (lang: Lang) => resolveAboutCopy(content.languages[lang]);
export const communityEmail = content.contactEmail;
