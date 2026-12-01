import React from 'react';
import './BinaraIQSvg.css';

// Deterministic 2:1 isometric projection:
// +u goes down-right (lane flow), +v goes down-left, +h goes straight up.
const ORIGIN_X = 206;
const ORIGIN_Y = 142;

function iso(u, v, h = 0) {
  return [
    Math.round((ORIGIN_X + u - v) * 10) / 10,
    Math.round((ORIGIN_Y + 0.5 * (u + v) - h) * 10) / 10
  ];
}

function pts(coords) {
  return coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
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

// Precompute key coordinates for precision alignment
const readerAnchor = iso(-12, 30, 63);
const recordAnchor = [246, 46];
const telemetryPathD = `M ${readerAnchor[0]} ${readerAnchor[1]} L ${readerAnchor[0]} 46 L ${recordAnchor[0]} ${recordAnchor[1]}`;

const pinAnchor = iso(64, 30, 40);
const destCenter = iso(64, 30, 0.5);

export default function BinaraIQSvg({ className = '' }) {
  // Subtle isometric floor grid lines
  const gridU = [-80, -40, 0, 40, 80];
  const gridV = [-48, -16, 16, 48];

  // Stocked rack containers (cool architectural slate/blue)
  const rackBoxes = [
    // Lower tier
    { u0: 32, u1: 58, v0: -54, v1: -28, h0: 4, h1: 20, top: '#FFFFFF', left: '#DCE4F4', right: '#B8C7E4' },
    { u0: 66, u1: 94, v0: -54, v1: -28, h0: 4, h1: 20, top: '#F5F7FC', left: '#CBD6EC', right: '#A5B7DC' },
    // Upper tier
    { u0: 32, u1: 58, v0: -54, v1: -28, h0: 27, h1: 42, top: '#F5F7FC', left: '#D4DDF0', right: '#AEBEE0' },
    { u0: 68, u1: 94, v0: -54, v1: -28, h0: 27, h1: 40, top: '#FFFFFF', left: '#E1E8F7', right: '#BFCCE8' }
  ];

  return (
    <div className={`binaraiq-stage ${className}`.trim()}>
      <svg
        className="binaraiq-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="binaraiq-svg-title binaraiq-svg-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="binaraiq-svg-title">
          BinaraIQ Connected Asset Intelligence Illustration
        </title>
        <desc id="binaraiq-svg-desc">
          Isometric warehouse receiving workflow showing a tagged pallet moving through a UHF checkpoint reader, triggering a location marker update at Bay B-04 and resolving the asset record.
        </desc>

        <defs>
          <linearGradient id="binaraiq-floor-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EFF3FA" />
          </linearGradient>

          <linearGradient id="binaraiq-beam-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A21D21" stopOpacity="0.42" />
            <stop offset="65%" stopColor="#243D88" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#243D88" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient id="binaraiq-card-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2D282A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#2D282A" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* ============================================================
            LAYER 1: ISOMETRIC WAREHOUSE PLATFORM & TRANSIT LANE
            ============================================================ */}
        <g id="binaraiq-layer-platform">
          {/* Soft ambient ground shadow under platform */}
          <polygon
            points={pts([
              [-112, -74, -13],
              [118, -74, -13],
              [118, 75, -13],
              [-112, 75, -13]
            ])}
            fill="#2D282A"
            opacity="0.06"
          />

          {/* Isometric Floor Slab */}
          <IsoBox
            u0={-110}
            u1={115}
            v0={-72}
            v1={72}
            h0={-8}
            h1={0}
            topFill="url(#binaraiq-floor-grad)"
            leftFill="#DCE2EE"
            rightFill="#C5CEE2"
            stroke="#D2DAE8"
            strokeWidth={0.8}
          />

          {/* Subtle architectural floor grid */}
          <g stroke="#E3E8F2" strokeWidth="0.75">
            {gridU.map((u) => {
              const [x1, y1] = iso(u, -72, 0);
              const [x2, y2] = iso(u, 72, 0);
              return <line key={`gu-${u}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
            {gridV.map((v) => {
              const [x1, y1] = iso(-110, v, 0);
              const [x2, y2] = iso(115, v, 0);
              return <line key={`gv-${v}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>

          {/* Inbound Receiving Apron */}
          <polygon
            points={pts([
              [-98, 12, 0.2],
              [-60, 12, 0.2],
              [-60, 48, 0.2],
              [-98, 48, 0.2]
            ])}
            fill="#E6ECF7"
            stroke="#CBD6EC"
            strokeWidth="0.8"
          />

          {/* Transit Lane Track */}
          <polygon
            points={pts([
              [-60, 16, 0.2],
              [86, 16, 0.2],
              [86, 44, 0.2],
              [-60, 44, 0.2]
            ])}
            fill="#EDF1F9"
          />

          {/* Dashed center route line from Receiving through Checkpoint to Bay B-04 */}
          <line
            x1={iso(-80, 30, 0.4)[0]}
            y1={iso(-80, 30, 0.4)[1]}
            x2={iso(64, 30, 0.4)[0]}
            y2={iso(64, 30, 0.4)[1]}
            stroke="#94A7D1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Zone Micro-Labels */}
          <g transform={`translate(${iso(-88, 56, 0)[0]}, ${iso(-88, 56, 0)[1]}) rotate(26.565)`}>
            <text
              x="0"
              y="0"
              fill="#6E686A"
              fontSize="8.5"
              fontWeight="700"
              letterSpacing="0.08em"
              fontFamily="var(--font-sans)"
            >
              RECEIVING
            </text>
          </g>

          <g transform={`translate(${iso(48, 55, 0)[0]}, ${iso(48, 55, 0)[1]}) rotate(26.565)`}>
            <text
              x="0"
              y="0"
              fill="#243D88"
              fontSize="9"
              fontWeight="800"
              letterSpacing="0.08em"
              fontFamily="var(--font-sans)"
            >
              BAY B-04
            </text>
          </g>
        </g>

        {/* ============================================================
            LAYER 2: STATIC WAREHOUSE STORAGE RACK & STAGING CRATE
            ============================================================ */}
        <g id="binaraiq-layer-storage">
          {/* Inbound staged pallet at back-left */}
          <polygon
            points={pts([
              [-96, -48, 0.3],
              [-70, -48, 0.3],
              [-70, -22, 0.3],
              [-96, -22, 0.3]
            ])}
            fill="#2D282A"
            opacity="0.1"
          />
          <IsoBox
            u0={-95}
            u1={-71}
            v0={-47}
            v1={-23}
            h0={0}
            h1={4}
            topFill="#4A4245"
            leftFill="#2D282A"
            rightFill="#1C1819"
          />
          <IsoBox
            u0={-93}
            u1={-73}
            v0={-45}
            v1={-25}
            h0={4}
            h1={18}
            topFill="#F5F7FC"
            leftFill="#D5DEF0"
            rightFill="#B4C3E2"
            stroke="#9EB0D4"
            strokeWidth={0.6}
          />

          {/* 2-Tier Warehouse Storage Rack (Back-Right) */}
          <g id="binaraiq-storage-rack">
            {/* Floor shadow under rack */}
            <polygon
              points={pts([
                [24, -60, 0.2],
                [104, -60, 0.2],
                [104, -20, 0.2],
                [24, -20, 0.2]
              ])}
              fill="#2D282A"
              opacity="0.08"
            />

            {/* Back uprights */}
            <IsoBox u0={25} u1={29} v0={-59} v1={-55} h0={0} h1={48} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" />
            <IsoBox u0={97} u1={101} v0={-59} v1={-55} h0={0} h1={48} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" />

            {/* Lower shelf deck */}
            <IsoBox u0={25} u1={101} v0={-59} v1={-22} h0={2} h1={4.5} topFill="#DCE4F4" leftFill="#2D282A" rightFill="#1C1819" />

            {/* Lower tier containers */}
            {rackBoxes.slice(0, 2).map((b, i) => (
              <IsoBox
                key={`rack-low-${i}`}
                u0={b.u0}
                u1={b.u1}
                v0={b.v0}
                v1={b.v1}
                h0={b.h0}
                h1={b.h1}
                topFill={b.top}
                leftFill={b.left}
                rightFill={b.right}
                stroke="#9FB0D4"
                strokeWidth={0.6}
              />
            ))}

            {/* Upper shelf deck */}
            <IsoBox u0={25} u1={101} v0={-59} v1={-22} h0={24} h1={27} topFill="#DCE4F4" leftFill="#2D282A" rightFill="#1C1819" />

            {/* Upper tier containers */}
            {rackBoxes.slice(2, 4).map((b, i) => (
              <IsoBox
                key={`rack-high-${i}`}
                u0={b.u0}
                u1={b.u1}
                v0={b.v0}
                v1={b.v1}
                h0={b.h0}
                h1={b.h1}
                topFill={b.top}
                leftFill={b.left}
                rightFill={b.right}
                stroke="#9FB0D4"
                strokeWidth={0.6}
              />
            ))}

            {/* Front uprights */}
            <IsoBox u0={25} u1={29} v0={-26} v1={-22} h0={0} h1={48} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" />
            <IsoBox u0={61} u1={65} v0={-26} v1={-22} h0={0} h1={48} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" />
            <IsoBox u0={97} u1={101} v0={-26} v1={-22} h0={0} h1={48} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" />

            {/* Top frame rail */}
            <IsoBox u0={25} u1={101} v0={-26} v1={-22} h0={46} h1={48} topFill="#3E373A" leftFill="#2D282A" rightFill="#1C1819" />
          </g>
        </g>

        {/* ============================================================
            LAYER 3: DESTINATION BAY PAD (BAY B-04)
            ============================================================ */}
        <g id="binaraiq-layer-destination">
          {/* Destination pad base */}
          <polygon
            points={pts([
              [48, 15, 0.3],
              [80, 15, 0.3],
              [80, 45, 0.3],
              [48, 45, 0.3]
            ])}
            fill="#DCE5F7"
            stroke="#243D88"
            strokeWidth="1.2"
            strokeDasharray="5 3"
          />

          {/* Expanding isometric target ring on verification */}
          <g className="binaraiq-dest-ring">
            <ellipse
              cx={destCenter[0]}
              cy={destCenter[1]}
              rx="22"
              ry="11"
              fill="rgba(36, 61, 136, 0.14)"
              stroke="#243D88"
              strokeWidth="1.5"
            />
          </g>
        </g>

        {/* ============================================================
            LAYER 4: CHECKPOINT PORTAL - BACK PILLAR & FLOOR STRIP
            ============================================================ */}
        <g id="binaraiq-layer-checkpoint-back">
          {/* Floor reader pad across lane */}
          <polygon
            points={pts([
              [-16, 12, 0.35],
              [-8, 12, 0.35],
              [-8, 48, 0.35],
              [-16, 48, 0.35]
            ])}
            fill="#2D282A"
            opacity="0.22"
          />
          {/* Back gantry pillar (behind moving pallet) */}
          <IsoBox
            u0={-16}
            u1={-7}
            v0={5}
            v1={13}
            h0={0}
            h1={52}
            topFill="#4A4245"
            leftFill="#2D282A"
            rightFill="#1C1819"
          />
          <IsoBox
            u0={-18}
            u1={-5}
            v0={3}
            v1={15}
            h0={0}
            h1={3}
            topFill="#5C5356"
            leftFill="#2D282A"
            rightFill="#1C1819"
          />
        </g>

        {/* ============================================================
            LAYER 5: MOVING TAGGED ASSET (HERO PALLET)
            Starts at (-80, 30) and moves +144u along lane to (+64, 30)
            ============================================================ */}
        <g id="binaraiq-layer-moving-asset" className="binaraiq-moving-asset">
          {/* Soft floor shadow */}
          <polygon
            points={pts([
              [-93, 18, 0.4],
              [-66, 18, 0.4],
              [-66, 43, 0.4],
              [-93, 43, 0.4]
            ])}
            fill="#2D282A"
            opacity="0.16"
          />

          {/* Pallet base */}
          <IsoBox
            u0={-92}
            u1={-68}
            v0={18}
            v1={42}
            h0={0.5}
            h1={4.5}
            topFill="#52484C"
            leftFill="#2D282A"
            rightFill="#1C1819"
          />
          {/* Pallet fork-slot details on left-front face */}
          <polygon
            points={pts([
              [-88, 42.1, 1],
              [-82, 42.1, 1],
              [-82, 42.1, 3.2],
              [-88, 42.1, 3.2]
            ])}
            fill="#141112"
          />
          <polygon
            points={pts([
              [-78, 42.1, 1],
              [-72, 42.1, 1],
              [-72, 42.1, 3.2],
              [-78, 42.1, 3.2]
            ])}
            fill="#141112"
          />

          {/* Main cargo container */}
          <IsoBox
            u0={-90}
            u1={-70}
            v0={20}
            v1={40}
            h0={4.5}
            h1={22.5}
            topFill="#FFFFFF"
            leftFill="#EBF0FA"
            rightFill="#C7D4EE"
            stroke="#243D88"
            strokeWidth={0.85}
          />

          {/* Brand-blue top strapping band */}
          <polygon
            points={pts([
              [-82, 20, 22.6],
              [-78, 20, 22.6],
              [-78, 40, 22.6],
              [-82, 40, 22.6]
            ])}
            fill="#243D88"
          />
          <polygon
            points={pts([
              [-82, 40.1, 4.6],
              [-78, 40.1, 4.6],
              [-78, 40.1, 22.5],
              [-82, 40.1, 22.5]
            ])}
            fill="#243D88"
            opacity="0.9"
          />

          {/* Asset RFID / UHF Tag Plate on visible left-front face */}
          <polygon
            points={pts([
              [-76, 40.15, 10],
              [-70.5, 40.15, 10],
              [-70.5, 40.15, 17.5],
              [-76, 40.15, 17.5]
            ])}
            fill="#2D282A"
          />
          {/* Crimson active beacon dot on tag */}
          <circle
            cx={iso(-73.2, 40.2, 13.8)[0]}
            cy={iso(-73.2, 40.2, 13.8)[1]}
            r="2.1"
            fill="#A21D21"
            stroke="#FFFFFF"
            strokeWidth="0.65"
          />
        </g>

        {/* ============================================================
            LAYER 6: CHECKPOINT SCAN BEAM, FRONT PILLAR & READER BRIDGE
            ============================================================ */}
        <g id="binaraiq-layer-checkpoint-front">
          {/* Translucent Scan Curtain inside gantry throat */}
          <g className="binaraiq-scan-beam">
            <polygon
              points={pts([
                [-11.5, 13, 0.5],
                [-11.5, 47, 0.5],
                [-11.5, 47, 50],
                [-11.5, 13, 50]
              ])}
              fill="url(#binaraiq-beam-grad)"
            />
            <line
              x1={iso(-11.5, 13, 50)[0]}
              y1={iso(-11.5, 13, 50)[1]}
              x2={iso(-11.5, 47, 50)[0]}
              y2={iso(-11.5, 47, 50)[1]}
              stroke="#A21D21"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <line
              x1={iso(-11.5, 13, 0.5)[0]}
              y1={iso(-11.5, 13, 0.5)[1]}
              x2={iso(-11.5, 47, 0.5)[0]}
              y2={iso(-11.5, 47, 0.5)[1]}
              stroke="#A21D21"
              strokeWidth="1.4"
              strokeOpacity="0.65"
              strokeLinecap="round"
            />
          </g>

          {/* Front gantry pillar (occludes moving asset as it passes through) */}
          <IsoBox
            u0={-16}
            u1={-7}
            v0={47}
            v1={55}
            h0={0}
            h1={52}
            topFill="#4A4245"
            leftFill="#2D282A"
            rightFill="#1C1819"
          />
          <IsoBox
            u0={-18}
            u1={-5}
            v0={45}
            v1={57}
            h0={0}
            h1={3}
            topFill="#5C5356"
            leftFill="#2D282A"
            rightFill="#1C1819"
          />

          {/* Overhead Gantry Arch Bridge */}
          <IsoBox
            u0={-17}
            u1={-6}
            v0={4}
            v1={56}
            h0={50}
            h1={58}
            topFill="#3E373A"
            leftFill="#2D282A"
            rightFill="#1C1819"
          />
          {/* Blue accent crown along gantry top */}
          <IsoBox
            u0={-16}
            u1={-7}
            v0={5}
            v1={55}
            h0={58}
            h1={60}
            topFill="#3A56AB"
            leftFill="#243D88"
            rightFill="#1B2E66"
          />

          {/* Mounted UHF Reader Unit */}
          <IsoBox
            u0={-18}
            u1={-6}
            v0={22}
            v1={38}
            h0={52}
            h1={63}
            topFill="#FFFFFF"
            leftFill="#E5EBF7"
            rightFill="#C5D2EC"
            stroke="#243D88"
            strokeWidth={0.8}
          />

          {/* Reader status LEDs on left-front face */}
          <circle
            className="binaraiq-led-scan"
            cx={iso(-12, 38.2, 57.5)[0]}
            cy={iso(-12, 38.2, 57.5)[1]}
            r="2.4"
            fill="#A21D21"
          />
          <circle
            className="binaraiq-led-verified"
            cx={iso(-12, 38.2, 57.5)[0]}
            cy={iso(-12, 38.2, 57.5)[1]}
            r="2.4"
            fill="#243D88"
          />

          {/* Compact Reader Callout Pill (positioned cleanly to top-left of gantry) */}
          <g>
            <polyline
              points="132,62 146,62 154,84"
              fill="none"
              stroke="#94A7D1"
              strokeWidth="1"
            />
            <circle cx="154" cy="84" r="2" fill="#243D88" />
            <g transform="translate(80, 53)">
              <rect
                x="0"
                y="0"
                width="52"
                height="18"
                rx="5"
                fill="#2D282A"
                stroke="#4A4245"
                strokeWidth="0.8"
              />
              <text
                x="26"
                y="12"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="8.5"
                fontWeight="700"
                letterSpacing="0.06em"
                fontFamily="var(--font-sans)"
              >
                UHF GATE
              </text>
            </g>
          </g>
        </g>

        {/* ============================================================
            LAYER 7: LOCATION MARKER PIN & TELEMETRY PATH
            ============================================================ */}
        <g id="binaraiq-layer-signals">
          {/* Location Marker Pin above Bay B-04 */}
          <g
            className="binaraiq-location-pin"
            transform={`translate(${pinAnchor[0]}, ${pinAnchor[1]})`}
          >
            {/* Pin drop stem */}
            <line x1="0" y1="0" x2="0" y2="9" stroke="#243D88" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.65" />
            {/* Soft white halo behind pin for crisp separation from rack */}
            <path
              d="M 0 -2 C -7 -9, -10 -14, -10 -19 A 10 10 0 1 1 10 -19 C 10 -14, 7 -9, 0 -2 Z"
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="3.5"
            />
            {/* Dormant outline pin */}
            <path
              d="M 0 -2 C -7 -9, -10 -14, -10 -19 A 10 10 0 1 1 10 -19 C 10 -14, 7 -9, 0 -2 Z"
              fill="#FFFFFF"
              stroke="#6E686A"
              strokeWidth="1.5"
            />
            {/* Active Brand-Blue pin fill */}
            <path
              className="binaraiq-pin-active-fill"
              d="M 0 -2 C -7 -9, -10 -14, -10 -19 A 10 10 0 1 1 10 -19 C 10 -14, 7 -9, 0 -2 Z"
              fill="#243D88"
              stroke="#1B2E66"
              strokeWidth="1"
            />
            <circle cx="0" cy="-19" r="3.6" fill="#FFFFFF" />
          </g>

          {/* Dashed Telemetry Connector from UHF Reader to Asset Record Card */}
          <path
            d={telemetryPathD}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          <path
            className="binaraiq-telemetry-pulse"
            d={telemetryPathD}
            fill="none"
            stroke="#A21D21"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* ============================================================
            LAYER 8: ASSET RECORD UI CARD (RESOLVES TO BAY B-04)
            ============================================================ */}
        <g id="binaraiq-layer-record-ui" transform="translate(246, 14)">
          {/* Card drop shadow */}
          <rect x="2" y="3" width="156" height="64" rx="8" fill="url(#binaraiq-card-shadow)" />

          {/* Card container */}
          <rect
            x="0"
            y="0"
            width="156"
            height="64"
            rx="8"
            fill="#FFFFFF"
            stroke="#D6DEEE"
            strokeWidth="1.1"
          />

          {/* Card navy header */}
          <path
            d="M 0 8 A 8 8 0 0 1 8 0 L 148 0 A 8 8 0 0 1 156 8 L 156 20 L 0 20 Z"
            fill="#2D282A"
          />
          <circle cx="11" cy="10" r="2.6" fill="#A21D21" />
          <text
            x="18"
            y="13"
            fill="#FFFFFF"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="0.06em"
            fontFamily="var(--font-sans)"
          >
            ASSET RECORD
          </text>
          <text
            x="146"
            y="13"
            textAnchor="end"
            fill="#B5B0B2"
            fontSize="8"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            #402
          </text>

          {/* Pre-scan / Pending State */}
          <g className="binaraiq-record-pending">
            <text
              x="12"
              y="36"
              fill="#6E686A"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              STATUS
            </text>
            <rect x="64" y="26" width="80" height="14" rx="4" fill="#F4F5F8" />
            <text
              x="104"
              y="36"
              textAnchor="middle"
              fill="#6E686A"
              fontSize="8"
              fontWeight="700"
              fontFamily="var(--font-sans)"
            >
              IN TRANSIT
            </text>

            <text
              x="12"
              y="54"
              fill="#6E686A"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              ZONE
            </text>
            <rect x="64" y="45" width="52" height="6" rx="3" fill="#E5E9F2" />
          </g>

          {/* Resolved State (Visible after UHF scan) */}
          <g className="binaraiq-record-resolved">
            <text
              x="12"
              y="36"
              fill="#6E686A"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              STATUS
            </text>
            <rect x="64" y="26" width="80" height="14" rx="4" fill="#E9EEF9" />
            <circle cx="74" cy="33" r="4" fill="#243D88" />
            <path
              d="M 72.2 33 L 73.5 34.4 L 76 31.8"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="82"
              y="36"
              fill="#243D88"
              fontSize="8"
              fontWeight="800"
              fontFamily="var(--font-sans)"
            >
              TRACKED
            </text>

            <text
              x="12"
              y="54"
              fill="#6E686A"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="var(--font-sans)"
            >
              DEST
            </text>
            <rect x="64" y="43" width="80" height="15" rx="4" fill="#243D88" />
            <text
              x="104"
              y="53.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.5"
              fontWeight="800"
              letterSpacing="0.04em"
              fontFamily="var(--font-sans)"
            >
              BAY B-04
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
}
