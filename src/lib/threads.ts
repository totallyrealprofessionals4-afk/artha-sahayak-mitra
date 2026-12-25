import { useCallback, useEffect, useState } from "react";
import type { ChatMessage as UIMessage } from "./chat-stream";
import type { Lang } from "./i18n";

const KEY = "artha.threads";

export type Thread = {
  id: string;
  title: string;
  lang: Lang;
  updatedAt: number;
  messages: UIMessage[];
};

export function newThreadId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function readThreads(): Thread[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Thread[]) : [];
  } catch {
    return [];
  }
}

function writeThreads(threads: Thread[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(threads.slice(0, 50)));
  window.dispatchEvent(new Event("artha-threads"));
}

export function getThread(id: string): Thread | undefined {
  return readThreads().find((t) => t.id === id);
}

export function saveThread(thread: Thread) {
  const rest = readThreads().filter((t) => t.id !== thread.id);
  writeThreads([thread, ...rest].sort((a, b) => b.updatedAt - a.updatedAt));
}

export function deleteThread(id: string) {
  writeThreads(readThreads().filter((t) => t.id !== id));
}

export function useThreads() {
  const [threads, setThreads] = useState<Thread[]>([]);

  const refresh = useCallback(() => setThreads(readThreads()), []);

  useEffect(() => {
    refresh();
    window.addEventListener("artha-threads", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("artha-threads", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [refresh]);

  return { threads, remove: deleteThread };
}

export { messageText } from "./chat-stream";
