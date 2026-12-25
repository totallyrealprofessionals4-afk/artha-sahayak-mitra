import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { memo, useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import type { DbScheme } from "@shared/apply";
import { filterCatalog, stripVerify, type Area } from "@shared/catalog";
import { categoryLabel, copy, type CopyKey } from "@shared/copy";
import type { Lang } from "@shared/i18n";
import { refreshSchemes } from "~/lib/api";
import { toggleSaved, useCatalog, useLang, useStore } from "~/lib/store";
import { C, TOUCH } from "~/lib/theme";
import { Btn, Independent, Soft, st, T } from "~/ui/kit";
import { OfflineBar } from "~/ui/OfflineBar";

type Filter = Area | "saved";
const FILTERS: Array<[Filter, CopyKey]> = [
  ["all", "all"],
  ["wb", "westBengal"],
  ["india", "national"],
  ["saved", "savedOnly"],
];

export default function Schemes() {
  const lang = useLang();
  const router = useRouter();
  const catalog = useCatalog();
  const saved = useStore((s) => s.saved);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [fresh, setFresh] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const slowQuery = useDeferredValue(query);
  useEffect(() => {
    void refreshSchemes().then(setFresh);
  }, []);
  const rows = useMemo(
    () =>
      filter === "saved"
        ? filterCatalog(catalog, slowQuery).filter((s) => saved.includes(s.id))
        : filterCatalog(catalog, slowQuery, filter),
    [catalog, slowQuery, filter, saved],
  );
  const open = useCallback(
    (id: string) => router.push({ pathname: "/scheme/[id]", params: { id } }),
    [router],
  );
  const render = useCallback(
    ({ item }: { item: DbScheme }) => (
      <SchemeRow scheme={item} lang={lang} saved={saved.includes(item.id)} onOpen={open} />
    ),
    [lang, saved, open],
  );
  return (
    <>
      <OfflineBar />
      <FlatList
        data={rows}
        keyExtractor={(s) => s.id}
        renderItem={render}
        initialNumToRender={8}
        windowSize={7}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={s.list}
        refreshing={refreshing}
        onRefresh={() => {
          setRefreshing(true);
          void refreshSchemes(true).then((ok) => {
            setFresh(ok);
            setRefreshing(false);
          });
        }}
        ListHeaderComponent={
          <View style={s.head}>
            <Independent />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={copy("searchSchemes", lang)}
              placeholderTextColor={C.soft}
              accessibilityLabel={copy("searchSchemes", lang)}
              returnKeyType="search"
              autoCorrect={false}
              style={st.input}
            />
            <Btn label={copy("findSchemes", lang)} onPress={() => router.push("/finder")} />
            <View style={s.tabs}>
              {FILTERS.map(([value, key]) => (
                <Pressable
                  key={value}
                  accessibilityRole="button"
                  accessibilityState={{ selected: filter === value }}
                  onPress={() => setFilter(value)}
                  style={[s.tab, filter === value && s.tabOn]}
                >
                  <Text style={[s.tabText, filter === value && s.tabTextOn]}>
                    {copy(key, lang)}
                  </Text>
                </Pressable>
              ))}
            </View>
            {!fresh && <Soft>{copy("offlineCopy", lang)}</Soft>}
          </View>
        }
        ListEmptyComponent={
          <View style={{ gap: 12, paddingVertical: 24 }}>
            <T>{copy(filter === "saved" && !query ? "noSaved" : "noResults", lang)}</T>
            <Btn
              kind="line"
              label={copy("clearFilters", lang)}
              onPress={() => {
                setQuery("");
                setFilter("all");
              }}
            />
          </View>
        }
        ListFooterComponent={<Soft style={{ marginTop: 16 }}>{copy("rulesChange", lang)}</Soft>}
      />
    </>
  );
}

const SchemeRow = memo(function SchemeRow({
  scheme,
  lang,
  saved,
  onOpen,
}: {
  scheme: DbScheme;
  lang: Lang;
  saved: boolean;
  onOpen: (id: string) => void;
}) {
  return (
    <View style={s.row}>
      <Pressable
        accessibilityRole="button"
        onPress={() => onOpen(scheme.id)}
        android_ripple={{ color: "#0E4A5222" }}
        style={s.rowBody}
      >
        <T style={s.name}>{scheme.name[lang]}</T>
        {scheme.amount && <T style={{ fontWeight: "700" }}>{scheme.amount[lang]}</T>}
        <Soft numberOfLines={2} style={{ color: C.ink }}>
          {stripVerify(scheme.short_description[lang], lang)}
        </Soft>
        <Soft>
          {categoryLabel(scheme.category, lang)} ·{" "}
          {copy(scheme.residence === "wb" ? "westBengal" : "national", lang)}
        </Soft>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${copy("save", lang)}: ${scheme.name[lang]}`}
        accessibilityState={{ selected: saved }}
        onPress={() => toggleSaved(scheme.id)}
        style={s.save}
      >
        <MaterialIcons name={saved ? "bookmark" : "bookmark-border"} size={26} color={C.teal} />
      </Pressable>
    </View>
  );
});

const s = StyleSheet.create({
  list: { padding: 16, paddingBottom: 32, width: "100%", maxWidth: 672, alignSelf: "center" },
  head: { gap: 12 },
  tabs: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 20,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  tab: {
    minHeight: TOUCH,
    justifyContent: "center",
    borderBottomWidth: 2,
    borderColor: "transparent",
    marginBottom: -1,
  },
  tabOn: { borderColor: C.teal },
  tabText: { fontSize: 16, lineHeight: 24, color: C.soft },
  tabTextOn: { color: C.teal, fontWeight: "600" },
  row: { flexDirection: "row", borderBottomWidth: 1, borderColor: C.line },
  rowBody: { flex: 1, paddingVertical: 14, gap: 2 },
  name: { fontSize: 18, fontWeight: "600" },
  save: {
    width: TOUCH,
    height: TOUCH,
    marginTop: 8,
    alignItems: "center",
    justifyContent: "center",
  },
});
