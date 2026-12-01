import React from 'react';
import { createIso, IsoBox, LeaderCallout } from './isoPrimitives';
import './BinaraIQStyle4Svg.css';

// Orient conveyor along -v (bottom-left -> center-top-right) just like the reference's crisp isometric flow!
const iso = createIso(168, 166);
const INK = '#2D282A';

function pts(coords) {
  return coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
}

export default function BinaraIQStyle4Svg({ className = '' }) {
  // Background Smart Storage Cabinet at v: -76..-40, u: -18..30, h: 0..66
  // Pull-out indexed drawer tray at u: 30..74, v: -72..-40, h: 6..24
  // Foreground UHF Checkpoint Unit at u: -14..32, v: -20..24, h: 0..48
  // Conveyor track feeding from bottom-left (v: 24..96, u: -2..20) into UHF Unit

  const ventsTop = [-8, -3, 2, 7, 12, 17, 22];
  const drawerSlots = [-66, -61, -56, -51, -46];

  return (
    <div className={`binaraiq-s4-stage ${className}`.trim()}>
      <svg
        className="binaraiq-s4-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="binaraiq-s4-title binaraiq-s4-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="binaraiq-s4-title">BinaraIQ Style 4 — Industrial Blueprint Asset Line-Art</title>
        <desc id="binaraiq-s4-desc">
          Monochrome isometric industrial blueprint showing tagged containers moving along a roller track into a UHF reader unit, illuminating the verified Bay B-04 storage record slot with right-aligned engineering spec callouts.
        </desc>

        {/* LAYER 1: INDEXED STORAGE BAY CABINET & PULL-OUT TRAY (BACK) */}
        <g id="binaraiq-s4-storage">
          {/* Cabinet shadow */}
          <polygon points={pts([[-18, -76, -1], [32, -76, -1], [32, -38, -1], [-18, -38, -1]])} fill="#E2E6EF" />
          {/* Main Cabinet Body */}
          <IsoBox iso={iso} u0={-16} u1={30} v0={-76} v1={-40} h0={0} h1={64} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.15} />

          {/* Top louver vents & rivets */}
          <g stroke={INK} strokeWidth="0.75" strokeLinecap="round">
            {ventsTop.map((u) => (
              <line key={`b4vt-${u}`} x1={iso(u, -66, 64)[0]} y1={iso(u, -66, 64)[1]} x2={iso(u, -50, 64)[0]} y2={iso(u, -50, 64)[1]} />
            ))}
            <circle cx={iso(-10, -70, 64)[0]} cy={iso(-10, -70, 64)[1]} r="1.3" fill="none" />
            <circle cx={iso(24, -46, 64)[0]} cy={iso(24, -46, 64)[1]} r="1.3" fill="none" />
          </g>

          {/* Upper drawer front detail */}
          <polygon points={pts([[30.2, -72, 36], [30.2, -44, 36], [30.2, -44, 58], [30.2, -72, 58]])} fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
          <IsoBox iso={iso} u0={30} u1={33} v0={-62} v1={-54} h0={44} h1={48} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#DDE2EC" stroke={INK} strokeWidth={0.85} />

          {/* Open Pull-Out Asset Tray */}
          <IsoBox iso={iso} u0={30} u1={72} v0={-74} v1={-40} h0={8} h1={24} topFill="#F3F5F9" leftFill="#F7F8FC" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.1} />
          {/* Tray Inner Cavity */}
          <polygon points={pts([[33, -70, 24], [68, -70, 24], [68, -44, 24], [33, -44, 24]])} fill="#E8ECF4" stroke={INK} strokeWidth="0.85" />

          {/* Stacked Indexed Asset Record Plates inside Drawer */}
          {drawerSlots.map((vPos) => (
            <polygon
              key={`slot-${vPos}`}
              points={pts([[36, vPos, 24], [65, vPos, 24], [65, vPos, 40], [36, vPos, 40]])}
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="0.85"
            />
          ))}

          {/* Active Highlighted Slot (BAY B-04) in Brand Blue */}
          <g className="binaraiq-s4-bay-active">
            <polygon
              points={pts([[36, -41.5, 24], [65, -41.5, 24], [65, -41.5, 42], [58, -41.5, 42], [55, -41.5, 45], [36, -41.5, 45]])}
              fill="rgba(36, 61, 136, 0.16)"
              stroke="#243D88"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
          </g>

          {/* Drawer handle */}
          <IsoBox iso={iso} u0={72} u1={75} v0={-61} v1={-53} h0={14} h1={18} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#DDE2EC" stroke={INK} strokeWidth={0.85} />
        </g>

        {/* LAYER 2: CONVEYOR TRACK & MOVING TAGGED CONTAINER */}
        <g id="binaraiq-s4-conveyor">
          <IsoBox iso={iso} u0={-4} u1={20} v0={22} v1={98} h0={3} h1={8} topFill="#F5F7FA" leftFill="#ECEFF5" rightFill="#DFE4EE" stroke={INK} strokeWidth={1.1} />
          {/* Conveyor rollers */}
          <g stroke={INK} strokeWidth="0.7" opacity="0.65">
            {[32, 42, 52, 62, 72, 82, 92].map((vPos) => (
              <line key={`rol-${vPos}`} x1={iso(-1, vPos, 8.2)[0]} y1={iso(-1, vPos, 8.2)[1]} x2={iso(17, vPos, 8.2)[0]} y2={iso(17, vPos, 8.2)[1]} />
            ))}
          </g>

          {/* Moving Tagged Asset Container */}
          <g className="binaraiq-s4-asset">
            <IsoBox iso={iso} u0={0} u1={16} v0={72} v1={88} h0={8.2} h1={24} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.05} />
            {/* Fine crate strap & tag mark */}
            <line x1={iso(8, 72, 24)[0]} y1={iso(8, 72, 24)[1]} x2={iso(8, 88, 24)[0]} y2={iso(8, 88, 24)[1]} stroke={INK} strokeWidth="0.85" />
            <polygon points={pts([[16.1, 76, 13], [16.1, 83, 13], [16.1, 83, 19], [16.1, 76, 19]])} fill="#FFFFFF" stroke={INK} strokeWidth="0.75" />
            <circle cx={iso(16.2, 79.5, 16)[0]} cy={iso(16.2, 79.5, 16)[1]} r="1.5" fill="#A21D21" />
          </g>
        </g>

        {/* LAYER 3: FOREGROUND UHF READER STATION */}
        <g id="binaraiq-s4-uhf-station">
          <polygon points={pts([[-16, -22, -1], [34, -22, -1], [34, 26, -1], [-16, 26, -1]])} fill="#E2E6EF" />
          <IsoBox iso={iso} u0={-14} u1={32} v0={-20} v1={24} h0={0} h1={46} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.15} />

          {/* Conveyor portal mouth on front-left face */}
          <polygon points={pts([[-2, 24.2, 8], [18, 24.2, 8], [18, 24.2, 27], [-2, 24.2, 27]])} fill="#2D282A" stroke={INK} strokeWidth="0.9" />

          {/* Top mechanical louvers + circular RF emitter ring */}
          <g stroke={INK} strokeWidth="0.75" strokeLinecap="round">
            {[-8, -3, 2, 7, 12].map((u) => (
              <line key={`uhf-vt-${u}`} x1={iso(u, -14, 46)[0]} y1={iso(u, -14, 46)[1]} x2={iso(u, 4, 46)[0]} y2={iso(u, 4, 46)[1]} />
            ))}
          </g>
          {/* Circular RF coil aperture */}
          <ellipse cx={iso(12, 10, 46.2)[0]} cy={iso(12, 10, 46.2)[1]} rx="9" ry="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
          <ellipse cx={iso(12, 10, 46.2)[0]} cy={iso(12, 10, 46.2)[1]} rx="4" ry="2" fill="none" stroke="#243D88" strokeWidth="0.9" />
          <ellipse className="binaraiq-s4-scan-active" cx={iso(12, 10, 46.2)[0]} cy={iso(12, 10, 46.2)[1]} rx="4.5" ry="2.2" fill="rgba(162, 29, 33, 0.3)" stroke="#A21D21" strokeWidth="1" />

          {/* Front-right LCD Screen & Dial Details */}
          <polygon points={pts([[32.2, -12, 22], [32.2, 4, 22], [32.2, 4, 34], [32.2, -12, 34]])} fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
          <text
            x={iso(32.3, -4, 25.5)[0]}
            y={iso(32.3, -4, 25.5)[1]}
            textAnchor="middle"
            fill={INK}
            fontSize="6.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            transform="skewY(-26.565)"
            style={{ transformOrigin: `${iso(32.3, -4, 25.5)[0]}px ${iso(32.3, -4, 25.5)[1]}px` }}
          >
            UHF
          </text>
          {/* Micro indicator circles */}
          <circle cx={iso(32.2, 10, 32)[0]} cy={iso(32.2, 10, 32)[1]} r="1.8" fill="#FFFFFF" stroke={INK} strokeWidth="0.8" />
          <circle cx={iso(32.2, 15, 34.5)[0]} cy={iso(32.2, 15, 34.5)[1]} r="1.8" fill="#FFFFFF" stroke={INK} strokeWidth="0.8" />
          <circle className="binaraiq-s4-scan-active" cx={iso(32.2, 15, 34.5)[0]} cy={iso(32.2, 15, 34.5)[1]} r="1.8" fill="#A21D21" />
        </g>

        {/* LAYER 4: RIGHT-ALIGNED ENGINEERING SPEC LEADERS */}
        <g id="binaraiq-s4-leaders">
          <LeaderCallout anchorX={iso(30, -40, 64)[0]} anchorY={iso(30, -40, 64)[1]} labelX={344} label="STORAGE" />
          <LeaderCallout
            className="binaraiq-s4-bay-active"
            anchorX={iso(56, -41.5, 42)[0]}
            anchorY={iso(56, -41.5, 42)[1]}
            labelX={344}
            label="BAY B-04"
            color="#243D88"
          />
          <LeaderCallout anchorX={iso(32, 18, 36)[0]} anchorY={iso(32, 18, 36)[1]} labelX={344} label="UHF GATE" />
        </g>
      </svg>
    </div>
  );
}
