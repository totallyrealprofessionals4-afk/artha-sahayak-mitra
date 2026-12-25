import type { z } from "zod";
import { callerAddress, type IntakeResult } from "./intake.server";

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Validates a form sent by the native app with the same rules the website uses. */
export async function handleForm<S extends z.ZodTypeAny>(
  request: Request,
  schema: S,
  save: (data: z.output<S>, address: string) => Promise<IntakeResult>,
) {
  // Only JSON is accepted, so another website cannot submit these forms from a visitor's browser.
  if (!request.headers.get("content-type")?.includes("application/json"))
    return json({ ok: false, message: "JSON required" }, 415);
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success)
    return json({ ok: false, message: "Some details are missing or not valid." }, 400);
  try {
    const result = await save(parsed.data as z.output<S>, callerAddress(request));
    return json(result, result.ok ? 200 : 409);
  } catch (error) {
    console.error(error);
    return json({ ok: false, message: "Not sent. Please try again." }, 500);
  }
}
