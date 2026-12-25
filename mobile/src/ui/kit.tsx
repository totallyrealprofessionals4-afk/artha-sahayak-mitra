import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter, type Href } from "expo-router";
import * as Speech from "expo-speech";
import { useEffect, useState, type ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
  type TextProps,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cleanForSpeech } from "@shared/apply";
import { copy } from "@shared/copy";
import type { Lang } from "@shared/i18n";
import { C, TOUCH } from "~/lib/theme";
import { useLang } from "~/lib/store";

const LOCALE: Record<Lang, string> = { bn: "bn-IN", hi: "hi-IN", en: "en-IN" };

export function T({ style, ...p }: TextProps) {
  return <Text {...p} style={[st.text, style]} />;
}
export const Soft = ({ style, ...p }: TextProps) => <T {...p} style={[st.soft, style]} />;
export const H = ({ style, ...p }: TextProps) => (
  <T accessibilityRole="header" {...p} style={[st.h, style]} />
);
export const Title = ({ style, ...p }: TextProps) => (
  <T accessibilityRole="header" {...p} style={[st.title, style]} />
);

/** Scrolling page with keyboard avoidance. `bottomInset` is off inside tabs, where the tab bar covers it. */
export function Page({
  children,
  bottomInset = true,
}: {
  children: ReactNode;
  bottomInset?: boolean;
}) {
  const inset = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      style={st.fill}
      behavior={Platform.OS === "android" ? "padding" : undefined}
      keyboardVerticalOffset={56 + inset.top}
    >
      <ScrollView
        style={st.fill}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={[st.page, { paddingBottom: 32 + (bottomInset ? inset.bottom : 0) }]}
      >
        <View style={st.column}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

type BtnProps = {
  label: string;
  onPress: () => void;
  kind?: "solid" | "line" | "text";
  disabled?: boolean;
  danger?: boolean;
  pressed?: boolean;
  testID?: string;
  wide?: boolean;
};
export function Btn({
  label,
  onPress,
  kind = "solid",
  disabled = false,
  danger = false,
  pressed,
  testID,
  wide = false,
}: BtnProps) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled, ...(pressed === undefined ? {} : { selected: pressed }) }}
      disabled={disabled}
      onPress={onPress}
      android_ripple={{ color: kind === "solid" ? "#ffffff33" : "#0E4A5222" }}
      style={({ pressed: down }) => [
        st.btn,
        kind === "solid" && st.solid,
        kind === "line" && st.lineBtn,
        wide && st.wide,
        kind === "text" && st.textBtn,
        disabled && st.off,
        down && Platform.OS === "ios" && st.down,
      ]}
    >
      <Text style={[st.btnText, { color: kind === "solid" ? C.onTeal : danger ? C.red : C.teal }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Row({
  title,
  note,
  meta,
  href,
  onPress,
  external = false,
}: {
  title: string;
  note?: string;
  meta?: string;
  href?: Href;
  onPress?: () => void;
  external?: boolean;
}) {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole={external ? "link" : "button"}
      onPress={() => (href ? router.push(href) : onPress?.())}
      android_ripple={{ color: "#0E4A5222" }}
      style={({ pressed }) => [
        st.row,
        pressed && Platform.OS === "ios" && { backgroundColor: "#F1EDE4" },
      ]}
    >
      <View style={st.fill}>
        <T style={[st.rowTitle, external && { color: C.teal }]}>{title}</T>
        {note ? <Soft>{note}</Soft> : null}
      </View>
      {meta ? <Soft style={{ color: C.green }}>{meta}</Soft> : null}
      <MaterialIcons
        name={external ? "open-in-new" : "chevron-right"}
        size={external ? 20 : 24}
        color={C.soft}
        importantForAccessibility="no"
      />
    </Pressable>
  );
}
export const Rows = ({ children }: { children: ReactNode }) => (
  <View style={st.rows}>{children}</View>
);
export const openUrl = (url: string) => {
  Linking.openURL(url).catch(() => {
    /* no app can open it */
  });
};

export function Notice({
  children,
  tone = "plain",
}: {
  children: ReactNode;
  tone?: "plain" | "warn" | "done";
}) {
  return (
    <View
      accessibilityRole={tone === "plain" ? undefined : "alert"}
      style={
        tone === "plain"
          ? st.edge
          : [st.box, { backgroundColor: tone === "warn" ? C.warn : C.tealPale }]
      }
    >
      {children}
    </View>
  );
}
export const Independent = () => {
  const lang = useLang();
  return (
    <Notice>
      <Soft>{copy("independent", lang)}</Soft>
    </Notice>
  );
};
export const Problem = ({ text }: { text: string }) =>
  text ? (
    <T accessibilityRole="alert" style={{ color: C.red }}>
      {text}
    </T>
  ) : null;

export function Field({
  label,
  optional,
  multiline,
  ...input
}: { label: string; optional?: boolean } & TextInputProps) {
  const lang = useLang();
  return (
    <View style={st.field}>
      <T style={st.label}>
        {label}
        {optional ? <Text style={st.optional}> ({copy("optional", lang)})</Text> : null}
      </T>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={C.soft}
        multiline={multiline}
        {...input}
        style={[st.input, multiline && st.area]}
      />
    </View>
  );
}
export function Check({
  label,
  checked,
  onChange,
  note,
  radio = false,
}: {
  label: string;
  note?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  radio?: boolean;
}) {
  const icon = radio
    ? checked
      ? "radio-button-checked"
      : "radio-button-unchecked"
    : checked
      ? "check-box"
      : "check-box-outline-blank";
  return (
    <Pressable
      accessibilityRole={radio ? "radio" : "checkbox"}
      accessibilityState={{ checked }}
      onPress={() => onChange(!checked)}
      android_ripple={{ color: "#0E4A5222" }}
      style={st.check}
    >
      <MaterialIcons name={icon} size={26} color={checked ? C.teal : C.field} />
      <View style={st.fill}>
        <T style={{ writingDirection: "ltr" }}>{label}</T>
        {note ? <Soft>{note}</Soft> : null}
      </View>
    </Pressable>
  );
}

/** Reads text with the phone's own voice. Nothing is sent anywhere. */
export function Listen({ text }: { text: string }) {
  const lang = useLang();
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(false);
    return () => {
      void Speech.stop();
    };
  }, [text]);
  const toggle = () => {
    if (on) {
      void Speech.stop();
      setOn(false);
      return;
    }
    setOn(true);
    const end = () => setOn(false);
    Speech.speak(cleanForSpeech(text, lang), {
      language: LOCALE[lang],
      rate: 0.92,
      onDone: end,
      onStopped: end,
      onError: end,
    });
  };
  return <Btn kind="line" label={copy(on ? "stop" : "listen", lang)} onPress={toggle} />;
}

export const st = StyleSheet.create({
  fill: { flex: 1 },
  page: { padding: 16, backgroundColor: C.paper, flexGrow: 1 },
  column: { width: "100%", maxWidth: 640, alignSelf: "center", gap: 12 },
  text: { fontSize: 17, lineHeight: 26, color: C.ink },
  soft: { fontSize: 16, lineHeight: 24, color: C.soft },
  title: { fontSize: 23, lineHeight: 33, fontWeight: "700" },
  h: { fontSize: 19, lineHeight: 28, fontWeight: "700", marginTop: 16 },
  btn: {
    minHeight: TOUCH,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  solid: { backgroundColor: C.teal },
  lineBtn: {
    borderWidth: 1,
    borderColor: C.field,
    backgroundColor: C.card,
    alignSelf: "flex-start",
  },
  wide: { alignSelf: "stretch" },
  textBtn: { alignSelf: "flex-start", paddingHorizontal: 0 },
  off: { opacity: 0.45 },
  down: { opacity: 0.75 },
  btnText: { fontSize: 17, lineHeight: 25, fontWeight: "600", textAlign: "center" },
  rows: { borderTopWidth: 1, borderColor: C.line },
  row: {
    minHeight: 60,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  rowTitle: { fontWeight: "600", textAlign: "left", writingDirection: "ltr" },
  edge: { borderLeftWidth: 3, borderColor: C.terracotta, paddingLeft: 12 },
  box: { borderRadius: 8, padding: 12, gap: 4 },
  field: { gap: 6 },
  label: { fontWeight: "600" },
  optional: { fontWeight: "400", color: C.soft },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: C.field,
    borderRadius: 8,
    backgroundColor: C.card,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 18,
    color: C.ink,
  },
  area: { minHeight: 110, textAlignVertical: "top" },
  check: { minHeight: 54, flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 8 },
  wrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  next: {
    borderLeftWidth: 4,
    borderColor: C.terracotta,
    backgroundColor: C.card,
    padding: 16,
    gap: 8,
  },
});
