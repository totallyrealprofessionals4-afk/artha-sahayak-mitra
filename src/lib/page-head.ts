export function pageHead(title: string, description: string, privatePage = false) {
  return {
    meta: [
      { title: `${title} — Artha Sahayak` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Artha Sahayak` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      ...(privatePage ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
  };
}
