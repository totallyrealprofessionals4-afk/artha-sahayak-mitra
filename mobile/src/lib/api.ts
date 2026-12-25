import { getState, isGuide, setState, type WorkshopSession } from "./store";

/** The website serves the app's data. Change EXPO_PUBLIC_API_URL for a test server. */
export const API = (process.env.EXPO_PUBLIC_API_URL ?? "https://arthasahayak.com").replace(
  /\/$/,
  "",
);
const TIMEOUT = 15_000;

export async function request(path: string, init: RequestInit = {}): Promise<unknown> {
  const control = new AbortController();
  const timer = setTimeout(() => control.abort(), TIMEOUT);
  try {
    const res = await fetch(API + path, {
      ...init,
      signal: control.signal,
      headers: {
        Accept: "application/json",
        ...(init.body ? { "Content-Type": "application/json" } : {}),
      },
    });
    const body: unknown = await res.json().catch(() => null);
    if (!res.ok && !(body && typeof body === "object" && "ok" in body))
      throw new Error(`Request failed (${res.status})`);
    return body;
  } finally {
    clearTimeout(timer);
  }
}

const SIX_HOURS = 6 * 3_600_000;
export async function refreshSchemes(force = false): Promise<boolean> {
  if (!force && Date.now() - getState().guides.at < SIX_HOURS) return true;
  try {
    const body = (await request("/api/v1/schemes")) as { schemes?: unknown[] } | null;
    const rows = (body?.schemes ?? []).filter(isGuide);
    if (!rows.length) return false;
    setState({ guides: { rows, at: Date.now() } });
    return true;
  } catch {
    return false;
  }
}
export async function refreshWorkshops(): Promise<void> {
  const body = (await request("/api/v1/workshops")) as { sessions?: WorkshopSession[] } | null;
  if (!Array.isArray(body?.sessions)) throw new Error("Unexpected answer");
  setState({ workshops: { rows: body.sessions, at: Date.now() } });
}

export type FormResult = { ok: true; reference: string } | { ok: false; message: string };
export const sendForm = async (
  path: "register" | "scam-report" | "help-request",
  data: unknown,
): Promise<FormResult> => {
  const body = (await request(`/api/v1/${path}`, {
    method: "POST",
    body: JSON.stringify(data),
  })) as FormResult | null;
  if (!body || typeof body !== "object" || !("ok" in body)) throw new Error("Unexpected answer");
  return body;
};
