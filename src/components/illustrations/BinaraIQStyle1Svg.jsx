import React from 'react';
import { createIso, IsoBox } from './isoPrimitives';
import './BinaraIQStyle1Svg.css';

const iso = createIso(206, 142);

function pts(coords) {
  return coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
}

const readerAnchor = iso(-12, 30, 63);
const telemetryPathD = `M ${readerAnchor[0]} ${readerAnchor[1]} L ${readerAnchor[0]} 46 L 246 46`;
const pinAnchor = iso(64, 30, 40);
const destCenter = iso(64, 30, 0.5);

export default function BinaraIQStyle1Svg({ className = '' }) {
  const gridU = [-80, -40, 0, 40, 80];
  const gridV = [-48, -16, 16, 48];

  const rackBoxes = [
    { u0: 32, u1: 58, v0: -54, v1: -28, h0: 4, h1: 20, top: '#FFFFFF', left: '#DCE4F4', right: '#B8C7E4' },
    { u0: 66, u1: 94, v0: -54, v1: -28, h0: 4, h1: 20, top: '#F5F7FC', left: '#CBD6EC', right: '#A5B7DC' },
    { u0: 32, u1: 58, v0: -54, v1: -28, h0: 27, h1: 42, top: '#F5F7FC', left: '#D4DDF0', right: '#AEBEE0' },
    { u0: 68, u1: 94, v0: -54, v1: -28, h0: 27, h1: 40, top: '#FFFFFF', left: '#E1E8F7', right: '#BFCCE8' }
  ];

  return (
    <div className={`binaraiq-s1-stage ${className}`.trim()}>
      <svg
        className="binaraiq-s1-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="binaraiq-s1-title binaraiq-s1-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="binaraiq-s1-title">BinaraIQ Style 1 — Architectural Isometric Scene</title>
        <desc id="binaraiq-s1-desc">
          Architectural warehouse receiving deck showing a tagged pallet passing through a UHF gate and updating the Bay B-04 location marker and Asset Record card.
        </desc>

        <defs>
          <linearGradient id="binaraiq-s1-floor" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EFF3FA" />
          </linearGradient>
          <linearGradient id="binaraiq-s1-beam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A21D21" stopOpacity="0.42" />
            <stop offset="65%" stopColor="#243D88" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#243D88" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        <g id="binaraiq-s1-platform">
          <polygon points={pts([[-112, -74, -13], [118, -74, -13], [118, 75, -13], [-112, 75, -13]])} fill="#2D282A" opacity="0.06" />
          <IsoBox iso={iso} u0={-110} u1={115} v0={-72} v1={72} h0={-8} h1={0} topFill="url(#binaraiq-s1-floor)" leftFill="#DCE2EE" rightFill="#C5CEE2" stroke="#D2DAE8" strokeWidth={0.8} />
          <g stroke="#E3E8F2" strokeWidth="0.75">
            {gridU.map((u) => {
              const [x1, y1] = iso(u, -72, 0);
              const [x2, y2] = iso(u, 72, 0);
              return <line key={`s1gu-${u}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
            {gridV.map((v) => {
              const [x1, y1] = iso(-110, v, 0);
              const [x2, y2] = iso(115, v, 0);
              return <line key={`s1gv-${v}`} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>
          <polygon points={pts([[-98, 12, 0.2], [-60, 12, 0.2], [-60, 48, 0.2], [-98, 48, 0.2]])} fill="#E6ECF7" stroke="#CBD6EC" strokeWidth="0.8" />
          <polygon points={pts([[-60, 16, 0.2], [86, 16, 0.2], [86, 44, 0.2], [-60, 44, 0.2]])} fill="#EDF1F9" />
          <line x1={iso(-80, 30, 0.4)[0]} y1={iso(-80, 30, 0.4)[1]} x2={iso(64, 30, 0.4)[0]} y2={iso(64, 30, 0.4)[1]} stroke="#94A7D1" strokeWidth="1.5" strokeDasharray="4 4" />
          <g transform={`translate(${iso(-88, 56, 0)[0]}, ${iso(-88, 56, 0)[1]}) rotate(26.565)`}>
            <text x="0" y="0" fill="#6E686A" fontSize="8.5" fontWeight="700" letterSpacing="0.08em" fontFamily="var(--font-sans)">RECEIVING</text>
          </g>
          <g transform={`translate(${iso(48, 55, 0)[0]}, ${iso(48, 55, 0)[1]}) rotate(26.565)`}>
            <text x="0" y="0" fill="#243D88" fontSize="9" fontWeight="800" letterSpacing="0.08em" fontFamily="var(--font-sans)">BAY B-04</text>
          </g>
        </g>

        <g id="binaraiq-s1-storage">
          <IsoBox iso={iso} u0={-95} u1={-71} v0={-47} v1={-23} h0={0} h1={4} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          <IsoBox iso={iso} u0={-93} u1={-73} v0={-45} v1={-25} h0={4} h1={18} topFill="#F5F7FC" leftFill="#D5DEF0" rightFill="#B4C3E2" stroke="#9EB0D4" strokeWidth={0.6} />
          <IsoBox iso={iso} u0={25} u1={29} v0={-59} v1={-55} h0={0} h1={48} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          <IsoBox iso={iso} u0={97} u1={101} v0={-59} v1={-55} h0={0} h1={48} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          <IsoBox iso={iso} u0={25} u1={101} v0={-59} v1={-22} h0={2} h1={4.5} topFill="#DCE4F4" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          {rackBoxes.slice(0, 2).map((b, i) => (
            <IsoBox key={`s1rl-${i}`} iso={iso} u0={b.u0} u1={b.u1} v0={b.v0} v1={b.v1} h0={b.h0} h1={b.h1} topFill={b.top} leftFill={b.left} rightFill={b.right} stroke="#9FB0D4" strokeWidth={0.6} />
          ))}
          <IsoBox iso={iso} u0={25} u1={101} v0={-59} v1={-22} h0={24} h1={27} topFill="#DCE4F4" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          {rackBoxes.slice(2, 4).map((b, i) => (
            <IsoBox key={`s1rh-${i}`} iso={iso} u0={b.u0} u1={b.u1} v0={b.v0} v1={b.v1} h0={b.h0} h1={b.h1} topFill={b.top} leftFill={b.left} rightFill={b.right} stroke="#9FB0D4" strokeWidth={0.6} />
          ))}
          <IsoBox iso={iso} u0={25} u1={29} v0={-26} v1={-22} h0={0} h1={48} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          <IsoBox iso={iso} u0={61} u1={65} v0={-26} v1={-22} h0={0} h1={48} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          <IsoBox iso={iso} u0={97} u1={101} v0={-26} v1={-22} h0={0} h1={48} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          <IsoBox iso={iso} u0={25} u1={101} v0={-26} v1={-22} h0={46} h1={48} topFill="#3E373A" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
        </g>

        <g id="binaraiq-s1-destination">
          <polygon points={pts([[48, 15, 0.3], [80, 15, 0.3], [80, 45, 0.3], [48, 45, 0.3]])} fill="#DCE5F7" stroke="#243D88" strokeWidth="1.2" strokeDasharray="5 3" />
          <g className="binaraiq-s1-dest-ring">
            <ellipse cx={destCenter[0]} cy={destCenter[1]} rx="22" ry="11" fill="rgba(36, 61, 136, 0.14)" stroke="#243D88" strokeWidth="1.5" />
          </g>
        </g>

        <g id="binaraiq-s1-checkpoint-back">
          <IsoBox iso={iso} u0={-16} u1={-7} v0={5} v1={13} h0={0} h1={52} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          <IsoBox iso={iso} u0={-18} u1={-5} v0={3} v1={15} h0={0} h1={3} topFill="#5C5356" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
        </g>

        <g className="binaraiq-s1-moving-asset">
          <polygon points={pts([[-93, 18, 0.4], [-66, 18, 0.4], [-66, 43, 0.4], [-93, 43, 0.4]])} fill="#2D282A" opacity="0.16" />
          <IsoBox iso={iso} u0={-92} u1={-68} v0={18} v1={42} h0={0.5} h1={4.5} topFill="#52484C" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          <IsoBox iso={iso} u0={-90} u1={-70} v0={20} v1={40} h0={4.5} h1={22.5} topFill="#FFFFFF" leftFill="#EBF0FA" rightFill="#C7D4EE" stroke="#243D88" strokeWidth={0.85} />
          <polygon points={pts([[-82, 20, 22.6], [-78, 20, 22.6], [-78, 40, 22.6], [-82, 40, 22.6]])} fill="#243D88" />
          <polygon points={pts([[-82, 40.1, 4.6], [-78, 40.1, 4.6], [-78, 40.1, 22.5], [-82, 40.1, 22.5]])} fill="#243D88" opacity="0.9" />
          <polygon points={pts([[-76, 40.15, 10], [-70.5, 40.15, 10], [-70.5, 40.15, 17.5], [-76, 40.15, 17.5]])} fill="#2D282A" />
          <circle cx={iso(-73.2, 40.2, 13.8)[0]} cy={iso(-73.2, 40.2, 13.8)[1]} r="2.1" fill="#A21D21" stroke="#FFFFFF" strokeWidth="0.65" />
        </g>

        <g id="binaraiq-s1-checkpoint-front">
          <g className="binaraiq-s1-scan-beam">
            <polygon points={pts([[-11.5, 13, 0.5], [-11.5, 47, 0.5], [-11.5, 47, 50], [-11.5, 13, 50]])} fill="url(#binaraiq-s1-beam)" />
            <line x1={iso(-11.5, 13, 50)[0]} y1={iso(-11.5, 13, 50)[1]} x2={iso(-11.5, 47, 50)[0]} y2={iso(-11.5, 47, 50)[1]} stroke="#A21D21" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          <IsoBox iso={iso} u0={-16} u1={-7} v0={47} v1={55} h0={0} h1={52} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          <IsoBox iso={iso} u0={-18} u1={-5} v0={45} v1={57} h0={0} h1={3} topFill="#5C5356" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          <IsoBox iso={iso} u0={-17} u1={-6} v0={4} v1={56} h0={50} h1={58} topFill="#3E373A" leftFill="#2D282A" rightFill="#1C1819" stroke="none" />
          <IsoBox iso={iso} u0={-16} u1={-7} v0={5} v1={55} h0={58} h1={60} topFill="#3A56AB" leftFill="#243D88" rightFill="#1B2E66" stroke="none" />
          <IsoBox iso={iso} u0={-18} u1={-6} v0={22} v1={38} h0={52} h1={63} topFill="#FFFFFF" leftFill="#E5EBF7" rightFill="#C5D2EC" stroke="#243D88" strokeWidth={0.8} />
          <circle className="binaraiq-s1-led-scan" cx={iso(-12, 38.2, 57.5)[0]} cy={iso(-12, 38.2, 57.5)[1]} r="2.4" fill="#A21D21" />
          <circle className="binaraiq-s1-led-verified" cx={iso(-12, 38.2, 57.5)[0]} cy={iso(-12, 38.2, 57.5)[1]} r="2.4" fill="#243D88" />
          <g>
            <polyline points="132,62 146,62 154,84" fill="none" stroke="#94A7D1" strokeWidth="1" />
            <circle cx="154" cy="84" r="2" fill="#243D88" />
            <g transform="translate(80, 53)">
              <rect width="52" height="18" rx="5" fill="#2D282A" stroke="#4A4245" strokeWidth="0.8" />
              <text x="26" y="12" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" letterSpacing="0.06em" fontFamily="var(--font-sans)">UHF GATE</text>
            </g>
          </g>
        </g>

        <g id="binaraiq-s1-signals">
          <g className="binaraiq-s1-location-pin" transform={`translate(${pinAnchor[0]}, ${pinAnchor[1]})`}>
            <line x1="0" y1="0" x2="0" y2="9" stroke="#243D88" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.65" />
            <path d="M 0 -2 C -7 -9, -10 -14, -10 -19 A 10 10 0 1 1 10 -19 C 10 -14, 7 -9, 0 -2 Z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="3.5" />
            <path d="M 0 -2 C -7 -9, -10 -14, -10 -19 A 10 10 0 1 1 10 -19 C 10 -14, 7 -9, 0 -2 Z" fill="#FFFFFF" stroke="#6E686A" strokeWidth="1.5" />
            <path className="binaraiq-s1-pin-fill" d="M 0 -2 C -7 -9, -10 -14, -10 -19 A 10 10 0 1 1 10 -19 C 10 -14, 7 -9, 0 -2 Z" fill="#243D88" stroke="#1B2E66" strokeWidth="1" />
            <circle cx="0" cy="-19" r="3.6" fill="#FFFFFF" />
          </g>
          <path d={telemetryPathD} fill="none" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />
          <path className="binaraiq-s1-telemetry-pulse" d={telemetryPathD} fill="none" stroke="#A21D21" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        <g id="binaraiq-s1-record" transform="translate(246, 14)">
          <rect width="156" height="64" rx="8" fill="#FFFFFF" stroke="#D6DEEE" strokeWidth="1.1" />
          <path d="M 0 8 A 8 8 0 0 1 8 0 L 148 0 A 8 8 0 0 1 156 8 L 156 20 L 0 20 Z" fill="#2D282A" />
          <circle cx="11" cy="10" r="2.6" fill="#A21D21" />
          <text x="18" y="13" fill="#FFFFFF" fontSize="8.5" fontWeight="700" letterSpacing="0.06em" fontFamily="var(--font-sans)">ASSET RECORD</text>
          <g className="binaraiq-s1-record-pending">
            <text x="12" y="36" fill="#6E686A" fontSize="8.5" fontWeight="600" fontFamily="var(--font-sans)">STATUS</text>
            <rect x="64" y="26" width="80" height="14" rx="4" fill="#F4F5F8" />
            <text x="104" y="36" textAnchor="middle" fill="#6E686A" fontSize="8" fontWeight="700" fontFamily="var(--font-sans)">IN TRANSIT</text>
            <text x="12" y="54" fill="#6E686A" fontSize="8.5" fontWeight="600" fontFamily="var(--font-sans)">ZONE</text>
            <rect x="64" y="45" width="52" height="6" rx="3" fill="#E5E9F2" />
          </g>
          <g className="binaraiq-s1-record-resolved">
            <text x="12" y="36" fill="#6E686A" fontSize="8.5" fontWeight="600" fontFamily="var(--font-sans)">STATUS</text>
            <rect x="64" y="26" width="80" height="14" rx="4" fill="#E9EEF9" />
            <circle cx="74" cy="33" r="4" fill="#243D88" />
            <path d="M 72.2 33 L 73.5 34.4 L 76 31.8" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="82" y="36" fill="#243D88" fontSize="8" fontWeight="800" fontFamily="var(--font-sans)">TRACKED</text>
            <text x="12" y="54" fill="#6E686A" fontSize="8.5" fontWeight="600" fontFamily="var(--font-sans)">DEST</text>
            <rect x="64" y="43" width="80" height="15" rx="4" fill="#243D88" />
            <text x="104" y="53.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" letterSpacing="0.04em" fontFamily="var(--font-sans)">BAY B-04</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
