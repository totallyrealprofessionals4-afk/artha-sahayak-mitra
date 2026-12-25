import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { copy } from "@shared/copy";
import type { Lang } from "@shared/i18n";
import { registrationSchema } from "@shared/workshop-registration-schemas";
import { refreshWorkshops } from "~/lib/api";
import { useLang, useStore, type WorkshopSession } from "~/lib/store";
import { C } from "~/lib/theme";
import { useForm } from "~/lib/use-form";
import { Btn, Check, Field, Notice, openUrl, Page, Problem, Row, Rows, Soft, T } from "~/ui/kit";

const when = (value: string, lang: Lang) =>
  new Date(value).toLocaleString(lang === "bn" ? "bn-IN" : lang === "hi" ? "hi-IN" : "en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

export default function Workshops() {
  const lang = useLang();
  const cached = useStore((s) => s.workshops);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [selected, setSelected] = useState("");
  const load = useCallback(() => {
    setStatus("loading");
    refreshWorkshops().then(
      () => setStatus("ready"),
      () => setStatus("error"),
    );
  }, []);
  useEffect(load, [load]);
  const rows = cached.rows.filter((s) => new Date(s.starts_at).getTime() > Date.now());
  return (
    <Page>
      {status === "loading" && !rows.length ? (
        <View
          accessibilityLiveRegion="polite"
          style={{ flexDirection: "row", gap: 12, paddingVertical: 16 }}
        >
          <ActivityIndicator color={C.teal} />
          <Soft>{copy("loading", lang)}</Soft>
        </View>
      ) : null}
      {status === "error" ? (
        <Notice tone="warn">
          <T>{copy("datesError", lang)}</T>
          {rows.length ? <Soft>{copy("offlineCopy", lang)}</Soft> : null}
          <Btn kind="line" label={copy("retry", lang)} onPress={load} />
        </Notice>
      ) : null}
      {status === "ready" && !rows.length ? <T>{copy("noDates", lang)}</T> : null}
      {rows.map((s) => (
        <View
          key={s.id}
          style={{ borderBottomWidth: 1, borderColor: C.line, paddingVertical: 14, gap: 6 }}
        >
          <T style={{ fontSize: 18, fontWeight: "600" }}>{s.title}</T>
          <T>{when(s.starts_at, lang)}</T>
          <Soft>{s.venue}</Soft>
          {selected === s.id ? (
            <Register session={s} lang={lang} />
          ) : (
            <Btn kind="line" label={copy("register", lang)} onPress={() => setSelected(s.id)} />
          )}
        </View>
      ))}
      <Rows>
        <Row
          external
          title={copy("instagram", lang)}
          onPress={() => openUrl("https://www.instagram.com/p/DfAWGeiiCRA/")}
        />
      </Rows>
    </Page>
  );
}

function Register({ session, lang }: { session: WorkshopSession; lang: Lang }) {
  const form = useForm("register", registrationSchema, "registerInvalid");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  if (form.reference)
    return (
      <Notice tone="done">
        <T style={{ fontWeight: "600" }}>{copy("registerDone", lang)}</T>
        <T>{copy("registerNoEmail", lang)}</T>
        <Soft selectable>
          {copy("reference", lang)}: {form.reference}
        </Soft>
      </Notice>
    );
  return (
    <View style={{ gap: 12, marginTop: 8 }}>
      <Field
        label={copy("name", lang)}
        value={name}
        onChangeText={setName}
        maxLength={100}
        autoComplete="name"
      />
      <Field
        label={copy("email", lang)}
        value={email}
        onChangeText={setEmail}
        maxLength={254}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <Field
        label={copy("phone", lang)}
        optional
        value={phone}
        onChangeText={setPhone}
        maxLength={20}
        keyboardType="phone-pad"
        autoComplete="tel"
      />
      <Check label={copy("registerConsent", lang)} checked={consent} onChange={setConsent} />
      <Problem text={form.error} />
      <Btn
        label={copy(form.busy ? "sending" : "register", lang)}
        disabled={form.busy}
        onPress={() => void form.submit({ sessionId: session.id, name, email, phone, consent })}
      />
    </View>
  );
}
