/** Small, safe subset of Markdown used by assistant answers: paragraphs, lists, bold and https links. */
export type Inline = { text: string; bold?: boolean; href?: string };
export type Block =
  { type: "p" | "h"; inline: Inline[] } | { type: "ul" | "ol"; items: Inline[][]; start?: number };

export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  const pattern =
    /\*\*(.+?)\*\*|\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|(https:\/\/[^\s)<>"]+[^\s)<>".,;:!?।])/g;
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    if (m.index > last) out.push({ text: text.slice(last, m.index) });
    if (m[1]) out.push({ text: m[1], bold: true });
    else if (m[2] && m[3]) out.push({ text: m[2], href: m[3] });
    else if (m[4]) out.push({ text: m[4], href: m[4] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

export function parseRichText(source: string): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) blocks.push({ type: "p", inline: parseInline(para.join(" ")) });
    para = [];
  };
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }
    const heading = line.match(/^#{1,6}\s+(.*)$/);
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    const number = line.match(/^([\d০-৯०-९]+)[.)]\s+(.*)$/);
    if (heading) {
      flush();
      blocks.push({ type: "h", inline: parseInline(heading[1] ?? "") });
      continue;
    }
    if (bullet || number) {
      flush();
      const type = bullet ? "ul" : "ol";
      const item = parseInline((bullet ? bullet[1] : number?.[2]) ?? "");
      const prev = blocks[blocks.length - 1];
      if (prev && prev.type === type) prev.items.push(item);
      else
        blocks.push({
          type,
          items: [item],
          ...(type === "ol" ? { start: Number(number?.[1]) || 1 } : {}),
        });
      continue;
    }
    para.push(line);
  }
  flush();
  return blocks;
}
