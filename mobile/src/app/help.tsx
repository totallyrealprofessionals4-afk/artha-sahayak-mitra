import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { View } from "react-native";
import { detectSensitive } from "@shared/apply";
import { askAssistant, messageText, textMessage, type ChatMessage } from "@shared/chat-stream";
import { copy } from "@shared/copy";
import { API } from "~/lib/api";
import { getState, saveQuestion, useCatalog, useLang, useStore } from "~/lib/store";
import { Btn, Field, H, Listen, Notice, Page, Problem, Row, Rows, Soft, T } from "~/ui/kit";
import { RichText } from "~/ui/RichText";

/** Optional. Nothing is sent until the person presses Send. */
export default function Help() {
  const lang = useLang();
  const router = useRouter();
  const catalog = useCatalog();
  const earlier = useStore((s) => s.questions);
  const [threadId, setThreadId] = useState(() => String(Date.now()));
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [input, setInput] = useState("");
  const [warning, setWarning] = useState("");
  const abort = useRef<AbortController | null>(null);
  useEffect(() => () => abort.current?.abort(), []);

  const ask = async (history: ChatMessage[]) => {
    const control = new AbortController();
    abort.current?.abort();
    abort.current = control;
    setMessages(history);
    setDraft("");
    setFailed(false);
    const keep = (all: ChatMessage[]) =>
      saveQuestion({
        id: threadId,
        title: messageText(all[0] ?? textMessage("user", "")).slice(0, 80),
        updatedAt: Date.now(),
        messages: all,
      });
    keep(history);
    try {
      // Expo's fetch can show the answer while it is being written.
      const { fetch: streamingFetch } = await import("expo/fetch");
      const answer = await askAssistant({
        url: `${API}/api/chat`,
        messages: history,
        lang: getState().appLang,
        persona: getState().persona,
        onText: setDraft,
        signal: control.signal,
        fetcher: (u, i) => streamingFetch(u, i as Parameters<typeof streamingFetch>[1]) as never,
      });
      const all = [...history, textMessage("assistant", answer)];
      setMessages(all);
      keep(all);
    } catch {
      if (!control.signal.aborted) setFailed(true);
    }
    if (!control.signal.aborted) setDraft(null);
  };
  const send = () => {
    const text = input.trim();
    if (!text || draft !== null) return;
    setInput("");
    if (detectSensitive(text)) {
      setWarning(copy("sensitiveBlocked", lang));
      return;
    }
    setWarning("");
    void ask([...messages, textMessage("user", text)]);
  };
  const restart = () => {
    abort.current?.abort();
    setThreadId(String(Date.now()));
    setMessages([]);
    setDraft(null);
    setFailed(false);
    setWarning("");
  };

  const mentioned = (text: string) => {
    const lower = text.toLowerCase();
    return catalog.find((s) =>
      [s.name.en, s.name.hi, s.name.bn].some((n) => n && lower.includes(n.toLowerCase())),
    );
  };
  return (
    <Page>
      <T>{copy("helpIntro", lang)}</T>
      {messages.map((m) => {
        const text = messageText(m);
        const scheme = m.role === "assistant" ? mentioned(text) : undefined;
        return (
          <View key={m.id} style={{ gap: 6, marginTop: 8 }}>
            <Soft style={{ fontWeight: "600" }}>
              {copy(m.role === "user" ? "you" : "computerAnswer", lang)}
            </Soft>
            {m.role === "user" ? (
              <T>{text}</T>
            ) : (
              <>
                <RichText text={text} />
                <Listen text={text} />
                {scheme ? (
                  <Btn
                    kind="text"
                    label={`${scheme.name[lang]}: ${copy("papers", lang)}`}
                    onPress={() =>
                      router.push({ pathname: "/scheme/[id]", params: { id: scheme.id } })
                    }
                  />
                ) : null}
              </>
            )}
          </View>
        );
      })}
      {draft !== null ? (
        <View accessibilityLiveRegion="polite" style={{ gap: 6 }}>
          <Soft style={{ fontWeight: "600" }}>{copy("computerAnswer", lang)}</Soft>
          {draft ? <RichText text={draft} /> : <T>{copy("helpWaiting", lang)}</T>}
        </View>
      ) : null}
      {failed ? (
        <Notice tone="warn">
          <T>{copy("helpError", lang)}</T>
          <Btn kind="line" label={copy("retry", lang)} onPress={() => void ask(messages)} />
        </Notice>
      ) : null}
      <Field
        label={copy("helpPlaceholder", lang)}
        multiline
        value={input}
        onChangeText={(v) => {
          setInput(v);
          setWarning("");
        }}
        maxLength={1500}
      />
      <Soft>{copy("neverType", lang)}</Soft>
      <Problem text={warning} />
      <Btn
        testID="send-question"
        label={copy("send", lang)}
        disabled={!input.trim() || draft !== null}
        onPress={send}
      />
      {messages.length ? (
        <Btn kind="text" label={copy("newQuestion", lang)} onPress={restart} />
      ) : null}
      {!messages.length && earlier.length ? (
        <>
          <H>{copy("earlierQuestions", lang)}</H>
          <Rows>
            {earlier.slice(0, 10).map((q) => (
              <Row
                key={q.id}
                title={q.title}
                onPress={() => {
                  setThreadId(q.id);
                  setMessages(q.messages);
                }}
              />
            ))}
          </Rows>
        </>
      ) : null}
    </Page>
  );
}
