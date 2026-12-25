import type { applicationStatuses } from "./apply-schemas";
import type { Tri } from "./i18n";

export const STATUS_LABEL: Record<(typeof applicationStatuses)[number], Tri> = {
  not_started: { en: "Not started", hi: "शुरू नहीं", bn: "শুরু হয়নি" },
  documents_ready: { en: "Documents ready", hi: "दस्तावेज़ तैयार", bn: "কাগজ তৈরি" },
  applied: { en: "Applied", hi: "आवेदन किया", bn: "আবেদন করা হয়েছে" },
  approved: { en: "Approved", hi: "मंज़ूर", bn: "অনুমোদিত" },
  need_help: { en: "Need help", hi: "मदद चाहिए", bn: "সাহায্য দরকার" },
};
