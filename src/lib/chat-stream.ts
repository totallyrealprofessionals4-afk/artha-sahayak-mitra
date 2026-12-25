/** Minimal client for /api/chat, shared by the website and the native app. */
export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  parts: Array<{ type: string; text?: string }>;
};

export const textMessage = (role: ChatMessage["role"], text: string): ChatMessage => ({
  id: `${role}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
  role,
  parts: [{ type: "text", text }],
});

export const messageText = (m: ChatMessage): string =>
  m.parts
    .map((p) => (p.type === "text" ? (p.text ?? "") : ""))
    .join("")
    .trim();

/** Feeds raw stream chunks in, gets answer text out. Handles events split across chunks. */
export function createStreamParser(onText: (delta: string) => void) {
  let buffer = "";
  const line = (raw: string) => {
    if (!raw.startsWith("data:")) return;
    const data = raw.slice(5).trim();
    if (!data || data === "[DONE]") return;
    let event: { type?: string; delta?: string; errorText?: string };
    try {
      event = JSON.parse(data) as typeof event;
    } catch {
      return;
    }
    if (event.type === "text-delta" && event.delta) onText(event.delta);
    if (event.type === "error")
      throw new Error(event.errorText || "The assistant could not answer");
  };
  return {
    push(chunk: string) {
      buffer += chunk;
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() ?? "";
      lines.forEach(line);
    },
    end() {
      if (buffer) line(buffer);
      buffer = "";
    },
  };
}

type FetchLike = (
  url: string,
  init: { method: string; headers: Record<string, string>; body: string; signal?: AbortSignal },
) => Promise<{
  ok: boolean;
  status: number;
  body: ReadableStream<Uint8Array> | null;
  text: () => Promise<string>;
}>;

export async function askAssistant(options: {
  url: string;
  messages: ChatMessage[];
  lang: string;
  persona: string | null;
  onText: (full: string) => void;
  signal?: AbortSignal;
  fetcher: FetchLike;
}): Promise<string> {
  const response = await options.fetcher(options.url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: options.messages,
      lang: options.lang,
      ...(options.persona ? { persona: options.persona } : {}),
    }),
    ...(options.signal ? { signal: options.signal } : {}),
  });
  if (!response.ok) throw new Error(`Assistant unavailable (${response.status})`);
  let full = "";
  const parser = createStreamParser((delta) => {
    full += delta;
    options.onText(full);
  });
  if (response.body) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parser.push(decoder.decode(value, { stream: true }));
    }
  } else parser.push(await response.text());
  parser.end();
  if (!full.trim()) throw new Error("Empty answer");
  return full.trim();
}
