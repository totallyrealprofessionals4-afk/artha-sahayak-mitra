import { copy } from "@shared/copy";
import { API } from "~/lib/api";
import { useLang } from "~/lib/store";
import { openUrl, Page, Row, Rows, Soft, T } from "~/ui/kit";

export default function More() {
  const lang = useLang();
  return (
    <Page bottomInset={false}>
      <Rows>
        <Row href="/safety" title={copy("safety", lang)} note={copy("safetyRow", lang)} />
        <Row href="/workshops" title={copy("workshops", lang)} note={copy("workshopsRow", lang)} />
        <Row external title={copy("library", lang)} onPress={() => openUrl(`${API}/library`)} />
        <Row href="/help" title={copy("help", lang)} note={copy("helpRow", lang)} />
        <Row href="/settings" title={copy("settings", lang)} note={copy("language", lang)} />
        <Row href="/about" title={copy("about", lang)} />
        <Row href="/privacy" title={copy("privacy", lang)} />
      </Rows>
      <T style={{ fontWeight: "600", marginTop: 12 }}>{copy("independent", lang)}</T>
      <Soft>{copy("limits", lang)}</Soft>
    </Page>
  );
}
