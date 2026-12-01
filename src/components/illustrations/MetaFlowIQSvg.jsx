import React from 'react';
import './MetaFlowIQSvg.css';

// Deterministic 2:1 isometric projection
const ORIGIN_X = 204;
const ORIGIN_Y = 146;

function iso(u, v, h = 0) {
  return [
    Math.round((ORIGIN_X + u - v) * 10) / 10,
    Math.round((ORIGIN_Y + 0.5 * (u + v) - h) * 10) / 10
  ];
}

function pts(coords) {
  return coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
}

function pathIso(coords) {
  return coords
    .map(([u, v, h = 0], idx) => {
      const [x, y] = iso(u, v, h);
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
}

function IsoBox({
  u0,
  u1,
  v0,
  v1,
  h0,
  h1,
  topFill,
  leftFill,
  rightFill,
  stroke = 'none',
  strokeWidth = 0.75
}) {
  const top = pts([
    [u0, v0, h1],
    [u1, v0, h1],
    [u1, v1, h1],
    [u0, v1, h1]
  ]);
  const left = pts([
    [u0, v1, h1],
    [u1, v1, h1],
    [u1, v1, h0],
    [u0, v1, h0]
  ]);
  const right = pts([
    [u1, v0, h1],
    [u1, v1, h1],
    [u1, v1, h0],
    [u1, v0, h0]
  ]);

  return (
    <g stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round">
      <polygon points={left} fill={leftFill} />
      <polygon points={right} fill={rightFill} />
      <polygon points={top} fill={topFill} />
    </g>
  );
}

// Feeder tracks from 3 heterogeneous sources -> Orchestration Hub
const feederAD = pathIso([
  [-74, -41, 1],
  [-44, -41, 1],
  [-44, -12, 1],
  [-22, -12, 1]
]);
const feederBD = pathIso([
  [-74, 0, 1],
  [-22, 0, 1]
]);
const feederCD = pathIso([
  [-74, 41, 1],
  [-44, 41, 1],
  [-44, 12, 1],
  [-22, 12, 1]
]);

// Ordered output track from Hub -> Target Vault
const outputBridgeD = pathIso([
  [20, 0, 1],
  [58, 0, 1]
]);

const hubLeaderAnchor = iso(8, -16, 31);
const hubLeaderD = `M ${hubLeaderAnchor[0]} ${hubLeaderAnchor[1]} L ${hubLeaderAnchor[0]} 48 L 246 48`;

export default function MetaFlowIQSvg({ className = '' }) {
  const gridU = [-80, -40, 0, 40, 80];
  const gridV = [-44, -15, 15, 44];

  return (
    <div className={`metaflowiq-stage ${className}`.trim()}>
      <svg
        className="metaflowiq-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="metaflowiq-svg-title metaflowiq-svg-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="metaflowiq-svg-title">
          MetaFlowIQ Data Integration and Orchestration Illustration
        </title>
        <desc id="metaflowiq-svg-desc">
          Isometric integration pipeline showing distinct database, SaaS, and file sources feeding a configurable metadata-driven orchestration hub, outputting a synchronized data stream into the target destination.
        </desc>

        <defs>
          <linearGradient id="metaflowiq-deck-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EFF3FA" />
          </linearGradient>

          <linearGradient id="metaflowiq-bridge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2D282A" />
            <stop offset="100%" stopColor="#3E373A" />
          </linearGradient>

          <linearGradient id="metaflowiq-card-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2D282A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#2D282A" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* ============================================================
            LAYER 1: ISOMETRIC INTEGRATION DECK & PIPELINE RAILS
            ============================================================ */}
        <g id="metaflowiq-layer-platform">
          <polygon
            points={pts([
              [-114, -70, -13],
              [114, -70, -13],
              [114, 70, -13],
              [-114, 70, -13]
            ])}
            fill="#2D282A"
            opacity="0.06"
          />

          <IsoBox
            u0={-112}
            u1={112}
            v0={-68}
            v1={68}
            h0={-8}
            h1={0}
            topFill="url(#metaflowiq-deck-grad)"
            leftFill="#DCE2EE"
            rightFill="#C5CEE2"
            stroke="#D2DAE8"
            strokeWidth={0.8}
          />

          <g stroke="#E3E8F2" strokeWidth="0.75">
            {gridU.map((u) => {
              const [x1, y1] = iso(u, -68, 0);
              const [x2, y2] = iso(u, 68, 0);
              return <line key={`mgu-${u}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
            {gridV.map((v) => {
              const [x1, y1] = iso(-112, v, 0);
              const [x2, y2] = iso(112, v, 0);
              return <line key={`mgv-${v}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>

          {/* Feeder rails from 3 sources */}
          <g fill="none" stroke="#CBD5E8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d={feederAD} />
            <path d={feederBD} />
            <path d={feederCD} />
          </g>

          {/* Ordered dual-track output bridge */}
          <polygon
            points={pts([
              [18, -10, 0.3],
              [60, -10, 0.3],
              [60, 10, 0.3],
              [18, 10, 0.3]
            ])}
            fill="#E7EDF8"
            stroke="#C7D4EC"
            strokeWidth="0.8"
          />
          <path
            d={outputBridgeD}
            fill="none"
            stroke="#243D88"
            strokeWidth="2.2"
            strokeDasharray="5 4"
            strokeOpacity="0.45"
          />
        </g>

        {/* ============================================================
            LAYER 2: THREE VISIBLY DIFFERENT ENTERPRISE SOURCES
            ============================================================ */}
        <g id="metaflowiq-layer-sources">
          {/* Source A: Database Vault (Stacked 2-tier discs) */}
          <g id="metaflowiq-source-db">
            <polygon
              points={pts([
                [-98, -54, 0.3],
                [-72, -54, 0.3],
                [-72, -28, 0.3],
                [-98, -28, 0.3]
              ])}
              fill="#2D282A"
              opacity="0.1"
            />
            <IsoBox u0={-96} u1={-74} v0={-52} v1={-30} h0={0} h1={7} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" />
            <IsoBox u0={-96} u1={-74} v0={-52} v1={-30} h0={9} h1={16} topFill="#FFFFFF" leftFill="#E4EBF8" rightFill="#C2CFE8" stroke="#243D88" strokeWidth={0.7} />
            <IsoBox u0={-96} u1={-74} v0={-52} v1={-30} h0={18} h1={24} topFill="#3A56AB" leftFill="#243D88" rightFill="#1B2E66" />
            <g transform={`translate(${iso(-90, -56, 26)[0] - 13}, ${iso(-90, -56, 26)[1] - 11})`}>
              <rect width="26" height="14" rx="4" fill="#FFFFFF" stroke="#D2DAE8" strokeWidth="0.8" />
              <text x="13" y="9.8" textAnchor="middle" fill="#2D282A" fontSize="7.4" fontWeight="800" fontFamily="var(--font-sans)">
                DB
              </text>
            </g>
          </g>

          {/* Source B: SaaS Application (Wide horizontal module) */}
          <g id="metaflowiq-source-saas">
            <polygon
              points={pts([
                [-98, -12, 0.3],
                [-72, -12, 0.3],
                [-72, 12, 0.3],
                [-98, 12, 0.3]
              ])}
              fill="#2D282A"
              opacity="0.1"
            />
            <IsoBox u0={-96} u1={-74} v0={-11} v1={11} h0={0} h1={14} topFill="#FFFFFF" leftFill="#E8EEFA" rightFill="#C7D5EE" stroke="#243D88" strokeWidth={0.75} />
            {/* SaaS top header accent */}
            <IsoBox u0={-96} u1={-74} v0={-11} v1={-4} h0={14} h1={17} topFill="#3E373A" leftFill="#2D282A" rightFill="#1C1819" />
            <circle cx={iso(-85, 11.2, 8)[0]} cy={iso(-85, 11.2, 8)[1]} r="1.8" fill="#A21D21" />
            <g transform={`translate(${iso(-100, 12, 10)[0] - 38}, ${iso(-100, 12, 10)[1] - 9})`}>
              <rect width="34" height="14" rx="4" fill="#FFFFFF" stroke="#D2DAE8" strokeWidth="0.8" />
              <text x="17" y="9.8" textAnchor="middle" fill="#2D282A" fontSize="7.2" fontWeight="800" fontFamily="var(--font-sans)">
                SAAS
              </text>
            </g>
          </g>

          {/* Source C: File / Batch Store (Stepped packet stack) */}
          <g id="metaflowiq-source-files">
            <polygon
              points={pts([
                [-98, 28, 0.3],
                [-72, 28, 0.3],
                [-72, 54, 0.3],
                [-98, 54, 0.3]
              ])}
              fill="#2D282A"
              opacity="0.1"
            />
            <IsoBox u0={-96} u1={-74} v0={30} v1={52} h0={0} h1={10} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" />
            <IsoBox u0={-94} u1={-76} v0={32} v1={50} h0={10} h1={18} topFill="#F4F7FC" leftFill="#DCE4F4" rightFill="#B7C6E3" stroke="#8FA2CC" strokeWidth={0.65} />
            <IsoBox u0={-92} u1={-82} v0={32} v1={42} h0={18} h1={21} topFill="#3A56AB" leftFill="#243D88" rightFill="#1B2E66" />
            <g transform={`translate(${iso(-92, 55, 3)[0] - 33}, ${iso(-92, 55, 3)[1] + 1})`}>
              <rect width="34" height="14" rx="4" fill="#FFFFFF" stroke="#D2DAE8" strokeWidth="0.8" />
              <text x="17" y="9.8" textAnchor="middle" fill="#2D282A" fontSize="7.2" fontWeight="800" fontFamily="var(--font-sans)">
                FILES
              </text>
            </g>
          </g>
        </g>

        {/* ============================================================
            LAYER 3: STAGE 1 ANIMATED RAW INPUT PACKETS
            ============================================================ */}
        <g id="metaflowiq-layer-raw-packets">
          {/* Packet A (from DB) */}
          <g className="metaflowiq-pkt-a">
            <IsoBox u0={-75} u1={-67} v0={-45} v1={-37} h0={1} h1={7} topFill="#FFFFFF" leftFill="#DCE4F4" rightFill="#243D88" stroke="#243D88" strokeWidth={0.7} />
          </g>
          {/* Packet B (from SaaS - crimson metadata event) */}
          <g className="metaflowiq-pkt-b">
            <IsoBox u0={-75} u1={-67} v0={-4} v1={4} h0={1} h1={7} topFill="#F8D8D9" leftFill="#CA5D60" rightFill="#A21D21" stroke="#A21D21" strokeWidth={0.7} />
          </g>
          {/* Packet C (from Files) */}
          <g className="metaflowiq-pkt-c">
            <IsoBox u0={-75} u1={-67} v0={37} v1={45} h0={1} h1={7} topFill="#FFFFFF" leftFill="#D6DFF0" rightFill="#2D282A" stroke="#2D282A" strokeWidth={0.7} />
          </g>
        </g>

        {/* ============================================================
            LAYER 4: STAGE 2 — CONFIGURABLE METADATA ORCHESTRATION HUB
            ============================================================ */}
        <g id="metaflowiq-layer-orchestration-hub">
          {/* Hub floor shadow */}
          <polygon
            points={pts([
              [-24, -24, 0.3],
              [22, -24, 0.3],
              [22, 24, 0.3],
              [-24, 24, 0.3]
            ])}
            fill="#2D282A"
            opacity="0.14"
          />

          {/* Main Hub Base Chassis */}
          <IsoBox
            u0={-22}
            u1={20}
            v0={-21}
            v1={21}
            h0={0}
            h1={16}
            topFill="#4A4245"
            leftFill="#2D282A"
            rightFill="#1C1819"
          />

          {/* White architectural deck inset */}
          <IsoBox
            u0={-19}
            u1={17}
            v0={-18}
            v1={18}
            h0={16}
            h1={19}
            topFill="#FFFFFF"
            leftFill="#DCE4F4"
            rightFill="#BAC8E4"
            stroke="#243D88"
            strokeWidth={0.7}
          />

          {/* 3 Configurable Metadata Rule Cartridges (animate sequentially!) */}
          <g className="metaflowiq-hub-slot-1">
            <IsoBox u0={-13} u1={11} v0={-15} v1={-7} h0={19} h1={29} topFill="#5C78CC" leftFill="#3A56AB" rightFill="#243D88" stroke="#1B2E66" strokeWidth={0.6} />
          </g>
          <g className="metaflowiq-hub-slot-2">
            <IsoBox u0={-13} u1={11} v0={-4} v1={4} h0={19} h1={31} topFill="#FFFFFF" leftFill="#E6ECF8" rightFill="#C2D0EC" stroke="#243D88" strokeWidth={0.75} />
            <circle className="metaflowiq-hub-crimson" cx={iso(-1, 0, 31.3)[0]} cy={iso(-1, 0, 31.3)[1]} r="2.4" fill="#A21D21" />
          </g>
          <g className="metaflowiq-hub-slot-3">
            <IsoBox u0={-13} u1={11} v0={7} v1={15} h0={19} h1={29} topFill="#5C78CC" leftFill="#3A56AB" rightFill="#243D88" stroke="#1B2E66" strokeWidth={0.6} />
          </g>

          {/* Hub micro-label */}
          <g transform={`translate(${iso(-1, 25, 0)[0] - 46}, ${iso(-1, 25, 0)[1] + 7})`}>
            <rect width="92" height="16" rx="4" fill="#2D282A" />
            <text
              x="46"
              y="10.8"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="7.4"
              fontWeight="700"
              letterSpacing="0.06em"
              fontFamily="var(--font-sans)"
            >
              METADATA HUB
            </text>
          </g>
        </g>

        {/* ============================================================
            LAYER 5: STAGE 3 — ORDERED STREAM & DESTINATION TARGET
            ============================================================ */}
        <g id="metaflowiq-layer-ordered-stream">
          {/* Synchronized uniform output packets */}
          <g className="metaflowiq-out-1">
            <IsoBox u0={20} u1={28} v0={-4} v1={4} h0={1} h1={7} topFill="#5C78CC" leftFill="#3A56AB" rightFill="#243D88" stroke="#1B2E66" strokeWidth={0.65} />
          </g>
          <g className="metaflowiq-out-2">
            <IsoBox u0={20} u1={28} v0={-4} v1={4} h0={1} h1={7} topFill="#FFFFFF" leftFill="#DCE4F4" rightFill="#243D88" stroke="#243D88" strokeWidth={0.65} />
          </g>
          <g className="metaflowiq-out-3">
            <IsoBox u0={20} u1={28} v0={-4} v1={4} h0={1} h1={7} topFill="#5C78CC" leftFill="#3A56AB" rightFill="#243D88" stroke="#1B2E66" strokeWidth={0.65} />
          </g>
        </g>

        {/* Destination Target Platform */}
        <g id="metaflowiq-layer-target">
          <polygon
            points={pts([
              [56, -20, 0.3],
              [96, -20, 0.3],
              [96, 20, 0.3],
              [56, 20, 0.3]
            ])}
            fill="#2D282A"
            opacity="0.12"
          />
          {/* Target Base */}
          <IsoBox u0={58} u1={94} v0={-18} v1={18} h0={0} h1={10} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" />
          {/* Ordered stacked target tiers */}
          <IsoBox u0={61} u1={91} v0={-15} v1={15} h0={10} h1={20} topFill="#FFFFFF" leftFill="#E6ECF8" rightFill="#C4D2EC" stroke="#243D88" strokeWidth={0.75} />
          <IsoBox u0={64} u1={88} v0={-12} v1={12} h0={20} h1={28} topFill="#3A56AB" leftFill="#243D88" rightFill="#1B2E66" />

          {/* Active completion indicator dot */}
          <circle
            className="metaflowiq-target-ready"
            cx={iso(76, 0, 29)[0]}
            cy={iso(76, 0, 29)[1]}
            r="3.4"
            fill="#FFFFFF"
            stroke="#243D88"
            strokeWidth="1.4"
          />

          <g transform={`translate(${iso(76, 24, 0)[0] - 28}, ${iso(76, 24, 0)[1] + 5})`}>
            <rect width="56" height="15" rx="4" fill="#E9EEF9" stroke="#C5D2EC" strokeWidth="0.8" />
            <text x="28" y="10.2" textAnchor="middle" fill="#243D88" fontSize="7.4" fontWeight="800" fontFamily="var(--font-sans)">
              TARGET
            </text>
          </g>
        </g>

        {/* ============================================================
            LAYER 6: ORCHESTRATION WORKFLOW STATUS CARD
            ============================================================ */}
        <g id="metaflowiq-layer-workflow-ui">
          <path
            d={hubLeaderD}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />

          <g transform="translate(246, 12)">
            <rect x="2" y="3" width="158" height="74" rx="8" fill="url(#metaflowiq-card-shadow)" />
            <rect
              x="0"
              y="0"
              width="158"
              height="74"
              rx="8"
              fill="#FFFFFF"
              stroke="#D6DEEE"
              strokeWidth="1.1"
            />

            {/* Header */}
            <path
              d="M 0 8 A 8 8 0 0 1 8 0 L 150 0 A 8 8 0 0 1 158 8 L 158 20 L 0 20 Z"
              fill="#2D282A"
            />
            <circle cx="11" cy="10" r="2.6" fill="#A21D21" />
            <text
              x="18"
              y="13"
              fill="#FFFFFF"
              fontSize="8.2"
              fontWeight="700"
              letterSpacing="0.06em"
              fontFamily="var(--font-sans)"
            >
              PIPELINE ORCHESTRATION
            </text>

            {/* 3 Purposeful Stage Rows */}
            <g className="metaflowiq-stage-pill-1">
              <rect x="10" y="26" width="138" height="13" rx="3.5" fill="#F1F4FB" />
              <circle cx="19" cy="32.5" r="2.6" fill="#243D88" />
              <text x="27" y="35.3" fill="#2D282A" fontSize="7.5" fontWeight="700" fontFamily="var(--font-sans)">
                01 CONNECT
              </text>
              <text x="140" y="35.3" textAnchor="end" fill="#243D88" fontSize="7" fontWeight="700" fontFamily="var(--font-mono)">
                3 SOURCES
              </text>
            </g>

            <g className="metaflowiq-stage-pill-2">
              <rect x="10" y="42" width="138" height="13" rx="3.5" fill="#F1F4FB" />
              <circle cx="19" cy="48.5" r="2.6" fill="#A21D21" />
              <text x="27" y="51.3" fill="#2D282A" fontSize="7.5" fontWeight="700" fontFamily="var(--font-sans)">
                02 ORCHESTRATE
              </text>
              <text x="140" y="51.3" textAnchor="end" fill="#6E686A" fontSize="7" fontWeight="700" fontFamily="var(--font-mono)">
                METADATA
              </text>
            </g>

            <g className="metaflowiq-stage-pill-3">
              <rect x="10" y="58" width="138" height="13" rx="3.5" fill="#243D88" />
              <circle cx="19" cy="64.5" r="2.6" fill="#FFFFFF" />
              <text x="27" y="67.3" fill="#FFFFFF" fontSize="7.5" fontWeight="700" fontFamily="var(--font-sans)">
                03 AUTOMATE
              </text>
              <text x="140" y="67.3" textAnchor="end" fill="#DCE4F7" fontSize="7" fontWeight="700" fontFamily="var(--font-mono)">
                STREAM OK
              </text>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
