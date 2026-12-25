import { useRouter } from "expo-router";
import { Alert } from "react-native";
import { AGE_GROUPS, GROUPS, PREFS_TEXT } from "@shared/age-groups";
import { copy } from "@shared/copy";
import { APP_LANGS } from "@shared/i18n";
import { clearPersonalData, setState, useLang, useStore } from "~/lib/store";
import { Btn, Check, H, Page, Soft } from "~/ui/kit";

export default function Settings() {
  const lang = useLang();
  const router = useRouter();
  const appLang = useStore((s) => s.appLang);
  const age = useStore((s) => s.age) ?? "unspecified";
  return (
    <Page>
      <H style={{ marginTop: 0 }}>{copy("language", lang)}</H>
      {APP_LANGS.map((l) => (
        <Check
          key={l.code}
          radio
          label={l.label}
          checked={appLang === l.code}
          onChange={() => setState({ appLang: l.code })}
        />
      ))}
      <H>{PREFS_TEXT.age[lang]}</H>
      <Soft>{PREFS_TEXT.ageNote[lang]}</Soft>
      {[...AGE_GROUPS, "unspecified" as const].map((id) => (
        <Check
          key={id}
          radio
          label={[GROUPS[id].name[lang], GROUPS[id].range[lang]].filter(Boolean).join(", ")}
          checked={age === id}
          onChange={() => setState({ age: id, persona: null })}
        />
      ))}
      <Btn
        kind="line"
        danger
        label={copy("clearData", lang)}
        onPress={() =>
          Alert.alert(copy("clearData", lang), copy("clearConfirm", lang), [
            { text: copy("cancel", lang), style: "cancel" },
            {
              text: copy("delete", lang),
              style: "destructive",
              onPress: () => void clearPersonalData().then(() => router.navigate("/")),
            },
          ])
        }
      />
    </Page>
  );
}
