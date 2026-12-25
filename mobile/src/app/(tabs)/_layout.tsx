import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";
import type { ComponentProps } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { copy, type CopyKey } from "@shared/copy";
import { useLang } from "~/lib/store";
import { C } from "~/lib/theme";

const TABS: Array<{
  name: string;
  key: CopyKey;
  icon: ComponentProps<typeof MaterialIcons>["name"];
}> = [
  { name: "index", key: "home", icon: "home" },
  { name: "schemes", key: "schemes", icon: "account-balance" },
  { name: "applications", key: "applications", icon: "assignment" },
  { name: "learn", key: "learn", icon: "menu-book" },
  { name: "more", key: "more", icon: "more-horiz" },
];
const APP_NAME = { bn: "অর্থ সহায়ক", hi: "अर्थ सहायक", en: "Artha Sahayak" };

/** Each tab is built only when it is first opened. Android's back button returns to Home before closing. */
export default function TabLayout() {
  const lang = useLang();
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs
      backBehavior="initialRoute"
      screenOptions={{
        lazy: true,
        tabBarActiveTintColor: C.teal,
        tabBarInactiveTintColor: C.soft,
        sceneStyle: { backgroundColor: C.paper },
        // Bengali and Hindi letters need more height than Latin ones, so the bar is taller than the default.
        tabBarStyle: {
          backgroundColor: C.card,
          borderTopColor: C.line,
          height: 64 + bottom,
          paddingTop: 4,
        },
        tabBarLabelStyle: { fontSize: 13, lineHeight: 20 },
        headerStyle: { backgroundColor: C.tealDark },
        headerTintColor: C.onTeal,
        headerTitleStyle: { fontSize: 20, fontWeight: "600" },
        headerTitleAlign: "left",
      }}
    >
      {TABS.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: copy(t.key, lang),
            ...(t.name === "index" ? { headerTitle: APP_NAME[lang] } : {}),
            tabBarIcon: ({ color }) => (
              <MaterialIcons name={t.icon} size={24} color={color as string} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
