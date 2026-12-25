import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { inputClass, Row, RowList, SectionTitle } from "@/components/list";
import { Button } from "@/components/ui/button";
import { detectSensitive } from "@/lib/apply";
import { copy } from "@/lib/copy";
import { pageHead } from "@/lib/page-head";
import { usePrefs } from "@/lib/prefs";
import { newThreadId, useThreads } from "@/lib/threads";
import { WORKSHOP_FAQS } from "@/lib/workshop-faqs";

export const Route = createFileRoute("/help")({
  head: () =>
    pageHead(
      "Ask a question",
      "Optional computer-written answers about everyday money and government schemes.",
    ),
  component: HelpPage,
});

/** The assistant's code loads only after someone sends a question. */
function HelpPage() {
  const { lang } = usePrefs();
  const { threads } = useThreads();
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [blocked, setBlocked] = useState(false);
  return (
    <AppShell title={copy("help", lang)}>
      <p>{copy("helpIntro", lang)}</p>
      <form
        className="mt-4 grid gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          const q = text.trim();
          if (!q) return;
          if (detectSensitive(q)) {
            setBlocked(true);
            setText("");
            return;
          }
          // Handed over in memory, so a question never appears in the address bar or server logs.
          void navigate({
            to: "/chat/$threadId",
            params: { threadId: newThreadId() },
            state: { question: q } as never,
          });
        }}
      >
        <textarea
          rows={3}
          maxLength={1500}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setBlocked(false);
          }}
          aria-label={copy("helpPlaceholder", lang)}
          placeholder={copy("helpPlaceholder", lang)}
          className={`${inputClass} h-auto py-2`}
        />
        <p className="text-base text-muted-foreground">{copy("neverType", lang)}</p>
        {blocked && (
          <p role="alert" className="text-destructive">
            {copy("sensitiveBlocked", lang)}
          </p>
        )}
        <Button type="submit" disabled={!text.trim()} className="sm:w-fit sm:px-8">
          {copy("send", lang)}
        </Button>
      </form>
      {lang === "en" && (
        // Written by the workshop team, not by AI. English only until Hindi and Bengali versions are reviewed.
        <>
          <SectionTitle>{copy("commonQuestions", lang)}</SectionTitle>
          <div className="divide-y divide-border border-y border-border">
            {WORKSHOP_FAQS.map((f) => (
              <details key={f.id} className="py-1">
                <summary className="flex min-h-12 cursor-pointer items-center font-semibold">
                  {f.question}
                </summary>
                <p className="pb-3">{f.answer}</p>
              </details>
            ))}
          </div>
        </>
      )}
      {threads.length > 0 && (
        <>
          <SectionTitle>{copy("earlierQuestions", lang)}</SectionTitle>
          <RowList>
            {threads.slice(0, 10).map((t) => (
              <Row key={t.id} to="/chat/$threadId" params={{ threadId: t.id }} title={t.title} />
            ))}
          </RowList>
        </>
      )}
    </AppShell>
  );
}
