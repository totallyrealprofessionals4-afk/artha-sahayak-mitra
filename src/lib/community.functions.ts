import { createServerFn } from "@tanstack/react-start";
import { getRequest, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  reportSchema,
  reportUpdateSchema,
  materialSchema,
  uploadSchema,
  profileSchema,
} from "./community-schemas";
import { publicClient } from "./community-public.server";

export const submitReport = createServerFn({ method: "POST" })
  .validator((input) => reportSchema.parse(input))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const { callerAddress, saveScamReport } = await import("./intake.server");
    return saveScamReport(data, callerAddress(getRequest()));
  });

export const listMaterials = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await publicClient()
    .from("workshop_materials")
    .select("id,title,description,kind,language,lesson_id,file_name,file_size,created_at")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error) return { materials: [], error: "Workshop files are temporarily unavailable." };
  return { materials: data ?? [], error: null };
});
export const openMaterial = createServerFn({ method: "POST" })
  .validator((input) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data }) => {
    const client = publicClient();
    const row = await client
      .from("workshop_materials")
      .select("file_path")
      .eq("id", data.id)
      .eq("published", true)
      .single();
    if (!row.data) throw new Error("This file is no longer available");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const signed = await supabaseAdmin.storage
      .from("workshop-library")
      .createSignedUrl(row.data.file_path, 300, { download: true });
    if (!signed.data) throw new Error("This file could not be opened");
    return { url: signed.data.signedUrl };
  });

export const adminOverview = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    setResponseHeader("Cache-Control", "no-store");
    const role = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    const profile = await context.supabase
      .from("profiles")
      .select("display_name,avatar_url")
      .eq("id", context.userId)
      .maybeSingle();
    if (!profile.data) {
      const token = getRequest().headers.get("authorization")?.slice("Bearer ".length);
      if (!token) throw new Error("Please sign in again");
      const user = await context.supabase.auth.getUser(token);
      if (user.error || !user.data.user) throw new Error("Please sign in again");
      const name =
        typeof user.data.user?.user_metadata?.["display_name"] === "string"
          ? user.data.user.user_metadata["display_name"].slice(0, 100)
          : "";
      const created = await context.supabase
        .from("profiles")
        .upsert({ id: context.userId, display_name: name, avatar_url: "" })
        .select("display_name,avatar_url")
        .single();
      profile.data = created.data;
    }
    if (!role.data)
      return { allowed: false as const, profile: profile.data, reports: [], materials: [] };
    const [reports, materials] = await Promise.all([
      context.supabase
        .from("scam_reports")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200),
      context.supabase
        .from("workshop_materials")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);
    if (reports.error || materials.error) throw new Error("The administrator inbox could not load");
    return {
      allowed: true as const,
      profile: profile.data,
      reports: reports.data ?? [],
      materials: materials.data ?? [],
    };
  });
export const saveProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input) => profileSchema.parse(input))
  .handler(async ({ context, data }) => {
    const result = await context.supabase.from("profiles").upsert({ id: context.userId, ...data });
    if (result.error) throw new Error("Profile could not be saved");
    return { ok: true };
  });
export const updateReport = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input) => reportUpdateSchema.parse(input))
  .handler(async ({ context, data }) => {
    const role = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!role.data) throw new Error("Administrator access required");
    const result = await context.supabase
      .from("scam_reports")
      .update({ status: data.status, action_notes: data.action_notes })
      .eq("id", data.id)
      .select("id")
      .single();
    if (result.error) throw new Error("Report could not be updated");
    return { ok: true };
  });
export const prepareUpload = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input) => uploadSchema.parse(input))
  .handler(async ({ context, data }) => {
    const role = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!role.data) throw new Error("Administrator access required");
    const path = `${crypto.randomUUID()}.${data.extension}`;
    const signed = await context.supabase.storage
      .from("workshop-library")
      .createSignedUploadUrl(path);
    if (!signed.data) throw new Error("Upload could not be started");
    return { path, token: signed.data.token };
  });
export const saveMaterial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input) => materialSchema.parse(input))
  .handler(async ({ context, data }) => {
    const role = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!role.data) throw new Error("Administrator access required");
    const file = await context.supabase.storage.from("workshop-library").info(data.file_path);
    if (!file.data || Number(file.data.size) !== data.file_size)
      throw new Error("Please upload the complete file first");
    const result = await context.supabase
      .from("workshop_materials")
      .insert({ ...data, created_by: context.userId });
    if (result.error)
      throw new Error("File uploaded but the library entry could not be saved. Please retry.");
    return { ok: true };
  });
export const manageMaterial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((input) =>
    z
      .object({ id: z.string().uuid(), action: z.enum(["publish", "unpublish", "delete"]) })
      .parse(input),
  )
  .handler(async ({ context, data }) => {
    const role = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!role.data) throw new Error("Administrator access required");
    if (data.action === "delete") {
      const row = await context.supabase
        .from("workshop_materials")
        .select("file_path")
        .eq("id", data.id)
        .single();
      if (!row.data) throw new Error("File not found");
      const removed = await context.supabase.storage
        .from("workshop-library")
        .remove([row.data.file_path]);
      if (removed.error) throw new Error("File could not be removed");
      const result = await context.supabase.from("workshop_materials").delete().eq("id", data.id);
      if (result.error) throw new Error("Library entry could not be removed");
    } else {
      const result = await context.supabase
        .from("workshop_materials")
        .update({ published: data.action === "publish" })
        .eq("id", data.id);
      if (result.error) throw new Error("Publication could not be changed");
    }
    return { ok: true };
  });
