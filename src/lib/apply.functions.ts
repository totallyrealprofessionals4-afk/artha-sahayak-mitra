import { createServerFn } from "@tanstack/react-start";
import { getRequest, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { publicClient } from "./community-public.server";
import {
  applicationSchema,
  helpRequestSchema,
  helpUpdateSchema,
  schemeSchema,
} from "./apply-schemas";
import type { DbScheme } from "./apply";

export const listApplySchemes = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await publicClient()
    .from("schemes")
    .select("*")
    .eq("active", true)
    .order("sort_order");
  if (error) throw new Error("Schemes could not load. Please try again.");
  return (data ?? []) as unknown as DbScheme[];
});

export const submitHelpRequest = createServerFn({ method: "POST" })
  .validator((i) => helpRequestSchema.parse(i))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const { callerAddress, saveHelpRequest } = await import("./intake.server");
    return saveHelpRequest(data, callerAddress(getRequest()));
  });

export const listMyApplications = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    setResponseHeader("Cache-Control", "no-store");
    const { data, error } = await context.supabase
      .from("applications")
      .select("*")
      .order("updated_at", { ascending: false });
    if (error) throw new Error("Your applications could not load");
    return data ?? [];
  });
export const saveMyApplication = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((i) => applicationSchema.parse(i))
  .handler(async ({ context, data }) => {
    const { id, ...fields } = data;
    const row = { ...fields, user_id: context.userId };
    const result = id
      ? await context.supabase.from("applications").update(row).eq("id", id)
      : await context.supabase.from("applications").insert(row);
    if (result.error) throw new Error("Could not save");
    return { ok: true };
  });
export const deleteMyApplications = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((i) => z.object({ id: z.string().uuid().nullable() }).parse(i))
  .handler(async ({ context, data }) => {
    const q = context.supabase.from("applications").delete().eq("user_id", context.userId);
    const result = data.id ? await q.eq("id", data.id) : await q;
    if (result.error) throw new Error("Could not delete");
    return { ok: true };
  });

async function requireAdmin(context: { supabase: any; userId: string }) {
  const role = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (!role.data) throw new Error("Administrator access required");
}
export const adminApplyOverview = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    setResponseHeader("Cache-Control", "no-store");
    await requireAdmin(context);
    const [schemes, requests] = await Promise.all([
      context.supabase.from("schemes").select("*").order("sort_order"),
      context.supabase
        .from("help_requests")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(300),
    ]);
    if (schemes.error || requests.error) throw new Error("Could not load");
    return {
      schemes: (schemes.data ?? []) as unknown as DbScheme[],
      requests: requests.data ?? [],
    };
  });
export const adminSaveScheme = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((i) => schemeSchema.parse(i))
  .handler(async ({ context, data }) => {
    await requireAdmin(context);
    const result = await context.supabase.from("schemes").upsert(data);
    if (result.error) throw new Error("Scheme could not be saved");
    return { ok: true };
  });
export const adminUpdateHelp = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((i) => helpUpdateSchema.parse(i))
  .handler(async ({ context, data }) => {
    await requireAdmin(context);
    const result = await context.supabase
      .from("help_requests")
      .update({ status: data.status })
      .eq("id", data.id);
    if (result.error) throw new Error("Could not update");
    return { ok: true };
  });
