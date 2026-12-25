import { Text, View } from "react-native";
import { parseRichText, type Inline } from "@shared/rich-text";
import { C } from "~/lib/theme";
import { openUrl, T } from "./kit";

const parts = (list: Inline[]) =>
  list.map((p, i) => (
    <Text
      key={i}
      {...(p.href
        ? { accessibilityRole: "link" as const, onPress: () => openUrl(p.href ?? "") }
        : {})}
      style={
        p.href
          ? { color: C.teal, textDecorationLine: "underline" }
          : p.bold
            ? { fontWeight: "700" }
            : null
      }
    >
      {p.text}
    </Text>
  ));
export function RichText({ text }: { text: string }) {
  return (
    <View style={{ gap: 10 }}>
      {parseRichText(text).map((b, i) =>
        "items" in b ? (
          <View key={i} style={{ gap: 4 }}>
            {b.items.map((it, j) => (
              <View key={j} style={{ flexDirection: "row", gap: 8 }}>
                <T>{b.type === "ol" ? `${(b.start ?? 1) + j}.` : "•"}</T>
                <T style={{ flex: 1 }}>{parts(it)}</T>
              </View>
            ))}
          </View>
        ) : (
          <T key={i} style={b.type === "h" ? { fontWeight: "700" } : null}>
            {parts(b.inline)}
          </T>
        ),
      )}
    </View>
  );
}
