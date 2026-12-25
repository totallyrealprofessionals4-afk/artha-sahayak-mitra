import { useState } from "react";
import { reportSchema } from "@shared/community-schemas";
import { copy, type CopyKey } from "@shared/copy";
import { useLang } from "~/lib/store";
import { useForm } from "~/lib/use-form";
import { Btn, Check, Field, Notice, Page, Problem, Soft, T } from "~/ui/kit";

const TYPES: Array<[string, CopyKey]> = [
  ["upi", "scamUpi"],
  ["bank", "scamBank"],
  ["scheme", "scamScheme"],
  ["online", "scamOnline"],
  ["other", "other"],
];

export default function ReportScam() {
  const lang = useLang();
  const form = useForm("scam-report", reportSchema, "reportInvalid");
  const [category, setCategory] = useState("upi");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [suspectDetails, setSuspect] = useState("");
  const [contact, setContact] = useState("");
  const [consent, setConsent] = useState(false);
  if (form.reference)
    return (
      <Page>
        <Notice tone="done">
          <T>{copy("reportDone", lang)}</T>
          <Soft selectable>
            {copy("reference", lang)}: {form.reference}
          </Soft>
        </Notice>
      </Page>
    );
  return (
    <Page>
      <T>
        {copy("reportNote", lang)} {copy("lostMoney", lang)}
      </T>
      <T style={{ fontWeight: "600" }}>{copy("scamType", lang)}</T>
      {TYPES.map(([v, k]) => (
        <Check
          key={v}
          radio
          label={copy(k, lang)}
          checked={category === v}
          onChange={() => setCategory(v)}
        />
      ))}
      <Field
        label={copy("whatHappened", lang)}
        multiline
        value={description}
        onChangeText={setDescription}
        maxLength={5000}
      />
      <Soft>{copy("neverType", lang)}</Soft>
      <Field
        label={copy("amountLost", lang)}
        optional
        keyboardType="decimal-pad"
        value={amount}
        onChangeText={setAmount}
        maxLength={12}
      />
      <Field
        label={copy("suspect", lang)}
        optional
        value={suspectDetails}
        onChangeText={setSuspect}
        maxLength={500}
        autoCapitalize="none"
      />
      <Field
        label={copy("yourContact", lang)}
        optional
        value={contact}
        onChangeText={setContact}
        maxLength={200}
        autoCapitalize="none"
      />
      <Check label={copy("reportConsent", lang)} checked={consent} onChange={setConsent} />
      <Problem text={form.error} />
      <Btn
        label={copy(form.busy ? "sending" : "send", lang)}
        disabled={form.busy}
        onPress={() =>
          void form.submit({
            category,
            description,
            incidentDate: "",
            amountLost: amount.trim() ? Number(amount) : null,
            suspectDetails,
            contact,
            consent,
          })
        }
      />
    </Page>
  );
}
