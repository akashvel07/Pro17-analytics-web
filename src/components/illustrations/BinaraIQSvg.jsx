import React from 'react';
import './BinaraIQSvg.css';

// Deterministic 2:1 isometric projection:
// +u goes down-right, +v goes down-left, +h goes straight up.
const ORIGIN_X = 204;
const ORIGIN_Y = 148;
const OUTLINE = '#1E1A1B';

function iso(u, v, h = 0) {
  return [
    Math.round((ORIGIN_X + u - v) * 10) / 10,
    Math.round((ORIGIN_Y + 0.5 * (u + v) - h) * 10) / 10
  ];
}

function mid(a, b) {
  return [Math.round(((a[0] + b[0]) / 2) * 10) / 10, Math.round(((a[1] + b[1]) / 2) * 10) / 10];
}

function qMid(p0, p1, p2) {
  return mid(mid(p0, p1), mid(p1, p2));
}

function fmt(p) {
  return `${p[0]} ${p[1]}`;
}

/**
 * Rounded-corner isometric rectangle path at height h
 */
function roundedIsoRectPath(u0, u1, v0, v1, h, r) {
  const c0 = iso(u0, v0, h);
  const c1 = iso(u1, v0, h);
  const c2 = iso(u1, v1, h);
  const c3 = iso(u0, v1, h);

  const p0a = iso(u0, v0 + r, h);
  const p0b = iso(u0 + r, v0, h);
  const p1a = iso(u1 - r, v0, h);
  const p1b = iso(u1, v0 + r, h);
  const p2a = iso(u1, v1 - r, h);
  const p2b = iso(u1 - r, v1, h);
  const p3a = iso(u0 + r, v1, h);
  const p3b = iso(u0, v1 - r, h);

  return [
    `M ${fmt(p0b)}`,
    `L ${fmt(p1a)} Q ${fmt(c1)} ${fmt(p1b)}`,
    `L ${fmt(p2a)} Q ${fmt(c2)} ${fmt(p2b)}`,
    `L ${fmt(p3a)} Q ${fmt(c3)} ${fmt(p3b)}`,
    `L ${fmt(p0a)} Q ${fmt(c0)} ${fmt(p0b)} Z`
  ].join(' ');
}

/**
 * Rounded-corner extruded 3D isometric hardware chassis with bevel & crisp outline
 */
function IsoRoundedChassis({
  u0,
  u1,
  v0,
  v1,
  h0,
  h1,
  r = 5,
  topFill = '#FFFFFF',
  sideFill,
  stroke = OUTLINE,
  strokeWidth = 1.4,
  bevelColor = null,
  shadowOffset = 4
}) {
  // Top face corners & edge tangents
  const c1t = iso(u1, v0, h1);
  const c2t = iso(u1, v1, h1);
  const c3t = iso(u0, v1, h1);

  const p1at = iso(u1 - r, v0, h1);
  const p1bt = iso(u1, v0 + r, h1);
  const p2at = iso(u1, v1 - r, h1);
  const p2bt = iso(u1 - r, v1, h1);
  const p3at = iso(u0 + r, v1, h1);
  const p3bt = iso(u0, v1 - r, h1);

  const rightMidT = qMid(p1at, c1t, p1bt);
  const rightCtrlT = mid(c1t, p1bt);
  const leftMidT = qMid(p3at, c3t, p3bt);
  const leftCtrlT = mid(c3t, p3at);

  // Bottom face corresponding points at h0
  const c1b = iso(u1, v0, h0);
  const c2b = iso(u1, v1, h0);
  const c3b = iso(u0, v1, h0);

  const p1ab = iso(u1 - r, v0, h0);
  const p1bb = iso(u1, v0 + r, h0);
  const p2ab = iso(u1, v1 - r, h0);
  const p2bb = iso(u1 - r, v1, h0);
  const p3ab = iso(u0 + r, v1, h0);
  const p3bb = iso(u0, v1 - r, h0);

  const rightMidB = qMid(p1ab, c1b, p1bb);
  const rightCtrlB = mid(c1b, p1bb);
  const leftMidB = qMid(p3ab, c3b, p3bb);
  const leftCtrlB = mid(c3b, p3ab);

  const wallD = [
    `M ${fmt(leftMidT)}`,
    `Q ${fmt(leftCtrlT)} ${fmt(p3at)}`,
    `L ${fmt(p2bt)} Q ${fmt(c2t)} ${fmt(p2at)}`,
    `L ${fmt(p1bt)} Q ${fmt(rightCtrlT)} ${fmt(rightMidT)}`,
    `L ${fmt(rightMidB)}`,
    `Q ${fmt(rightCtrlB)} ${fmt(p1bb)}`,
    `L ${fmt(p2ab)} Q ${fmt(c2b)} ${fmt(p2bb)}`,
    `L ${fmt(p3ab)} Q ${fmt(leftCtrlB)} ${fmt(leftMidB)} Z`
  ].join(' ');

  const topD = roundedIsoRectPath(u0, u1, v0, v1, h1, r);

  // Subtle vertical front corner highlight crease
  const frontCreaseTop = iso(u1, v1, h1);
  const frontCreaseBot = iso(u1, v1, h0);

  // Inner top rim bevel if requested
  const pad = Math.min(2.6, r * 0.55);
  const rimD = bevelColor ? roundedIsoRectPath(u0 + pad, u1 - pad, v0 + pad, v1 - pad, h1, Math.max(1.5, r - pad)) : null;

  return (
    <g>
      {shadowOffset > 0 && (
        <path
          d={roundedIsoRectPath(u0 - 1.5, u1 + 1.5, v0 - 1.5, v1 + 1.5, h0 - shadowOffset, r + 1.5)}
          fill="#1E1A1B"
          opacity="0.92"
        />
      )}
      <path d={wallD} fill={sideFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <line
        x1={frontCreaseTop[0]}
        y1={frontCreaseTop[1]}
        x2={frontCreaseBot[0]}
        y2={frontCreaseBot[1]}
        stroke={stroke}
        strokeWidth={0.75}
        strokeOpacity="0.28"
      />
      <path d={topD} fill={topFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      {rimD && (
        <path d={rimD} fill="none" stroke={bevelColor} strokeWidth="1.3" strokeLinejoin="round" />
      )}
    </g>
  );
}

/**
 * True 2:1 isometric cylinder with crisp contour & recessed top rim option
 */
function IsoCylinder({
  u,
  v,
  radius,
  h0,
  h1,
  topFill = '#FFFFFF',
  sideFill,
  stroke = OUTLINE,
  strokeWidth = 1.4,
  rimStroke = null,
  shadow = false
}) {
  const rx = Math.round(radius * 1.414 * 10) / 10;
  const ry = Math.round(radius * 0.707 * 10) / 10;
  const [cx, cyTop] = iso(u, v, h1);
  const [, cyBot] = iso(u, v, h0);

  const wallD = [
    `M ${cx - rx} ${cyTop}`,
    `L ${cx - rx} ${cyBot}`,
    `A ${rx} ${ry} 0 0 0 ${cx + rx} ${cyBot}`,
    `L ${cx + rx} ${cyTop}`,
    `A ${rx} ${ry} 0 0 1 ${cx - rx} ${cyTop} Z`
  ].join(' ');

  return (
    <g>
      {shadow && (
        <ellipse cx={cx} cy={cyBot + 3.5} rx={rx + 1.5} ry={ry + 0.8} fill="#1E1A1B" opacity="0.88" />
      )}
      <path d={wallD} fill={sideFill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <ellipse cx={cx} cy={cyTop} rx={rx} ry={ry} fill={topFill} stroke={stroke} strokeWidth={strokeWidth} />
      {rimStroke && (
        <ellipse cx={cx} cy={cyTop} rx={rx * 0.72} ry={ry * 0.72} fill="none" stroke={rimStroke} strokeWidth="1.6" />
      )}
    </g>
  );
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
  stroke = OUTLINE,
  strokeWidth = 1.1
}) {
  const pts = (coords) => coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
  return (
    <g stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round">
      <polygon points={pts([[u0, v1, h1], [u1, v1, h1], [u1, v1, h0], [u0, v1, h0]])} fill={leftFill} />
      <polygon points={pts([[u1, v0, h1], [u1, v1, h1], [u1, v1, h0], [u1, v0, h0]])} fill={rightFill} />
      <polygon points={pts([[u0, v0, h1], [u1, v0, h1], [u1, v1, h1], [u0, v1, h1]])} fill={topFill} />
    </g>
  );
}

// Key geometric anchors
const gateTurretCenter = iso(-10, 24, 58);
const destCenter = iso(74, 24, 2);
const pinAnchor = iso(74, 24, 49);
const orbitalCenter = iso(-6, 10, 0);

// Socketed conduit path from UHF Gate plinth -> Destination Bay B-04
const conduitToBayD = `M ${iso(10, 24, 2)[0]} ${iso(10, 24, 2)[1]} L ${iso(52, 24, 2)[0]} ${iso(52, 24, 2)[1]}`;
// Socketed conduit path from UHF Gate plinth -> Smart Storage Bay
const conduitToRackD = `M ${iso(6, 2, 2)[0]} ${iso(6, 2, 2)[1]} L ${iso(38, -14, 2)[0]} ${iso(38, -14, 2)[1]}`;
// Socketed conduit path from Inbound Receiving Pad -> UHF Gate plinth
const conduitFromRecvD = `M ${iso(-64, 24, 2)[0]} ${iso(-64, 24, 2)[1]} L ${iso(-30, 24, 2)[0]} ${iso(-30, 24, 2)[1]}`;

export default function BinaraIQSvg({ className = '' }) {
  const ringRx = 166;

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
          BinaraIQ Connected Asset Intelligence Hardware Scene
        </title>
        <desc id="binaraiq-svg-desc">
          Rounded isometric warehouse receiving and asset tracking hardware showing a tagged pallet traveling from the receiving pad through a UHF checkpoint turret into Bay B-04, updating the location beacon and status readout.
        </desc>

        <defs>
          <linearGradient id="binaraiq-wall-slate" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EEF2FA" />
            <stop offset="48%" stopColor="#D7E0F1" />
            <stop offset="100%" stopColor="#B6C6E2" />
          </linearGradient>

          <linearGradient id="binaraiq-wall-navy" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#463E41" />
            <stop offset="50%" stopColor="#2D282A" />
            <stop offset="100%" stopColor="#1A1617" />
          </linearGradient>

          <linearGradient id="binaraiq-wall-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4C68BA" />
            <stop offset="52%" stopColor="#243D88" />
            <stop offset="100%" stopColor="#182A5E" />
          </linearGradient>

          <linearGradient id="binaraiq-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#243D88" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#94A7D1" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#A21D21" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="binaraiq-projection-grad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#243D88" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#5C78CC" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
          </linearGradient>

          <linearGradient id="binaraiq-beam-curtain" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A21D21" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#243D88" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#243D88" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* ============================================================
            LAYER 1: PERIMETER ORBITAL RING & SOCKETED FLOOR CONDUITS
            ============================================================ */}
        <g id="binaraiq-layer-platform">
          {/* Sweeping isometric floor orbital ring */}
          <ellipse
            cx={orbitalCenter[0]}
            cy={orbitalCenter[1] + 12}
            rx={ringRx}
            ry={ringRx * 0.48}
            fill="none"
            stroke="url(#binaraiq-ring-grad)"
            strokeWidth="2.2"
          />

          {/* Subtle lane track connecting Receiving -> UHF Gate -> Bay B-04 */}
          <path
            d={conduitFromRecvD}
            fill="none"
            stroke="#1E1A1B"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d={conduitFromRecvD}
            fill="none"
            stroke="#CBD5E8"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />

          <path
            d={conduitToRackD}
            fill="none"
            stroke="#1E1A1B"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <path
            d={conduitToBayD}
            fill="none"
            stroke="#1E1A1B"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            className="binaraiq-conduit-pulse"
            d={conduitToBayD}
            fill="none"
            stroke="#A21D21"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>

        {/* ============================================================
            LAYER 2: INBOUND RECEIVING DOCK PAD (LEFT)
            ============================================================ */}
        <g id="binaraiq-layer-receiving-pad">
          <IsoRoundedChassis
            u0={-106}
            u1={-66}
            v0={8}
            v1={40}
            h0={0}
            h1={11}
            r={6}
            topFill="#FFFFFF"
            sideFill="url(#binaraiq-wall-slate)"
            bevelColor="#243D88"
            shadowOffset={3.5}
          />

          {/* Front skirt panel seam & socket block */}
          <IsoBox
            u0={-68}
            u1={-62}
            v0={20}
            v1={28}
            h0={1}
            h1={6}
            topFill="#FFFFFF"
            leftFill="#D7E0F1"
            rightFill="#B6C6E2"
            strokeWidth={1.1}
          />
          {/* Micro status dots on left skirt */}
          <circle cx={iso(-94, 40.3, 5.5)[0]} cy={iso(-94, 40.3, 5.5)[1]} r="1.4" fill="#243D88" />
          <circle cx={iso(-88, 40.3, 5.5)[0]} cy={iso(-88, 40.3, 5.5)[1]} r="1.4" fill="#A21D21" />

          {/* Inbound pad top target chevron */}
          <polygon
            points={[
              iso(-94, 18, 11.3),
              iso(-78, 24, 11.3),
              iso(-94, 30, 11.3),
              iso(-90, 24, 11.3)
            ].map((p) => p.join(',')).join(' ')}
            fill="#E5ECF8"
            stroke="#243D88"
            strokeWidth="1"
          />
        </g>

        {/* ============================================================
            LAYER 3: SMART STORAGE RACK MODULE (BACK-RIGHT)
            ============================================================ */}
        <g id="binaraiq-layer-storage">
          {/* Rounded hardware base plinth */}
          <IsoRoundedChassis
            u0={26}
            u1={92}
            v0={-58}
            v1={-12}
            h0={0}
            h1={10}
            r={6}
            topFill="#F7F9FD"
            sideFill="url(#binaraiq-wall-slate)"
            bevelColor="#C4D1EA"
            shadowOffset={3.5}
          />

          {/* Socket port at front-left of storage plinth */}
          <IsoBox
            u0={34}
            u1={42}
            v0={-16}
            v1={-9}
            h0={1}
            h1={6}
            topFill="#FFFFFF"
            leftFill="#D7E0F1"
            rightFill="#B6C6E2"
            strokeWidth={1.1}
          />

          {/* Rounded rack structural frame & stocked cargo pods */}
          <IsoRoundedChassis
            u0={34}
            u1={84}
            v0={-50}
            v1={-20}
            h0={10}
            h1={46}
            r={5}
            topFill="#3E373A"
            sideFill="url(#binaraiq-wall-navy)"
            bevelColor="#243D88"
            shadowOffset={0}
          />

          {/* 2x2 Recessed Cargo Bays visible on left-front face */}
          <g stroke={OUTLINE} strokeWidth="1" strokeLinejoin="round">
            {/* Bay 1 (Upper-Left) */}
            <polygon
              points={[
                iso(38, -19.8, 30),
                iso(57, -19.8, 30),
                iso(57, -19.8, 41),
                iso(38, -19.8, 41)
              ].map((p) => p.join(',')).join(' ')}
              fill="#FFFFFF"
            />
            {/* Bay 2 (Upper-Right) */}
            <polygon
              points={[
                iso(61, -19.8, 30),
                iso(80, -19.8, 30),
                iso(80, -19.8, 41),
                iso(61, -19.8, 41)
              ].map((p) => p.join(',')).join(' ')}
              fill="#DCE5F7"
            />
            {/* Bay 3 (Lower-Left) */}
            <polygon
              points={[
                iso(38, -19.8, 15),
                iso(57, -19.8, 15),
                iso(57, -19.8, 26),
                iso(38, -19.8, 26)
              ].map((p) => p.join(',')).join(' ')}
              fill="#E8EEF9"
            />
            {/* Bay 4 (Lower-Right - blue highlighted slot) */}
            <polygon
              points={[
                iso(61, -19.8, 15),
                iso(80, -19.8, 15),
                iso(80, -19.8, 26),
                iso(61, -19.8, 26)
              ].map((p) => p.join(',')).join(' ')}
              fill="#243D88"
            />
          </g>

          {/* Subtle industrial vent lines on right-front wall */}
          <g stroke="#6E686A" strokeWidth="1.2" strokeLinecap="round">
            <line x1={iso(84.2, -40, 18)[0]} y1={iso(84.2, -40, 18)[1]} x2={iso(84.2, -40, 34)[0]} y2={iso(84.2, -40, 34)[1]} />
            <line x1={iso(84.2, -34, 18)[0]} y1={iso(84.2, -34, 18)[1]} x2={iso(84.2, -34, 34)[0]} y2={iso(84.2, -34, 34)[1]} />
            <line x1={iso(84.2, -28, 18)[0]} y1={iso(84.2, -28, 18)[1]} x2={iso(84.2, -28, 34)[0]} y2={iso(84.2, -28, 34)[1]} />
          </g>
        </g>

        {/* ============================================================
            LAYER 4: DESTINATION SMART BAY PAD (BAY B-04)
            ============================================================ */}
        <g id="binaraiq-layer-destination">
          <IsoRoundedChassis
            u0={52}
            u1={94}
            v0={8}
            v1={40}
            h0={0}
            h1={11}
            r={6}
            topFill="#FFFFFF"
            sideFill="url(#binaraiq-wall-slate)"
            bevelColor="#243D88"
            shadowOffset={3.5}
          />

          {/* Port socket receiving conduit */}
          <IsoBox
            u0={48}
            u1={54}
            v0={20}
            v1={28}
            h0={1}
            h1={6}
            topFill="#FFFFFF"
            leftFill="#D7E0F1"
            rightFill="#B6C6E2"
            strokeWidth={1.1}
          />

          {/* Recessed target pad */}
          <ellipse
            cx={iso(74, 24, 11.4)[0]}
            cy={iso(74, 24, 11.4)[1]}
            rx="15"
            ry="7.5"
            fill="#E8EEF9"
            stroke="#243D88"
            strokeWidth="1.2"
          />

          {/* Active verification ring */}
          <g className="binaraiq-dest-ring">
            <ellipse
              cx={iso(74, 24, 11.6)[0]}
              cy={iso(74, 24, 11.6)[1]}
              rx="18"
              ry="9"
              fill="rgba(36, 61, 136, 0.14)"
              stroke="#243D88"
              strokeWidth="1.6"
            />
          </g>

          {/* Integrated Bay Label Pill */}
          <g transform={`translate(${iso(74, 45, 0)[0] - 25}, ${iso(74, 45, 0)[1] + 4})`}>
            <rect width="50" height="15" rx="4" fill="#2D282A" stroke="#1E1A1B" strokeWidth="0.9" />
            <text
              x="25"
              y="10.3"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="7.8"
              fontWeight="800"
              letterSpacing="0.06em"
              fontFamily="var(--font-sans)"
            >
              BAY B-04
            </text>
          </g>
        </g>

        {/* ============================================================
            LAYER 5: UHF CHECKPOINT HUB - BASE PLINTH & BACK PILLAR
            ============================================================ */}
        <g id="binaraiq-layer-checkpoint-back">
          {/* Sculpted rounded central checkpoint platform */}
          <IsoRoundedChassis
            u0={-32}
            u1={12}
            v0={2}
            v1={46}
            h0={0}
            h1={12}
            r={8}
            topFill="#FFFFFF"
            sideFill="url(#binaraiq-wall-slate)"
            bevelColor="#243D88"
            shadowOffset={4}
          />

          {/* Micro status array on central base front skirt (matching reference detail!) */}
          <g stroke={OUTLINE} strokeWidth="0.8">
            <rect
              x={iso(-24, 46.2, 7.5)[0]}
              y={iso(-24, 46.2, 7.5)[1]}
              width="4"
              height="4"
              rx="0.8"
              fill="#2D282A"
              transform={`skewY(26.565)`}
              style={{ transformOrigin: `${iso(-24, 46.2, 7.5)[0]}px ${iso(-24, 46.2, 7.5)[1]}px` }}
            />
          </g>
          {/* Crisp isometric status squares along front-left skirt */}
          {[-24, -18, -12, -6].map((uPos, idx) => (
            <polygon
              key={`skirt-led-${uPos}`}
              className={idx === 1 ? 'binaraiq-led-crimson' : idx >= 2 ? 'binaraiq-led-blue' : undefined}
              points={[
                iso(uPos, 46.15, 4.5),
                iso(uPos + 3.8, 46.15, 4.5),
                iso(uPos + 3.8, 46.15, 8.2),
                iso(uPos, 46.15, 8.2)
              ].map((p) => p.join(',')).join(' ')}
              fill={idx === 0 ? '#2D282A' : idx === 1 ? '#A21D21' : '#243D88'}
              stroke={OUTLINE}
              strokeWidth="0.7"
            />
          ))}

          {/* Socket port blocks on central hub */}
          <IsoBox u0={-35} u1={-30} v0={20} v1={28} h0={2} h1={7} topFill="#FFFFFF" leftFill="#D7E0F1" rightFill="#B6C6E2" strokeWidth={1.1} />
          <IsoBox u0={10} u1={15} v0={20} v1={28} h0={2} h1={7} topFill="#FFFFFF" leftFill="#D7E0F1" rightFill="#B6C6E2" strokeWidth={1.1} />

          {/* Recessed illuminated roller track across center hub */}
          <polygon
            points={[
              iso(-30, 14, 12.2),
              iso(10, 14, 12.2),
              iso(10, 34, 12.2),
              iso(-30, 34, 12.2)
            ].map((p) => p.join(',')).join(' ')}
            fill="#E8EEF9"
            stroke="#9FB1D6"
            strokeWidth="0.9"
          />

          {/* Back cylindrical gantry pillar (behind moving pallet) */}
          <IsoCylinder
            u={-10}
            v={8}
            radius={4.8}
            h0={12}
            h1={48}
            topFill="#4A4245"
            sideFill="url(#binaraiq-wall-navy)"
            rimStroke="#243D88"
          />
        </g>

        {/* ============================================================
            LAYER 6: HERO MOVING TAGGED ASSET (PALLET + CARGO + TAG)
            Starts at Receiving (-88, 24) and glides +162u to Bay B-04 (+74, 24)
            ============================================================ */}
        <g id="binaraiq-layer-moving-asset" className="binaraiq-moving-asset">
          {/* Grounded dark cast shadow */}
          <path
            d={roundedIsoRectPath(-98, -76, 14, 34, 11.4, 3.5)}
            fill="#1E1A1B"
            opacity="0.22"
          />

          {/* Rounded composite pallet deck */}
          <IsoRoundedChassis
            u0={-97}
            u1={-77}
            v0={14}
            v1={34}
            h0={11.5}
            h1={15}
            r={2.5}
            topFill="#463E41"
            sideFill="url(#binaraiq-wall-navy)"
            shadowOffset={0}
          />

          {/* Rounded-edge hero cargo crate */}
          <IsoRoundedChassis
            u0={-95}
            u1={-79}
            v0={16}
            v1={32}
            h0={15}
            h1={31}
            r={3.2}
            topFill="#FFFFFF"
            sideFill="url(#binaraiq-wall-slate)"
            bevelColor="#243D88"
            shadowOffset={0}
          />

          {/* Crisp securing band across crate */}
          <polygon
            points={[
              iso(-88.5, 16, 31.1),
              iso(-85.5, 16, 31.1),
              iso(-85.5, 32, 31.1),
              iso(-88.5, 32, 31.1)
            ].map((p) => p.join(',')).join(' ')}
            fill="#243D88"
          />
          <polygon
            points={[
              iso(-88.5, 32.15, 15.2),
              iso(-85.5, 32.15, 15.2),
              iso(-85.5, 32.15, 31),
              iso(-88.5, 32.15, 31)
            ].map((p) => p.join(',')).join(' ')}
            fill="#243D88"
          />

          {/* Tactile UHF Tag module mounted on visible front-left face */}
          <polygon
            points={[
              iso(-83.5, 32.2, 19.5),
              iso(-79.8, 32.2, 19.5),
              iso(-79.8, 32.2, 26),
              iso(-83.5, 32.2, 26)
            ].map((p) => p.join(',')).join(' ')}
            fill="#2D282A"
            stroke={OUTLINE}
            strokeWidth="0.8"
          />
          <circle
            cx={iso(-81.6, 32.3, 22.8)[0]}
            cy={iso(-81.6, 32.3, 22.8)[1]}
            r="2"
            fill="#A21D21"
            stroke="#FFFFFF"
            strokeWidth="0.65"
          />
        </g>

        {/* ============================================================
            LAYER 7: CHECKPOINT SCAN CURTAIN, FRONT PILLAR & UHF TURRET
            ============================================================ */}
        <g id="binaraiq-layer-checkpoint-front">
          {/* Scan Curtain inside portal throat */}
          <g className="binaraiq-scan-beam">
            <polygon
              points={[
                iso(-10, 10, 12.5),
                iso(-10, 38, 12.5),
                iso(-10, 38, 46),
                iso(-10, 10, 46)
              ].map((p) => p.join(',')).join(' ')}
              fill="url(#binaraiq-beam-curtain)"
            />
            <line
              x1={iso(-10, 10, 46)[0]}
              y1={iso(-10, 10, 46)[1]}
              x2={iso(-10, 38, 46)[0]}
              y2={iso(-10, 38, 46)[1]}
              stroke="#A21D21"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>

          {/* Front cylindrical gantry pillar (occludes moving pallet) */}
          <IsoCylinder
            u={-10}
            v={40}
            radius={4.8}
            h0={12}
            h1={48}
            topFill="#4A4245"
            sideFill="url(#binaraiq-wall-navy)"
            rimStroke="#243D88"
          />

          {/* Sculpted Rounded Overhead Gantry Bridge */}
          <IsoRoundedChassis
            u0={-16}
            u1={-4}
            v0={4}
            v1={44}
            h0={45}
            h1={53}
            r={4.5}
            topFill="#FFFFFF"
            sideFill="url(#binaraiq-wall-slate)"
            bevelColor="#243D88"
            shadowOffset={0}
          />

          {/* Central Cylindrical UHF Transceiver Turret (signature focal piece!) */}
          <IsoCylinder
            u={-10}
            v={24}
            radius={11}
            h0={53}
            h1={63}
            topFill="#FFFFFF"
            sideFill="url(#binaraiq-wall-slate)"
            rimStroke="#243D88"
          />

          {/* Secondary compact sensor mini-cylinders flanking turret */}
          <IsoCylinder
            u={-10}
            v={11}
            radius={3.4}
            h0={53}
            h1={59}
            topFill="#243D88"
            sideFill="url(#binaraiq-wall-blue)"
          />
          <IsoCylinder
            u={-10}
            v={37}
            radius={3.4}
            h0={53}
            h1={59}
            topFill="#A21D21"
            sideFill="#7B1417"
          />

          {/* Rising Vertical Projection Column (matches reference hologram beam!) */}
          <g className="binaraiq-projection-column">
            <rect
              x={gateTurretCenter[0] - 15}
              y="10"
              width="30"
              height={gateTurretCenter[1] - 10}
              fill="url(#binaraiq-projection-grad)"
            />
            <line
              x1={gateTurretCenter[0] - 15}
              y1="10"
              x2={gateTurretCenter[0] - 15}
              y2={gateTurretCenter[1] - 2}
              stroke="#243D88"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <line
              x1={gateTurretCenter[0] + 15}
              y1="10"
              x2={gateTurretCenter[0] + 15}
              y2={gateTurretCenter[1] - 2}
              stroke="#243D88"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />

            {/* Crisp RFID / UHF Wave Icon inside projection beam */}
            <g transform={`translate(${gateTurretCenter[0]}, 31)`} fill="none" strokeLinecap="round">
              <circle cx="0" cy="4" r="2.4" fill="#A21D21" />
              <path d="M -5 0 A 7 7 0 0 1 5 0" stroke="#243D88" strokeWidth="1.6" />
              <path d="M -9 -4 A 12 12 0 0 1 9 -4" stroke="#2D282A" strokeWidth="1.6" />
            </g>
          </g>

          {/* Turret Top Core Indicator */}
          <circle
            cx={gateTurretCenter[0]}
            cy={gateTurretCenter[1] - 5}
            r="3.2"
            fill="#243D88"
            stroke={OUTLINE}
            strokeWidth="1"
          />
          <circle
            className="binaraiq-led-crimson"
            cx={gateTurretCenter[0]}
            cy={gateTurretCenter[1] - 5}
            r="3.2"
            fill="#A21D21"
            stroke="#FFFFFF"
            strokeWidth="0.9"
          />
        </g>

        {/* ============================================================
            LAYER 8: LOCATION MARKER PIN & COMPACT HARDWARE STATUS PLAQUE
            ============================================================ */}
        <g id="binaraiq-layer-signals">
          {/* Location Marker Pin hovering cleanly over Bay B-04 */}
          <g
            className="binaraiq-location-pin"
            transform={`translate(${pinAnchor[0]}, ${pinAnchor[1]})`}
          >
            <line x1="0" y1="0" x2="0" y2="8" stroke="#243D88" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.65" />
            <path
              d="M 0 -2 C -7 -9, -10 -14, -10 -19 A 10 10 0 1 1 10 -19 C 10 -14, 7 -9, 0 -2 Z"
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="3.5"
            />
            <path
              d="M 0 -2 C -7 -9, -10 -14, -10 -19 A 10 10 0 1 1 10 -19 C 10 -14, 7 -9, 0 -2 Z"
              fill="#FFFFFF"
              stroke={OUTLINE}
              strokeWidth="1.5"
            />
            <path
              className="binaraiq-pin-active-fill"
              d="M 0 -2 C -7 -9, -10 -14, -10 -19 A 10 10 0 1 1 10 -19 C 10 -14, 7 -9, 0 -2 Z"
              fill="#243D88"
              stroke="#182A5E"
              strokeWidth="1.2"
            />
            <circle cx="0" cy="-19" r="3.5" fill="#FFFFFF" />
          </g>

          {/* Compact integrated hardware plaque docked cleanly to projection beam */}
          <g transform="translate(262, 16)">
            <line x1="-70" y1="16" x2="0" y2="16" stroke="#94A7D1" strokeWidth="1.1" strokeDasharray="3 3" />
            <rect x="2" y="2.5" width="136" height="32" rx="7" fill="#1E1A1B" opacity="0.1" />
            <rect x="0" y="0" width="136" height="32" rx="7" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1.3" />

            {/* Pending state */}
            <g className="binaraiq-record-pending">
              <circle cx="13" cy="16" r="3.5" fill="#A21D21" />
              <text x="23" y="14" fill="#6E686A" fontSize="7.2" fontWeight="700" letterSpacing="0.06em" fontFamily="var(--font-sans)">
                UHF CHECKPOINT
              </text>
              <text x="23" y="24.5" fill="#2D282A" fontSize="8.6" fontWeight="800" fontFamily="var(--font-sans)">
                SCANNING ASSET
              </text>
            </g>

            {/* Resolved state */}
            <g className="binaraiq-record-resolved">
              <circle cx="13" cy="16" r="5" fill="#243D88" />
              <path
                d="M 10.6 16 L 12.3 17.7 L 15.5 14.3"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x="23" y="13.5" fill="#243D88" fontSize="7.2" fontWeight="800" letterSpacing="0.06em" fontFamily="var(--font-sans)">
                TRACKED · LOCATED
              </text>
              <text x="23" y="24.5" fill="#2D282A" fontSize="9" fontWeight="800" fontFamily="var(--font-sans)">
                BAY B-04 VERIFIED
              </text>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
