import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { copy } from "@/lib/copy";
import { usePrefs } from "@/lib/prefs";
import { PRIVACY_SECTIONS } from "@/lib/privacy-content";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy", "What Artha Sahayak stores, why, and how to delete it."),
  component: Privacy,
});

function Privacy() {
  const { lang } = usePrefs();
  return (
    <AppShell title={copy("privacy", lang)}>
      <div className="space-y-6">
        {PRIVACY_SECTIONS.map((s) => (
          <section key={s.h.en} id={s.id} className="scroll-mt-20">
            <h2 className="text-xl font-bold">{s.h[lang]}</h2>
            <p className="mt-1">{s.b[lang]}</p>
          </section>
        ))}
      </div>
    </AppShell>
  );
}
