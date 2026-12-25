import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { FounderSection } from "@/components/FounderSection";
import { TeamSection } from "@/components/TeamSection";
import { getAboutCopy } from "@/lib/about-content";
import { usePrefs } from "@/lib/prefs";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About & Meet the Founder",
      "Meet Krishay Kajaria, founder of Smart Money, Safe Money and Artha Sahayak, and discover the story behind free money education in West Bengal.",
    ),
  component: AboutPage,
});

function AboutPage() {
  const { lang } = usePrefs();
  const about = getAboutCopy(lang);
  return (
    <AppShell title={about.about} wide>
      <h2 className="text-xl font-bold">{about.missionTitle}</h2>
      <p className="mt-2 max-w-2xl">{about.missionBody}</p>
      <FounderSection copy={about} />
      <TeamSection title={about.teamTitle} subtitle={about.teamSubtitle} />
    </AppShell>
  );
}
