interface BlueprintPlateProps {
  variant?: 'elevation' | 'section' | 'framing';
  label?: string;
  className?: string;
}

/**
 * Architectural engineering blueprint plate styled directly in the Sisha Kalam
 * logo palette (Prussian navy #06325B ground, cobalt accents, crisp white drafting lines).
 */
export function BlueprintPlate({
  variant = 'elevation',
  label,
  className = '',
}: BlueprintPlateProps) {
  const defaultLabels: Record<NonNullable<BlueprintPlateProps['variant']>, string> = {
    elevation: 'SHT. S-102 · PRINCIPAL STRUCTURAL ELEVATION · NBC 105:2020',
    section: 'SHT. S-204 · STEPPED FOOTING & CANTILEVER SECTION · SCALE 1:50',
    framing: 'SHT. S-301 · SEISMIC MOMENT FRAME & GRID AXES · DWG REV. 02',
  };

  return (
    <div
      className={`relative w-full h-full bg-[#06325b] overflow-hidden select-none flex flex-col justify-between ${className}`}
      aria-label={label ?? defaultLabels[variant]}
      role="img"
    >
      {/* Subtle architectural drafting grid */}
      <svg
        viewBox="0 0 800 560"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-sm-${variant}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(123,184,245,0.10)" strokeWidth="0.6" />
          </pattern>
          <pattern id={`grid-lg-${variant}`} width="100" height="100" patternUnits="userSpaceOnUse">
            <rect width="100" height="100" fill={`url(#grid-sm-${variant})`} />
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="rgba(123,184,245,0.22)" strokeWidth="0.9" />
          </pattern>
        </defs>

        <rect width="800" height="560" fill="#06325b" />
        <rect width="800" height="560" fill={`url(#grid-lg-${variant})`} />

        {/* Outer technical border */}
        <rect x="28" y="24" width="744" height="512" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        <rect x="34" y="30" width="732" height="500" fill="none" stroke="rgba(123,184,245,0.25)" strokeWidth="0.6" />

        {variant === 'elevation' && (
          <g stroke="#ffffff" fill="none">
            {/* Grid axis vertical lines */}
            {[130, 260, 390, 520, 650].map((x, idx) => (
              <g key={x}>
                <line
                  x1={x}
                  y1="62"
                  x2={x}
                  y2="466"
                  stroke="rgba(123,184,245,0.45)"
                  strokeWidth="0.8"
                  strokeDasharray="6 6"
                />
                <circle cx={x} cy="56" r="11" stroke="rgba(123,184,245,0.75)" strokeWidth="0.9" />
                <text
                  x={x}
                  y="60"
                  textAnchor="middle"
                  fill="#eaf2fa"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  stroke="none"
                >
                  {['A', 'B', 'C', 'D', 'E'][idx]}
                </text>
              </g>
            ))}

            {/* Datum level lines */}
            {[
              { y: 120, lbl: '+10.65m PARAPET' },
              { y: 205, lbl: '+7.20m LVL 2' },
              { y: 295, lbl: '+3.75m LVL 1' },
              { y: 385, lbl: '+0.45m PLINTH' },
              { y: 425, lbl: '-1.50m FOOTING' },
            ].map(({ y, lbl }) => (
              <g key={y}>
                <line x1="65" y1={y} x2="725" y2={y} stroke="rgba(123,184,245,0.3)" strokeWidth="0.7" strokeDasharray="4 4" />
                <text x="68" y={y - 5} fill="rgba(234,242,250,0.72)" fontSize="9" fontFamily="IBM Plex Mono, monospace" stroke="none">
                  {lbl}
                </text>
              </g>
            ))}

            {/* Foundation grade line & footings */}
            <line x1="95" y1="385" x2="700" y2="385" stroke="#ffffff" strokeWidth="1.6" />
            {[130, 260, 390, 520, 650].map((x) => (
              <g key={`ftg-${x}`}>
                <rect x={x - 28} y="418" width="56" height="14" stroke="#7bb8f5" strokeWidth="1.2" fill="rgba(0,92,169,0.28)" />
                <line x1={x} y1="385" x2={x} y2="418" stroke="#ffffff" strokeWidth="2.2" />
              </g>
            ))}
            <line x1="130" y1="425" x2="650" y2="425" stroke="#7bb8f5" strokeWidth="1.2" />

            {/* Main 3-story RCC frame bays */}
            <rect x="130" y="128" width="390" height="257" stroke="#ffffff" strokeWidth="2" fill="rgba(0,92,169,0.12)" />
            {/* Decoupled external stair core */}
            <rect x="536" y="114" width="114" height="271" stroke="#7bb8f5" strokeWidth="1.8" fill="rgba(123,184,245,0.08)" />
            {/* Seismic expansion joint gap */}
            <line x1="528" y1="112" x2="528" y2="395" stroke="#c89b72" strokeWidth="1.1" strokeDasharray="3 3" />

            {/* Columns */}
            {[130, 260, 390, 520].map((x) => (
              <line key={`col-${x}`} x1={x} y1="128" x2={x} y2="385" stroke="#ffffff" strokeWidth="2.4" />
            ))}
            {/* Floor slabs */}
            <rect x="112" y="120" width="424" height="8" fill="rgba(255,255,255,0.16)" stroke="#ffffff" strokeWidth="1.4" />
            <rect x="122" y="205" width="406" height="8" fill="rgba(255,255,255,0.14)" stroke="#ffffff" strokeWidth="1.2" />
            <rect x="122" y="295" width="406" height="8" fill="rgba(255,255,255,0.14)" stroke="#ffffff" strokeWidth="1.2" />

            {/* Shading fins & classroom windows */}
            {[155, 195, 235, 285, 325, 365, 415, 455, 495].map((x) => (
              <g key={`win-${x}`}>
                <line x1={x} y1="138" x2={x} y2="205" stroke="rgba(234,242,250,0.6)" strokeWidth="1" />
                <line x1={x} y1="223" x2={x} y2="295" stroke="rgba(234,242,250,0.6)" strokeWidth="1" />
                <line x1={x} y1="313" x2={x} y2="385" stroke="rgba(234,242,250,0.6)" strokeWidth="1" />
              </g>
            ))}

            {/* External stair diagonals */}
            <polyline points="546,385 600,340 546,295 600,250 546,205 600,160" stroke="#7bb8f5" strokeWidth="1.3" />
            <line x1="600" y1="340" x2="640" y2="340" stroke="#7bb8f5" strokeWidth="1" />
            <line x1="600" y1="250" x2="640" y2="250" stroke="#7bb8f5" strokeWidth="1" />
            <line x1="600" y1="160" x2="640" y2="160" stroke="#7bb8f5" strokeWidth="1" />

            {/* Dimension chain along top */}
            <line x1="130" y1="90" x2="650" y2="90" stroke="rgba(234,242,250,0.65)" strokeWidth="0.8" />
            {['7.20m', '7.20m', '7.20m', '4.80m'].map((dim, idx) => (
              <g key={`dim-${idx}`}>
                <text
                  x={195 + idx * 130}
                  y="84"
                  textAnchor="middle"
                  fill="#eaf2fa"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                  stroke="none"
                >
                  {dim}
                </text>
              </g>
            ))}
          </g>
        )}

        {variant === 'section' && (
          <g stroke="#ffffff" fill="none">
            {/* Natural hillside slope profile */}
            <path
              d="M 60 395 L 210 395 L 360 330 L 540 265 L 720 220"
              stroke="#c89b72"
              strokeWidth="1.5"
              strokeDasharray="8 4"
            />
            <text x="80" y="384" fill="#c89b72" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" stroke="none">
              EXISTING CONTOUR LINE
            </text>

            {/* Lower rock-anchored plinth & shear wall */}
            <rect x="260" y="290" width="230" height="105" stroke="#ffffff" strokeWidth="1.8" fill="rgba(0,92,169,0.22)" />
            <line x1="280" y1="395" x2="280" y2="455" stroke="#7bb8f5" strokeWidth="2.2" />
            <line x1="470" y1="360" x2="470" y2="430" stroke="#7bb8f5" strokeWidth="2.2" />
            <rect x="242" y="452" width="76" height="14" stroke="#7bb8f5" strokeWidth="1.4" fill="rgba(123,184,245,0.2)" />
            <rect x="432" y="426" width="76" height="14" stroke="#7bb8f5" strokeWidth="1.4" fill="rgba(123,184,245,0.2)" />

            {/* Cantilevered main floor & roof slabs */}
            <rect x="132" y="280" width="490" height="12" stroke="#ffffff" strokeWidth="2" fill="rgba(255,255,255,0.16)" />
            <rect x="150" y="168" width="472" height="12" stroke="#ffffff" strokeWidth="2" fill="rgba(255,255,255,0.16)" />

            {/* Slender back-span columns & glazing */}
            <line x1="260" y1="180" x2="260" y2="280" stroke="#ffffff" strokeWidth="2.4" />
            <line x1="490" y1="180" x2="490" y2="280" stroke="#ffffff" strokeWidth="2.4" />
            <line x1="600" y1="180" x2="600" y2="280" stroke="#ffffff" strokeWidth="2" />
            <line x1="180" y1="180" x2="180" y2="280" stroke="#7bb8f5" strokeWidth="0.9" strokeDasharray="3 3" />

            {/* Moment arrow & cantilever callout */}
            <path d="M 132 252 L 260 252" stroke="#7bb8f5" strokeWidth="1.1" />
            <line x1="132" y1="244" x2="132" y2="260" stroke="#7bb8f5" strokeWidth="1.1" />
            <line x1="260" y1="244" x2="260" y2="260" stroke="#7bb8f5" strokeWidth="1.1" />
            <text x="196" y="244" textAnchor="middle" fill="#eaf2fa" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" stroke="none">
              3.40m CANTILEVER
            </text>

            {/* Rebar hatch cue inside slab */}
            <line x1="144" y1="284" x2="490" y2="284" stroke="#7bb8f5" strokeWidth="1" />
            <circle cx="260" cy="284" r="3" fill="#7bb8f5" stroke="none" />
            <circle cx="490" cy="284" r="3" fill="#7bb8f5" stroke="none" />

            {/* Upper terrace balustrade */}
            <line x1="132" y1="260" x2="260" y2="260" stroke="rgba(255,255,255,0.6)" strokeWidth="0.9" />
            <line x1="132" y1="260" x2="132" y2="280" stroke="rgba(255,255,255,0.6)" strokeWidth="0.9" />

            {/* Retained backfill diagonal hatching */}
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <line
                key={`hb-${n}`}
                x1={492 + n * 22}
                y1={280 + n * 6}
                x2={514 + n * 22}
                y2={258 + n * 6}
                stroke="rgba(123,184,245,0.3)"
                strokeWidth="0.9"
              />
            ))}
            <text x="530" y="346" fill="rgba(234,242,250,0.8)" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" stroke="none">
              RETAINING SHEAR WALL &amp; WEEP DRAIN
            </text>
          </g>
        )}

        {variant === 'framing' && (
          <g stroke="#ffffff" fill="none">
            {/* Structural column grid plan */}
            {[150, 310, 470, 630].map((x, i) => (
              <g key={`vx-${x}`}>
                <line x1={x} y1="88" x2={x} y2="455" stroke="rgba(123,184,245,0.35)" strokeWidth="0.9" strokeDasharray="6 5" />
                <circle cx={x} cy="72" r="11" stroke="#7bb8f5" strokeWidth="1" />
                <text x={x} y="76" textAnchor="middle" fill="#eaf2fa" fontSize="10" fontFamily="IBM Plex Mono, monospace" stroke="none">
                  {['1', '2', '3', '4'][i]}
                </text>
              </g>
            ))}
            {[135, 250, 365].map((y, j) => (
              <g key={`hy-${y}`}>
                <line x1="115" y1={y} x2="670" y2={y} stroke="rgba(123,184,245,0.35)" strokeWidth="0.9" strokeDasharray="6 5" />
                <circle cx="96" cy={y} r="11" stroke="#7bb8f5" strokeWidth="1" />
                <text x="96" y={y + 4} textAnchor="middle" fill="#eaf2fa" fontSize="10" fontFamily="IBM Plex Mono, monospace" stroke="none">
                  {['A', 'B', 'C'][j]}
                </text>
              </g>
            ))}

            {/* Primary tie beams */}
            <rect x="150" y="135" width="480" height="230" stroke="#ffffff" strokeWidth="2.2" fill="rgba(0,92,169,0.14)" />
            <line x1="310" y1="135" x2="310" y2="365" stroke="#ffffff" strokeWidth="1.8" />
            <line x1="470" y1="135" x2="470" y2="365" stroke="#ffffff" strokeWidth="1.8" />
            <line x1="150" y1="250" x2="630" y2="250" stroke="#ffffff" strokeWidth="1.8" />

            {/* Central courtyard / stair void */}
            <rect x="310" y="135" width="160" height="115" fill="rgba(4,34,62,0.75)" stroke="#7bb8f5" strokeWidth="1.2" />
            <line x1="310" y1="135" x2="470" y2="250" stroke="rgba(123,184,245,0.45)" strokeWidth="0.9" strokeDasharray="4 4" />
            <line x1="470" y1="135" x2="310" y2="250" stroke="rgba(123,184,245,0.45)" strokeWidth="0.9" strokeDasharray="4 4" />
            <text x="390" y="196" textAnchor="middle" fill="#7bb8f5" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" stroke="none">
              COURTYARD VOID
            </text>

            {/* Concrete columns + footing dashed squares */}
            {[150, 310, 470, 630].map((x) =>
              [135, 250, 365].map((y) => (
                <g key={`node-${x}-${y}`}>
                  <rect
                    x={x - 24}
                    y={y - 24}
                    width="48"
                    height="48"
                    stroke="rgba(123,184,245,0.4)"
                    strokeWidth="0.9"
                    strokeDasharray="3 3"
                  />
                  <rect x={x - 7} y={y - 7} width="14" height="14" fill="#eaf2fa" stroke="#06325b" strokeWidth="1" />
                </g>
              )),
            )}

            {/* Shear wall highlight at south-west core */}
            <rect x="146" y="250" width="8" height="115" fill="#c89b72" stroke="none" />
            <rect x="626" y="135" width="8" height="115" fill="#c89b72" stroke="none" />
            <text x="390" y="425" textAnchor="middle" fill="rgba(234,242,250,0.8)" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" stroke="none">
              DUAL MOMENT FRAME · SHEAR CORE BALANCED ECCENTRICITY &lt; 0.05L
            </text>
          </g>
        )}

        {/* Title block strip bottom-right */}
        <g>
          <rect x="44" y="486" width="712" height="34" fill="rgba(4,34,62,0.86)" stroke="rgba(123,184,245,0.38)" strokeWidth="0.8" />
          <text
            x="58"
            y="507"
            fill="#eaf2fa"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.06em"
          >
            {label ?? defaultLabels[variant]}
          </text>
          <text
            x="742"
            y="507"
            textAnchor="end"
            fill="#7bb8f5"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.06em"
          >
            SISHA KALAM · BHAKTAPUR
          </text>
        </g>
      </svg>
    </div>
  );
}
