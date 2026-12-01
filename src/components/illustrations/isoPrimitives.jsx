import React from 'react';

export const DEFAULT_OUTLINE = '#1E1A1B';

/**
 * Create a deterministic 2:1 isometric coordinate mapper for a given origin.
 * +u goes down-right, +v goes down-left, +h goes straight up.
 */
export function createIso(originX = 204, originY = 148) {
  return function iso(u, v, h = 0) {
    return [
      Math.round((originX + u - v) * 10) / 10,
      Math.round((originY + 0.5 * (u + v) - h) * 10) / 10
    ];
  };
}

function mid(a, b) {
  return [
    Math.round(((a[0] + b[0]) / 2) * 10) / 10,
    Math.round(((a[1] + b[1]) / 2) * 10) / 10
  ];
}

function qMid(p0, p1, p2) {
  return mid(mid(p0, p1), mid(p1, p2));
}

function fmt(p) {
  return `${p[0]} ${p[1]}`;
}

export function roundedIsoRectPath(iso, u0, u1, v0, v1, h, r) {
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
 * Rounded-corner extruded 3D isometric hardware chassis with bevel & grounded shadow.
 */
export function IsoRoundedChassis({
  iso,
  u0,
  u1,
  v0,
  v1,
  h0,
  h1,
  r = 5,
  topFill = '#FFFFFF',
  sideFill,
  stroke = DEFAULT_OUTLINE,
  strokeWidth = 1.4,
  bevelColor = null,
  shadowOffset = 4
}) {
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

  const topD = roundedIsoRectPath(iso, u0, u1, v0, v1, h1, r);
  const frontCreaseTop = iso(u1, v1, h1);
  const frontCreaseBot = iso(u1, v1, h0);

  const pad = Math.min(2.6, r * 0.55);
  const rimD = bevelColor
    ? roundedIsoRectPath(iso, u0 + pad, u1 - pad, v0 + pad, v1 - pad, h1, Math.max(1.5, r - pad))
    : null;

  return (
    <g>
      {shadowOffset > 0 && (
        <path
          d={roundedIsoRectPath(iso, u0 - 1.5, u1 + 1.5, v0 - 1.5, v1 + 1.5, h0 - shadowOffset, r + 1.5)}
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
      {rimD && <path d={rimD} fill="none" stroke={bevelColor} strokeWidth="1.3" strokeLinejoin="round" />}
    </g>
  );
}

/**
 * True 2:1 isometric cylinder with crisp contour & optional recessed top rim.
 */
export function IsoCylinder({
  iso,
  u,
  v,
  radius,
  h0,
  h1,
  topFill = '#FFFFFF',
  sideFill,
  stroke = DEFAULT_OUTLINE,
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

/**
 * Sharp-corner 2:1 isometric box for socket blocks, cards, and Style 1 prisms.
 */
export function IsoBox({
  iso,
  u0,
  u1,
  v0,
  v1,
  h0,
  h1,
  topFill,
  leftFill,
  rightFill,
  stroke = DEFAULT_OUTLINE,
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

/**
 * Technical pill callout with directional pointer triangle & status dot.
 */
export function CalloutPill({ x, y, width, pointerX, pointerY, dotColor, label, className }) {
  const pillMidX = x + width / 2;
  const pillBot = y + 22;
  return (
    <g className={className}>
      <polygon
        points={`${pillMidX - 4.5},${pillBot - 1} ${pillMidX + 4.5},${pillBot - 1} ${pointerX},${pointerY}`}
        fill="#FFFFFF"
        stroke="#2D282A"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <rect x={x + 2} y={y + 2} width={width} height="22" rx="11" fill="#2D282A" opacity="0.08" />
      <rect x={x} y={y} width={width} height="22" rx="11" fill="#FFFFFF" stroke="#2D282A" strokeWidth="1.15" />
      <line x1={pillMidX - 4} y1={pillBot} x2={pillMidX + 4} y2={pillBot} stroke="#FFFFFF" strokeWidth="1.6" />
      <circle cx={x + 12} cy={y + 11} r="4.5" fill={dotColor} />
      <text
        x={x + 22}
        y={y + 14.2}
        fill="#2D282A"
        fontSize="8.2"
        fontWeight="700"
        fontFamily="var(--font-sans)"
      >
        {label}
      </text>
    </g>
  );
}

/**
 * Horizontal right-aligned engineering spec leader line + dot anchor (Style 04).
 */
export function LeaderCallout({
  anchorX,
  anchorY,
  elbowX = null,
  labelX = 338,
  labelY = null,
  label,
  color = '#2D282A',
  className = ''
}) {
  const yEnd = labelY ?? anchorY;
  const pathD =
    elbowX !== null && yEnd !== anchorY
      ? `M ${anchorX} ${anchorY} L ${elbowX} ${anchorY} L ${elbowX} ${yEnd} L ${labelX - 6} ${yEnd}`
      : `M ${anchorX} ${anchorY} L ${labelX - 6} ${anchorY}`;

  return (
    <g className={className}>
      <path d={pathD} fill="none" stroke={color} strokeWidth="1" />
      <circle cx={anchorX} cy={anchorY} r="2" fill={color} />
      <text
        x={labelX}
        y={yEnd + 3}
        fill={color}
        fontSize="8.2"
        fontWeight="700"
        letterSpacing="0.09em"
        fontFamily="var(--font-mono)"
      >
        {label}
      </text>
    </g>
  );
}
