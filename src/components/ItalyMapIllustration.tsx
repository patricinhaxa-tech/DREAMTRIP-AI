/**
 * Refined minimalist cartographic illustration of Italy in warm ivory,
 * soft coastal parchment blue, and muted antique gold with a destination
 * marker positioned on the Amalfi Coast.
 */
export function ItalyMapIllustration({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[14px] bg-[#DCE5EB] ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 180 200"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <radialGradient id="italySea" cx="55%" cy="48%" r="65%">
            <stop offset="0%" stopColor="#E6EDF1" />
            <stop offset="100%" stopColor="#CFDCE5" />
          </radialGradient>
        </defs>
        <rect width="180" height="200" fill="url(#italySea)" />

        {/* Subtle nautical latitude/longitude hairlines */}
        <line x1="0" y1="68" x2="180" y2="68" stroke="#BACAD4" strokeWidth="0.5" strokeDasharray="2 3" />
        <line x1="0" y1="132" x2="180" y2="132" stroke="#BACAD4" strokeWidth="0.5" strokeDasharray="2 3" />
        <line x1="90" y1="0" x2="90" y2="200" stroke="#BACAD4" strokeWidth="0.5" strokeDasharray="2 3" />

        {/* Surrounding subtle landmass context (North Alps / Adriatic coast) */}
        <path
          d="M0 0 H125 C120 14 114 26 105 32 C98 20 82 14 68 18 C52 22 40 38 28 32 C16 26 8 34 0 38 Z"
          fill="#E7DFD2"
        />
        <path
          d="M150 28 C156 42 164 56 172 68 L180 76 V20 H152 Z"
          fill="#E7DFD2"
          fillOpacity="0.65"
        />

        {/* Sardinia */}
        <path
          d="M36 112 C42 108 49 112 50 120 C51 128 50 138 44 143 C38 147 31 143 30 134 C29 125 30 116 36 112 Z"
          fill="#F0E9DD"
          stroke="#C8BFA9"
          strokeWidth="0.8"
        />

        {/* Sicily */}
        <path
          d="M84 166 C94 161 107 159 118 162 C119 167 115 176 110 183 C101 180 90 176 81 173 Z"
          fill="#F0E9DD"
          stroke="#C8BFA9"
          strokeWidth="0.8"
        />

        {/* Italian Peninsula */}
        <path
          d="M42 26
             C56 20 75 18 92 22
             C102 25 106 34 103 44
             C96 52 98 62 108 72
             C118 82 124 94 134 102
             C144 110 156 116 154 123
             C149 128 140 120 132 124
             C126 128 130 138 126 146
             C122 154 117 160 112 156
             C110 148 112 138 106 131
             C98 123 94 117 89 109
             C81 101 72 91 65 81
             C58 72 55 61 48 54
             C40 48 34 45 30 40
             C29 33 35 29 42 26 Z"
          fill="#F5EFE4"
          stroke="#C4B9A3"
          strokeWidth="1"
        />

        {/* Subtle topographic ridge shade inside peninsula */}
        <path
          d="M66 44 C78 56 88 74 102 92 C112 104 120 118 118 134"
          stroke="#DFD5C2"
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />

        {/* Dashed subtle coastal arc near Naples / Amalfi */}
        <path
          d="M84 106 C90 114 96 120 100 128"
          stroke="#B9975B"
          strokeWidth="1"
          strokeDasharray="2 2"
        />

        {/* Delicate north compass cross */}
        <g transform="translate(152 28)" opacity="0.55">
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#5E6873" strokeWidth="0.7" />
          <line x1="-6" y1="0" x2="6" y2="0" stroke="#5E6873" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="1.5" fill="#B9975B" />
        </g>

        {/* Amalfi Coast marker halo & navy pin */}
        <circle cx="101" cy="116" r="11" fill="#FFFFFF" fillOpacity="0.92" />
        <circle cx="101" cy="116" r="11" stroke="#DFD6C7" strokeWidth="1" />
        <circle cx="101" cy="116" r="5" fill="#0E1B2C" />
        <circle cx="101" cy="116" r="1.8" fill="#F4EFE7" />
      </svg>
    </div>
  );
}
