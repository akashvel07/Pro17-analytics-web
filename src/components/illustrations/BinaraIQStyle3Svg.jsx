import React from 'react';
import { createIso, IsoBox, CalloutPill } from './isoPrimitives';
import './BinaraIQStyle3Svg.css';

const iso = createIso(200, 148);
const NAVY_STROKE = '#1B2E66';

function pts(coords) {
  return coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
}

export default function BinaraIQStyle3Svg({ className = '' }) {
  // 3-bay x 2-tier technical storage rack in background (u: -44..88, v: -64..-26)
  // Bay 2 lower slot (u: 4..38) is highlighted with the 3D dashed wireframe target volume!
  const bays = [
    { u0: -40, u1: -8, tier: 0, stocked: true },
    { u0: -40, u1: -8, tier: 1, stocked: true },
    { u0: 4, u1: 36, tier: 0, stocked: false }, // Target Bay B-04 wireframe!
    { u0: 4, u1: 36, tier: 1, stocked: true },
    { u0: 48, u1: 80, tier: 0, stocked: true },
    { u0: 48, u1: 80, tier: 1, stocked: true }
  ];

  const gateHead = iso(-16, 22, 42);
  const scanTarget = iso(-16, 36, 15);

  return (
    <div className={`binaraiq-s3-stage ${className}`.trim()}>
      <svg
        className="binaraiq-s3-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="binaraiq-s3-title binaraiq-s3-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="binaraiq-s3-title">BinaraIQ Style 3 — Technical Isometric Warehouse Schematic</title>
        <desc id="binaraiq-s3-desc">
          Full-bleed diagonal warehouse aisle with thin-stroke storage rack bays, conical UHF scan beam, dashed wireframe target volume, and pointer callout pills.
        </desc>

        <defs>
          <linearGradient id="binaraiq-s3-aisle" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F7FC" />
            <stop offset="100%" stopColor="#E6ECF8" />
          </linearGradient>
          <linearGradient id="binaraiq-s3-cone" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A21D21" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#243D88" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#243D88" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* LAYER 1: FULL-BLEED DIAGONAL WAREHOUSE FLOOR */}
        <g id="binaraiq-s3-floor">
          {/* Diagonal aisle stripe */}
          <polygon
            points={pts([[-180, 12, 0], [180, 12, 0], [180, 62, 0], [-180, 62, 0]])}
            fill="url(#binaraiq-s3-aisle)"
          />
          <line x1={iso(-180, 12, 0)[0]} y1={iso(-180, 12, 0)[1]} x2={iso(180, 12, 0)[0]} y2={iso(180, 12, 0)[1]} stroke="#C7D3EA" strokeWidth="1" />
          <line x1={iso(-180, 62, 0)[0]} y1={iso(-180, 62, 0)[1]} x2={iso(180, 62, 0)[0]} y2={iso(180, 62, 0)[1]} stroke="#C7D3EA" strokeWidth="1" />
          {/* Dashed center transit guide */}
          <line x1={iso(-130, 36, 0)[0]} y1={iso(-130, 36, 0)[1]} x2={iso(120, 36, 0)[0]} y2={iso(120, 36, 0)[1]} stroke="#94A7D1" strokeWidth="1.2" strokeDasharray="5 4" />
        </g>

        {/* LAYER 2: 3-BAY TECHNICAL STORAGE RACK + DASHED WIREFRAME TARGET */}
        <g id="binaraiq-s3-rack">
          {/* Back frame uprights */}
          {[-44, 0, 44, 86].map((u) => (
            <IsoBox key={`s3bu-${u}`} iso={iso} u0={u} u1={u + 3} v0={-62} v1={-59} h0={0} h1={64} topFill="#3A56AB" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.7} />
          ))}

          {/* Shelf decks */}
          <IsoBox iso={iso} u0={-44} u1={89} v0={-62} v1={-26} h0={2} h1={4.5} topFill="#DCE4F5" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.75} />
          <IsoBox iso={iso} u0={-44} u1={89} v0={-62} v1={-26} h0={30} h1={32.5} topFill="#DCE4F5" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.75} />

          {/* Stocked boxes + dashed wireframe Bay B-04 */}
          {bays.map((b, idx) => {
            const hBase = b.tier === 0 ? 4.5 : 32.5;
            if (!b.stocked) {
              return (
                <g key={`s3bay-${idx}`} className="binaraiq-s3-wireframe">
                  <polygon
                    points={pts([[b.u0, -56, hBase], [b.u1, -56, hBase], [b.u1, -30, hBase], [b.u0, -30, hBase]])}
                    fill="rgba(36, 61, 136, 0.14)"
                  />
                  {/* Isometric dashed wireframe cube */}
                  <g fill="none" stroke="#243D88" strokeWidth="1.35" strokeDasharray="3.5 2.5">
                    <polygon points={pts([[b.u0, -56, hBase + 22], [b.u1, -56, hBase + 22], [b.u1, -30, hBase + 22], [b.u0, -30, hBase + 22]])} />
                    <polygon points={pts([[b.u0, -30, hBase], [b.u1, -30, hBase], [b.u1, -30, hBase + 22], [b.u0, -30, hBase + 22]])} />
                    <polygon points={pts([[b.u1, -56, hBase], [b.u1, -30, hBase], [b.u1, -30, hBase + 22], [b.u1, -56, hBase + 22]])} />
                  </g>
                </g>
              );
            }
            return (
              <g key={`s3bay-${idx}`}>
                <IsoBox iso={iso} u0={b.u0} u1={b.u1} v0={-56} v1={-30} h0={hBase} h1={hBase + 3} topFill="#E1E7F4" leftFill="#B8C7E2" rightFill="#96ABD4" stroke={NAVY_STROKE} strokeWidth={0.65} />
                <IsoBox iso={iso} u0={b.u0 + 2} u1={b.u1 - 2} v0={-54} v1={-32} h0={hBase + 3} h1={hBase + 22} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#D2DDF2" stroke={NAVY_STROKE} strokeWidth={0.8} />
              </g>
            );
          })}

          {/* Front uprights + Bay ID plates */}
          {[-44, 0, 44, 86].map((u) => (
            <IsoBox key={`s3fu-${u}`} iso={iso} u0={u} u1={u + 3} v0={-29} v1={-26} h0={0} h1={64} topFill="#3A56AB" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.7} />
          ))}
          <IsoBox iso={iso} u0={-44} u1={89} v0={-29} v1={-26} h0={61} h1={63.5} topFill="#243D88" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.7} />

          {/* Crisp Bay Label Plate under B-04 */}
          <polygon points={pts([[8, -25.8, 1], [32, -25.8, 1], [32, -25.8, 5.5], [8, -25.8, 5.5]])} fill="#FFFFFF" stroke={NAVY_STROKE} strokeWidth="0.7" />
        </g>

        {/* LAYER 3: FIXED UHF CHECKPOINT SCANNER (BACK POST) */}
        <g id="binaraiq-s3-scanner-back">
          <IsoBox iso={iso} u0={-20} u1={-12} v0={14} v1={22} h0={0} h1={44} topFill="#243D88" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.9} />
          <IsoBox iso={iso} u0={-22} u1={-10} v0={18} v1={28} h0={38} h1={48} topFill="#FFFFFF" leftFill="#E6ECF8" rightFill="#C2CFE8" stroke={NAVY_STROKE} strokeWidth={0.95} />
          <circle cx={gateHead[0]} cy={gateHead[1]} r="2.2" fill="#243D88" />
          <circle className="binaraiq-s3-dot-scan" cx={gateHead[0]} cy={gateHead[1]} r="2.5" fill="#A21D21" />
        </g>

        {/* LAYER 4: MOVING TAGGED ASSET PALLET */}
        <g id="binaraiq-s3-moving-asset" className="binaraiq-s3-asset">
          {/* Dashed floor footprint */}
          <polygon points={pts([[-104, 24, 0.2], [-76, 24, 0.2], [-76, 50, 0.2], [-104, 50, 0.2]])} fill="none" stroke="#94A7D1" strokeWidth="1" strokeDasharray="3 2.5" />
          {/* Pallet */}
          <IsoBox iso={iso} u0={-101} u1={-79} v0={26} v1={48} h0={0.5} h1={4} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" stroke={NAVY_STROKE} strokeWidth={0.8} />
          {/* Cargo box */}
          <IsoBox iso={iso} u0={-99} u1={-81} v0={28} v1={46} h0={4} h1={22} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#CFD9EE" stroke={NAVY_STROKE} strokeWidth={0.95} />
          {/* Asset tag plaque on visible face */}
          <polygon points={pts([[-92, 46.2, 10], [-83, 46.2, 10], [-83, 46.2, 17], [-92, 46.2, 17]])} fill="#FFFFFF" stroke="#A21D21" strokeWidth="0.9" />
          <circle cx={iso(-87.5, 46.3, 13.5)[0]} cy={iso(-87.5, 46.3, 13.5)[1]} r="1.8" fill="#A21D21" />
        </g>

        {/* LAYER 5: CONICAL SCAN FAN & DESTINATION PAD */}
        <g id="binaraiq-s3-signals">
          {/* Conical Scan Fan from UHF Head onto tag */}
          <polygon
            className="binaraiq-s3-fan"
            points={`${gateHead[0]},${gateHead[1]} ${scanTarget[0] - 14},${scanTarget[1] + 5} ${scanTarget[0] + 12},${scanTarget[1] + 15}`}
            fill="url(#binaraiq-s3-cone)"
          />

          {/* Destination floor pad Bay B-04 */}
          <polygon
            points={pts([[46, 24, 0.3], [74, 24, 0.3], [74, 50, 0.3], [46, 50, 0.3]])}
            fill="rgba(36, 61, 136, 0.1)"
            stroke="#243D88"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
        </g>

        {/* LAYER 6: SIGNATURE POINTER CALLOUT PILLS */}
        <g id="binaraiq-s3-callouts">
          {/* Callout 1: UHF Reader */}
          <CalloutPill
            x={34}
            y={72}
            width={106}
            pointerX={gateHead[0] - 8}
            pointerY={gateHead[1] + 2}
            dotColor="#243D88"
            label="UHF Reader"
          />
          <circle className="binaraiq-s3-dot-scan" cx="46" cy="83" r="4.5" fill="#A21D21" />

          {/* Callout 2: Reading -> Bay B-04 Verified (positioned cleanly above rack target bay) */}
          <CalloutPill
            className="binaraiq-s3-pill-pending"
            x={196}
            y={74}
            width={118}
            pointerX={iso(20, -26, 20)[0]}
            pointerY={iso(20, -26, 20)[1]}
            dotColor="#A21D21"
            label="Reading asset ID"
          />
          <CalloutPill
            className="binaraiq-s3-pill-ok"
            x={192}
            y={74}
            width={126}
            pointerX={iso(20, -26, 20)[0]}
            pointerY={iso(20, -26, 20)[1]}
            dotColor="#243D88"
            label="Bay B-04 verified"
          />
        </g>
      </svg>
    </div>
  );
}
