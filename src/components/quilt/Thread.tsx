/** Progress as a running stitch: finished stitches are bright, the rest are only marked out. */
export function Thread({
  done,
  total,
  label,
  className = "",
}: {
  done: number;
  total: number;
  label: string;
  className?: string;
}) {
  const per = Math.max(1, Math.round(20 / Math.max(1, total)));
  return (
    <div role="img" aria-label={label} className={`flex items-center gap-1.5 ${className}`}>
      {Array.from({ length: per * total }, (_, i) => (
        <span
          key={i}
          className={`h-[5px] flex-1 rounded-full transition-colors duration-200 ${i < done * per ? "bg-terracotta" : "bg-foreground/15"}`}
          style={{ transitionDelay: i < done * per ? `${(i % per) * 35}ms` : "0ms" }}
        />
      ))}
    </div>
  );
}
