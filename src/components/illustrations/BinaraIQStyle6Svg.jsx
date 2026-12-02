import React from 'react';
import { createIso, IsoBox, CalloutPill } from './isoPrimitives';
import './BinaraIQStyle6Svg.css';

const iso = createIso(196, 178);
const NAVY_BRAND = '#243D88';
const CHARCOAL = '#2D282A';

function pts(coords) {
  return coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
}

function IsoDashedCube({ u0, u1, v0, v1, h0, h1, stroke = '#EAB308', fill = 'rgba(234, 179, 8, 0.08)' }) {
  const fRight = pts([[u1, v0, h0], [u1, v1, h0], [u1, v1, h1], [u1, v0, h1]]);
  const fLeft = pts([[u0, v1, h0], [u1, v1, h0], [u1, v1, h1], [u0, v1, h1]]);
  const fTop = pts([[u0, v0, h1], [u1, v0, h1], [u1, v1, h1], [u0, v1, h1]]);

  return (
    <g>
      <polygon points={fTop} fill={fill} stroke={stroke} strokeWidth="1.2" strokeDasharray="3.2 2.4" />
      <polygon points={fLeft} fill={fill} stroke={stroke} strokeWidth="1.2" strokeDasharray="3.2 2.4" />
      <polygon points={fRight} fill={fill} stroke={stroke} strokeWidth="1.2" strokeDasharray="3.2 2.4" />
    </g>
  );
}

export default function BinaraIQStyle6Svg({ className = '' }) {
  // 3-bay x 2-tier warehouse rack in center-top; Bay B2 L2 (u: -52..-24, h: 38..66) is open target slot
  const stockedCrates = [
    { u0: -84, u1: -62, v0: -72, v1: -52, h0: 6, h1: 28 },
    { u0: -84, u1: -62, v0: -72, v1: -52, h0: 40, h1: 62 },
    { u0: -50, u1: -28, v0: -72, v1: -52, h0: 6, h1: 28 },
    { u0: -16, u1: 6, v0: -72, v1: -52, h0: 6, h1: 28 },
    { u0: -16, u1: 6, v0: -72, v1: -52, h0: 40, h1: 62 }
  ];

  // Camera origin in local forklift coordinates (mast turret) -> crate tag face
  const camHead = iso(-33, 18, 22);
  const tagCenter = iso(-38, -10, 11);
  const bayBadgeAnchor = iso(-38, -62, 54);

  return (
    <div className={`binaraiq-s6-stage ${className}`.trim()}>
      <svg
        className="binaraiq-s6-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="binaraiq-s6-title binaraiq-s6-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="binaraiq-s6-title">BinaraIQ Style 6 — Vision-Verified Asset &amp; Yard Putaway</title>
        <desc id="binaraiq-s6-desc">
          Isometric operational workflow inspired by optical forklift putaway and container tracking: automated carrier scans asset ID with vision cone, lifts cargo to target rack bay A-04 Level 2, and syncs verified status to real-time enterprise ledger.
        </desc>

        <defs>
          <linearGradient id="s6-aisle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F7FC" />
            <stop offset="100%" stopColor="#E9EEF7" />
          </linearGradient>
          <linearGradient id="s6-cone-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EAB308" stopOpacity="0.46" />
            <stop offset="60%" stopColor="#A21D21" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#EAB308" stopOpacity="0.03" />
          </linearGradient>
          <filter id="s6-card-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#243D88" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* LAYER 1: DIAGONAL OPERATIONAL FLOOR & TRANSFER PAD */}
        <g id="s6-floor">
          <polygon
            points={pts([[-64, -95, 0], [-14, -95, 0], [-14, 75, 0], [-64, 75, 0]])}
            fill="url(#s6-aisle-grad)"
          />
          <line
            x1={iso(-64, -95, 0)[0]}
            y1={iso(-64, -95, 0)[1]}
            x2={iso(-64, 75, 0)[0]}
            y2={iso(-64, 75, 0)[1]}
            stroke="#CFD8EA"
            strokeWidth="1"
          />
          <line
            x1={iso(-14, -95, 0)[0]}
            y1={iso(-14, -95, 0)[1]}
            x2={iso(-14, 75, 0)[0]}
            y2={iso(-14, 75, 0)[1]}
            stroke="#CFD8EA"
            strokeWidth="1"
          />
          {/* Subtle floor transfer pad around staged crate */}
          <polygon
            points={pts([[-51, -29, 0], [-25, -29, 0], [-25, -3, 0], [-51, -3, 0]])}
            fill="#FFFFFF"
            fillOpacity="0.65"
            stroke="#CBD5E1"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
        </g>

        {/* LAYER 2: 3-BAY 2-TIER INDUSTRIAL RACKING & CONTAINER STORAGE */}
        <g id="s6-rack-back">
          {/* Back uprights */}
          {[-88, -55, -22, 10].map((uPos) => {
            const bot = iso(uPos, -75, 0);
            const top = iso(uPos, -75, 72);
            return <line key={`rb-${uPos}`} x1={bot[0]} y1={bot[1]} x2={top[0]} y2={top[1]} stroke={NAVY_BRAND} strokeWidth="2.1" strokeLinecap="round" />;
          })}
          {/* Horizontal shelf beams */}
          {[4, 38, 70].map((hLevel) => {
            const b0 = iso(-88, -75, hLevel);
            const b1 = iso(10, -75, hLevel);
            const f0 = iso(-88, -50, hLevel);
            const f1 = iso(10, -50, hLevel);
            return (
              <g key={`beam-${hLevel}`}>
                <line x1={b0[0]} y1={b0[1]} x2={b1[0]} y2={b1[1]} stroke={NAVY_BRAND} strokeWidth="2" />
                <line x1={f0[0]} y1={f0[1]} x2={f1[0]} y2={f1[1]} stroke={NAVY_BRAND} strokeWidth="2.4" />
              </g>
            );
          })}

          {/* Stocked pallets & mini-container units */}
          {stockedCrates.map((c, idx) => (
            <g key={`crate-${idx}`}>
              <IsoBox
                iso={iso}
                u0={c.u0}
                u1={c.u1}
                v0={c.v0}
                v1={c.v1}
                h0={c.h0 - 2.5}
                h1={c.h0}
                topFill="#CBD5E1"
                leftFill="#94A3B8"
                rightFill="#64748B"
                stroke={NAVY_BRAND}
                strokeWidth="0.9"
              />
              <IsoBox
                iso={iso}
                u0={c.u0}
                u1={c.u1}
                v0={c.v0}
                v1={c.v1}
                h0={c.h0}
                h1={c.h1}
                topFill="#F8FAFC"
                leftFill="#E2E8F0"
                rightFill="#CBD5E1"
                stroke={NAVY_BRAND}
                strokeWidth="1.05"
              />
            </g>
          ))}

          {/* Target Bay A-04 Level 2 Dashed Wireframe Bounding Cube */}
          <g className="s6-target-wireframe">
            <IsoDashedCube
              u0={-50}
              u1={-28}
              v0={-72}
              v1={-52}
              h0={40}
              h1={62}
              stroke="#EAB308"
              fill="rgba(234, 179, 8, 0.1)"
            />
          </g>
        </g>

        {/* LAYER 3: STAGED SMART ASSET CRATE (animated lift + bay insertion) */}
        <g className="s6-asset-crate">
          {/* Pallet base */}
          <IsoBox
            iso={iso}
            u0={-48}
            u1={-28}
            v0={-26}
            v1={-6}
            h0={0}
            h1={3.5}
            topFill="#CBD5E1"
            leftFill="#94A3B8"
            rightFill="#64748B"
            stroke={NAVY_BRAND}
            strokeWidth="1"
          />
          {/* Container/pallet unit */}
          <IsoBox
            iso={iso}
            u0={-48}
            u1={-28}
            v0={-26}
            v1={-6}
            h0={3.5}
            h1={22}
            topFill="#FFFFFF"
            leftFill="#EEF2F9"
            rightFill="#DCE3F0"
            stroke={NAVY_BRAND}
            strokeWidth="1.3"
          />
          {/* OCR / UHF Smart Tag plate on +v side facing carrier */}
          <polygon
            points={pts([[-43, -6, 8], [-33, -6, 8], [-33, -6, 15], [-43, -6, 15]])}
            fill="#FEF9C3"
            stroke="#CA8A04"
            strokeWidth="0.95"
          />
          <line
            x1={iso(-41.5, -6, 12.2)[0]}
            y1={iso(-41.5, -6, 12.2)[1]}
            x2={iso(-34.5, -6, 12.2)[0]}
            y2={iso(-34.5, -6, 12.2)[1]}
            stroke={NAVY_BRAND}
            strokeWidth="1.1"
          />
          <line
            x1={iso(-41.5, -6, 10)[0]}
            y1={iso(-41.5, -6, 10)[1]}
            x2={iso(-36, -6, 10)[0]}
            y2={iso(-36, -6, 10)[1]}
            stroke="#A21D21"
            strokeWidth="1.1"
          />
        </g>

        {/* Rack Front Uprights (in front of inserted crate!) */}
        <g id="s6-rack-front">
          {[-88, -55, -22, 10].map((uPos) => {
            const bot = iso(uPos, -50, 0);
            const top = iso(uPos, -50, 72);
            return <line key={`rf-${uPos}`} x1={bot[0]} y1={bot[1]} x2={top[0]} y2={top[1]} stroke={NAVY_BRAND} strokeWidth="2.3" strokeLinecap="round" />;
          })}
          {/* Shelf marker label on Bay A-04 */}
          <g transform={`translate(${iso(-39, -50, 34)[0] - 14}, ${iso(-39, -50, 34)[1] - 4})`}>
            <rect x="0" y="0" width="28" height="9" rx="2" fill="#FFFFFF" stroke={NAVY_BRAND} strokeWidth="0.7" />
            <text x="14" y="6.6" textAnchor="middle" fill={NAVY_BRAND} fontSize="5.2" fontWeight="800" fontFamily="var(--font-mono)">
              A-04-02
            </text>
          </g>
        </g>

        {/* LAYER 4: AUTONOMOUS VISION FORKLIFT CARRIER (moving along -v) */}
        <g className="s6-forklift">
          {/* Lifting forks & backrest carriage */}
          <g className="s6-carriage">
            {/* Dual steel forks pointing -v */}
            <polygon
              points={pts([[-44, 14, 1.5], [-41, 14, 1.5], [-41, -2, 1.5], [-44, -2, 1.5]])}
              fill="#475569"
              stroke={CHARCOAL}
              strokeWidth="0.9"
            />
            <polygon
              points={pts([[-34, 14, 1.5], [-31, 14, 1.5], [-31, -2, 1.5], [-34, -2, 1.5]])}
              fill="#475569"
              stroke={CHARCOAL}
              strokeWidth="0.9"
            />
            {/* Load backrest plate */}
            <IsoBox
              iso={iso}
              u0={-45}
              u1={-31}
              v0={13}
              v1={15}
              h0={2}
              h1={13}
              topFill="#334155"
              leftFill="#1E293B"
              rightFill="#475569"
              stroke={CHARCOAL}
              strokeWidth="1"
            />
          </g>

          {/* Vertical twin mast rails */}
          {[-45, -31].map((uMast) => {
            const b = iso(uMast, 15, 2);
            const t = iso(uMast, 15, 44);
            return <line key={`mast-${uMast}`} x1={b[0]} y1={b[1]} x2={t[0]} y2={t[1]} stroke={NAVY_BRAND} strokeWidth="2.4" strokeLinecap="round" />;
          })}

          {/* Conical OCR / UHF Vision Scan Beam */}
          <g className="s6-scan-cone">
            <polygon
              points={`${camHead[0]},${camHead[1]} ${tagCenter[0] - 8},${tagCenter[1] - 11} ${tagCenter[0] + 10},${tagCenter[1] + 6}`}
              fill="url(#s6-cone-grad)"
            />
          </g>
          <g className="s6-scan-ring">
            <circle cx={tagCenter[0]} cy={tagCenter[1]} r="9" fill="none" stroke="#EAB308" strokeWidth="1.5" />
            <circle cx={tagCenter[0]} cy={tagCenter[1]} r="4" fill="#A21D21" fillOpacity="0.45" />
          </g>

          {/* Forklift Chassis */}
          <IsoBox
            iso={iso}
            u0={-46}
            u1={-30}
            v0={16}
            v1={38}
            h0={2.5}
            h1={12}
            topFill="#FFFFFF"
            leftFill="#E2E8F0"
            rightFill="#CBD5E1"
            stroke={NAVY_BRAND}
            strokeWidth="1.25"
          />
          {/* Crimson & Amber Hi-Vis Chassis Stripe */}
          <line
            x1={iso(-30, 16, 8)[0]}
            y1={iso(-30, 16, 8)[1]}
            x2={iso(-30, 38, 8)[0]}
            y2={iso(-30, 38, 8)[1]}
            stroke="#EAB308"
            strokeWidth="2.1"
          />
          {/* Counterweight Rear Module */}
          <IsoBox
            iso={iso}
            u0={-46}
            u1={-30}
            v0={34}
            v1={43}
            h0={2.5}
            h1={17}
            topFill={NAVY_BRAND}
            leftFill="#1B2E66"
            rightFill="#142352"
            stroke="#0F172A"
            strokeWidth="1.2"
          />
          {/* Roll-Cage Pillars & Overhead Canopy */}
          {[-45, -31].map((uCab) => {
            const p1 = iso(uCab, 18, 12);
            const p2 = iso(uCab, 18, 28);
            const p3 = iso(uCab, 34, 12);
            const p4 = iso(uCab, 34, 28);
            return (
              <g key={`cab-${uCab}`}>
                <line x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke={CHARCOAL} strokeWidth="1.6" />
                <line x1={p3[0]} y1={p3[1]} x2={p4[0]} y2={p4[1]} stroke={CHARCOAL} strokeWidth="1.6" />
              </g>
            );
          })}
          <IsoBox
            iso={iso}
            u0={-46}
            u1={-30}
            v0={17}
            v1={35}
            h0={28}
            h1={30}
            topFill={NAVY_BRAND}
            leftFill="#1B2E66"
            rightFill="#142352"
            stroke="#0F172A"
            strokeWidth="1.15"
          />

          {/* Vision Camera Pod on Front Mast + Yellow/Red Beacon Light on Rear */}
          <circle cx={camHead[0]} cy={camHead[1]} r="2.7" fill="#A21D21" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx={iso(-38, 34, 33)[0]} cy={iso(-38, 34, 33)[1]} r="2.6" fill="#EAB308" stroke={CHARCOAL} strokeWidth="0.8" />

          {/* Wheels */}
          <circle cx={iso(-30, 21, 2.2)[0]} cy={iso(-30, 21, 2.2)[1]} r="4" fill={NAVY_BRAND} stroke="#0F172A" strokeWidth="1" />
          <circle cx={iso(-30, 35, 2.2)[0]} cy={iso(-30, 35, 2.2)[1]} r="3.4" fill={NAVY_BRAND} stroke="#0F172A" strokeWidth="1" />
        </g>

        {/* LAYER 5: PHASE POINTER CALLOUT PILLS & BAY BADGE */}
        <g id="s6-callouts">
          <g className="s6-callout-1">
            <CalloutPill
              x={168}
              y={104}
              width={88}
              pointerX={186}
              pointerY={140}
              dotColor="#EAB308"
              label="Task assigned"
            />
          </g>
          <g className="s6-callout-2">
            <CalloutPill
              x={162}
              y={104}
              width={96}
              pointerX={176}
              pointerY={142}
              dotColor="#A21D21"
              label="Reading asset ID"
            />
          </g>
          <g className="s6-callout-3">
            <CalloutPill
              x={176}
              y={66}
              width={86}
              pointerX={210}
              pointerY={96}
              dotColor={NAVY_BRAND}
              label="Lifting to L2"
            />
          </g>
          <g className="s6-callout-4">
            <CalloutPill
              x={172}
              y={32}
              width={96}
              pointerX={220}
              pointerY={64}
              dotColor="#0D9488"
              label="Bay A-04 verified"
            />
          </g>

          {/* Bay Verification Micro Badge at L2 slot */}
          <g transform={`translate(${bayBadgeAnchor[0] - 15}, ${bayBadgeAnchor[1] - 7})`}>
            <g className="s6-bay-verified">
              <rect x="0" y="0" width="30" height="13" rx="6.5" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.2" />
              <text x="15" y="9" textAnchor="middle" fill="#0F766E" fontSize="6.6" fontWeight="800" fontFamily="var(--font-sans)">
                L2 ✓
              </text>
            </g>
          </g>
        </g>

        {/* LAYER 6: TOP-LEFT STEP VERIFIER + TOP-RIGHT TASK DRAWER + BOTTOM-RIGHT BINARAIQ SYNC */}
        <g id="s6-ui-overlays">
          {/* Top-Left Step Checklist */}
          <g filter="url(#s6-card-shadow)">
            <rect x="10" y="10" width="124" height="54" rx="8" fill="#FFFFFF" fillOpacity="0.96" stroke="#E2E5EB" strokeWidth="1" />
            <circle cx="21" cy="23" r="4" className="s6-step-dot-1" />
            <text x="29" y="25.5" fill={CHARCOAL} fontSize="6.8" fontWeight="700" fontFamily="var(--font-sans)">
              Task sent to carrier
            </text>

            <circle cx="21" cy="37" r="4" className="s6-step-dot-2" />
            <text x="29" y="39.5" fill={CHARCOAL} fontSize="6.8" fontWeight="700" fontFamily="var(--font-sans)">
              Vision reads asset ID
            </text>

            <circle cx="21" cy="51" r="4" className="s6-step-dot-3" />
            <text x="29" y="53.5" fill={CHARCOAL} fontSize="6.8" fontWeight="700" fontFamily="var(--font-sans)">
              Putaway saved to ledger
            </text>
          </g>

          {/* Top-Right Synchronized Task Card */}
          <g filter="url(#s6-card-shadow)">
            <rect x="290" y="10" width="120" height="64" rx="8" fill="#FFFFFF" fillOpacity="0.97" stroke="#E2E5EB" strokeWidth="1" />
            <rect x="290" y="10" width="120" height="17" rx="8" fill="#F8FAFC" />
            <circle cx="299" cy="18.5" r="2.5" fill="#EAB308" />
            <text x="305" y="21" fill={NAVY_BRAND} fontSize="6.8" fontWeight="800" fontFamily="var(--font-sans)">
              Putaway Task
            </text>
            <text x="403" y="21" textAnchor="end" fill="#64748B" fontSize="5.8" fontWeight="600" fontFamily="var(--font-mono)">
              EDGE AI
            </text>

            <text x="297" y="37" fill="#64748B" fontSize="6.2" fontWeight="600" fontFamily="var(--font-sans)">
              Asset ID
            </text>
            <g className="s6-task-row-1">
              <text x="403" y="37" textAnchor="end" fill={CHARCOAL} fontSize="6.6" fontWeight="800" fontFamily="var(--font-mono)">
                BNR-4821
              </text>
            </g>

            <text x="297" y="50" fill="#64748B" fontSize="6.2" fontWeight="600" fontFamily="var(--font-sans)">
              Target Bay
            </text>
            <g className="s6-task-row-2">
              <text x="403" y="50" textAnchor="end" fill={NAVY_BRAND} fontSize="6.6" fontWeight="800" fontFamily="var(--font-mono)">
                A-04 · L2
              </text>
            </g>

            <text x="297" y="63" fill="#64748B" fontSize="6.2" fontWeight="600" fontFamily="var(--font-sans)">
              Verification
            </text>
            <g className="s6-task-row-3">
              <rect x="357" y="55" width="46" height="11" rx="4" fill="#FEF3C7" />
              <text x="380" y="62.8" textAnchor="middle" fill="#92400E" fontSize="5.8" fontWeight="800" fontFamily="var(--font-sans)">
                Confirmed ✓
              </text>
            </g>
          </g>

          {/* Animated connector line from Task card down to Real-Time Telemetry card */}
          <path
            d="M 350 75 L 350 185"
            fill="none"
            stroke="#CA8A04"
            strokeWidth="1.2"
            className="s6-telemetry-wire"
          />

          {/* Bottom-Right Real-Time BinaraIQ Telemetry Card */}
          <g className="s6-telemetry-card" filter="url(#s6-card-shadow)">
            <rect x="290" y="186" width="120" height="54" rx="8" fill={NAVY_BRAND} />
            <text x="299" y="199" fill="#FFFFFF" fontSize="7" fontWeight="800" letterSpacing="0.04em" fontFamily="var(--font-sans)">
              BINARAIQ™
            </text>
            <text x="402" y="199" textAnchor="end" fill="#FDE047" fontSize="5.6" fontWeight="700" fontFamily="var(--font-mono)">
              REAL-TIME
            </text>
            <line x1="298" y1="204" x2="402" y2="204" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="0.8" />

            <text x="299" y="216" fill="#CBD5E1" fontSize="6" fontFamily="var(--font-sans)">
              Asset
            </text>
            <text x="402" y="216" textAnchor="end" fill="#FFFFFF" fontSize="6.2" fontWeight="700" fontFamily="var(--font-mono)">
              BNR-4821
            </text>

            <text x="299" y="230" fill="#CBD5E1" fontSize="6" fontFamily="var(--font-sans)">
              Status
            </text>
            <rect x="358" y="222" width="44" height="11" rx="3" fill="#FEF08A" />
            <text x="380" y="229.8" textAnchor="middle" fill="#1E293B" fontSize="5.8" fontWeight="800" fontFamily="var(--font-sans)">
              Synced
            </text>
          </g>

          {/* Bottom-Left Zone Anchor Pill */}
          <g>
            <rect x="10" y="220" width="96" height="20" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <circle cx="21" cy="230" r="3.5" fill="#A21D21" />
            <text x="28" y="232.6" fill={NAVY_BRAND} fontSize="6.8" fontWeight="700" fontFamily="var(--font-sans)">
              Bay Transfer A-04
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
