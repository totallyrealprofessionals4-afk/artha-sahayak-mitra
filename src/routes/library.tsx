import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Download, FileText, Presentation } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { usePrefs } from "@/lib/prefs";
import { copy } from "@/lib/copy";
import { pick } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
import { listMaterials, openMaterial } from "@/lib/community.functions";
const libraryQuery = queryOptions({
  queryKey: ["workshop-library"],
  queryFn: () => listMaterials(),
});
export const Route = createFileRoute("/library")({
  head: () =>
    pageHead("Workshop library", "Slides and handouts from Smart Money, Safe Money workshops."),
  component: LibraryPage,
});
function LibraryPage() {
  const prefs = usePrefs();
  const lang = prefs.lang;
  const query = useQuery(libraryQuery);
  const data = query.data ?? { materials: [], error: null };
  const open = useServerFn(openMaterial);
  const [filter, setFilter] = useState("all");
  const [kind, setKind] = useState("all");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const text = (en: string, hi: string, bn: string) => pick({ en, hi, bn }, lang);
  const rows = data.materials.filter(
    (m) => (filter === "all" || m.language === filter) && (kind === "all" || m.kind === kind),
  );
  return (
    <AppShell
      title={copy("library", lang)}
      back={{ to: "/workshops", label: copy("workshops", lang) }}
    >
      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-2">
          {text("Language", "भाषा", "ভাষা")}
          <select
            aria-label="Library language"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="h-12 rounded-md border border-input bg-card px-2"
          >
            <option value="all">{text("All languages", "सभी भाषाएँ", "সব ভাষা")}</option>
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="bn">বাংলা</option>
          </select>
        </label>
        <label className="grid gap-2">
          {text("Material", "सामग्री", "সামগ্রী")}
          <select
            aria-label="Material type"
            value={kind}
            onChange={(e) => setKind(e.target.value)}
            className="h-12 rounded-md border border-input bg-card px-2"
          >
            <option value="all">{text("All", "सभी", "সব")}</option>
            <option value="slides">{text("Slides", "स्लाइड", "স্লাইড")}</option>
            <option value="handout">{text("Handouts", "हैंडआउट", "হ্যান্ডআউট")}</option>
          </select>
        </label>
      </div>
      {query.isPending && (
        <p role="status" className="mt-4">
          {copy("loading", lang)}
        </p>
      )}
      {(error || data.error || query.isError) && (
        <div role="alert" className="mt-4">
          <p>{error || text("Files did not load.", "फाइलें लोड नहीं हुईं।", "ফাইল লোড হয়নি।")}</p>
          <Button variant="outline" className="mt-3" onClick={() => void query.refetch()}>
            {copy("retry", lang)}
          </Button>
        </div>
      )}
      <div className="mt-5 divide-y divide-border">
        {rows.map((m) => (
          <article key={m.id} className="py-5">
            <div className="flex items-start gap-3">
              {m.kind === "slides" ? (
                <Presentation className="size-8 shrink-0 text-primary" />
              ) : (
                <FileText className="size-8 shrink-0 text-structure" />
              )}
              <div className="min-w-0">
                <h3 className="break-words text-xl font-bold">{m.title}</h3>
                <p className="mt-1 text-base text-muted-foreground">{m.description}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {m.language.toUpperCase()} · {m.file_name.split(".").pop()?.toUpperCase()} ·{" "}
                  {(m.file_size / 1024 / 1024).toFixed(1)} MB
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              className="mt-4"
              disabled={busy === m.id}
              onClick={async () => {
                setBusy(m.id);
                setError("");
                try {
                  const result = await open({ data: { id: m.id } });
                  const a = document.createElement("a");
                  a.href = result.url;
                  a.download = m.file_name;
                  a.rel = "noopener noreferrer";
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                } catch {
                  setError(
                    text(
                      "File could not open. Please try again.",
                      "फाइल नहीं खुली। फिर कोशिश करें।",
                      "ফাইল খোলেনি। আবার চেষ্টা করুন।",
                    ),
                  );
                } finally {
                  setBusy("");
                }
              }}
            >
              <Download />
              {text("Download", "डाउनलोड", "ডাউনলোড")}
            </Button>
          </article>
        ))}
      </div>
      {!rows.length && query.isSuccess && !data.error && (
        <p className="py-10 text-lg text-muted-foreground">
          {text(
            "No workshop files here yet.",
            "अभी कोई कार्यशाला फाइल नहीं है।",
            "এখনও কর্মশালার ফাইল নেই।",
          )}
        </p>
      )}
    </AppShell>
  );
}
