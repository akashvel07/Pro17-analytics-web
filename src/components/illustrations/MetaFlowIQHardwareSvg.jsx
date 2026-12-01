import React from 'react';
import { createIso, DEFAULT_OUTLINE, IsoRoundedChassis, IsoCylinder, IsoBox } from './isoPrimitives';
import './MetaFlowIQHardwareSvg.css';

const iso = createIso(204, 148);

// Feeder conduits: 3 distinct source pods -> Central Metadata Hub
const feedA = `M ${iso(-64, -40, 4)[0]} ${iso(-64, -40, 4)[1]} L ${iso(-44, -40, 4)[0]} ${iso(-44, -40, 4)[1]} L ${iso(-44, -12, 4)[0]} ${iso(-44, -12, 4)[1]} L ${iso(-24, -12, 4)[0]} ${iso(-24, -12, 4)[1]}`;
const feedB = `M ${iso(-64, 0, 4)[0]} ${iso(-64, 0, 4)[1]} L ${iso(-24, 0, 4)[0]} ${iso(-24, 0, 4)[1]}`;
const feedC = `M ${iso(-64, 40, 4)[0]} ${iso(-64, 40, 4)[1]} L ${iso(-44, 40, 4)[0]} ${iso(-44, 40, 4)[1]} L ${iso(-44, 12, 4)[0]} ${iso(-44, 12, 4)[1]} L ${iso(-24, 12, 4)[0]} ${iso(-24, 12, 4)[1]}`;
const outTrack = `M ${iso(18, 0, 4)[0]} ${iso(18, 0, 4)[1]} L ${iso(58, 0, 4)[0]} ${iso(58, 0, 4)[1]}`;

const hubBeamAnchor = iso(-2, 0, 40);

export default function MetaFlowIQHardwareSvg({ className = '' }) {
  return (
    <div className={`metaflow-hw-stage ${className}`.trim()}>
      <svg
        className="metaflow-hw-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="metaflow-hw-title metaflow-hw-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="metaflow-hw-title">MetaFlowIQ Style 2 — Rounded Hardware Orchestration Pipeline</title>
        <desc id="metaflow-hw-desc">
          Rounded isometric data integration pipeline showing DB, SaaS, and File source hardware modules streaming into a metadata-driven orchestration router and outputting ordered packets to the target vault.
        </desc>

        <defs>
          <linearGradient id="mfw-hw-slate" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EEF2FA" />
            <stop offset="50%" stopColor="#D7E0F1" />
            <stop offset="100%" stopColor="#B6C6E2" />
          </linearGradient>
          <linearGradient id="mfw-hw-navy" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#463E41" />
            <stop offset="50%" stopColor="#2D282A" />
            <stop offset="100%" stopColor="#1A1617" />
          </linearGradient>
          <linearGradient id="mfw-hw-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4C68BA" />
            <stop offset="52%" stopColor="#243D88" />
            <stop offset="100%" stopColor="#182A5E" />
          </linearGradient>
          <linearGradient id="mfw-hw-ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#243D88" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#94A7D1" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#A21D21" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="mfw-hw-beam" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#243D88" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#5C78CC" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* LAYER 1: ORBITAL RING & PIPELINE CONDUITS */}
        <g id="metaflow-hw-platform">
          <ellipse
            cx={iso(-2, 0, 0)[0]}
            cy={iso(-2, 0, 0)[1] + 10}
            rx="162"
            ry="78"
            fill="none"
            stroke="url(#mfw-hw-ring)"
            strokeWidth="2.2"
          />

          <g fill="none" stroke={DEFAULT_OUTLINE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d={feedA} />
            <path d={feedB} />
            <path d={feedC} />
            <path d={outTrack} />
          </g>

          <path className="metaflow-hw-in-a" d={feedA} fill="none" stroke="#5C78CC" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path className="metaflow-hw-in-b" d={feedB} fill="none" stroke="#A21D21" strokeWidth="2.3" strokeLinecap="round" />
          <path className="metaflow-hw-in-c" d={feedC} fill="none" stroke="#5C78CC" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d={outTrack} fill="none" stroke="#94A7D1" strokeWidth="1.6" strokeDasharray="4 4" strokeLinecap="round" />
        </g>

        {/* LAYER 2: THREE VISIBLY DISTINCT HARDWARE SOURCES */}
        <g id="metaflow-hw-sources">
          {/* Source A: DB (Cylindrical Stacked Vault) */}
          <IsoCylinder iso={iso} u={-78} v={-40} radius={13} h0={0} h1={10} topFill="#FFFFFF" sideFill="url(#mfw-hw-slate)" rimStroke="#243D88" shadow />
          <IsoCylinder iso={iso} u={-78} v={-40} radius={11} h0={12} h1={20} topFill="#3A56AB" sideFill="url(#mfw-hw-blue)" />
          <g transform={`translate(${iso(-82, -52, 22)[0] - 24}, ${iso(-82, -52, 22)[1] - 10})`}>
            <rect width="26" height="14" rx="4" fill="#FFFFFF" stroke={DEFAULT_OUTLINE} strokeWidth="0.9" />
            <text x="13" y="9.8" textAnchor="middle" fill="#2D282A" fontSize="7.4" fontWeight="800" fontFamily="var(--font-sans)">DB</text>
          </g>

          {/* Source B: SaaS (Wide Rounded App Chassis) */}
          <IsoRoundedChassis iso={iso} u0={-92} u1={-62} v0={-13} v1={13} h0={0} h1={12} r={5} topFill="#FFFFFF" sideFill="url(#mfw-hw-slate)" bevelColor="#243D88" shadowOffset={3.5} />
          <IsoRoundedChassis iso={iso} u0={-88} u1={-66} v0={-10} v1={-2} h0={12} h1={16} r={2.5} topFill="#463E41" sideFill="url(#mfw-hw-navy)" shadowOffset={0} />
          <circle cx={iso(-77, 13.2, 6)[0]} cy={iso(-77, 13.2, 6)[1]} r="1.8" fill="#A21D21" />
          <g transform={`translate(${iso(-94, 4, 10)[0] - 38}, ${iso(-94, 4, 10)[1] - 6})`}>
            <rect width="34" height="14" rx="4" fill="#FFFFFF" stroke={DEFAULT_OUTLINE} strokeWidth="0.9" />
            <text x="17" y="9.8" textAnchor="middle" fill="#2D282A" fontSize="7.2" fontWeight="800" fontFamily="var(--font-sans)">SAAS</text>
          </g>

          {/* Source C: Files (Stepped Rounded File Deck) */}
          <IsoRoundedChassis iso={iso} u0={-92} u1={-64} v0={26} v1={52} h0={0} h1={9} r={5} topFill="#FFFFFF" sideFill="url(#mfw-hw-slate)" bevelColor="#C4D1EA" shadowOffset={3.5} />
          <IsoRoundedChassis iso={iso} u0={-88} u1={-68} v0={30} v1={48} h0={9} h1={17} r={3} topFill="#463E41" sideFill="url(#mfw-hw-navy)" shadowOffset={0} />
          <g transform={`translate(${iso(-78, 56, 0)[0] - 20}, ${iso(-78, 56, 0)[1] + 4})`}>
            <rect width="36" height="14" rx="4" fill="#2D282A" stroke={DEFAULT_OUTLINE} strokeWidth="0.9" />
            <text x="18" y="9.8" textAnchor="middle" fill="#FFFFFF" fontSize="7.2" fontWeight="800" fontFamily="var(--font-sans)">FILES</text>
          </g>
        </g>

        {/* LAYER 3: WIDE ROUNDED METADATA ORCHESTRATION ROUTER */}
        <g id="metaflow-hw-router">
          <IsoRoundedChassis
            iso={iso}
            u0={-26}
            u1={20}
            v0={-24}
            v1={24}
            h0={0}
            h1={15}
            r={8}
            topFill="#FFFFFF"
            sideFill="url(#mfw-hw-slate)"
            bevelColor="#243D88"
            shadowOffset={4.5}
          />

          {/* Port sockets */}
          <IsoBox iso={iso} u0={-29} u1={-24} v0={-4} v1={4} h0={2} h1={7} topFill="#FFFFFF" leftFill="#D7E0F1" rightFill="#B6C6E2" strokeWidth={1.1} />
          <IsoBox iso={iso} u0={18} u1={23} v0={-4} v1={4} h0={2} h1={7} topFill="#FFFFFF" leftFill="#D7E0F1" rightFill="#B6C6E2" strokeWidth={1.1} />

          {/* Front skirt stage LEDs */}
          {[-14, -7, 0, 7].map((uPos, idx) => (
            <polygon
              key={`mfw-led-${uPos}`}
              className={idx === 1 ? 'metaflow-hw-sync-led' : idx >= 2 ? 'metaflow-hw-slot-3' : undefined}
              points={[
                iso(uPos, 24.2, 5.5),
                iso(uPos + 4, 24.2, 5.5),
                iso(uPos + 4, 24.2, 9.5),
                iso(uPos, 24.2, 9.5)
              ].map((p) => p.join(',')).join(' ')}
              fill={idx === 0 ? '#2D282A' : idx === 1 ? '#A21D21' : '#243D88'}
              stroke={DEFAULT_OUTLINE}
              strokeWidth="0.7"
            />
          ))}

          {/* 3 Cylindrical Configurable Metadata Cartridges */}
          <g className="metaflow-hw-slot-1">
            <IsoCylinder iso={iso} u={-3} v={-12} radius={5.5} h0={15} h1={31} topFill="#3A56AB" sideFill="url(#mfw-hw-blue)" />
          </g>
          <g className="metaflow-hw-slot-2">
            <IsoCylinder iso={iso} u={-3} v={0} radius={7.5} h0={15} h1={39} topFill="#FFFFFF" sideFill="url(#mfw-hw-slate)" rimStroke="#243D88" />
            <circle className="metaflow-hw-sync-led" cx={hubBeamAnchor[0]} cy={hubBeamAnchor[1]} r="2.6" fill="#A21D21" />
          </g>
          <g className="metaflow-hw-slot-3">
            <IsoCylinder iso={iso} u={-3} v={12} radius={5.5} h0={15} h1={31} topFill="#3A56AB" sideFill="url(#mfw-hw-blue)" />
          </g>

          {/* Vertical Projection Beam */}
          <g className="metaflow-hw-beam">
            <rect x={hubBeamAnchor[0] - 14} y="10" width="28" height={hubBeamAnchor[1] - 10} fill="url(#mfw-hw-beam)" />
            <line x1={hubBeamAnchor[0] - 14} y1="10" x2={hubBeamAnchor[0] - 14} y2={hubBeamAnchor[1] - 2} stroke="#243D88" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1={hubBeamAnchor[0] + 14} y1="10" x2={hubBeamAnchor[0] + 14} y2={hubBeamAnchor[1] - 2} stroke="#243D88" strokeWidth="1.2" strokeDasharray="3 3" />
            {/* Pipeline node chevrons inside projection */}
            <g transform={`translate(${hubBeamAnchor[0]}, 28)`} fill="none" stroke="#243D88" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="-6,-4 -1,0 -6,4" />
              <polyline points="1,-4 6,0 1,4" stroke="#A21D21" />
            </g>
          </g>
        </g>

        {/* LAYER 4: ORDERED OUTPUT STREAM & TARGET VAULT */}
        <g id="metaflow-hw-output">
          <g className="metaflow-hw-out-1">
            <IsoRoundedChassis iso={iso} u0={20} u1={27} v0={-3.5} v1={3.5} h0={2} h1={8} r={1.8} topFill="#5C78CC" sideFill="url(#mfw-hw-blue)" shadowOffset={0} />
          </g>
          <g className="metaflow-hw-out-2">
            <IsoRoundedChassis iso={iso} u0={20} u1={27} v0={-3.5} v1={3.5} h0={2} h1={8} r={1.8} topFill="#FFFFFF" sideFill="url(#mfw-hw-slate)" shadowOffset={0} />
          </g>
          <g className="metaflow-hw-out-3">
            <IsoRoundedChassis iso={iso} u0={20} u1={27} v0={-3.5} v1={3.5} h0={2} h1={8} r={1.8} topFill="#5C78CC" sideFill="url(#mfw-hw-blue)" shadowOffset={0} />
          </g>

          {/* Target Destination Vault */}
          <IsoRoundedChassis iso={iso} u0={56} u1={92} v0={-16} v1={20} h0={0} h1={12} r={7} topFill="#FFFFFF" sideFill="url(#mfw-hw-slate)" bevelColor="#243D88" shadowOffset={4} />
          <IsoBox iso={iso} u0={53} u1={58} v0={-4} v1={4} h0={2} h1={7} topFill="#FFFFFF" leftFill="#D7E0F1" rightFill="#B6C6E2" strokeWidth={1.1} />
          <IsoCylinder iso={iso} u={74} v={2} radius={11.5} h0={12} h1={24} topFill="#3A56AB" sideFill="url(#mfw-hw-blue)" rimStroke="#FFFFFF" />

          <g transform={`translate(${iso(74, 24, 0)[0] - 26}, ${iso(74, 24, 0)[1] + 5})`}>
            <rect width="52" height="15" rx="4" fill="#243D88" />
            <text x="26" y="10.2" textAnchor="middle" fill="#FFFFFF" fontSize="7.4" fontWeight="800" letterSpacing="0.06em" fontFamily="var(--font-sans)">TARGET</text>
          </g>
        </g>

        {/* LAYER 5: COMPACT WORKFLOW PLAQUE */}
        <g id="metaflow-hw-plaque" transform="translate(262, 14)">
          <line x1="-46" y1="16" x2="0" y2="16" stroke="#94A7D1" strokeWidth="1.1" strokeDasharray="3 3" />
          <rect x="2" y="2.5" width="144" height="32" rx="7" fill="#1E1A1B" opacity="0.1" />
          <rect width="144" height="32" rx="7" fill="#FFFFFF" stroke={DEFAULT_OUTLINE} strokeWidth="1.3" />

          <g className="metaflow-hw-stage-1">
            <circle cx="13" cy="16" r="4" fill="#243D88" />
            <text x="23" y="13.5" fill="#6E686A" fontSize="7.2" fontWeight="700" letterSpacing="0.06em" fontFamily="var(--font-sans)">STAGE 01 · CONNECT</text>
            <text x="23" y="24.5" fill="#2D282A" fontSize="8.6" fontWeight="800" fontFamily="var(--font-sans)">3 ENTERPRISE SOURCES</text>
          </g>

          <g className="metaflow-hw-stage-2">
            <circle cx="13" cy="16" r="4" fill="#A21D21" />
            <text x="23" y="13.5" fill="#A21D21" fontSize="7.2" fontWeight="800" letterSpacing="0.06em" fontFamily="var(--font-sans)">STAGE 02 · ORCHESTRATE</text>
            <text x="23" y="24.5" fill="#2D282A" fontSize="8.6" fontWeight="800" fontFamily="var(--font-sans)">METADATA ROUTING</text>
          </g>

          <g className="metaflow-hw-stage-3">
            <circle cx="13" cy="16" r="5" fill="#243D88" />
            <path d="M 10.6 16 L 12.3 17.7 L 15.5 14.3" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="23" y="13.5" fill="#243D88" fontSize="7.2" fontWeight="800" letterSpacing="0.06em" fontFamily="var(--font-sans)">STAGE 03 · AUTOMATE</text>
            <text x="23" y="24.5" fill="#2D282A" fontSize="8.6" fontWeight="800" fontFamily="var(--font-sans)">ORDERED STREAM OK</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
