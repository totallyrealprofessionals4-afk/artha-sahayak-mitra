import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { adminApplyOverview, adminSaveScheme, adminUpdateHelp } from "@/lib/apply.functions";
import { schemeSchema } from "@/lib/apply-schemas";
import type { DbScheme } from "@/lib/apply";

const LANGS = ["en", "hi", "bn"] as const;
const CATEGORIES = [
  "Women",
  "Students and young people",
  "Senior citizens",
  "Health",
  "Insurance",
  "Pension",
  "Banking",
];
const blank = (): DbScheme => ({
  id: "",
  emoji: "📄",
  name: { en: "", hi: "", bn: "" },
  short_description: { en: "", hi: "", bn: "" },
  eligibility: { en: "", hi: "", bn: "" },
  age_min: null,
  age_max: null,
  gender: "any",
  residence: "wb",
  income_criteria: { en: "", hi: "", bn: "" },
  category: "Women",
  needs_student: false,
  needs_widow: false,
  needs_bank: false,
  documents: { en: [], hi: [], bn: [] },
  where_to_apply: [],
  steps: { en: [], hi: [], bn: [] },
  cost: "Free",
  official_url: "",
  last_verified: new Date().toISOString().slice(0, 10),
  active: true,
  sort_order: 200,
});

export function AdminApply({ view }: { view: "schemes" | "help" }) {
  const overview = useServerFn(adminApplyOverview);
  const q = useQuery({ queryKey: ["admin-apply"], queryFn: () => overview() });
  const qc = useQueryClient();
  const update = useServerFn(adminUpdateHelp);
  const [editing, setEditing] = useState<DbScheme | null>(null);
  if (q.isLoading) return <p className="py-5">Loading…</p>;
  if (q.error || !q.data)
    return (
      <p className="py-5" role="alert">
        Could not load.
      </p>
    );
  const refresh = () => qc.invalidateQueries({ queryKey: ["admin-apply"] });
  if (view === "help")
    return (
      <section className="py-5">
        <h2 className="text-2xl font-bold">Help requests</h2>
        <p className="text-sm text-muted-foreground">
          No email alerts yet — a verified sending domain is needed. Never promise approval.
        </p>
        <div className="mt-4 grid gap-3">
          {q.data.requests.length === 0 && <p>No requests yet.</p>}
          {q.data.requests.map((r) => (
            <article key={r.id} className="rounded-lg border border-border bg-card p-4">
              <p className="font-bold">
                {r.first_name} ·{" "}
                <a className="underline" href={`tel:${r.phone}`}>
                  {r.phone}
                </a>
              </p>
              <p className="text-sm">
                Language: {r.language} · Time: {r.preferred_time || "—"} · Scheme:{" "}
                {r.scheme_id || "—"} · {new Date(r.created_at).toLocaleString("en-IN")}
              </p>
              <select
                value={r.status}
                onChange={async (e) => {
                  await update({ data: { id: r.id, status: e.target.value as "new" } });
                  refresh();
                }}
                className="mt-2 h-10 rounded-md border border-input bg-background px-2"
              >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="done">Done</option>
              </select>
            </article>
          ))}
        </div>
      </section>
    );
  if (editing)
    return (
      <SchemeEditor
        scheme={editing}
        isNew={!q.data.schemes.some((s) => s.id === editing.id)}
        onDone={() => {
          setEditing(null);
          refresh();
        }}
      />
    );
  return (
    <section className="py-5">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Schemes</h2>
        <Button onClick={() => setEditing(blank())}>Add scheme</Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Text containing [VERIFY] shows a “confirm at official source” tag to visitors and the
        assistant will not state it as fact.
      </p>
      <div className="mt-4 grid gap-2">
        {q.data.schemes.map((s) => (
          <div
            key={s.id}
            className="flex items-center gap-3 rounded-lg border border-border bg-card p-3"
          >
            <span className="text-2xl">{s.emoji}</span>
            <span className="flex-1">
              <strong>{s.name.en}</strong>
              {!s.active && " (archived)"}
              <span className="block text-xs text-muted-foreground">
                Verified {s.last_verified}
                {JSON.stringify(s).includes("[VERIFY]") ? " · has [VERIFY] items" : ""}
              </span>
            </span>
            <Button variant="outline" size="sm" onClick={() => setEditing(s)}>
              Edit
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}

function SchemeEditor({
  scheme,
  isNew,
  onDone,
}: {
  scheme: DbScheme;
  isNew: boolean;
  onDone: () => void;
}) {
  const save = useServerFn(adminSaveScheme);
  const [s, setS] = useState(scheme);
  const [places, setPlaces] = useState(
    scheme.where_to_apply.map((p) => `${p.type} | ${p.label} | ${p.url}`).join("\n"),
  );
  const [error, setError] = useState("");
  const tri = (
    key: "name" | "short_description" | "eligibility" | "income_criteria",
    label: string,
    area = false,
  ) => (
    <fieldset className="grid gap-2">
      <legend className="font-semibold">{label}</legend>
      {LANGS.map((l) =>
        area ? (
          <Textarea
            key={l}
            aria-label={`${label} ${l}`}
            placeholder={l}
            value={s[key][l]}
            onChange={(e) => setS({ ...s, [key]: { ...s[key], [l]: e.target.value } })}
          />
        ) : (
          <Input
            key={l}
            aria-label={`${label} ${l}`}
            placeholder={l}
            value={s[key][l]}
            onChange={(e) => setS({ ...s, [key]: { ...s[key], [l]: e.target.value } })}
          />
        ),
      )}
    </fieldset>
  );
  const list = (key: "documents" | "steps", label: string) => (
    <fieldset className="grid gap-2">
      <legend className="font-semibold">{label} (one per line)</legend>
      {LANGS.map((l) => (
        <Textarea
          key={l}
          aria-label={`${label} ${l}`}
          placeholder={l}
          value={s[key][l].join("\n")}
          onChange={(e) => setS({ ...s, [key]: { ...s[key], [l]: e.target.value.split("\n") } })}
        />
      ))}
    </fieldset>
  );
  return (
    <form
      className="grid max-w-2xl gap-4 py-5"
      onSubmit={async (e) => {
        e.preventDefault();
        setError("");
        const where = places
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean)
          .map((line) => {
            const [type = "office", label = "", url = ""] = line.split("|").map((p) => p.trim());
            return { type, label, url };
          });
        const clean = {
          ...s,
          documents: Object.fromEntries(
            LANGS.map((l) => [l, s.documents[l].map((x) => x.trim()).filter(Boolean)]),
          ),
          steps: Object.fromEntries(
            LANGS.map((l) => [l, s.steps[l].map((x) => x.trim()).filter(Boolean)]),
          ),
          where_to_apply: where,
        };
        const parsed = schemeSchema.safeParse(clean);
        if (!parsed.success) {
          setError(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
          return;
        }
        try {
          await save({ data: parsed.data });
          onDone();
        } catch {
          setError("Could not save.");
        }
      }}
    >
      <h2 className="text-2xl font-bold">{isNew ? "Add scheme" : `Edit ${scheme.name.en}`}</h2>
      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-1">
          ID (lowercase-with-dashes)
          <Input
            disabled={!isNew}
            value={s.id}
            onChange={(e) => setS({ ...s, id: e.target.value })}
          />
        </label>
        <label className="grid gap-1">
          Emoji
          <Input value={s.emoji} onChange={(e) => setS({ ...s, emoji: e.target.value })} />
        </label>
      </div>
      {tri("name", "Name")}
      {tri("short_description", "Short description", true)}
      {tri("eligibility", "Who is eligible", true)}
      {tri("income_criteria", "Income criteria")}
      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-1">
          Min age
          <Input
            type="number"
            value={s.age_min ?? ""}
            onChange={(e) =>
              setS({ ...s, age_min: e.target.value ? Number(e.target.value) : null })
            }
          />
        </label>
        <label className="grid gap-1">
          Max age
          <Input
            type="number"
            value={s.age_max ?? ""}
            onChange={(e) =>
              setS({ ...s, age_max: e.target.value ? Number(e.target.value) : null })
            }
          />
        </label>
        <label className="grid gap-1">
          Gender
          <select
            className="h-10 rounded-md border border-input bg-background px-2"
            value={s.gender}
            onChange={(e) => setS({ ...s, gender: e.target.value as DbScheme["gender"] })}
          >
            <option value="any">Any</option>
            <option value="female">Women</option>
            <option value="male">Men</option>
          </select>
        </label>
        <label className="grid gap-1">
          Residence
          <select
            className="h-10 rounded-md border border-input bg-background px-2"
            value={s.residence}
            onChange={(e) => setS({ ...s, residence: e.target.value as DbScheme["residence"] })}
          >
            <option value="wb">West Bengal</option>
            <option value="india">All India</option>
          </select>
        </label>
        <label className="grid gap-1">
          Category
          <select
            className="h-10 rounded-md border border-input bg-background px-2"
            value={s.category}
            onChange={(e) => setS({ ...s, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1">
          Order
          <Input
            type="number"
            value={s.sort_order}
            onChange={(e) => setS({ ...s, sort_order: Number(e.target.value) })}
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-4">
        {(["needs_student", "needs_widow", "needs_bank", "active"] as const).map((k) => (
          <label key={k} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={s[k]}
              onChange={(e) => setS({ ...s, [k]: e.target.checked })}
            />
            {
              {
                needs_student: "Students only",
                needs_widow: "Widows only",
                needs_bank: "Needs bank account",
                active: "Active (untick to archive)",
              }[k]
            }
          </label>
        ))}
      </div>
      {list("documents", "Required documents")}
      {list("steps", "Steps to apply")}
      <label className="grid gap-1 font-semibold">
        Where to apply — one per line: type | label | https link (type = portal, camp, bank or
        office)
        <Textarea value={places} onChange={(e) => setPlaces(e.target.value)} />
      </label>
      <div className="grid grid-cols-3 gap-3">
        <label className="grid gap-1">
          Cost
          <Input value={s.cost} onChange={(e) => setS({ ...s, cost: e.target.value })} />
        </label>
        <label className="col-span-2 grid gap-1">
          Official URL
          <Input
            value={s.official_url}
            onChange={(e) => setS({ ...s, official_url: e.target.value })}
          />
        </label>
      </div>
      <label className="grid gap-1">
        Last verified
        <Input
          type="date"
          value={s.last_verified}
          onChange={(e) => setS({ ...s, last_verified: e.target.value })}
        />
      </label>
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      <div className="flex gap-3">
        <Button type="submit">Save</Button>
        <Button type="button" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
