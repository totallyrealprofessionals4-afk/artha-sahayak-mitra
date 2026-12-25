import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { helpRequestSchema } from "@shared/apply-schemas";
import { copy } from "@shared/copy";
import { useLang } from "~/lib/store";
import { useForm } from "~/lib/use-form";
import { Btn, Check, Field, Notice, Page, Problem, T } from "~/ui/kit";

export default function CallMe() {
  const lang = useLang();
  const { scheme } = useLocalSearchParams<{ scheme?: string }>();
  const form = useForm("help-request", helpRequestSchema, "callInvalid");
  const [firstName, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredTime, setTime] = useState("");
  const [consent, setConsent] = useState(false);
  if (form.reference)
    return (
      <Page>
        <Notice tone="done">
          <T>{copy("callDone", lang)}</T>
        </Notice>
      </Page>
    );
  return (
    <Page>
      <Field
        label={copy("name", lang)}
        value={firstName}
        onChangeText={setName}
        maxLength={60}
        autoComplete="given-name"
      />
      <Field
        label={copy("phone", lang)}
        value={phone}
        onChangeText={setPhone}
        maxLength={20}
        keyboardType="phone-pad"
        autoComplete="tel"
      />
      <Field
        label={copy("callTime", lang)}
        optional
        value={preferredTime}
        onChangeText={setTime}
        maxLength={60}
      />
      <Check label={copy("callConsent", lang)} checked={consent} onChange={setConsent} />
      <Problem text={form.error} />
      <Btn
        label={copy(form.busy ? "sending" : "send", lang)}
        disabled={form.busy}
        onPress={() =>
          void form.submit({
            firstName,
            phone,
            language: lang,
            preferredTime,
            schemeId: scheme ?? "",
            consent,
          })
        }
      />
    </Page>
  );
}
