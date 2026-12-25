import type { ReactNode } from "react";

/** The menu is a toran, the row of cloth flags hung over a doorway. Each part of the site has its own flag. */
export type NavId = "home" | "schemes" | "applications" | "learn" | "safety" | "workshops" | "more";
export const FLAG: Record<NavId, string> = {
  home: "#0d5954",
  schemes: "#0f5f58",
  applications: "#8a5208",
  learn: "#2b3f7a",
  safety: "#8d1f2c",
  workshops: "#a34424",
  more: "#5b3a78",
};
const I = "#fff3dc",
  G = "#ffc24d",
  R = "#ff9a76",
  T = "#7fdccb";
const seam = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
const ART: Record<NavId, ReactNode> = {
  home: (
    <>
      <path d="M4 17 Q10 7 16 7 Q22 7 28 17Z" fill={G} />
      <path d="M7 17 H25 V27 H7Z" fill={R} />
      <path d="M13 27 V22 Q16 18.5 19 22 V27Z" fill={I} />
    </>
  ),
  schemes: (
    <>
      <path d="M16 27 V13" stroke={I} strokeWidth="2.4" {...seam} />
      <path
        d="M3.5 15 Q5 4.5 16 4.5 Q27 4.5 28.5 15 Q24.5 12 20.3 15 Q16 12 11.7 15 Q7.5 12 3.5 15Z"
        fill={G}
      />
      <path d="M11.7 15 Q11 7 16 4.5 Q21 7 20.3 15 Q16 12 11.7 15Z" fill={R} />
      <path d="M16 26 Q16 29 19 28.6 Q21 28.2 20.6 26" stroke={I} strokeWidth="2.2" {...seam} />
    </>
  ),
  applications: (
    <>
      <path d="M10 6 H26 V25 H10Z" fill={R} transform="rotate(7 18 16)" />
      <path d="M6 5 H22 V26 H6Z" fill={I} />
      <path d="M9 11 l2 2 3.6-4 M9 19 l2 2 3.6-4" stroke="#1c6b45" strokeWidth="2.2" {...seam} />
      <path d="M17 12 h2.6 M17 20 h2.6" stroke="#8a5208" strokeWidth="2" {...seam} />
    </>
  ),
  learn: (
    <>
      <path d="M16 27 Q9 22.5 3 25 V13 Q9 10.5 16 15Z" fill={I} />
      <path d="M16 27 Q23 22.5 29 25 V13 Q23 10.5 16 15Z" fill={T} />
      <path d="M16 12.5 Q11.5 8.5 16 2.5 Q20.5 8.5 16 12.5Z" fill={G} />
    </>
  ),
  safety: (
    <>
      <path d="M16 3 L27 7 V15 Q27 24 16 29 Q5 24 5 15 V7Z" fill={G} />
      <path d="M16 6 L24.3 9 V15 Q24.3 22 16 26Z" fill={R} />
      <path d="M11 15.5 l3.6 3.8 6.6-7.4" stroke="#5a1119" strokeWidth="2.8" {...seam} />
    </>
  ),
  workshops: (
    <>
      <circle cx="16" cy="9" r="4" fill={G} />
      <path d="M9.5 24 Q9.5 14.5 16 14.5 Q22.5 14.5 22.5 24Z" fill={G} />
      <circle cx="7.4" cy="13" r="3" fill={I} />
      <circle cx="24.6" cy="13" r="3" fill={I} />
      <path
        d="M2.5 26 Q2.5 17.4 7.4 17.4 Q11 17.4 12 26Z M29.5 26 Q29.5 17.4 24.6 17.4 Q21 17.4 20 26Z"
        fill={I}
      />
    </>
  ),
  more: (
    <>
      <path d="M16 25 Q10 16 16 6 Q22 16 16 25Z" fill={G} />
      <path d="M15 25 Q6 21 7 11 Q14 14 15 25Z M17 25 Q26 21 25 11 Q18 14 17 25Z" fill={R} />
      <path d="M14 26 Q5 27 2.5 19 Q10 18 14 26Z M18 26 Q27 27 29.5 19 Q22 18 18 26Z" fill={I} />
    </>
  ),
};

export const NavPicture = ({ id, className = "" }: { id: NavId; className?: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden className={className}>
    {ART[id]}
  </svg>
);

/** The flag's cloth: pointed at the foot, with a running stitch inside the edge. */
export const FlagCloth = ({ id }: { id: NavId }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="toran-cloth">
    <path d="M0 0 H100 V82 L50 100 L0 82Z" fill={FLAG[id]} />
    <path
      d="M5 0 V78.5 L50 94.5 L95 78.5 V0"
      fill="none"
      stroke="#ffe3ab"
      strokeWidth="1.8"
      strokeDasharray="5.5 4"
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);
