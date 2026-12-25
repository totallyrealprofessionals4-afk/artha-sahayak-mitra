import { createServerFn } from "@tanstack/react-start";
import { getRequest, setResponseHeader } from "@tanstack/react-start/server";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { publicClient } from "./community-public.server";
import { registrationSchema, workshopSessionSchema } from "./workshop-registration-schemas";

export const listWorkshopSessions = createServerFn({ method: "GET" }).handler(async () => {
  const result = await publicClient()
    .from("workshop_sessions")
    .select("id,title,starts_at,venue")
    .eq("published", true)
    .gt("starts_at", new Date().toISOString())
    .order("starts_at");
  if (result.error) throw new Error("Workshop dates could not load. Please try again.");
  return result.data ?? [];
});
export const registerWorkshop = createServerFn({ method: "POST" })
  .validator((input) => registrationSchema.parse(input))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const { callerAddress, saveRegistration } = await import("./intake.server");
    return saveRegistration(data, callerAddress(getRequest()));
  });
export const registrationOverview = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    setResponseHeader("Cache-Control", "no-store");
    const role = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!role.data) throw new Error("Administrator access required");
    const [sessions, registrations] = await Promise.all([
      context.supabase.from("workshop_sessions").select("*").order("starts_at"),
      context.supabase
        .from("workshop_registrations")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);
    if (sessions.error || registrations.error) throw new Error("Registrations could not load");
    return { sessions: sessions.data ?? [], registrations: registrations.data ?? [] };
  });
export const addWorkshopSession = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input) => workshopSessionSchema.parse(input))
  .handler(async ({ context, data }) => {
    const role = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!role.data) throw new Error("Administrator access required");
    if (new Date(data.starts_at).getTime() <= Date.now())
      throw new Error("Choose an upcoming workshop date");
    const result = await context.supabase.from("workshop_sessions").insert(data);
    if (result.error) throw new Error("Workshop date could not be saved");
    return { ok: true };
  });
