import type { MemberId } from "@/lib/home-content";

/** Flat cut-paper people, drawn by hand in code. Clothes and hair tell them apart; no faces. */
const SKIN = "#B9764A",
  HAIR = "#241C1A",
  GREY = "#D9D3C7";
const Arms = ({ y = 74 }: { y?: number }) => (
  <path
    d={`M30 ${y} Q20 ${y + 24} 34 ${y + 42} M70 ${y} Q80 ${y + 24} 66 ${y + 42}`}
    fill="none"
    stroke={SKIN}
    strokeWidth="9"
    strokeLinecap="round"
  />
);

const FIGURES: Record<MemberId, React.ReactNode> = {
  grandmother: (
    <>
      <circle cx="50" cy="33" r="19" fill={GREY} />
      <circle cx="50" cy="13" r="8" fill={GREY} />
      <circle cx="50" cy="38" r="15" fill={SKIN} />
      <path d="M34 34 Q50 16 66 34 Q58 27 50 27 Q42 27 34 34Z" fill={GREY} />
      <Arms y={76} />
      <path d="M50 56 Q72 56 74 80 L82 150 H18 L26 80 Q28 56 50 56Z" fill="#FBF6EA" />
      <path d="M19 142 H81 L82 150 H18Z" fill="#B23A2B" />
      <path d="M66 59 Q74 66 75 82 L36 150 H26 L64 84Z" fill="#EFE5D0" />
      <path d="M66 59 L70 62 L73 84 L33 150 H26 L64 84Z" fill="#B23A2B" />
      <path d="M88 84 V150" stroke="#8A5A34" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M88 86 Q88 76 80 80"
        stroke="#8A5A34"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </>
  ),
  grandfather: (
    <>
      <circle cx="50" cy="35" r="17" fill={SKIN} />
      <path d="M33 34 Q31 22 40 19 Q36 28 37 38Z M67 34 Q69 22 60 19 Q64 28 63 38Z" fill={GREY} />
      <path d="M41 43 Q50 38 59 43 Q50 49 41 43Z" fill={GREY} />
      <circle cx="43" cy="34" r="5" fill="none" stroke={HAIR} strokeWidth="1.6" />
      <circle cx="57" cy="34" r="5" fill="none" stroke={HAIR} strokeWidth="1.6" />
      <path d="M48 34 H52" stroke={HAIR} strokeWidth="1.6" />
      <Arms />
      <path d="M50 56 Q70 56 73 76 L76 118 H24 L27 76 Q30 56 50 56Z" fill="#E9DCC0" />
      <path d="M50 58 V96" stroke="#C7B48C" strokeWidth="2" />
      <path d="M27 116 H73 L70 150 H53 L50 126 L47 150 H30Z" fill="#FFFFFF" />
    </>
  ),
  mother: (
    <>
      <circle cx="50" cy="31" r="19" fill={HAIR} />
      <circle cx="68" cy="42" r="8.5" fill={HAIR} />
      <circle cx="50" cy="37" r="15" fill={SKIN} />
      <path d="M35 34 Q50 14 65 34 Q56 24 50 23 Q44 24 35 34Z" fill={HAIR} />
      <circle cx="50" cy="32" r="2.2" fill="#B23A2B" />
      <circle cx="75" cy="38" r="3.4" fill="#F2B134" />
      <Arms />
      <path d="M50 55 Q71 55 73 78 L83 150 H17 L27 78 Q29 55 50 55Z" fill="#C4502E" />
      <path d="M18 141 H82 L83 150 H17Z" fill="#F2B134" />
      <path d="M64 57 Q73 62 74 80 L38 150 H24 L58 86Z" fill="#A53E22" />
      <path d="M64 57 L69 60 L72 82 L32 150 H24 L58 86Z" fill="#F2B134" />
    </>
  ),
  father: (
    <>
      <circle cx="50" cy="35" r="17" fill={SKIN} />
      <path d="M32 34 Q30 12 52 14 Q71 15 68 34 Q62 24 50 26 Q38 24 32 34Z" fill={HAIR} />
      <path d="M42 43 Q50 40 58 43 Q50 47 42 43Z" fill={HAIR} />
      <Arms />
      <path d="M50 56 Q72 56 74 76 L74 112 H26 L26 76 Q28 56 50 56Z" fill="#7FB0B5" />
      <path d="M42 56 L50 66 L58 56" fill="none" stroke="#4E868C" strokeWidth="3" />
      <path d="M50 66 V110" stroke="#4E868C" strokeWidth="2" />
      <rect
        x="56"
        y="76"
        width="11"
        height="11"
        rx="1.5"
        fill="none"
        stroke="#4E868C"
        strokeWidth="2"
      />
      <path d="M27 110 H73 L70 150 H54 L50 122 L46 150 H30Z" fill="#4A3B33" />
    </>
  ),
  daughter: (
    <>
      <path
        d="M30 46 Q26 74 33 86 M70 46 Q74 74 67 86"
        stroke={HAIR}
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="33" cy="84" r="5" fill="#B23A2B" />
      <circle cx="67" cy="84" r="5" fill="#B23A2B" />
      <circle cx="50" cy="42" r="18" fill={HAIR} />
      <circle cx="50" cy="47" r="14.5" fill={SKIN} />
      <path d="M35 45 Q50 26 65 45 Q56 36 50 35 Q44 36 35 45Z" fill={HAIR} />
      <Arms y={82} />
      <path d="M50 64 Q66 64 68 80 L78 132 H22 L32 80 Q34 64 50 64Z" fill="#F7F3E8" />
      <path d="M36 66 L44 98 H56 L64 66 H58 L50 88 L42 66Z" fill="#1F5F8B" />
      <path d="M30 98 H70 L78 132 H22Z" fill="#1F5F8B" />
      <path d="M40 132 V148 M60 132 V148" stroke={SKIN} strokeWidth="8" />
      <path d="M36 147 H45 V150 H34Z M64 147 H55 V150 H66Z" fill={HAIR} />
    </>
  ),
  son: (
    <>
      <circle cx="50" cy="51" r="16" fill={SKIN} />
      <path d="M33 51 Q31 29 52 31 Q70 32 67 51 Q61 40 50 42 Q39 40 33 51Z" fill={HAIR} />
      <path d="M28 76 h10 v34 h-10z M62 76 h10 v34 h-10z" fill="#F2B134" />
      <Arms y={86} />
      <path d="M50 69 Q67 69 69 84 L69 114 H31 L31 84 Q33 69 50 69Z" fill="#F7F3E8" />
      <path d="M38 70 V112 M62 70 V112" stroke="#C4502E" strokeWidth="5" />
      <path d="M32 112 H68 L67 130 H53 L50 122 L47 130 H33Z" fill="#33566B" />
      <path d="M41 130 V148 M59 130 V148" stroke={SKIN} strokeWidth="8" />
      <path d="M37 147 H46 V150 H35Z M63 147 H54 V150 H65Z" fill={HAIR} />
    </>
  ),
};
export const FamilyFigure = ({ id }: { id: MemberId }) => (
  <svg viewBox="8 2 86 150" aria-hidden className="mx-auto h-24 w-auto lg:h-40">
    {FIGURES[id]}
  </svg>
);
