import { createMiddleware } from "@tanstack/react-start";

/** True when this browser may hold a sign-in. Avoids loading the account library for everyone else. */
export function hasStoredSession(): boolean {
  if (typeof window === "undefined") return false;
  if (window.self !== window.top) return true; // the editor preview shares its session another way
  try {
    for (let i = 0; i < localStorage.length; i++)
      if (/^sb-.+-auth-token/.test(localStorage.key(i) ?? "")) return true;
    return false;
  } catch {
    return true;
  }
}

/** Same job as the generated auth-attacher, but only loads the account library when there is a session. */
export const attachSession = createMiddleware({ type: "function" }).client(async ({ next }) => {
  if (!hasStoredSession()) return next();
  const { supabase } = await import("@/integrations/supabase/client");
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
});
