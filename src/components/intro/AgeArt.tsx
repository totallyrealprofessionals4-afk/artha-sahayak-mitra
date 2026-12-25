import type { ReactNode } from "react";
import type { AgeGroup } from "@/lib/age-groups";

const G = "#efae37",
  R = "#d9694a",
  T = "#3d9f97",
  B = "#5568bd",
  P = "#93517f",
  L = "#fffaf0",
  D = "#29323f";
const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
const sewn = { ...line, strokeDasharray: "3 2.6", strokeWidth: 1.3 } as const;

/** Everyday objects, not people, so nobody has to see themselves in a drawing. */
const ART: Record<AgeGroup, ReactNode> = {
  // A school notebook, a pencil and a clay savings bank.
  "13-17": (
    <>
      <path d="M9 9 H35 V46 H9Z" fill={B} transform="rotate(-6 22 28)" />
      <path d="M14 16 H30 V23 H14Z" fill={L} transform="rotate(-6 22 28)" />
      <path d="M12.6 13 V44" stroke={L} {...sewn} transform="rotate(-6 22 28)" />
      <path d="M45 6 L50 9 L39 29 L34 32 L34.2 26Z" fill={G} />
      <path d="M34.2 26 L39 29 L34 32Z" fill={D} />
      <path d="M31 44 Q31 34 42 34 Q53 34 53 44 Q53 54 42 54 Q31 54 31 44Z" fill={R} />
      <path d="M38 38.6 H46" stroke={D} strokeWidth="2.6" {...line} />
      <path d="M34.5 46.5 Q42 50 49.5 46.5" stroke={L} {...sewn} />
    </>
  ),
  // A graduation cap over a wallet.
  "18-24": (
    <>
      <path d="M8 29 H48 Q52 29 52 33 V49 Q52 53 48 53 H12 Q8 53 8 49Z" fill={T} />
      <path d="M12 33.5 H48 V48.8 H12Z" stroke={L} {...sewn} />
      <path d="M40 36.5 H54 V45 H40 Q36.6 45 36.6 40.7 Q36.6 36.5 40 36.5Z" fill={G} />
      <circle cx="42" cy="40.8" r="1.9" fill={D} />
      <path d="M17 17.5 V26 Q28 31.5 39 26 V17.5Z" fill={B} />
      <path d="M28 5 L51 14.5 L28 24 L5 14.5Z" fill={D} />
      <path d="M28 14.5 L46 18 V26" stroke={G} strokeWidth="2" {...line} />
      <circle cx="46" cy="28" r="2.6" fill={G} />
    </>
  ),
  // A month planner with ticks.
  "25-39": (
    <>
      <path
        d="M7 12 H49 Q51 12 51 14 V50 Q51 52 49 52 H9 Q7 52 7 50Z"
        fill={L}
        stroke={R}
        strokeWidth="2"
      />
      <path d="M7 14 Q7 11 10 11 H48 Q51 11 51 14 V22 H7Z" fill={R} />
      <path d="M17 6 V15 M41 6 V15" stroke={D} strokeWidth="3.4" {...line} />
      <path
        d="M13.5 30 l3.4 3.4 6-6.6 M13.5 42 l3.4 3.4 6-6.6"
        stroke={T}
        strokeWidth="3.2"
        {...line}
      />
      <path d="M29 31 H44 M29 43 H39" stroke={G} strokeWidth="3.4" {...line} />
    </>
  ),
  // A folder of papers under a shield.
  "40-59": (
    <>
      <path
        d="M6 16 Q6 13 9 13 H20 L25 18 H46 Q49 18 49 21 V46 Q49 49 46 49 H9 Q6 49 6 46Z"
        fill="#b9722e"
      />
      <path d="M12 9 H40 V30 H12Z" fill={L} transform="rotate(4 26 20)" />
      <path
        d="M17 15 H34 M17 20 H30"
        stroke={B}
        strokeWidth="2"
        {...line}
        transform="rotate(4 26 20)"
      />
      <path d="M6 25 H49 V46 Q49 49 46 49 H9 Q6 49 6 46Z" fill={G} />
      <path d="M10 28.5 H30" stroke={D} {...sewn} />
      <path d="M41 26 L53 30.5 V39 Q53 49 41 55 Q29 49 29 39 V30.5Z" fill={B} />
      <path d="M35.5 40 l4 4.2 7.4-8.6" stroke={L} strokeWidth="3.2" {...line} />
    </>
  ),
  // An open book that speaks.
  "60-plus": (
    <>
      <path d="M28 50 Q17 43 5 46.5 V22 Q17 18.5 28 26Z" fill={P} />
      <path d="M28 50 Q39 43 51 46.5 V22 Q39 18.5 28 26Z" fill={G} />
      <path d="M10 28 Q17 27 23.4 30.5 M10 35 Q17 34 23.4 37.5" stroke={L} {...sewn} />
      <path d="M46 28 Q39 27 32.6 30.5 M46 35 Q39 34 32.6 37.5" stroke={D} {...sewn} />
      <path d="M21 9.5 H25 L31 5 V19 L25 14.8 H21Z" fill={D} />
      <path
        d="M35 8.6 Q37.8 12 35 15.4 M39.4 5.6 Q44.6 12 39.4 18.4"
        stroke={R}
        strokeWidth="2.6"
        {...line}
      />
    </>
  ),
  // A lotus.
  unspecified: (
    <>
      <path d="M28 46 Q14 30 28 8 Q42 30 28 46Z" fill={G} />
      <path d="M26 46 Q8 40 9 20 Q24 26 26 46Z M30 46 Q48 40 47 20 Q32 26 30 46Z" fill={R} />
      <path d="M25 48 Q9 51 3 35 Q18 33 25 48Z M31 48 Q47 51 53 35 Q38 33 31 48Z" fill={T} />
    </>
  ),
};

export const AgeArt = ({ id, className = "" }: { id: AgeGroup; className?: string }) => (
  <svg viewBox="0 0 57 58" aria-hidden className={className}>
    {ART[id]}
  </svg>
);
