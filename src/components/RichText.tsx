import { Fragment } from "react";
import { parseRichText, type Inline } from "@/lib/rich-text";

const Line = ({ parts }: { parts: Inline[] }) => (
  <>
    {parts.map((p, i) =>
      p.href ? (
        <a
          key={i}
          href={p.href}
          target="_blank"
          rel="noopener noreferrer"
          className="break-words text-primary underline underline-offset-4"
        >
          {p.text}
        </a>
      ) : p.bold ? (
        <strong key={i}>{p.text}</strong>
      ) : (
        <Fragment key={i}>{p.text}</Fragment>
      ),
    )}
  </>
);

export function RichText({ text }: { text: string }) {
  return (
    <div className="space-y-3">
      {parseRichText(text).map((b, i) => {
        if (!("items" in b))
          return (
            <p key={i} className={b.type === "h" ? "font-bold" : ""}>
              <Line parts={b.inline} />
            </p>
          );
        const items = b.items.map((it, j) => (
          <li key={j} className="pl-1">
            <Line parts={it} />
          </li>
        ));
        return b.type === "ol" ? (
          <ol key={i} start={b.start} className="list-decimal space-y-1 pl-6">
            {items}
          </ol>
        ) : (
          <ul key={i} className="list-disc space-y-1 pl-6">
            {items}
          </ul>
        );
      })}
    </div>
  );
}
