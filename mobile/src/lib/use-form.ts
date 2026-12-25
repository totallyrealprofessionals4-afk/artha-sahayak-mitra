import { randomUUID } from "expo-crypto";
import { useState } from "react";
import type { z } from "zod";
import { copy, type CopyKey } from "@shared/copy";
import { sendForm } from "./api";
import { useLang } from "./store";

/** Validates, sends and reports the result of a form. The id stays the same, so a retry never creates a duplicate. */
export function useForm(
  path: Parameters<typeof sendForm>[0],
  schema: z.ZodTypeAny,
  invalid: CopyKey,
) {
  const lang = useLang();
  const [id] = useState(() => randomUUID());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const submit = async (values: Record<string, unknown>) => {
    if (busy) return;
    const parsed = schema.safeParse({ ...values, id, website: "" });
    if (!parsed.success) {
      setError(copy(invalid, lang));
      return;
    }
    setBusy(true);
    setError("");
    try {
      const result = await sendForm(path, parsed.data);
      if (result.ok) setReference(result.reference);
      else setError(lang === "en" ? result.message : copy("notSent", lang));
    } catch {
      setError(copy("notSent", lang));
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, reference, submit };
}
