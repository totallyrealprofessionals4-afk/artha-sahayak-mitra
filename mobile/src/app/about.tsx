import { View } from "react-native";
import { communityEmail, getAboutCopy } from "@shared/about-content";
import { copy } from "@shared/copy";
import { API } from "~/lib/api";
import { useLang } from "~/lib/store";
import { H, openUrl, Page, Row, Rows, Soft, T, Title } from "~/ui/kit";

export default function About() {
  const lang = useLang();
  const a = getAboutCopy(lang);
  return (
    <Page>
      <Title>{a.missionTitle}</Title>
      <T>{a.missionBody}</T>
      <T style={{ fontWeight: "600" }}>{copy("independent", lang)}</T>
      <H>{a.founderTitle}</H>
      <T style={{ fontWeight: "600" }}>{a.name}</T>
      <Soft>
        {a.role}. {a.location}
      </Soft>
      {a.blocks.map((b) => (
        <View key={b.heading} style={{ gap: 8 }}>
          <H>{b.heading}</H>
          {b.paragraphs.map((p, i) => (
            <T key={i}>{p}</T>
          ))}
        </View>
      ))}
      <T>{a.signoff}</T>
      <T style={{ fontWeight: "600" }}>{a.signature}</T>
      <Rows>
        <Row
          external
          title={a.invite}
          note={communityEmail}
          onPress={() => openUrl(`mailto:${communityEmail}`)}
        />
        <Row external title={a.teamTitle} onPress={() => openUrl(`${API}/about#meet-the-team`)} />
      </Rows>
    </Page>
  );
}
