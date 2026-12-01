import React from 'react';
import { createIso, DEFAULT_OUTLINE, IsoRoundedChassis, IsoCylinder, IsoBox } from './isoPrimitives';
import './ProNexaIQHardwareSvg.css';

const iso = createIso(200, 146);

// Central Hub bounds: [-24, 24] x [-24, 24], h = 0..15
// 4 Satellite Pods around the hub inside orbital ring:
// Back-Left (ERP): [-76, -48] x [-52, -24]
// Front-Left (CLOUD): [-76, -48] x [24, 52]
// Back-Right (APIs): [48, 76] x [-52, -24]
// Front-Right (ACT): [48, 76] x [24, 52]
const hubCenter = iso(0, 0, 56);
const cloudCenter = iso(-62, 38, 1);

const erpLine = `M ${iso(-48, -38, 4)[0]} ${iso(-48, -38, 4)[1]} L ${iso(-24, -18, 4)[0]} ${iso(-24, -18, 4)[1]}`;
const cloudLine = `M ${iso(-48, 38, 4)[0]} ${iso(-48, 38, 4)[1]} L ${iso(-24, 18, 4)[0]} ${iso(-24, 18, 4)[1]}`;
const apiLine = `M ${iso(48, -38, 4)[0]} ${iso(48, -38, 4)[1]} L ${iso(24, -18, 4)[0]} ${iso(24, -18, 4)[1]}`;
const actLine = `M ${iso(24, 18, 4)[0]} ${iso(24, 18, 4)[1]} L ${iso(48, 38, 4)[0]} ${iso(48, 38, 4)[1]}`;

export default function ProNexaIQHardwareSvg({ className = '' }) {
  return (
    <div className={`pronexa-hw-stage ${className}`.trim()}>
      <svg
        className="pronexa-hw-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="pronexa-hw-title pronexa-hw-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="pronexa-hw-title">ProNexaIQ Style 2 — Rounded Hardware Data Control Tower</title>
        <desc id="pronexa-hw-desc">
          Rounded isometric data observability hub connected to ERP, Cloud, APIs, and Action satellite modules, tracing a quality anomaly via lineage back to Cloud and resolving to verified status.
        </desc>

        <defs>
          <linearGradient id="pnx-hw-slate" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EEF2FA" />
            <stop offset="50%" stopColor="#D7E0F1" />
            <stop offset="100%" stopColor="#B6C6E2" />
          </linearGradient>
          <linearGradient id="pnx-hw-navy" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#463E41" />
            <stop offset="50%" stopColor="#2D282A" />
            <stop offset="100%" stopColor="#1A1617" />
          </linearGradient>
          <linearGradient id="pnx-hw-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4C68BA" />
            <stop offset="52%" stopColor="#243D88" />
            <stop offset="100%" stopColor="#182A5E" />
          </linearGradient>
          <linearGradient id="pnx-hw-ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#243D88" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#94A7D1" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#A21D21" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="pnx-hw-beam" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#243D88" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#5C78CC" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* LAYER 1: ORBITAL RING & SOCKETED CONDUITS */}
        <g id="pronexa-hw-ring-layer">
          <ellipse
            cx={iso(0, 0, 0)[0]}
            cy={iso(0, 0, 0)[1] + 10}
            rx="156"
            ry="76"
            fill="none"
            stroke="url(#pnx-hw-ring)"
            strokeWidth="2.2"
          />

          {/* Physical dark conduits */}
          <g fill="none" stroke={DEFAULT_OUTLINE} strokeWidth="4" strokeLinecap="round">
            <path d={erpLine} />
            <path d={cloudLine} />
            <path d={apiLine} />
            <path d={actLine} />
          </g>

          {/* Steady ingestion pulses */}
          <path className="pronexa-hw-flow-erp" d={erpLine} fill="none" stroke="#5C78CC" strokeWidth="2.2" strokeLinecap="round" />
          <path className="pronexa-hw-flow-api" d={apiLine} fill="none" stroke="#5C78CC" strokeWidth="2.2" strokeLinecap="round" />

          {/* Crimson upstream lineage trace on Cloud conduit */}
          <path className="pronexa-hw-trace" d={cloudLine} fill="none" stroke="#A21D21" strokeWidth="2.6" strokeLinecap="round" />

          {/* Blue downstream remediation -> ACT */}
          <path className="pronexa-hw-remediate" d={`${cloudLine} ${actLine}`} fill="none" stroke="#243D88" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* LAYER 2: BACK SATELLITE PODS (ERP & APIs) */}
        <g id="pronexa-hw-back-pods">
          {/* ERP Pod (Back-Left) */}
          <IsoRoundedChassis iso={iso} u0={-80} u1={-46} v0={-54} v1={-22} h0={0} h1={10} r={6} topFill="#FFFFFF" sideFill="url(#pnx-hw-slate)" bevelColor="#243D88" shadowOffset={3.5} />
          <polygon
            points={[iso(-72, -46, 10.3), iso(-54, -46, 10.3), iso(-54, -30, 10.3), iso(-72, -30, 10.3)].map((p) => p.join(',')).join(' ')}
            fill="#2D282A"
            stroke={DEFAULT_OUTLINE}
            strokeWidth="0.9"
          />
          <circle cx={iso(-63, -38, 10.6)[0]} cy={iso(-63, -38, 10.6)[1]} r="4.2" fill="#FFFFFF" stroke="#243D88" strokeWidth="1.4" />
          <g transform={`translate(${iso(-82, -46, 12)[0] - 28}, ${iso(-82, -46, 12)[1] - 12})`}>
            <rect width="28" height="14" rx="4" fill="#FFFFFF" stroke={DEFAULT_OUTLINE} strokeWidth="0.9" />
            <text x="14" y="9.8" textAnchor="middle" fill="#2D282A" fontSize="7.4" fontWeight="800" fontFamily="var(--font-sans)">ERP</text>
          </g>

          {/* APIs Pod (Back-Right) */}
          <IsoRoundedChassis iso={iso} u0={46} u1={80} v0={-54} v1={-22} h0={0} h1={10} r={6} topFill="#FFFFFF" sideFill="url(#pnx-hw-slate)" bevelColor="#C4D1EA" shadowOffset={3.5} />
          {/* Starburst / API node glyph */}
          <g stroke="#2D282A" strokeWidth="1.5" strokeLinecap="round">
            <line x1={iso(55, -38, 10.4)[0]} y1={iso(55, -38, 10.4)[1]} x2={iso(71, -38, 10.4)[0]} y2={iso(71, -38, 10.4)[1]} />
            <line x1={iso(63, -46, 10.4)[0]} y1={iso(63, -46, 10.4)[1]} x2={iso(63, -30, 10.4)[0]} y2={iso(63, -30, 10.4)[1]} />
            <circle cx={iso(63, -38, 10.5)[0]} cy={iso(63, -38, 10.5)[1]} r="2.8" fill="#243D88" stroke="none" />
          </g>
          <g transform={`translate(${iso(80, -48, 12)[0] + 4}, ${iso(80, -48, 12)[1] - 10})`}>
            <rect width="30" height="14" rx="4" fill="#FFFFFF" stroke={DEFAULT_OUTLINE} strokeWidth="0.9" />
            <text x="15" y="9.8" textAnchor="middle" fill="#2D282A" fontSize="7.4" fontWeight="800" fontFamily="var(--font-sans)">APIs</text>
          </g>
        </g>

        {/* LAYER 3: CENTRAL CONTROL TOWER OBSERVATORY HUB */}
        <g id="pronexa-hw-center-hub">
          {/* Wide Rounded Base Chassis */}
          <IsoRoundedChassis
            iso={iso}
            u0={-28}
            u1={28}
            v0={-28}
            v1={28}
            h0={0}
            h1={16}
            r={9}
            topFill="#FFFFFF"
            sideFill="url(#pnx-hw-slate)"
            bevelColor="#243D88"
            shadowOffset={4.5}
          />

          {/* Socket port blocks */}
          <IsoBox iso={iso} u0={-31} u1={-26} v0={14} v1={22} h0={2} h1={7} topFill="#FFFFFF" leftFill="#D7E0F1" rightFill="#B6C6E2" strokeWidth={1.1} />
          <IsoBox iso={iso} u0={26} u1={31} v0={14} v1={22} h0={2} h1={7} topFill="#FFFFFF" leftFill="#D7E0F1" rightFill="#B6C6E2" strokeWidth={1.1} />

          {/* Front skirt 4 micro-LED squares */}
          {[-16, -9, -2, 5].map((uPos, idx) => (
            <polygon
              key={`pnx-led-${uPos}`}
              className={idx === 1 ? 'pronexa-hw-alert' : idx >= 2 ? 'pronexa-hw-ok' : undefined}
              points={[
                iso(uPos, 28.2, 6),
                iso(uPos + 4.2, 28.2, 6),
                iso(uPos + 4.2, 28.2, 10),
                iso(uPos, 28.2, 10)
              ].map((p) => p.join(',')).join(' ')}
              fill={idx === 0 ? '#2D282A' : idx === 1 ? '#A21D21' : '#243D88'}
              stroke={DEFAULT_OUTLINE}
              strokeWidth="0.7"
            />
          ))}

          {/* Lower Cylindrical Governance Deck */}
          <IsoCylinder
            iso={iso}
            u={0}
            v={0}
            radius={22}
            h0={16}
            h1={28}
            topFill="#F7F9FD"
            sideFill="url(#pnx-hw-slate)"
            rimStroke="#C5D2EC"
          />

          {/* Flanking sensor mini-cylinders on circular deck */}
          <IsoCylinder iso={iso} u={-15} v={6} radius={3.6} h0={28} h1={40} topFill="#243D88" sideFill="url(#pnx-hw-blue)" />
          <IsoCylinder iso={iso} u={15} v={-6} radius={3.6} h0={28} h1={38} topFill="#A21D21" sideFill="#7B1417" />
          <IsoCylinder iso={iso} u={8} v={15} radius={3.4} h0={28} h1={34} topFill="#FFFFFF" sideFill="url(#pnx-hw-slate)" />

          {/* Central Tall Cylindrical AI Observatory Turret */}
          <IsoCylinder
            iso={iso}
            u={0}
            v={0}
            radius={11.5}
            h0={28}
            h1={54}
            topFill="#FFFFFF"
            sideFill="url(#pnx-hw-slate)"
            rimStroke="#243D88"
          />

          {/* Eye / Governance Lens inside Turret Top */}
          <g transform={`translate(${hubCenter[0]}, ${hubCenter[1] + 2})`}>
            <path d="M -8 0 Q 0 -5.5 8 0 Q 0 5.5 -8 0 Z" fill="#2D282A" />
            <circle className="pronexa-hw-ok" cx="0" cy="0" r="2.6" fill="#5C78CC" />
            <circle className="pronexa-hw-alert" cx="0" cy="0" r="2.8" fill="#A21D21" />
          </g>

          {/* Vertical Translucent Projection Column */}
          <g className="pronexa-hw-beam">
            <rect x={hubCenter[0] - 15} y="10" width="30" height={hubCenter[1] - 10} fill="url(#pnx-hw-beam)" />
            <line x1={hubCenter[0] - 15} y1="10" x2={hubCenter[0] - 15} y2={hubCenter[1] - 2} stroke="#243D88" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1={hubCenter[0] + 15} y1="10" x2={hubCenter[0] + 15} y2={hubCenter[1] - 2} stroke="#243D88" strokeWidth="1.2" strokeDasharray="3 3" />
            <path
              d={`M ${hubCenter[0] - 8} 29 Q ${hubCenter[0] - 3} 23 ${hubCenter[0]} 28 T ${hubCenter[0] + 8} 27`}
              fill="none"
              stroke="#243D88"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* LAYER 4: FRONT SATELLITE PODS (CLOUD & ACT) */}
        <g id="pronexa-hw-front-pods">
          {/* CLOUD Pod (Front-Left - Lineage Target) */}
          <ellipse
            className="pronexa-hw-cloud-ring"
            cx={cloudCenter[0]}
            cy={cloudCenter[1] + 2}
            rx="24"
            ry="12"
            fill="rgba(162, 29, 33, 0.14)"
            stroke="#A21D21"
            strokeWidth="1.6"
          />
          <IsoRoundedChassis iso={iso} u0={-80} u1={-46} v0={22} v1={54} h0={0} h1={10} r={6} topFill="#FFFFFF" sideFill="url(#pnx-hw-slate)" bevelColor="#243D88" shadowOffset={3.5} />
          <polygon
            points={[iso(-72, 30, 10.3), iso(-54, 30, 10.3), iso(-54, 46, 10.3), iso(-72, 46, 10.3)].map((p) => p.join(',')).join(' ')}
            fill="#2D282A"
          />
          <circle className="pronexa-hw-ok" cx={iso(-63, 38, 10.6)[0]} cy={iso(-63, 38, 10.6)[1]} r="3.4" fill="#5C78CC" />
          <circle className="pronexa-hw-alert" cx={iso(-63, 38, 10.6)[0]} cy={iso(-63, 38, 10.6)[1]} r="3.8" fill="#A21D21" />
          <g transform={`translate(${iso(-63, 55, 0)[0] - 20}, ${iso(-63, 55, 0)[1] - 1})`}>
            <rect width="40" height="14" rx="4" fill="#2D282A" stroke={DEFAULT_OUTLINE} strokeWidth="0.9" />
            <text x="20" y="9.8" textAnchor="middle" fill="#FFFFFF" fontSize="7.4" fontWeight="800" fontFamily="var(--font-sans)">CLOUD</text>
          </g>

          {/* ACT Action Pod (Front-Right) */}
          <IsoRoundedChassis iso={iso} u0={46} u1={80} v0={22} v1={54} h0={0} h1={10} r={6} topFill="#FFFFFF" sideFill="url(#pnx-hw-slate)" bevelColor="#243D88" shadowOffset={3.5} />
          <polygon
            points={[iso(54, 30, 10.3), iso(72, 30, 10.3), iso(72, 46, 10.3), iso(54, 46, 10.3)].map((p) => p.join(',')).join(' ')}
            fill="#E8EEF9"
            stroke="#243D88"
            strokeWidth="1"
          />
          <circle className="pronexa-hw-act-led" cx={iso(63, 38, 10.6)[0]} cy={iso(63, 38, 10.6)[1]} r="3.5" fill="#243D88" />
          <g transform={`translate(${iso(63, 55, 0)[0] - 18}, ${iso(63, 55, 0)[1] - 1})`}>
            <rect width="36" height="14" rx="4" fill="#243D88" />
            <text x="18" y="9.8" textAnchor="middle" fill="#FFFFFF" fontSize="7.4" fontWeight="800" fontFamily="var(--font-sans)">ACT</text>
          </g>
        </g>

        {/* LAYER 5: COMPACT PROJECTION READOUT PLAQUE */}
        <g id="pronexa-hw-plaque" transform="translate(264, 14)">
          <line x1="-49" y1="16" x2="0" y2="16" stroke="#94A7D1" strokeWidth="1.1" strokeDasharray="3 3" />
          <rect x="2" y="2.5" width="142" height="32" rx="7" fill="#1E1A1B" opacity="0.1" />
          <rect width="142" height="32" rx="7" fill="#FFFFFF" stroke={DEFAULT_OUTLINE} strokeWidth="1.3" />

          <g className="pronexa-hw-ok">
            <circle cx="13" cy="16" r="5" fill="#243D88" />
            <path d="M 10.6 16 L 12.3 17.7 L 15.5 14.3" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="23" y="13.5" fill="#243D88" fontSize="7.2" fontWeight="800" letterSpacing="0.06em" fontFamily="var(--font-sans)">QUALITY · LINEAGE</text>
            <text x="23" y="24.5" fill="#2D282A" fontSize="8.8" fontWeight="800" fontFamily="var(--font-sans)">99.4% VERIFIED</text>
          </g>

          <g className="pronexa-hw-alert">
            <circle cx="13" cy="16" r="4.2" fill="#A21D21" />
            <text x="23" y="13.5" fill="#A21D21" fontSize="7.2" fontWeight="800" letterSpacing="0.06em" fontFamily="var(--font-sans)">ANOMALY DETECTED</text>
            <text x="23" y="24.5" fill="#2D282A" fontSize="8.8" fontWeight="800" fontFamily="var(--font-sans)">TRACE: CLOUD</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
