import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { AGE_GROUPS, AGE_TEXT, GROUPS, say, type AgeGroup } from "@shared/age-groups";
import { copy } from "@shared/copy";
import { APP_LANGS, type AppLang } from "@shared/i18n";
import { setState, useLang, useStore } from "~/lib/store";
import { C } from "~/lib/theme";
import { Btn, Page, Row, Rows, Soft, T, Title } from "~/ui/kit";

/** Two short questions. The second one can be skipped, and both can be changed later in Settings. */
export default function Onboarding() {
  const lang = useLang();
  const appLang = useStore((s) => s.appLang);
  const router = useRouter();
  const [step, setStep] = useState<"language" | "age">("language");
  const choose = (code: AppLang) => {
    setState({ appLang: code });
    setStep("age");
  };
  const finish = (age: AgeGroup) => {
    setState({ age, persona: null, onboarded: true });
    router.replace("/");
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.paper }} edges={["top"]}>
      <StatusBar style="dark" />
      <Page>
        <Image
          source={require("../../assets/logo.png")}
          style={{ width: 56, height: 56 }}
          accessibilityIgnoresInvertColors
          accessible={false}
        />
        {step === "language" ? (
          <>
            <Title>আপনি কোন ভাষায় পড়েন?</Title>
            <Soft>आप कौन सी भाषा पढ़ते हैं? · Which language do you read?</Soft>
            <Rows>
              {APP_LANGS.map((l) => (
                <Row
                  key={l.code}
                  title={l.label}
                  {...(l.code === "mr" || l.code === "ks" ? { note: "हिंदी में दिखेगा" } : {})}
                  onPress={() => choose(l.code)}
                />
              ))}
            </Rows>
          </>
        ) : (
          <>
            <Title>{say(AGE_TEXT.title, appLang)}</Title>
            <Soft>{say(AGE_TEXT.lead, appLang)}</Soft>
            <Rows>
              {AGE_GROUPS.map((id) => (
                <Row
                  key={id}
                  title={`${say(GROUPS[id].name, appLang)}, ${say(GROUPS[id].range, appLang)}`}
                  note={say(GROUPS[id].line, appLang)}
                  onPress={() => finish(id)}
                />
              ))}
            </Rows>
            <View style={{ gap: 4 }}>
              <Btn
                kind="line"
                label={say(GROUPS.unspecified.name, appLang)}
                onPress={() => finish("unspecified")}
              />
              <Btn kind="text" label={copy("back", lang)} onPress={() => setStep("language")} />
            </View>
          </>
        )}
        <T style={{ fontWeight: "600", marginTop: 12 }}>{copy("independent", lang)}</T>
        <Soft>{copy("limits", lang)}</Soft>
      </Page>
    </SafeAreaView>
  );
}
