import { publicClient } from "./community-public.server";
import type { DbScheme } from "./apply";
import { withUpdate } from "./scheme-updates";

/** Active scheme list from the admin-managed database, as the assistant's source of truth. */
export async function schemeDatabaseReference(): Promise<string> {
  try {
    const { data } = await publicClient()
      .from("schemes")
      .select("*")
      .eq("active", true)
      .order("sort_order");
    const rows = ((data ?? []) as unknown as DbScheme[]).map(withUpdate);
    if (!rows.length) return "";
    const lines = rows.map(
      (s) =>
        `- ${s.name.en} (id ${s.id}; last verified ${s.last_verified}): ${s.short_description.en} Who: ${s.eligibility.en} Income: ${s.income_criteria.en} Documents: ${s.documents.en.join("; ")}. Apply: ${s.where_to_apply.map((p) => `${p.label}${p.url ? ` ${p.url}` : ""}`).join("; ")}. Cost: ${s.cost}.`,
    );
    return `\n\nSCHEME DATABASE (source of truth — overrides older notes above). Text marked [VERIFY] is unconfirmed: never state it as fact; say "I'm not sure, please confirm at the official source". Never say "you are eligible" — say "you may be eligible". Applying is always free; never suggest paying an agent. When someone wants to apply, tell them they can tap "Start application guide" below your answer.\n${lines.join("\n")}`;
  } catch {
    return "";
  }
}
