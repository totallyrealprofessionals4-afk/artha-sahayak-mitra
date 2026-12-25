import { Link, type LinkProps } from "@tanstack/react-router";
import { ChevronRight, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

/** Plain list of links, used for every menu-like screen. */
export function RowList({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <ul className={`${className}`}>{children}</ul>;
}
type RowProps = { title: string; note?: ReactNode; meta?: ReactNode } & Pick<
  LinkProps,
  "to" | "params" | "search"
>;
export function Row({ title, note, meta, ...link }: RowProps) {
  return (
    <li className="stitch-top">
      <Link {...link} className="group flex min-h-16 items-center gap-3 py-3.5">
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-semibold group-hover:text-primary group-hover:underline">
            {title}
          </span>
          {note && <span className="block text-base text-muted-foreground">{note}</span>}
        </span>
        {meta && <span className="shrink-0 text-base text-muted-foreground">{meta}</span>}
        <ChevronRight
          className="size-5 shrink-0 text-terracotta transition-transform duration-150 group-hover:translate-x-1"
          aria-hidden
        />
      </Link>
    </li>
  );
}
export function ExternalRow({ href, title, note }: { href: string; title: string; note?: string }) {
  return (
    <li className="stitch-top">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-14 items-center gap-3 py-3.5"
      >
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-primary underline underline-offset-4">
            {title}
          </span>
          {note && (
            <span className="block break-words text-base text-muted-foreground">{note}</span>
          )}
        </span>
        <ExternalLink className="size-5 shrink-0 text-muted-foreground" aria-hidden />
      </a>
    </li>
  );
}
export const SectionTitle = ({ children, id }: { children: ReactNode; id?: string }) => (
  <h2 id={id} className="mb-3 text-2xl font-bold lg:text-[1.75rem] [&:not(:first-child)]:mt-12">
    {children}
  </h2>
);
export const Field = ({
  label,
  optional,
  children,
}: {
  label: string;
  optional?: string;
  children: ReactNode;
}) => (
  <label className="grid gap-1.5">
    <span className="font-semibold">
      {label}
      {optional && <span className="font-normal text-muted-foreground"> ({optional})</span>}
    </span>
    {children}
  </label>
);
export const inputClass =
  "h-12 w-full rounded-lg border border-input bg-card px-3.5 text-lg focus:border-primary";
