import { createHmac } from "node:crypto";
import type { z } from "zod";
import type { helpRequestSchema } from "./apply-schemas";
import type { reportSchema } from "./community-schemas";
import type { registrationSchema } from "./workshop-registration-schemas";

/** The three public forms. Used by the website's server functions and by /api/v1 for the native app. */
export type IntakeResult = { ok: true; reference: string } | { ok: false; message: string };

export const callerAddress = (request: Request) =>
  request.headers.get("cf-connecting-ip") ?? "local";

async function rpcClient(seed: string) {
  const secret = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!secret) return null;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return {
    db: supabaseAdmin,
    fingerprint: createHmac("sha256", secret).update(seed).digest("hex"),
  };
}

export async function saveHelpRequest(
  data: z.output<typeof helpRequestSchema>,
  address: string,
): Promise<IntakeResult> {
  const c = await rpcClient(`help:${address}`);
  if (!c) return { ok: false, message: "Help requests are temporarily unavailable." };
  const result = await c.db.rpc("submit_help_request", {
    p_id: data.id,
    p_fingerprint: c.fingerprint,
    p_first_name: data.firstName,
    p_phone: data.phone,
    p_language: data.language,
    p_time: data.preferredTime,
    p_scheme: data.schemeId,
  });
  if (result.error)
    return {
      ok: false,
      message: result.error.message.includes("rate")
        ? "Too many requests. Please try again in an hour."
        : "Your request was not sent. Please try again.",
    };
  // No email is sent until a verified sender domain exists; requests appear in the admin workspace.
  return { ok: true, reference: data.id };
}

export async function saveScamReport(
  data: z.output<typeof reportSchema>,
  address: string,
): Promise<IntakeResult> {
  const c = await rpcClient(address);
  if (!c) return { ok: false, message: "Reporting is temporarily unavailable." };
  const result = await c.db.rpc("submit_scam_report", {
    p_id: data.id,
    p_fingerprint: c.fingerprint,
    p_category: data.category,
    p_description: data.description,
    ...(data.incidentDate ? { p_incident_date: data.incidentDate } : {}),
    ...(data.amountLost !== null ? { p_amount_lost: data.amountLost } : {}),
    p_suspect_details: data.suspectDetails,
    p_contact: data.contact,
  });
  if (result.error)
    return {
      ok: false,
      message: result.error.message.includes("limit")
        ? "Too many reports. Please try again in an hour."
        : "Your report was not sent. Please try again.",
    };
  return { ok: true, reference: data.id };
}

export async function saveRegistration(
  data: z.output<typeof registrationSchema>,
  address: string,
): Promise<IntakeResult> {
  const c = await rpcClient(`${address}:${data.email}`);
  if (!c) return { ok: false, message: "Registration is temporarily unavailable." };
  const result = await c.db.rpc("register_workshop", {
    p_id: data.id,
    p_session_id: data.sessionId,
    p_name: data.name,
    p_email: data.email,
    p_phone: data.phone,
    p_fingerprint: c.fingerprint,
  });
  if (result.error)
    return {
      ok: false,
      message:
        result.error.code === "23505"
          ? "This email is already registered for this workshop."
          : result.error.message.includes("limit")
            ? "Too many attempts. Please try again in an hour."
            : "This workshop could not be booked. Please refresh the dates and try again.",
    };
  return { ok: true, reference: String(result.data) };
}
