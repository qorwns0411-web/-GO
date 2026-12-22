export function FishCharacter({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 68" className={className} aria-hidden="true">
      <path d="M56 34 L74 20 Q70 34 74 48 Z" fill="#2563EB" stroke="#1D4ED8" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M26 20 Q36 8 48 20 Z" fill="#60A5FA" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 48 Q40 57 48 48 Z" fill="#60A5FA" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="36" cy="34" rx="26" ry="18" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="2.5" />
      <path d="M12 37 C18 48, 48 51, 60 36 C48 41, 24 41, 12 37 Z" fill="#DBEAFE" />
      <path d="M33 34 Q42 32 44 41 Q36 42 33 34 Z" fill="#3B82F6" />
      <circle cx="22" cy="31" r="3.4" fill="#0F172A" />
      <circle cx="21" cy="29.8" r="1.2" fill="#FFFFFF" />
      <ellipse cx="26" cy="38" rx="3.4" ry="2" fill="#FDA4AF" opacity="0.85" />
      <path d="M13 36 Q16.5 40 20 37" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ShellCharacter({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 72" className={className} aria-hidden="true">
      <path
        d="M40 12 C18 12, 8 28, 12 44 C15 52, 26 56, 40 58 C54 56, 65 52, 68 44 C72 28, 62 12, 40 12 Z"
        fill="#FED7AA"
        stroke="#C2410C"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M27 56 L30 63 Q40 66 50 63 L53 56 Z"
        fill="#FDBA74"
        stroke="#C2410C"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M40 57 L40 13" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M36 56 L26 16" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      <path d="M44 56 L54 16" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      <path d="M30 54 L15 26" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <path d="M50 54 L65 26" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <path d="M24 22 Q40 15 56 22" fill="none" stroke="#FFF7ED" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

export function ShrimpCharacter({
  className = 'h-11 w-11',
  flipped = false,
}: {
  className?: string;
  flipped?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 92 80"
      className={`${className} ${flipped ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path d="M22 36 Q6 20 17 8" fill="none" stroke="#EA580C" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 41 Q4 35 9 20" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M38 52 L34 65" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M46 55 L43 68" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M54 54 L53 67" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M70 46 L86 35 Q83 48 87 56 L72 54 Z"
        fill="#FB923C"
        stroke="#C2410C"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M22 42 C26 22, 56 18, 72 42 C76 50, 70 57, 62 54 C50 48, 42 48, 32 52 C22 56, 20 48, 22 42 Z"
        fill="#FDBA74"
        stroke="#C2410C"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M41 24 Q38 38 41 50" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M53 25 Q50 38 52 51" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M63 31 Q60 41 62 52" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M34 31 Q46 25 58 33" fill="none" stroke="#FFF7ED" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      <circle cx="31" cy="37" r="3.6" fill="#1E293B" />
      <circle cx="30" cy="35.8" r="1.2" fill="#FFFFFF" />
      <path d="M24 44 Q28 47 32 44" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SquidCharacter({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 94" className={className} aria-hidden="true">
      <path d="M44 10 L24 30 L44 26 L64 30 Z" fill="#FB7185" />
      <path
        d="M44 12 C26 16, 22 44, 28 58 L60 58 C66 44, 62 16, 44 12 Z"
        fill="#FFE4E6"
        stroke="#E11D48"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M34 22 Q44 16 54 22 Q50 36 44 38 Q38 36 34 22 Z" fill="#FDA4AF" opacity="0.85" />
      <path d="M31 58 Q23 70 28 84" fill="none" stroke="#E11D48" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M39 58 Q36 72 40 86" fill="none" stroke="#E11D48" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M49 58 Q52 72 48 86" fill="none" stroke="#E11D48" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M57 58 Q65 70 60 84" fill="none" stroke="#E11D48" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="36" cy="44" r="4" fill="#1E293B" />
      <circle cx="35" cy="42.6" r="1.4" fill="#FFFFFF" />
      <circle cx="52" cy="44" r="4" fill="#1E293B" />
      <circle cx="51" cy="42.6" r="1.4" fill="#FFFFFF" />
      <path d="M40 51 Q44 54.5 48 51" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function CrabCharacter({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 92 76" className={className} aria-hidden="true">
      <path d="M22 46 Q10 52 10 62" fill="none" stroke="#C2410C" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M26 52 Q18 60 20 68" fill="none" stroke="#C2410C" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M70 46 Q82 52 82 62" fill="none" stroke="#C2410C" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M66 52 Q74 60 72 68" fill="none" stroke="#C2410C" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M24 34 Q14 26 16 18" fill="none" stroke="#EA580C" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M68 34 Q78 26 76 18" fill="none" stroke="#EA580C" strokeWidth="4.2" strokeLinecap="round" />
      <path
        d="M16 20 C7 19, 6 6, 17 8 C15 13, 18 14, 21 9 C28 14, 25 22, 16 20 Z"
        fill="#FB7185"
        stroke="#C2410C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M76 20 C85 19, 86 6, 75 8 C77 13, 74 14, 71 9 C64 14, 67 22, 76 20 Z"
        fill="#FB7185"
        stroke="#C2410C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M36 26 L34 17" stroke="#C2410C" strokeWidth="3" strokeLinecap="round" />
      <path d="M56 26 L58 17" stroke="#C2410C" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="46" cy="41" rx="26" ry="18" fill="#F97316" stroke="#C2410C" strokeWidth="2.6" />
      <path d="M30 33 Q46 25 62 33" fill="none" stroke="#FFEDD5" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <circle cx="34" cy="17" r="4" fill="#1E293B" />
      <circle cx="33" cy="15.7" r="1.3" fill="#FFFFFF" />
      <circle cx="58" cy="17" r="4" fill="#1E293B" />
      <circle cx="57" cy="15.7" r="1.3" fill="#FFFFFF" />
      <ellipse cx="32" cy="44" rx="4" ry="2.2" fill="#FECDD3" opacity="0.7" />
      <ellipse cx="60" cy="44" rx="4" ry="2.2" fill="#FECDD3" opacity="0.7" />
      <path d="M40 45 Q46 49.5 52 45" fill="none" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 갑각류 (게 + 새우 통일 캐릭터)
 */
export function CrustaceanCharacter({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 76" className={className} aria-hidden="true">
      {/* Mini Shrimp perched on the top-right */}
      <g transform="translate(46, 2) scale(0.56)">
        <path d="M22 36 Q6 20 17 8" fill="none" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
        <path d="M70 46 L86 35 Q83 48 87 56 L72 54 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="2.6" strokeLinejoin="round" />
        <path
          d="M22 42 C26 22, 56 18, 72 42 C76 50, 70 57, 62 54 C50 48, 42 48, 32 52 C22 56, 20 48, 22 42 Z"
          fill="#FDBA74"
          stroke="#C2410C"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="31" cy="37" r="4" fill="#1E293B" />
      </g>

      {/* Main happy Crab shifted slightly left-down */}
      <g transform="translate(2, 12) scale(0.84)">
        <path d="M20 46 Q8 52 8 62" fill="none" stroke="#C2410C" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M68 46 Q80 52 80 62" fill="none" stroke="#C2410C" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M22 34 Q12 26 14 18" fill="none" stroke="#EA580C" strokeWidth="4.4" strokeLinecap="round" />
        <path d="M66 34 Q76 26 74 18" fill="none" stroke="#EA580C" strokeWidth="4.4" strokeLinecap="round" />
        <path
          d="M14 20 C5 19, 4 6, 15 8 C13 13, 16 14, 19 9 C26 14, 23 22, 14 20 Z"
          fill="#FB7185"
          stroke="#C2410C"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M74 20 C83 19, 84 6, 73 8 C75 13, 72 14, 69 9 C62 14, 65 22, 74 20 Z"
          fill="#FB7185"
          stroke="#C2410C"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <ellipse cx="44" cy="41" rx="25" ry="18" fill="#F97316" stroke="#C2410C" strokeWidth="2.8" />
        <path d="M29 33 Q44 25 59 33" fill="none" stroke="#FFEDD5" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
        <circle cx="33" cy="39" r="3.8" fill="#1E293B" />
        <circle cx="31.8" cy="37.6" r="1.2" fill="#FFFFFF" />
        <circle cx="55" cy="39" r="3.8" fill="#1E293B" />
        <circle cx="53.8" cy="37.6" r="1.2" fill="#FFFFFF" />
        <path d="M39 45 Q44 49 49 45" fill="none" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * 전복 캐릭터
 */
export function AbaloneCharacter({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 72" className={className} aria-hidden="true">
      {/* Iridescent dark olive outer shell */}
      <ellipse
        cx="44"
        cy="38"
        rx="32"
        ry="24"
        transform="rotate(-10 44 38)"
        fill="#334155"
        stroke="#0F172A"
        strokeWidth="2.6"
      />
      {/* Shimmering inner mother-of-pearl rim */}
      <ellipse
        cx="44"
        cy="38"
        rx="26"
        ry="18.5"
        transform="rotate(-10 44 38)"
        fill="#5EEAD4"
        opacity="0.72"
      />
      {/* Tender cream abalone meat */}
      <ellipse
        cx="44"
        cy="39"
        rx="19.5"
        ry="13.5"
        transform="rotate(-10 44 39)"
        fill="#FEF3C7"
        stroke="#D97706"
        strokeWidth="1.8"
      />
      {/* Tiny signature abalone breathing holes */}
      <circle cx="29" cy="24" r="2.2" fill="#0F172A" />
      <circle cx="37" cy="20" r="2.2" fill="#0F172A" />
      <circle cx="46" cy="18.5" r="2.1" fill="#0F172A" />
      {/* Cute eyes & smile */}
      <circle cx="38" cy="38" r="3" fill="#1E293B" />
      <circle cx="37" cy="36.8" r="1" fill="#FFFFFF" />
      <circle cx="51" cy="36" r="3" fill="#1E293B" />
      <circle cx="50" cy="34.8" r="1" fill="#FFFFFF" />
      <path d="M41 43 Q45 46.5 49 42.5" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 문어 캐릭터
 */
export function OctopusCharacter({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 92 84" className={className} aria-hidden="true">
      {/* Curly legs */}
      <path d="M26 52 Q12 58 16 70 Q20 74 24 68" fill="none" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
      <path d="M36 56 Q28 70 36 74" fill="none" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
      <path d="M56 56 Q64 70 56 74" fill="none" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
      <path d="M66 52 Q80 58 76 70 Q72 74 68 68" fill="none" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
      {/* Round head */}
      <path
        d="M22 44 C20 18, 72 18, 70 44 C69 55, 58 60, 46 60 C34 60, 23 55, 22 44 Z"
        fill="#F87171"
        stroke="#B91C1C"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Head shine */}
      <ellipse cx="36" cy="27" rx="8" ry="4" transform="rotate(-18 36 27)" fill="#FEE2E2" opacity="0.7" />
      {/* Cute eyes */}
      <circle cx="37" cy="41" r="4" fill="#1E293B" />
      <circle cx="35.8" cy="39.6" r="1.4" fill="#FFFFFF" />
      <circle cx="55" cy="41" r="4" fill="#1E293B" />
      <circle cx="53.8" cy="39.6" r="1.4" fill="#FFFFFF" />
      {/* Blush */}
      <ellipse cx="30" cy="48" rx="4" ry="2.2" fill="#FECACA" />
      <ellipse cx="62" cy="48" rx="4" ry="2.2" fill="#FECACA" />
      {/* Happy O-smile */}
      <path d="M42 49 Q46 53.5 50 49" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 해조류 (미역/다시마 캐릭터)
 */
export function SeaweedCharacter({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 82" className={className} aria-hidden="true">
      {/* Left frond */}
      <path
        d="M26 70 Q14 54 24 40 Q32 28 22 14 Q36 22 36 42 Q36 58 26 70 Z"
        fill="#34D399"
        stroke="#047857"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Right frond */}
      <path
        d="M58 70 Q70 54 60 40 Q52 28 62 14 Q48 22 48 42 Q48 58 58 70 Z"
        fill="#34D399"
        stroke="#047857"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Center main smiling leaf */}
      <path
        d="M42 72 Q26 56 34 38 Q42 20 42 10 Q42 20 50 38 Q58 56 42 72 Z"
        fill="#10B981"
        stroke="#047857"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Highlight vein */}
      <path d="M42 64 L42 20" stroke="#A7F3D0" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
      {/* Tiny water bubble */}
      <circle cx="65" cy="24" r="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
      {/* Cute eyes & smile */}
      <circle cx="37" cy="46" r="2.7" fill="#0F172A" />
      <circle cx="47" cy="46" r="2.7" fill="#0F172A" />
      <path d="M39 52 Q42 55 45 52" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 회/횟감 캐릭터
 */
export function SashimiCharacter({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 72" className={className} aria-hidden="true">
      {/* Chilled ceramic plate */}
      <ellipse cx="44" cy="46" rx="34" ry="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.4" />
      {/* Green shiso leaf */}
      <path d="M24 38 Q30 16 48 28 Q38 42 24 38 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
      {/* Pink sashimi slice */}
      <path
        d="M26 44 Q42 24 62 34 Q68 42 54 48 Q38 52 26 44 Z"
        fill="#FDA4AF"
        stroke="#BE123C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Ivory flounder slice */}
      <path
        d="M20 48 Q38 34 56 42 Q60 49 46 54 Q30 56 20 48 Z"
        fill="#FFF1F2"
        stroke="#FB7185"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Marbling stripes */}
      <path d="M38 36 L44 43" stroke="#FFE4E6" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M47 35 L53 41" stroke="#FFE4E6" strokeWidth="2.2" strokeLinecap="round" />
      {/* Tiny lemon wedge */}
      <path d="M58 46 Q68 38 72 48 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
