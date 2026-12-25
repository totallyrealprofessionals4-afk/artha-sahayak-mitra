import { useNavigation, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { BackHandler, Keyboard } from "react-native";
import { rankSchemes, type FinderAnswers } from "@shared/apply";
import { stripVerify } from "@shared/catalog";
import { copy } from "@shared/copy";
import {
  FINDER_DEFAULTS,
  FINDER_OPTIONS,
  FINDER_QUESTION,
  finderSteps,
  parseAge,
} from "@shared/finder";
import { useCatalog, useLang } from "~/lib/store";
import {
  Btn,
  Field,
  Independent,
  Listen,
  Page,
  Problem,
  Row,
  Rows,
  Soft,
  T,
  Title,
} from "~/ui/kit";

export default function Finder() {
  const lang = useLang();
  const router = useRouter();
  const navigation = useNavigation();
  const catalog = useCatalog();
  const [answers, setAnswers] = useState<FinderAnswers>(FINDER_DEFAULTS);
  const [index, setIndex] = useState(0);
  const [age, setAge] = useState("");
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const steps = finderSteps(answers);
  const step = steps[index] ?? "age";

  // Android's back button goes to the previous question first, then leaves.
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (!navigation.isFocused()) return false;
      if (done) {
        setDone(false);
        return true;
      }
      if (index > 0) {
        setIndex(index - 1);
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [index, done, navigation]);

  const answer = (patch: Partial<FinderAnswers>) => {
    const next = { ...answers, ...patch };
    setAnswers(next);
    if (index + 1 >= finderSteps(next).length) setDone(true);
    else setIndex(index + 1);
  };
  const submitAge = () => {
    const n = parseAge(age);
    setError(n === null);
    if (n !== null) {
      Keyboard.dismiss();
      answer({ age: n });
    }
  };

  if (done) {
    const matches = rankSchemes(catalog, answers).slice(0, 8);
    return (
      <Page>
        <Title>{copy("resultsTitle", lang)}</Title>
        <Independent />
        <T>{copy(matches.length ? "resultsNote" : "noMatches", lang)}</T>
        <Rows>
          {matches.map((m) => (
            <Row
              key={m.scheme.id}
              title={m.scheme.name[lang]}
              note={`${stripVerify(m.scheme.short_description[lang], lang)} ${m.reasons.map((r) => r[lang]).join(" ")}`}
              href={{ pathname: "/scheme/[id]", params: { id: m.scheme.id } }}
            />
          ))}
        </Rows>
        <Btn
          kind="line"
          label={copy("startAgain", lang)}
          onPress={() => {
            setDone(false);
            setIndex(0);
            setAge("");
            setAnswers(FINDER_DEFAULTS);
          }}
        />
        <Btn
          kind="text"
          label={copy("clearFilters", lang)}
          onPress={() => router.navigate("/schemes")}
        />
      </Page>
    );
  }
  const question = copy(FINDER_QUESTION[step], lang);
  return (
    <Page>
      <Soft>{copy("stepOf", lang, { n: index + 1, total: steps.length })}</Soft>
      <Title accessibilityLiveRegion="polite">{question}</Title>
      <Listen text={question} />
      {step === "age" ? (
        <>
          <Field
            label={copy("ageHint", lang)}
            value={age}
            onChangeText={setAge}
            keyboardType="number-pad"
            maxLength={3}
            onSubmitEditing={submitAge}
          />
          <Problem text={error ? copy("ageError", lang) : ""} />
          <Btn label={copy("next", lang)} onPress={submitAge} />
        </>
      ) : (
        <Rows>
          {FINDER_OPTIONS[step].map((o) => (
            <Row key={o.label} title={copy(o.label, lang)} onPress={() => answer(o.patch)} />
          ))}
        </Rows>
      )}
      {index > 0 && (
        <Btn kind="text" label={copy("back", lang)} onPress={() => setIndex(index - 1)} />
      )}
      <Soft>{copy("answersPrivate", lang)}</Soft>
    </Page>
  );
}
