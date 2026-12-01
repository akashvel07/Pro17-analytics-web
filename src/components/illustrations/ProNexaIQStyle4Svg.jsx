import React from 'react';
import { createIso, IsoBox, LeaderCallout } from './isoPrimitives';
import './ProNexaIQStyle4Svg.css';

const iso = createIso(168, 162);
const INK = '#2D282A';

function pts(coords) {
  return coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
}

function pathIso(coords) {
  return coords.map(([u, v, h = 0], idx) => `${idx === 0 ? 'M' : 'L'} ${iso(u, v, h).join(' ')}`).join(' ');
}

// 3 source feeds coming from bottom-left/left -> Control Tower unit
const feedErp = pathIso([[-58, 38, 4], [-58, 14, 4], [-14, 14, 4]]);
const feedCloud = pathIso([[-24, 58, 4], [-24, 24, 4], [-4, 24, 4]]);
const feedApi = pathIso([[16, 72, 4], [16, 28, 4]]);
const actOutput = pathIso([[34, -18, 6], [62, -18, 6]]);

export default function ProNexaIQStyle4Svg({ className = '' }) {
  return (
    <div className={`pronexa-s4-stage ${className}`.trim()}>
      <svg
        className="pronexa-s4-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="pronexa-s4-title pronexa-s4-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="pronexa-s4-title">ProNexaIQ Style 4 — Industrial Blueprint Control Tower</title>
        <desc id="pronexa-s4-desc">
          Monochrome isometric line-art data control tower console receiving ERP, Cloud, and API feeds, tracing a quality anomaly along the Cloud lineage plate, and resolving to verified status.
        </desc>

        {/* LAYER 1: CONDUITS & 3 SOURCE MODULES (LEFT / FOREGROUND) */}
        <g id="pronexa-s4-sources">
          <g fill="none" stroke="#B6C0D4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d={feedErp} />
            <path d={feedCloud} />
            <path d={feedApi} />
            <path d={actOutput} />
          </g>

          <path className="pronexa-s4-flow-a" d={feedErp} fill="none" stroke="#243D88" strokeWidth="1.8" strokeLinecap="round" />
          <path className="pronexa-s4-flow-c" d={feedApi} fill="none" stroke="#243D88" strokeWidth="1.8" strokeLinecap="round" />
          <path className="pronexa-s4-trace" d={feedCloud} fill="none" stroke="#A21D21" strokeWidth="2.2" strokeLinecap="round" />
          <path className="pronexa-s4-remediate" d={actOutput} fill="none" stroke="#243D88" strokeWidth="2.2" strokeLinecap="round" />

          {/* Source 1: ERP */}
          <IsoBox iso={iso} u0={-70} u1={-46} v0={38} v1={58} h0={0} h1={16} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.05} />
          <line x1={iso(-66, 44, 16)[0]} y1={iso(-66, 44, 16)[1]} x2={iso(-50, 44, 16)[0]} y2={iso(-50, 44, 16)[1]} stroke={INK} strokeWidth="0.8" />
          <line x1={iso(-66, 50, 16)[0]} y1={iso(-66, 50, 16)[1]} x2={iso(-50, 50, 16)[0]} y2={iso(-50, 50, 16)[1]} stroke={INK} strokeWidth="0.8" />

          {/* Source 2: CLOUD (Lineage Target) */}
          <IsoBox iso={iso} u0={-36} u1={-12} v0={58} v1={78} h0={0} h1={16} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.05} />
          <polygon className="pronexa-s4-alert" points={pts([[-33, 61, 16.2], [-15, 61, 16.2], [-15, 75, 16.2], [-33, 75, 16.2]])} fill="rgba(162, 29, 33, 0.16)" stroke="#A21D21" strokeWidth="1.1" />
          <circle className="pronexa-s4-ok" cx={iso(-24, 68, 16.3)[0]} cy={iso(-24, 68, 16.3)[1]} r="2.2" fill="#243D88" />

          {/* Source 3: APIs */}
          <IsoBox iso={iso} u0={4} u1={28} v0={72} v1={92} h0={0} h1={16} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.05} />
          <circle cx={iso(16, 82, 16.2)[0]} cy={iso(16, 82, 16.2)[1]} r="3.5" fill="none" stroke={INK} strokeWidth="0.85" />
        </g>

        {/* LAYER 2: 3-TIER CONTROL TOWER ANALYZER CONSOLE */}
        <g id="pronexa-s4-tower">
          <polygon points={pts([[-18, -32, -1], [38, -32, -1], [38, 30, -1], [-18, 30, -1]])} fill="#E2E6EF" />

          {/* Main Tower Base */}
          <IsoBox iso={iso} u0={-16} u1={34} v0={-30} v1={28} h0={0} h1={36} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.15} />

          {/* Upper Governance & AI Crown Unit */}
          <IsoBox iso={iso} u0={-10} u1={28} v0={-24} v1={22} h0={36} h1={64} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.15} />

          {/* Top Cooling Louvers + Circular Telemetry Radar */}
          <g stroke={INK} strokeWidth="0.75" strokeLinecap="round">
            {[-4, 1, 6, 11, 16].map((u) => (
              <line key={`p4vt-${u}`} x1={iso(u, -18, 64)[0]} y1={iso(u, -18, 64)[1]} x2={iso(u, -4, 64)[0]} y2={iso(u, -4, 64)[1]} />
            ))}
          </g>
          <ellipse cx={iso(10, 8, 64.2)[0]} cy={iso(10, 8, 64.2)[1]} rx="9" ry="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="0.95" />
          <ellipse className="pronexa-s4-ok" cx={iso(10, 8, 64.2)[0]} cy={iso(10, 8, 64.2)[1]} rx="4" ry="2" fill="rgba(36, 61, 136, 0.22)" stroke="#243D88" strokeWidth="0.9" />
          <ellipse className="pronexa-s4-alert" cx={iso(10, 8, 64.2)[0]} cy={iso(10, 8, 64.2)[1]} rx="4.2" ry="2.1" fill="rgba(162, 29, 33, 0.25)" stroke="#A21D21" strokeWidth="1" />

          {/* Front-Right LCD Status Readout (99.4% / DRIFT) */}
          <polygon points={pts([[34.2, -18, 12], [34.2, 10, 12], [34.2, 10, 26], [34.2, -18, 26]])} fill="#FFFFFF" stroke={INK} strokeWidth="0.9" />
          <text
            className="pronexa-s4-ok"
            x={iso(34.3, -4, 16)[0]}
            y={iso(34.3, -4, 16)[1]}
            textAnchor="middle"
            fill="#243D88"
            fontSize="6.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            transform="skewY(-26.565)"
            style={{ transformOrigin: `${iso(34.3, -4, 16)[0]}px ${iso(34.3, -4, 16)[1]}px` }}
          >
            99.4%
          </text>
          <text
            className="pronexa-s4-alert"
            x={iso(34.3, -4, 16)[0]}
            y={iso(34.3, -4, 16)[1]}
            textAnchor="middle"
            fill="#A21D21"
            fontSize="6.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            transform="skewY(-26.565)"
            style={{ transformOrigin: `${iso(34.3, -4, 16)[0]}px ${iso(34.3, -4, 16)[1]}px` }}
          >
            DRIFT
          </text>

          {/* Translucent Highlighted Lineage Tray Slice protruding right-back */}
          <IsoBox iso={iso} u0={28} u1={50} v0={-22} v1={6} h0={38} h1={46} topFill="#F3F5F9" leftFill="#F7F8FC" rightFill="#E5E9F2" stroke={INK} strokeWidth={1} />
          <g className="pronexa-s4-ok">
            <polygon
              points={pts([[32, -12, 46], [46, -12, 46], [46, -12, 56], [41, -12, 56], [39, -12, 59], [32, -12, 59]])}
              fill="rgba(36, 61, 136, 0.16)"
              stroke="#243D88"
              strokeWidth="1.2"
            />
          </g>
          <g className="pronexa-s4-alert">
            <polygon
              points={pts([[32, -12, 46], [46, -12, 46], [46, -12, 56], [41, -12, 56], [39, -12, 59], [32, -12, 59]])}
              fill="rgba(162, 29, 33, 0.18)"
              stroke="#A21D21"
              strokeWidth="1.2"
            />
          </g>
        </g>

        {/* LAYER 3: AUTOMATED ACTION RELAY MODULE (RIGHT) */}
        <g id="pronexa-s4-action">
          <IsoBox iso={iso} u0={62} u1={82} v0={-28} v1={-8} h0={0} h1={18} topFill="#FFFFFF" leftFill="#F3F5F9" rightFill="#E5E9F2" stroke={INK} strokeWidth={1.05} />
          <circle cx={iso(72, -18, 18.2)[0]} cy={iso(72, -18, 18.2)[1]} r="2.5" fill="none" stroke={INK} strokeWidth="0.9" />
          <circle className="pronexa-s4-ok" cx={iso(72, -18, 18.2)[0]} cy={iso(72, -18, 18.2)[1]} r="2.5" fill="#243D88" />
        </g>

        {/* LAYER 4: RIGHT-ALIGNED ENGINEERING SPEC LEADERS */}
        <g id="pronexa-s4-leaders">
          <LeaderCallout anchorX={iso(28, -24, 64)[0]} anchorY={iso(28, -24, 64)[1]} labelX={344} label="OBSERVE" />
          <LeaderCallout
            className="pronexa-s4-ok"
            anchorX={iso(44, -12, 54)[0]}
            anchorY={iso(44, -12, 54)[1]}
            labelX={344}
            label="LINEAGE"
            color="#243D88"
          />
          <LeaderCallout
            className="pronexa-s4-alert"
            anchorX={iso(44, -12, 54)[0]}
            anchorY={iso(44, -12, 54)[1]}
            labelX={344}
            label="TRACE"
            color="#A21D21"
          />
          <LeaderCallout anchorX={iso(82, -18, 12)[0]} anchorY={iso(82, -18, 12)[1]} labelX={344} label="ACTION" />
        </g>
      </svg>
    </div>
  );
}
