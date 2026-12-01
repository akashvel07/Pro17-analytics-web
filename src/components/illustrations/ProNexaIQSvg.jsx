import React from 'react';
import './ProNexaIQSvg.css';

// Deterministic 2:1 isometric projection
const ORIGIN_X = 200;
const ORIGIN_Y = 144;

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

// Lineage conduit paths connecting the 3 sources -> Control Tower -> Action node
const conduit1D = pathIso([
  [-72, -44, 0.8],
  [-20, -44, 0.8],
  [-20, -2, 0.8],
  [4, -2, 0.8]
]);

const conduit2D = pathIso([
  [-72, 0, 0.8],
  [-28, 0, 0.8],
  [-28, 15, 0.8],
  [2, 15, 0.8]
]);

const conduit3D = pathIso([
  [-72, 44, 0.8],
  [-20, 44, 0.8],
  [-20, 28, 0.8],
  [4, 28, 0.8]
]);

const actionPathD = pathIso([
  [44, 15, 0.8],
  [66, 15, 0.8],
  [66, 38, 0.8],
  [74, 38, 0.8]
]);

const towerCrownAnchor = iso(22, 15, 62);
const towerTelemetryD = `M ${towerCrownAnchor[0]} ${towerCrownAnchor[1]} L ${towerCrownAnchor[0]} 49 L 246 49`;
const src2Center = iso(-84, 0, 1);
const towerCenter = iso(22, 15, 58);

export default function ProNexaIQSvg({ className = '' }) {
  const gridU = [-80, -40, 0, 40, 80];
  const gridV = [-48, -16, 16, 48];

  return (
    <div className={`pronexaiq-stage ${className}`.trim()}>
      <svg
        className="pronexaiq-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="pronexaiq-svg-title pronexaiq-svg-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="pronexaiq-svg-title">
          ProNexaIQ AI-Powered Data Control Tower Illustration
        </title>
        <desc id="pronexaiq-svg-desc">
          Isometric data observability scene showing three enterprise sources feeding a data control tower, a quality anomaly traced via upstream lineage to Source 2, and a verified resolution triggering automated workflow action.
        </desc>

        <defs>
          <linearGradient id="pronexaiq-deck-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EFF3FA" />
          </linearGradient>

          <linearGradient id="pronexaiq-tower-glass" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DCE4F5" />
          </linearGradient>

          <linearGradient id="pronexaiq-card-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2D282A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#2D282A" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* ============================================================
            LAYER 1: ISOMETRIC OBSERVATORY PLATFORM & LINEAGE BUSES
            ============================================================ */}
        <g id="pronexaiq-layer-platform">
          <polygon
            points={pts([
              [-114, -72, -13],
              [114, -72, -13],
              [114, 72, -13],
              [-114, 72, -13]
            ])}
            fill="#2D282A"
            opacity="0.06"
          />

          <IsoBox
            u0={-112}
            u1={112}
            v0={-70}
            v1={70}
            h0={-8}
            h1={0}
            topFill="url(#pronexaiq-deck-grad)"
            leftFill="#DCE2EE"
            rightFill="#C5CEE2"
            stroke="#D2DAE8"
            strokeWidth={0.8}
          />

          {/* Architectural deck grid */}
          <g stroke="#E3E8F2" strokeWidth="0.75">
            {gridU.map((u) => {
              const [x1, y1] = iso(u, -70, 0);
              const [x2, y2] = iso(u, 70, 0);
              return <line key={`pgu-${u}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
            {gridV.map((v) => {
              const [x1, y1] = iso(-112, v, 0);
              const [x2, y2] = iso(112, v, 0);
              return <line key={`pgv-${v}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>

          {/* Base Conduit Traces */}
          <g fill="none" stroke="#CBD5E8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d={conduit1D} />
            <path d={conduit2D} />
            <path d={conduit3D} />
            <path d={actionPathD} />
          </g>

          {/* Steady multi-source ingestion pulses (Sources 1 & 3) */}
          <path
            className="pronexaiq-flow-1"
            d={conduit1D}
            fill="none"
            stroke="#3A56AB"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            className="pronexaiq-flow-3"
            d={conduit3D}
            fill="none"
            stroke="#3A56AB"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Lineage Trace Path (Upstream Crimson Trace on Source 2) */}
          <path
            className="pronexaiq-lineage-trace"
            d={conduit2D}
            fill="none"
            stroke="#A21D21"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Downstream Remediation Flow (Source 2 -> Tower -> Action Node) */}
          <path
            className="pronexaiq-remediate-flow"
            d={`${conduit2D} M ${iso(44, 15, 0.8)[0]} ${iso(44, 15, 0.8)[1]} ${actionPathD.replace(/^M [^ ]+ [^ ]+/, '')}`}
            fill="none"
            stroke="#243D88"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>

        {/* ============================================================
            LAYER 2: THREE DISTINCT ENTERPRISE DATA SOURCES
            ============================================================ */}
        <g id="pronexaiq-layer-sources">
          {/* Source 1: ERP / Core Ledger (Back-Left) */}
          <g id="pronexaiq-source-erp">
            <polygon
              points={pts([
                [-98, -58, 0.3],
                [-70, -58, 0.3],
                [-70, -30, 0.3],
                [-98, -30, 0.3]
              ])}
              fill="#2D282A"
              opacity="0.1"
            />
            <IsoBox u0={-96} u1={-72} v0={-56} v1={-32} h0={0} h1={8} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" />
            <IsoBox u0={-95} u1={-73} v0={-55} v1={-33} h0={10} h1={18} topFill="#FFFFFF" leftFill="#E2E8F5" rightFill="#C2CFE8" stroke="#243D88" strokeWidth={0.65} />
            <IsoBox u0={-95} u1={-73} v0={-55} v1={-33} h0={20} h1={26} topFill="#3A56AB" leftFill="#243D88" rightFill="#1B2E66" />
            <g transform={`translate(${iso(-88, -60, 29)[0] - 14}, ${iso(-88, -60, 29)[1] - 12})`}>
              <rect width="28" height="14" rx="4" fill="#FFFFFF" stroke="#D2DAE8" strokeWidth="0.8" />
              <text x="14" y="9.8" textAnchor="middle" fill="#2D282A" fontSize="7.5" fontWeight="800" fontFamily="var(--font-sans)">
                ERP
              </text>
            </g>
          </g>

          {/* Source 2: Cloud Warehouse (Mid-Left - Lineage Target) */}
          <g id="pronexaiq-source-cloud">
            {/* Root-cause lineage highlight ring */}
            <ellipse
              className="pronexaiq-source2-alert"
              cx={src2Center[0]}
              cy={src2Center[1]}
              rx="23"
              ry="12"
              fill="rgba(162, 29, 33, 0.14)"
              stroke="#A21D21"
              strokeWidth="1.6"
            />
            <polygon
              points={pts([
                [-98, -14, 0.3],
                [-70, -14, 0.3],
                [-70, 14, 0.3],
                [-98, 14, 0.3]
              ])}
              fill="#2D282A"
              opacity="0.1"
            />
            <IsoBox u0={-96} u1={-72} v0={-12} v1={12} h0={0} h1={15} topFill="#FFFFFF" leftFill="#E6ECF8" rightFill="#C5D2EC" stroke="#243D88" strokeWidth={0.75} />
            <IsoBox u0={-92} u1={-76} v0={-8} v1={8} h0={15} h1={23} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" />
            <circle cx={iso(-84, 8.2, 19)[0]} cy={iso(-84, 8.2, 19)[1]} r="2" fill="#243D88" />
            <circle className="pronexaiq-source2-alert" cx={iso(-84, 8.2, 19)[0]} cy={iso(-84, 8.2, 19)[1]} r="2.2" fill="#A21D21" />
            <g transform={`translate(${iso(-100, 14, 12)[0] - 42}, ${iso(-100, 14, 12)[1] - 11})`}>
              <rect width="38" height="14" rx="4" fill="#FFFFFF" stroke="#D2DAE8" strokeWidth="0.8" />
              <text x="19" y="9.8" textAnchor="middle" fill="#2D282A" fontSize="7.2" fontWeight="800" fontFamily="var(--font-sans)">
                CLOUD
              </text>
            </g>
          </g>

          {/* Source 3: API / Event Stream (Front-Left) */}
          <g id="pronexaiq-source-api">
            <polygon
              points={pts([
                [-98, 30, 0.3],
                [-70, 30, 0.3],
                [-70, 58, 0.3],
                [-98, 58, 0.3]
              ])}
              fill="#2D282A"
              opacity="0.1"
            />
            <IsoBox u0={-96} u1={-72} v0={32} v1={56} h0={0} h1={12} topFill="#3E373A" leftFill="#2D282A" rightFill="#1C1819" />
            <IsoBox u0={-94} u1={-74} v0={34} v1={54} h0={12} h1={20} topFill="#FFFFFF" leftFill="#DCE4F4" rightFill="#B8C7E4" stroke="#243D88" strokeWidth={0.7} />
            <g transform={`translate(${iso(-92, 58, 4)[0] - 31}, ${iso(-92, 58, 4)[1] + 2})`}>
              <rect width="30" height="14" rx="4" fill="#FFFFFF" stroke="#D2DAE8" strokeWidth="0.8" />
              <text x="15" y="9.8" textAnchor="middle" fill="#2D282A" fontSize="7.5" fontWeight="800" fontFamily="var(--font-sans)">
                APIs
              </text>
            </g>
          </g>
        </g>

        {/* ============================================================
            LAYER 3: PRO-NEXA-IQ CONTROL TOWER (GOVERN / OBSERVE / ACT)
            ============================================================ */}
        <g id="pronexaiq-layer-control-tower">
          {/* Soft architectural shadow */}
          <polygon
            points={pts([
              [0, -8, 0.3],
              [48, -8, 0.3],
              [48, 40, 0.3],
              [0, 40, 0.3]
            ])}
            fill="#2D282A"
            opacity="0.14"
          />

          {/* Tier 1: Foundation & Ingestion Plinth */}
          <IsoBox
            u0={2}
            u1={44}
            v0={-6}
            v1={36}
            h0={0}
            h1={14}
            topFill="#4A4245"
            leftFill="#2D282A"
            rightFill="#1C1819"
          />

          {/* Input port indicators on left-back face */}
          <circle cx={iso(2, 0, 7)[0]} cy={iso(2, 0, 7)[1]} r="1.8" fill="#3A56AB" />
          <circle cx={iso(2, 15, 7)[0]} cy={iso(2, 15, 7)[1]} r="2" fill="#A21D21" />
          <circle cx={iso(2, 28, 7)[0]} cy={iso(2, 28, 7)[1]} r="1.8" fill="#3A56AB" />

          {/* Tier 2: Governance Core (Crisp White & Brand Blue) */}
          <IsoBox
            u0={6}
            u1={40}
            v0={-2}
            v1={32}
            h0={14}
            h1={38}
            topFill="#FFFFFF"
            leftFill="url(#pronexaiq-tower-glass)"
            rightFill="#C1CFE9"
            stroke="#243D88"
            strokeWidth={0.85}
          />
          {/* Governance horizontal telemetry bands */}
          <IsoBox u0={5.5} u1={40.5} v0={-2.5} v1={32.5} h0={23} h1={26} topFill="#3A56AB" leftFill="#243D88" rightFill="#1B2E66" />

          {/* Tier 3: AI Observation Deck & Radar Crown */}
          <IsoBox
            u0={10}
            u1={36}
            v0={2}
            v1={28}
            h0={38}
            h1={54}
            topFill="#3E373A"
            leftFill="#2D282A"
            rightFill="#1C1819"
          />
          {/* Tower Top Trim */}
          <IsoBox
            u0={13}
            u1={33}
            v0={5}
            v1={25}
            h0={54}
            h1={59}
            topFill="#3A56AB"
            leftFill="#243D88"
            rightFill="#1B2E66"
          />

          {/* Expanding Anomaly Pulse Ring at Tower Crown */}
          <ellipse
            className="pronexaiq-anomaly-ring"
            cx={towerCenter[0]}
            cy={towerCenter[1]}
            rx="22"
            ry="11"
            fill="rgba(162, 29, 33, 0.16)"
            stroke="#A21D21"
            strokeWidth="1.6"
          />

          {/* Crown Status Beacon (Switches Brand Blue <-> Crimson Anomaly) */}
          <circle
            className="pronexaiq-beacon-blue"
            cx={towerCrownAnchor[0]}
            cy={towerCrownAnchor[1] - 1}
            r="4.2"
            fill="#243D88"
            stroke="#FFFFFF"
            strokeWidth="1.4"
          />
          <circle
            className="pronexaiq-beacon-crimson"
            cx={towerCrownAnchor[0]}
            cy={towerCrownAnchor[1] - 1}
            r="4.4"
            fill="#A21D21"
            stroke="#FFFFFF"
            strokeWidth="1.4"
          />

          {/* Control Tower Micro-Label */}
          <g transform={`translate(${iso(22, 37, 2)[0] - 46}, ${iso(22, 37, 2)[1] + 8})`}>
            <rect width="84" height="16" rx="4" fill="#2D282A" />
            <text
              x="42"
              y="11"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="7.6"
              fontWeight="700"
              letterSpacing="0.06em"
              fontFamily="var(--font-sans)"
            >
              CONTROL TOWER
            </text>
          </g>
        </g>

        {/* ============================================================
            LAYER 4: AUTOMATED ACTION TRIGGER NODE (ACT)
            ============================================================ */}
        <g id="pronexaiq-layer-action">
          <polygon
            points={pts([
              [70, 26, 0.3],
              [96, 26, 0.3],
              [96, 52, 0.3],
              [70, 52, 0.3]
            ])}
            fill="#2D282A"
            opacity="0.1"
          />
          <IsoBox
            u0={72}
            u1={94}
            v0={28}
            v1={50}
            h0={0}
            h1={14}
            topFill="#FFFFFF"
            leftFill="#E5ECF8"
            rightFill="#C4D2EC"
            stroke="#243D88"
            strokeWidth={0.8}
          />
          <IsoBox
            u0={77}
            u1={89}
            v0={33}
            v1={45}
            h0={14}
            h1={19}
            topFill="#3A56AB"
            leftFill="#243D88"
            rightFill="#1B2E66"
          />
          <circle
            className="pronexaiq-action-pulse"
            cx={iso(83, 39, 20)[0]}
            cy={iso(83, 39, 20)[1]}
            r="3"
            fill="#243D88"
            stroke="#FFFFFF"
            strokeWidth="1"
          />
          <g transform={`translate(${iso(83, 55, 0)[0] - 18}, ${iso(83, 55, 0)[1] + 2})`}>
            <rect width="36" height="14" rx="4" fill="#E9EEF9" stroke="#C5D2EC" strokeWidth="0.8" />
            <text x="18" y="9.8" textAnchor="middle" fill="#243D88" fontSize="7.5" fontWeight="800" fontFamily="var(--font-sans)">
              ACT
            </text>
          </g>
        </g>

        {/* ============================================================
            LAYER 5: TELEMETRY CONNECTOR & QUALITY CONSOLE CARD
            ============================================================ */}
        <g id="pronexaiq-layer-console-ui">
          <path
            d={towerTelemetryD}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />

          <g transform="translate(246, 12)">
            <rect x="2" y="3" width="158" height="72" rx="8" fill="url(#pronexaiq-card-shadow)" />
            <rect
              x="0"
              y="0"
              width="158"
              height="72"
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
            <circle className="pronexaiq-beacon-blue" cx="11" cy="10" r="2.6" fill="#5C78CC" />
            <circle className="pronexaiq-beacon-crimson" cx="11" cy="10" r="2.6" fill="#A21D21" />
            <text
              x="18"
              y="13"
              fill="#FFFFFF"
              fontSize="8.2"
              fontWeight="700"
              letterSpacing="0.06em"
              fontFamily="var(--font-sans)"
            >
              QUALITY &amp; LINEAGE
            </text>

            {/* Quality Bar Track */}
            <text x="12" y="33" fill="#6E686A" fontSize="8" fontWeight="600" fontFamily="var(--font-sans)">
              SCORE
            </text>
            <rect x="52" y="27" width="94" height="6" rx="3" fill="#ECEFF6" />
            <rect className="pronexaiq-quality-bar" x="52" y="27" width="94" height="6" rx="3" fill="#243D88" />

            {/* Healthy / Resolved Status Row */}
            <g className="pronexaiq-console-healthy">
              <text x="12" y="50" fill="#2D282A" fontSize="9.5" fontWeight="800" fontFamily="var(--font-mono)">
                99.4%
              </text>
              <rect x="52" y="39" width="94" height="14" rx="4" fill="#E9EEF9" />
              <circle cx="62" cy="46" r="3.8" fill="#243D88" />
              <path
                d="M 60.4 46 L 61.6 47.3 L 63.8 44.8"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x="70" y="49" fill="#243D88" fontSize="7.8" fontWeight="800" fontFamily="var(--font-sans)">
                VERIFIED
              </text>
              <text x="12" y="64" fill="#6E686A" fontSize="7.4" fontWeight="600" fontFamily="var(--font-sans)">
                GOVERNANCE · ALL SOURCES OK
              </text>
            </g>

            {/* Anomaly / Lineage Trace Row */}
            <g className="pronexaiq-console-alert">
              <text x="12" y="50" fill="#A21D21" fontSize="9.5" fontWeight="800" fontFamily="var(--font-mono)">
                DRIFT
              </text>
              <rect x="52" y="39" width="94" height="14" rx="4" fill="#FBECEC" stroke="#A21D21" strokeWidth="0.6" />
              <circle cx="62" cy="46" r="3.2" fill="#A21D21" />
              <text x="70" y="49" fill="#A21D21" fontSize="7.8" fontWeight="800" fontFamily="var(--font-sans)">
                TRACE: CLOUD
              </text>
              <text x="12" y="64" fill="#A21D21" fontSize="7.4" fontWeight="600" fontFamily="var(--font-sans)">
                ISOLATING SOURCE ANOMALY
              </text>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
