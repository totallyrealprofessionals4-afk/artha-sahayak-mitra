import { createFileRoute, Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { RichText } from "@/components/RichText";
import { inputClass } from "@/components/list";
import { Button } from "@/components/ui/button";
import { BigMic } from "@/components/voice/BigMic";
import { SpeakerControls } from "@/components/voice/SpeakerControls";
import { VoiceSettingsPanel } from "@/components/voice/VoiceSettingsPanel";
import { detectSensitive, type DbScheme } from "@/lib/apply";
import { askAssistant, messageText, textMessage, type ChatMessage } from "@/lib/chat-stream";
import { copy } from "@/lib/copy";
import { pick, t, type Lang } from "@/lib/i18n";
import { usePrefs } from "@/lib/prefs";
import {
  speakText,
  stopSpeaking,
  useVoiceInput,
  useVoiceSettings,
  type VoiceSettings,
} from "@/lib/speech";
import { getThread, saveThread } from "@/lib/threads";
import { useCatalog } from "@/lib/use-catalog";

const TalkMode = lazy(() =>
  import("@/components/voice/TalkMode").then((m) => ({ default: m.TalkMode })),
);

export const Route = createFileRoute("/chat/$threadId")({
  head: () => ({
    meta: [
      { title: "Ask a question — Artha Sahayak" },
      { name: "robots", content: "noindex" },
      {
        name: "description",
        content: "Optional computer-written answers about everyday money and government schemes.",
      },
    ],
  }),
  component: ChatPage,
});

function ChatPage() {
  const { threadId } = Route.useParams();
  return <ChatWindow key={threadId} threadId={threadId} />;
}

function ChatWindow({ threadId }: { threadId: string }) {
  const { lang, appLang, persona, autoplay, setAutoplay } = usePrefs();
  const navigate = useNavigate();
  const { list: schemes } = useCatalog();
  const handedOver = useRouterState({
    select: (s) => (s.location.state as { question?: string }).question,
  });
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState<string | null>(null);
  const [status, setStatus] = useState<"ready" | "busy" | "error">("ready");
  const [input, setInput] = useState("");
  const [warning, setWarning] = useState("");
  const [voiceOn, setVoiceOn] = useState(false);
  const [talk, setTalk] = useState(false);
  const [settings, updateSettings] = useVoiceSettings();
  const voiceLang = settings.voiceLang ?? lang;
  const field = useRef<HTMLTextAreaElement>(null);
  const abort = useRef<AbortController | null>(null);
  const started = useRef(false);
  const busy = status === "busy";

  const ask = useCallback(
    async (history: ChatMessage[]) => {
      setMessages(history);
      setStatus("busy");
      setDraft("");
      setWarning("");
      const store = (all: ChatMessage[]) =>
        saveThread({
          id: threadId,
          title: messageText(all[0] ?? textMessage("user", "")).slice(0, 60),
          lang,
          updatedAt: Date.now(),
          messages: all,
        });
      store(history);
      const control = new AbortController();
      abort.current = control;
      try {
        const answer = await askAssistant({
          url: "/api/chat",
          messages: history,
          lang: appLang,
          persona,
          onText: setDraft,
          signal: control.signal,
          fetcher: (u, i) => fetch(u, i),
        });
        const all = [...history, textMessage("assistant", answer)];
        setMessages(all);
        store(all);
        setStatus("ready");
        if (autoplay && !talk) speakText(answer, lang);
      } catch {
        if (!control.signal.aborted) setStatus("error");
      } finally {
        if (!control.signal.aborted) setDraft(null);
      }
    },
    [threadId, lang, appLang, persona, autoplay, talk],
  );

  // Load a saved question list, or send the question written on the previous screen. Runs once.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const old = getThread(threadId)?.messages ?? [];
    if (old.length) setMessages(old);
    else if (handedOver) void ask([textMessage("user", handedOver)]);
  }, [threadId, handedOver, ask]);
  useEffect(
    () => () => {
      abort.current?.abort();
      stopSpeaking();
    },
    [],
  );

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || busy) return;
      setInput("");
      if (detectSensitive(text)) {
        setWarning(copy("sensitiveBlocked", lang));
        return;
      }
      void ask([...messages, textMessage("user", text)]);
    },
    [busy, lang, messages, ask],
  );
  const voice = useVoiceInput(voiceLang, (text) => {
    if (settings.review || detectSensitive(text)) {
      setInput((p) => (p ? `${p} ${text}` : text));
      field.current?.focus();
    } else send(text);
  });
  const lastAnswer = [...messages].reverse().find((m) => m.role === "assistant");

  return (
    <AppShell
      title={copy("help", lang)}
      back={{ to: "/help", label: copy("back", lang) }}
      hideFooter
    >
      <p className="text-base text-muted-foreground">{copy("helpIntro", lang)}</p>
      <div className="mt-5 space-y-6">
        {messages.map((m) => (
          <div key={m.id} className={m.role === "user" ? "border-l-4 border-border pl-3" : ""}>
            <p className="text-base font-semibold text-muted-foreground">
              {copy(m.role === "user" ? "you" : "computerAnswer", lang)}
            </p>
            {m.role === "user" ? (
              <p>{messageText(m)}</p>
            ) : (
              <Answer
                text={messageText(m)}
                lang={lang}
                schemes={schemes}
                settings={settings}
                update={updateSettings}
              />
            )}
          </div>
        ))}
        {draft !== null && (
          <div aria-live="polite" aria-busy={busy}>
            <p className="text-base font-semibold text-muted-foreground">
              {copy("computerAnswer", lang)}
            </p>
            {draft ? <RichText text={draft} /> : <p>{copy("helpWaiting", lang)}</p>}
          </div>
        )}
        {status === "error" && (
          <div role="alert">
            <p>{copy("helpError", lang)}</p>
            <Button variant="outline" className="mt-3" onClick={() => void ask(messages)}>
              {copy("retry", lang)}
            </Button>
          </div>
        )}
      </div>

      <form
        className="mt-8 grid gap-3 border-t border-border pt-4"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <textarea
          ref={field}
          rows={2}
          maxLength={1500}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setWarning("");
          }}
          aria-label={copy("helpPlaceholder", lang)}
          placeholder={copy("helpPlaceholder", lang)}
          className={`${inputClass} h-auto py-2`}
        />
        {warning && (
          <p role="alert" className="text-destructive">
            {warning}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={!input.trim() || busy} className="px-8">
            {copy("send", lang)}
          </Button>
          <Button
            variant="outline"
            onClick={() => setVoiceOn((v) => !v)}
            type="button"
            aria-expanded={voiceOn}
          >
            {t(lang, "mic")}
          </Button>
          <Button variant="ghost" type="button" onClick={() => void navigate({ to: "/help" })}>
            {copy("newQuestion", lang)}
          </Button>
        </div>
        {voiceOn && (
          <div className="border-t border-border pt-3">
            <BigMic
              lang={lang}
              voiceLang={voiceLang}
              onVoiceLang={(l) => updateSettings({ voiceLang: l })}
              voice={voice}
              onType={() => field.current?.focus()}
            />
            <div className="mt-2 flex items-center justify-center gap-2">
              <Button type="button" size="sm" variant="ghost" onClick={() => setTalk(true)}>
                {pick({ en: "Hands-free", hi: "बिना हाथ लगाए", bn: "হাত না লাগিয়ে" }, lang)}
              </Button>
              <VoiceSettingsPanel
                lang={lang}
                settings={settings}
                update={updateSettings}
                autoplay={autoplay}
                setAutoplay={setAutoplay}
              />
            </div>
          </div>
        )}
      </form>
      {talk && (
        <Suspense fallback={null}>
          <TalkMode
            lang={lang}
            voiceLang={voiceLang}
            settings={settings}
            busy={busy}
            lastAnswer={
              lastAnswer && status === "ready"
                ? { id: lastAnswer.id, text: messageText(lastAnswer) }
                : null
            }
            send={send}
            onEnd={() => {
              stopSpeaking();
              setTalk(false);
            }}
          />
        </Suspense>
      )}
    </AppShell>
  );
}

function Answer({
  text,
  lang,
  schemes,
  settings,
  update,
}: {
  text: string;
  lang: Lang;
  schemes: DbScheme[];
  settings: VoiceSettings;
  update: (p: Partial<VoiceSettings>) => void;
}) {
  const [translated, setTranslated] = useState<string | null>(null);
  const [showing, setShowing] = useState(false);
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  const other: Lang = lang === "en" ? "bn" : "en";
  // Runs only when someone presses Translate, once per answer.
  const translate = async () => {
    if (translated) {
      setShowing((v) => !v);
      return;
    }
    setState("busy");
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, to: other }),
      });
      const data = res.ok ? ((await res.json()) as { text?: string }) : {};
      if (!data.text?.trim()) throw new Error("empty");
      setTranslated(data.text);
      setShowing(true);
      setState("idle");
    } catch {
      setState("error");
    }
  };
  const shown = showing && translated ? translated : text;
  const lower = text.toLowerCase();
  const scheme = schemes.find((s) =>
    [s.name.en, s.name.hi, s.name.bn].some((n) => n && lower.includes(n.toLowerCase())),
  );
  return (
    <>
      <RichText text={shown} />
      <div className="mt-2 flex flex-wrap items-start gap-2">
        <SpeakerControls
          text={shown}
          lang={showing ? other : lang}
          settings={settings}
          update={update}
        />
        <Button
          variant="outline"
          size="sm"
          className="mt-2"
          disabled={state === "busy"}
          onClick={() => void translate()}
        >
          {t(lang, showing ? "showOriginal" : "translate")}
        </Button>
      </div>
      {state === "error" && (
        <p role="alert" className="mt-1 text-destructive">
          {copy("helpError", lang)}
        </p>
      )}
      {scheme && (
        <p className="mt-3">
          <Link
            to="/apply/$schemeId"
            params={{ schemeId: scheme.id }}
            className="font-semibold text-primary underline underline-offset-4"
          >
            {scheme.name[lang]}: {copy("papers", lang)}
          </Link>
        </p>
      )}
    </>
  );
}
