import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Share, View } from "react-native";
import { detectSensitive, type DbScheme } from "@shared/apply";
import { hasOpenChecks, stripVerify } from "@shared/catalog";
import { copy, formatDay, type CopyKey } from "@shared/copy";
import type { Lang } from "@shared/i18n";
import {
  docProgress,
  EMPTY_DETAILS,
  isDocReady,
  setDocReady,
  type Details,
  type Preparation,
} from "@shared/preparation";
import { savePreparation, toggleSaved, useCatalog, useLang, useStore } from "~/lib/store";
import {
  Btn,
  Check,
  Field,
  H,
  Independent,
  Listen,
  Notice,
  openUrl,
  Page,
  Problem,
  Row,
  Rows,
  Soft,
  st,
  T,
  Title,
} from "~/ui/kit";

const NONE: Preparation = { docs: [], details: EMPTY_DETAILS, submitted: null };

export default function SchemeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lang = useLang();
  const router = useRouter();
  const scheme = useCatalog().find((s) => s.id === id);
  const saved = useStore((s) => s.saved.includes(id));
  const prep = useStore((s) => s.preparations[id]) ?? NONE;
  if (!scheme)
    return (
      <Page>
        <T>{copy("noResults", lang)}</T>
        <Btn label={copy("clearFilters", lang)} onPress={() => router.navigate("/schemes")} />
      </Page>
    );
  const summary = stripVerify(scheme.short_description[lang], lang);
  const p = docProgress(scheme, prep);
  const links = scheme.where_to_apply.filter((x) => x.url);
  if (!links.length && scheme.official_url)
    links.push({ type: "portal", label: scheme.name[lang], url: scheme.official_url });
  const save = (next: Preparation | null) => savePreparation(scheme.id, next);
  const share = () => {
    const message = [
      scheme.name[lang],
      ...scheme.documents[lang].map(
        (d, i) => `${isDocReady(scheme, prep, i) ? "[x]" : "[ ]"} ${d}`,
      ),
      scheme.official_url,
      copy("noAgent", lang),
    ]
      .filter(Boolean)
      .join("\n");
    void Share.share({ message }).catch(() => {});
  };
  return (
    <Page>
      <Title>{scheme.name[lang]}</Title>
      <Independent />
      {scheme.amount && (
        <T style={{ fontSize: 22, fontWeight: "700" }}>{scheme.amount[lang]}</T>
      )}
      <T style={{ fontSize: 18 }}>{summary}</T>
      {scheme.news && <T style={{ fontWeight: "700" }}>{scheme.news[lang]}</T>}
      <View style={st.wrap}>
        <Btn
          kind="line"
          pressed={saved}
          label={copy(saved ? "saved" : "save", lang)}
          onPress={() => toggleSaved(scheme.id)}
        />
        <Listen
          text={`${scheme.name[lang]}. ${summary} ${stripVerify(scheme.eligibility[lang], lang)}`}
        />
      </View>
      <Notice tone="warn">
        <T>{copy(hasOpenChecks(scheme) ? "unconfirmed" : "rulesChange", lang)}</T>
        {scheme.last_verified ? (
          <Soft>
            {copy("updated", lang)}: {formatDay(scheme.last_verified, lang)}
          </Soft>
        ) : null}
      </Notice>

      <H>{copy("who", lang)}</H>
      <T>{stripVerify(scheme.eligibility[lang], lang)}</T>
      {scheme.income_criteria[lang] ? (
        <T>{stripVerify(scheme.income_criteria[lang], lang)}</T>
      ) : null}

      <H>{copy("papers", lang)}</H>
      <Soft>
        {p.ready
          ? copy("papersReady", lang, { ready: p.ready, total: p.total })
          : copy("tickPapers", lang)}
      </Soft>
      <View>
        {scheme.documents[lang].map((d, i) => (
          <Check
            key={i}
            label={d}
            checked={isDocReady(scheme, prep, i)}
            onChange={(v) => save(setDocReady(scheme, prep, i, v))}
          />
        ))}
      </View>
      <DetailsForm prep={prep} lang={lang} onChange={save} />

      <H>{copy("howToApply", lang)}</H>
      {scheme.steps[lang].map((x, i) => (
        <View key={i} style={{ flexDirection: "row", gap: 8 }}>
          <T style={{ fontWeight: "600" }}>{i + 1}.</T>
          <T style={st.fill}>{x}</T>
        </View>
      ))}
      {scheme.where_to_apply.length ? (
        <T>
          <T style={{ fontWeight: "600" }}>{copy("whereSubmit", lang)}: </T>
          {scheme.where_to_apply.map((x) => x.label).join(", ")}
        </T>
      ) : null}
      {scheme.where_to_apply.some((x) => x.type === "camp") ? (
        <Soft>{copy("campDates", lang)}</Soft>
      ) : null}
      <T style={{ fontWeight: "600" }}>{copy("noAgent", lang)}</T>
      <Btn kind="line" label={copy("sharePack", lang)} onPress={share} />
      {links.length ? (
        <>
          <H>{copy("officialSources", lang)}</H>
          <Rows>
            {links.map((x) => (
              <Row
                key={x.url}
                external
                title={x.label}
                note={x.url.replace(/^https:\/\/|\/$/g, "")}
                onPress={() => openUrl(x.url)}
              />
            ))}
          </Rows>
        </>
      ) : null}

      <H>{copy("afterSubmit", lang)}</H>
      <AfterSubmit scheme={scheme} prep={prep} lang={lang} onChange={save} />
      <Btn
        kind="line"
        label={copy("askTeam", lang)}
        onPress={() => router.push({ pathname: "/call-me", params: { scheme: scheme.id } })}
      />
      {prep !== NONE && (
        <Btn
          kind="text"
          danger
          label={copy("removePrep", lang)}
          onPress={() =>
            Alert.alert(copy("removePrep", lang), copy("removeConfirm", lang), [
              { text: copy("cancel", lang), style: "cancel" },
              { text: copy("delete", lang), style: "destructive", onPress: () => save(null) },
            ])
          }
        />
      )}
    </Page>
  );
}

const FIELDS: Array<{
  key: keyof Details;
  label: CopyKey;
  keyboard?: "number-pad" | "phone-pad";
  max: number;
}> = [
  { key: "name", label: "name", max: 60 },
  { key: "age", label: "age", keyboard: "number-pad", max: 3 },
  { key: "district", label: "district", max: 60 },
  { key: "family", label: "family", keyboard: "number-pad", max: 2 },
  { key: "phone", label: "phone", keyboard: "phone-pad", max: 15 },
];
function DetailsForm({
  prep,
  lang,
  onChange,
}: {
  prep: Preparation;
  lang: Lang;
  onChange: (p: Preparation) => void;
}) {
  const [open, setOpen] = useState(false);
  const [blocked, setBlocked] = useState(false);
  if (!open)
    return <Btn kind="text" label={copy("copyDetails", lang)} onPress={() => setOpen(true)} />;
  const set = (key: keyof Details, text: string) => {
    const bad = (key === "name" || key === "district") && detectSensitive(text) !== null;
    setBlocked(bad);
    if (!bad) onChange({ ...prep, details: { ...prep.details, [key]: text } });
  };
  return (
    <View style={{ gap: 12 }}>
      <T style={{ fontWeight: "600" }}>{copy("copyDetails", lang)}</T>
      <Soft>
        {copy("detailsPrivate", lang)} {copy("neverType", lang)}
      </Soft>
      {FIELDS.map((f) => (
        <Field
          key={f.key}
          label={copy(f.label, lang)}
          value={prep.details[f.key]}
          onChangeText={(v) => set(f.key, v)}
          maxLength={f.max}
          {...(f.keyboard ? { keyboardType: f.keyboard } : {})}
        />
      ))}
      <Problem text={blocked ? copy("sensitiveBlocked", lang) : ""} />
    </View>
  );
}

function AfterSubmit({
  scheme,
  prep,
  lang,
  onChange,
}: {
  scheme: DbScheme;
  prep: Preparation;
  lang: Lang;
  onChange: (p: Preparation) => void;
}) {
  const [reference, setReference] = useState("");
  const [blocked, setBlocked] = useState(false);
  if (prep.submitted) {
    return (
      <Notice tone="done">
        <T>{copy("submittedOn", lang, { date: formatDay(prep.submitted.date, lang) })}</T>
        {prep.submitted.reference ? (
          <T selectable>
            {copy("receiptNumber", lang)}: {prep.submitted.reference}
          </T>
        ) : null}
        <Btn
          kind="text"
          label={copy("undoSubmitted", lang)}
          onPress={() => onChange({ ...prep, submitted: null })}
        />
      </Notice>
    );
  }
  const mark = () => {
    const kind = detectSensitive(reference);
    if (kind === "otp" || kind === "card") {
      setBlocked(true);
      return;
    }
    onChange({
      ...prep,
      submitted: { reference: reference.trim(), date: new Date().toISOString().slice(0, 10) },
    });
  };
  return (
    <>
      <Field
        label={copy("receiptNumber", lang)}
        optional
        value={reference}
        onChangeText={(v) => {
          setReference(v);
          setBlocked(false);
        }}
        maxLength={60}
        autoCapitalize="characters"
        autoCorrect={false}
      />
      <Problem text={blocked ? copy("sensitiveBlocked", lang) : ""} />
      <Btn
        kind="line"
        testID={`submitted-${scheme.id}`}
        label={copy("markSubmitted", lang)}
        onPress={mark}
      />
    </>
  );
}
