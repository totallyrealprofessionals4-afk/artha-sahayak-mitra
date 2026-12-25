import { View } from "react-native";
import { APP_PRIVACY } from "@shared/privacy-content";
import { useLang } from "~/lib/store";
import { H, Page, T } from "~/ui/kit";

export default function Privacy() {
  const lang = useLang();
  return (
    <Page>
      {APP_PRIVACY.map((s) => (
        <View key={s.h.en} style={{ gap: 4 }}>
          <H>{s.h[lang]}</H>
          <T>{s.b[lang]}</T>
        </View>
      ))}
    </Page>
  );
}
