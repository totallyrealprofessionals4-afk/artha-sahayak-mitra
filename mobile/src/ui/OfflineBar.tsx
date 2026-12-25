import { useNetworkState } from "expo-network";
import { View } from "react-native";
import { copy } from "@shared/copy";
import { useLang, useStore } from "~/lib/store";
import { C } from "~/lib/theme";
import { Soft } from "./kit";

/** Shown under the header when the phone has no connection, or the chosen language is not translated yet. */
export function OfflineBar() {
  const lang = useLang();
  const appLang = useStore((s) => s.appLang);
  const { isConnected } = useNetworkState();
  const pending = appLang === "mr" || appLang === "ks";
  if (isConnected !== false && !pending) return null;
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{ backgroundColor: C.warn, paddingHorizontal: 16, paddingVertical: 8 }}
    >
      <Soft style={{ color: C.warnInk }}>
        {copy(isConnected === false ? "offline" : "languagePending", lang)}
      </Soft>
    </View>
  );
}
