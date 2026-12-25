import { Redirect, Stack, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { AccessibilityInfo, View } from "react-native";
import { copy } from "@shared/copy";
import { hydrate, useLang, useStore } from "~/lib/store";
import { C } from "~/lib/theme";

void SplashScreen.preventAutoHideAsync();
// Opening a link straight to one screen still leaves Home behind it for the back button.
export const unstable_settings = { anchor: "(tabs)" };

export default function RootLayout() {
  const ready = useStore((s) => s.ready);
  const onboarded = useStore((s) => s.onboarded);
  const lang = useLang();
  const segments = useSegments();
  const [still, setStill] = useState(false);
  useEffect(() => {
    void hydrate();
  }, []);
  useEffect(() => {
    if (ready) void SplashScreen.hideAsync();
  }, [ready]);
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setStill);
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setStill);
    return () => sub.remove();
  }, []);
  if (!ready) return <View style={{ flex: 1, backgroundColor: C.paper }} />;
  return (
    <>
      <StatusBar style="light" />
      {!onboarded && segments[0] !== "onboarding" && <Redirect href="/onboarding" />}
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: C.tealDark },
          headerTintColor: C.onTeal,
          headerTitleStyle: { fontSize: 19, fontWeight: "600" },
          headerBackButtonDisplayMode: "minimal",
          contentStyle: { backgroundColor: C.paper },
          animation: still ? "none" : "default",
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false, gestureEnabled: false }} />
        <Stack.Screen name="scheme/[id]" options={{ title: copy("schemes", lang) }} />
        <Stack.Screen name="lesson/[id]" options={{ title: copy("lessonsTitle", lang) }} />
        <Stack.Screen name="finder" options={{ title: copy("findSchemes", lang) }} />
        <Stack.Screen name="safety" options={{ title: copy("safety", lang) }} />
        <Stack.Screen name="report-scam" options={{ title: copy("reportToTeam", lang) }} />
        <Stack.Screen name="workshops" options={{ title: copy("workshops", lang) }} />
        <Stack.Screen name="call-me" options={{ title: copy("askTeam", lang) }} />
        <Stack.Screen name="help" options={{ title: copy("help", lang) }} />
        <Stack.Screen name="settings" options={{ title: copy("settings", lang) }} />
        <Stack.Screen name="privacy" options={{ title: copy("privacy", lang) }} />
        <Stack.Screen name="about" options={{ title: copy("about", lang) }} />
      </Stack>
    </>
  );
}
