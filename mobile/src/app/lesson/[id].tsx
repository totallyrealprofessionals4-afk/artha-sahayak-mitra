import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { BackHandler, View } from "react-native";
import { copy } from "@shared/copy";
import { LESSONS, localizedScreens, localizedText } from "@shared/lessons";
import { markLesson, useLang } from "~/lib/store";
import { Btn, Listen, Page, Row, Rows, Soft, st, T, Title } from "~/ui/kit";

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lang = useLang();
  const router = useRouter();
  const navigation = useNavigation();
  const [step, setStep] = useState(0);
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (!navigation.isFocused() || step === 0) return false;
      setStep(step - 1);
      return true;
    });
    return () => sub.remove();
  }, [step, navigation]);
  const lesson = LESSONS.find((l) => l.id === id);
  if (!lesson)
    return (
      <Page>
        <T>{copy("lessonMissing", lang)}</T>
        <Btn label={copy("allLessons", lang)} onPress={() => router.navigate("/learn")} />
      </Page>
    );
  const points = localizedScreens(lesson.body, lang);
  const last = step >= points.length - 1;
  return (
    <Page>
      <Title>{localizedText(lesson.title, lang)}</Title>
      <Soft>{copy("stepOf", lang, { n: step + 1, total: points.length })}</Soft>
      <T accessibilityLiveRegion="polite" style={{ fontSize: 20, lineHeight: 32, minHeight: 190 }}>
        {points[step]}
      </T>
      <Listen text={points[step] ?? ""} />
      <View style={{ flexDirection: "row", gap: 12, marginTop: 12 }}>
        <View style={st.fill}>
          <Btn
            kind="line"
            wide
            label={copy("back", lang)}
            disabled={step === 0}
            onPress={() => setStep(step - 1)}
          />
        </View>
        <View style={st.fill}>
          {last ? (
            <Btn
              testID="finish-lesson"
              label={copy("finish", lang)}
              onPress={() => {
                markLesson(lesson.id);
                if (router.canGoBack()) router.back();
                else router.replace("/learn");
              }}
            />
          ) : (
            <Btn testID="next-page" label={copy("next", lang)} onPress={() => setStep(step + 1)} />
          )}
        </View>
      </View>
      {lesson.id === "fraud" ? (
        <Rows>
          <Row href="/safety" title={copy("examples", lang)} />
        </Rows>
      ) : null}
      {lesson.id === "schemes" ? (
        <Rows>
          <Row href="/schemes" title={copy("schemes", lang)} />
        </Rows>
      ) : null}
    </Page>
  );
}
