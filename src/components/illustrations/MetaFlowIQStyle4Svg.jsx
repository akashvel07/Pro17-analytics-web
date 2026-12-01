import React from 'react';
import { createIso, IsoBox, LeaderCallout } from './isoPrimitives';
import './MetaFlowIQStyle4Svg.css';

const iso = createIso(166, 164);
const INK = '#2D282A';

function pts(coords) {
  return coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
}

export default function MetaFlowIQStyle4Svg({ className = '' }) {
  // Flow runs along -v (bottom-left -> upper-right)
  // Stage 1: 3 source rails at v: 52..88, u: -28..28
  // Stage 2: Metadata Orchestration Processor at u: -28..32, v: 6..44, h: 0..42
  // Stage 3: Output chute at v: -28..6, u: -6..14 -> Target Vault at u: -18..36, v: -72..-28, h: 0..56

  const sourceLanes = [-20, 2, 24];

  return (
    <div className={`metaflow-s4-stage ${className}`.trim()}>
      <svg
        className="metaflow-s4-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="metaflow-s4-title metaflow-s4-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="metaflow-s4-title">MetaFlowIQ Style 4 — Industrial Blueprint Pipeline Processor</title>
        <desc id="metaflow-s4-desc">
          Monochrome isometric line-art integration pipeline showing three enterprise input feeds entering a metadata orchestration processor and streaming ordered packets into a verified target vault slice.
        </desc>

        {/* LAYER 1: TARGET VAULT & ORDERED OUTPUT CHUTE (BACK) */}
        <g id="metaflow-s4-target">
          <polygon points={pts([[-20, -74, -1], [38, -74, -1], [38, -26, -1], [-20, -26, -1]])} fill="#E2E6EF" />
          <IsoBox iso={iso} u0={-18} u1={36} v0={-72} v1={-28} h0={0} h1={54} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.15} />

          {/* Top vent louvers */}
          <g stroke={INK} strokeWidth="0.75" strokeLinecap="round">
            {[-10, -4, 2, 8, 14, 20].map((u) => (
              <line key={`m4vt-${u}`} x1={iso(u, -64, 54)[0]} y1={iso(u, -64, 54)[1]} x2={iso(u, -48, 54)[0]} y2={iso(u, -48, 54)[1]} />
            ))}
          </g>

          {/* Open Target Drawer Tray with Highlighted Stream Slice */}
          <IsoBox iso={iso} u0={36} u1={66} v0={-68} v1={-36} h0={8} h1={22} topFill="#F3F5F9" leftFill="#F7F8FC" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.05} />
          <polygon points={pts([[39, -64, 22], [62, -64, 22], [62, -40, 22], [39, -40, 22]])} fill="#E8ECF4" stroke={INK} strokeWidth="0.8" />
          {[-58, -52, -46].map((vPos) => (
            <polygon key={`m4sl-${vPos}`} points={pts([[42, vPos, 22], [59, vPos, 22], [59, vPos, 35], [42, vPos, 35]])} fill="#FFFFFF" stroke={INK} strokeWidth="0.8" />
          ))}
          <g className="metaflow-s4-target-active">
            <polygon
              points={pts([[42, -40.5, 22], [59, -40.5, 22], [59, -40.5, 38], [53, -40.5, 38], [50, -40.5, 41], [42, -40.5, 41]])}
              fill="rgba(36, 61, 136, 0.16)"
              stroke="#243D88"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
          </g>

          {/* Output Bridge Chute */}
          <IsoBox iso={iso} u0={-6} u1={14} v0={-28} v1={8} h0={3} h1={8} topFill="#F5F7FA" leftFill="#ECEFF5" rightFill="#DFE4EE" stroke={INK} strokeWidth={1} />
          <g className="metaflow-s4-out-1">
            <IsoBox iso={iso} u0={0} u1={8} v0={2} v1={10} h0={8.2} h1={15} topFill="#FFFFFF" leftFill="#E9EEF9" rightFill="#C7D4EE" stroke="#243D88" strokeWidth={0.95} />
          </g>
          <g className="metaflow-s4-out-2">
            <IsoBox iso={iso} u0={0} u1={8} v0={2} v1={10} h0={8.2} h1={15} topFill="#FFFFFF" leftFill="#E9EEF9" rightFill="#C7D4EE" stroke="#243D88" strokeWidth={0.95} />
          </g>
        </g>

        {/* LAYER 2: METADATA ORCHESTRATION PROCESSOR (CENTER) */}
        <g id="metaflow-s4-processor">
          <polygon points={pts([[-30, 4, -1], [34, 4, -1], [34, 46, -1], [-30, 46, -1]])} fill="#E2E6EF" />
          <IsoBox iso={iso} u0={-28} u1={32} v0={6} v1={44} h0={0} h1={38} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.15} />

          {/* 3 Metadata Rule Cartridges recessed into processor top */}
          {[-18, 0, 18].map((uPos, idx) => (
            <g key={`m4cart-${uPos}`}>
              <IsoBox iso={iso} u0={uPos - 5} u1={uPos + 7} v0={14} v1={32} h0={38} h1={45} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E0E5F0" stroke={INK} strokeWidth={0.95} />
              {idx === 1 && (
                <circle className="metaflow-s4-sync" cx={iso(uPos + 1, 23, 45.2)[0]} cy={iso(uPos + 1, 23, 45.2)[1]} r="2.2" fill="#A21D21" />
              )}
            </g>
          ))}

          {/* Front-Right Mechanical Display & Louvers */}
          <polygon points={pts([[32.2, 12, 16], [32.2, 28, 16], [32.2, 28, 28], [32.2, 12, 28]])} fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
          <text
            x={iso(32.3, 20, 19.5)[0]}
            y={iso(32.3, 20, 19.5)[1]}
            textAnchor="middle"
            fill={INK}
            fontSize="6.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            transform="skewY(-26.565)"
            style={{ transformOrigin: `${iso(32.3, 20, 19.5)[0]}px ${iso(32.3, 20, 19.5)[1]}px` }}
          >
            SYNC
          </text>
          <circle cx={iso(32.2, 34, 24)[0]} cy={iso(32.2, 34, 24)[1]} r="1.8" fill="#FFFFFF" stroke={INK} strokeWidth="0.8" />
          <circle className="metaflow-s4-sync" cx={iso(32.2, 34, 24)[0]} cy={iso(32.2, 34, 24)[1]} r="1.8" fill="#A21D21" />
        </g>

        {/* LAYER 3: 3-CHANNEL INPUT MANIFOLD & SOURCE PACKETS (FOREGROUND) */}
        <g id="metaflow-s4-inputs">
          {sourceLanes.map((uPos, idx) => (
            <g key={`m4lane-${uPos}`}>
              <IsoBox iso={iso} u0={uPos - 6} u1={uPos + 6} v0={44} v1={94} h0={2} h1={6} topFill="#F5F7FA" leftFill="#ECEFF5" rightFill="#DFE4EE" stroke={INK} strokeWidth={0.95} />
              <IsoBox iso={iso} u0={uPos - 7} u1={uPos + 7} v0={88} v1={98} h0={0} h1={14} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1} />
              <circle cx={iso(uPos, 93, 14.2)[0]} cy={iso(uPos, 93, 14.2)[1]} r="1.8" fill={idx === 1 ? '#A21D21' : '#243D88'} />
            </g>
          ))}

          {/* Animated Input Packets */}
          <g className="metaflow-s4-pkt-a">
            <IsoBox iso={iso} u0={-24} u1={-16} v0={74} v1={82} h0={6.2} h1={13} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#DFE4EE" stroke={INK} strokeWidth={0.9} />
          </g>
          <g className="metaflow-s4-pkt-b">
            <IsoBox iso={iso} u0={-2} u1={6} v0={74} v1={82} h0={6.2} h1={13} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#DFE4EE" stroke="#A21D21" strokeWidth={0.9} />
          </g>
          <g className="metaflow-s4-pkt-c">
            <IsoBox iso={iso} u0={20} u1={28} v0={74} v1={82} h0={6.2} h1={13} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#DFE4EE" stroke={INK} strokeWidth={0.9} />
          </g>
        </g>

        {/* LAYER 4: RIGHT-ALIGNED ENGINEERING SPEC LEADERS */}
        <g id="metaflow-s4-leaders">
          <LeaderCallout anchorX={iso(36, -42, 54)[0]} anchorY={iso(36, -42, 54)[1]} labelX={344} label="TARGET" />
          <LeaderCallout
            className="metaflow-s4-target-active"
            anchorX={iso(54, -40.5, 38)[0]}
            anchorY={iso(54, -40.5, 38)[1]}
            labelX={344}
            label="STREAM"
            color="#243D88"
          />
          <LeaderCallout anchorX={iso(32, 34, 34)[0]} anchorY={iso(32, 34, 34)[1]} labelX={344} label="METADATA" />
        </g>
      </svg>
    </div>
  );
}
