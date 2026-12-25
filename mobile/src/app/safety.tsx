import { View } from "react-native";
import { copy } from "@shared/copy";
import { SCAM_STORIES } from "@shared/experience";
import { useLang } from "~/lib/store";
import { C } from "~/lib/theme";
import { Btn, H, openUrl, Page, Row, Rows, Soft, st, T } from "~/ui/kit";

export default function Safety() {
  const lang = useLang();
  return (
    <Page>
      <View style={st.next}>
        <T style={{ fontWeight: "600" }}>{copy("lostMoney", lang)}</T>
        <Btn label={copy("call1930", lang)} onPress={() => openUrl("tel:1930")} />
      </View>
      <H>{copy("examples", lang)}</H>
      <Soft>{copy("examplesNote", lang)}</Soft>
      {SCAM_STORIES.map((x) => (
        <View
          key={x.id}
          style={{ borderTopWidth: 1, borderColor: C.line, paddingVertical: 14, gap: 4 }}
        >
          <T accessibilityRole="header" style={{ fontSize: 18, fontWeight: "700" }}>
            {x.title[lang]}
          </T>
          <T>{x.story[lang]}</T>
          <T style={{ fontWeight: "600", color: C.teal }}>{x.lesson[lang]}</T>
        </View>
      ))}
      <Rows>
        <Row
          external
          title={copy("cybercrime", lang)}
          note={copy("opensOfficial", lang)}
          onPress={() => openUrl("https://cybercrime.gov.in/")}
        />
        <Row
          href="/report-scam"
          title={copy("reportToTeam", lang)}
          note={copy("reportNote", lang)}
        />
        <Row
          href={{ pathname: "/lesson/[id]", params: { id: "fraud" } }}
          title={copy("readLesson", lang)}
        />
      </Rows>
    </Page>
  );
}
