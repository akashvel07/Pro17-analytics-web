import React from 'react';
import { createIso, IsoRoundedChassis, IsoCylinder, IsoBox, LeaderCallout } from './isoPrimitives';
import './BinaraIQStyle5Svg.css';

const iso = createIso(190, 150);
const WIRE = '#CFCAC7';
const WIRE_DIM = '#756F72';
const DARK_TOP = '#221E20';
const DARK_LEFT = '#1B1819';
const DARK_RIGHT = '#151213';
const BLUE_GLOW = '#7290E6';
const CRIMSON_GLOW = '#E06C70';

function pts(coords) {
  return coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
}

export default function BinaraIQStyle5Svg({ className = '' }) {
  return (
    <div className={`binaraiq-s5-stage ${className}`.trim()}>
      <svg
        className="binaraiq-s5-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="binaraiq-s5-title binaraiq-s5-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="binaraiq-s5-title">BinaraIQ Style 5 — Dark CAD Wireframe Hardware</title>
        <desc id="binaraiq-s5-desc">
          Dark-canvas isometric wireframe assembly mounted on a rounded hardware skid showing a tagged asset passing a cylindrical UHF reader coil and illuminating the luminous Bay B-04 storage slot.
        </desc>

        {/* LAYER 1: LONG ROUNDED DARK CAD BASE SKID */}
        <g id="binaraiq-s5-skid">
          <IsoRoundedChassis
            iso={iso}
            u0={-112}
            u1={92}
            v0={-48}
            v1={48}
            h0={-7}
            h1={0}
            r={9}
            topFill={DARK_TOP}
            sideFill={DARK_RIGHT}
            stroke={WIRE_DIM}
            strokeWidth={1}
            bevelColor="#4E484B"
            shadowOffset={0}
          />
          {/* Corner screw rivets & lane track lines */}
          {[[-102, -38], [82, -38], [-102, 38], [82, 38]].map(([u, v], i) => (
            <circle key={`s5riv-${i}`} cx={iso(u, v, 0.1)[0]} cy={iso(u, v, 0.1)[1]} r="1.4" fill="none" stroke={WIRE_DIM} strokeWidth="0.8" />
          ))}
          <line x1={iso(-96, 18, 0.2)[0]} y1={iso(-96, 18, 0.2)[1]} x2={iso(76, 18, 0.2)[0]} y2={iso(76, 18, 0.2)[1]} stroke={WIRE_DIM} strokeWidth="0.9" strokeDasharray="4 4" />
          <line x1={iso(-96, 30, 0.2)[0]} y1={iso(-96, 30, 0.2)[1]} x2={iso(76, 30, 0.2)[0]} y2={iso(76, 30, 0.2)[1]} stroke={WIRE_DIM} strokeWidth="0.9" />
        </g>

        {/* LAYER 2: WIREFRAME STORAGE RACK & LUMINOUS BAY B-04 (BACK-RIGHT) */}
        <g id="binaraiq-s5-rack">
          <IsoBox iso={iso} u0={22} u1={78} v0={-38} v1={-6} h0={0} h1={36} topFill={DARK_TOP} leftFill={DARK_LEFT} rightFill={DARK_RIGHT} stroke={WIRE} strokeWidth={0.9} />
          {/* Fine louver lines on left face */}
          <g stroke={WIRE_DIM} strokeWidth="0.75">
            {[30, 36, 42, 48].map((u) => (
              <line key={`s5lv-${u}`} x1={iso(u, -5.8, 8)[0]} y1={iso(u, -5.8, 8)[1]} x2={iso(u, -5.8, 28)[0]} y2={iso(u, -5.8, 28)[1]} />
            ))}
          </g>
          {/* Floating Luminous Target Bay Volume (Bay B-04) */}
          <g className="binaraiq-s5-bay-glow">
            <IsoBox
              iso={iso}
              u0={34}
              u1={66}
              v0={-34}
              v1={-10}
              h0={38}
              h1={56}
              topFill="rgba(114, 144, 230, 0.22)"
              leftFill="rgba(114, 144, 230, 0.14)"
              rightFill="rgba(114, 144, 230, 0.08)"
              stroke={BLUE_GLOW}
              strokeWidth={1.15}
            />
          </g>
        </g>

        {/* LAYER 3: CYLINDRICAL UHF READER TURRET + CALIBRATION MAST */}
        <g id="binaraiq-s5-uhf-unit">
          <IsoRoundedChassis iso={iso} u0={-34} u1={-4} v0={-34} v1={0} h0={0} h1={14} r={5} topFill={DARK_TOP} sideFill={DARK_RIGHT} stroke={WIRE} strokeWidth={0.95} shadowOffset={0} />
          {/* 2-Tier Cylindrical RF Coil */}
          <IsoCylinder iso={iso} u={-19} v={-17} radius={13} h0={14} h1={32} topFill={DARK_TOP} sideFill={DARK_LEFT} stroke={WIRE} strokeWidth={0.95} rimStroke={WIRE_DIM} />
          <IsoCylinder iso={iso} u={-19} v={-17} radius={13} h0={32} h1={44} topFill={DARK_TOP} sideFill={DARK_LEFT} stroke={WIRE} strokeWidth={0.95} rimStroke={BLUE_GLOW} />

          {/* Top concentric crosshair reticle */}
          <g stroke={WIRE_DIM} strokeWidth="0.75">
            <line x1={iso(-19, -27, 44.2)[0]} y1={iso(-19, -27, 44.2)[1]} x2={iso(-19, -22, 44.2)[0]} y2={iso(-19, -22, 44.2)[1]} />
            <line x1={iso(-19, -12, 44.2)[0]} y1={iso(-19, -12, 44.2)[1]} x2={iso(-19, -7, 44.2)[0]} y2={iso(-19, -7, 44.2)[1]} />
          </g>
          <circle cx={iso(-19, -17, 44.2)[0]} cy={iso(-19, -17, 44.2)[1]} r="2.2" fill={BLUE_GLOW} />
          <circle className="binaraiq-s5-scan" cx={iso(-19, -17, 44.2)[0]} cy={iso(-19, -17, 44.2)[1]} r="2.8" fill={CRIMSON_GLOW} />

          {/* Vertical scale mast */}
          <IsoBox iso={iso} u0={-8} u1={-4} v0={-3} v1={1} h0={14} h1={52} topFill={DARK_TOP} leftFill={DARK_LEFT} rightFill={DARK_RIGHT} stroke={WIRE} strokeWidth={0.8} />

          {/* Scan laser beam down to moving asset */}
          <polygon
            className="binaraiq-s5-scan"
            points={`${iso(-19, -17, 14)[0]},${iso(-19, -17, 14)[1]} ${iso(-24, 24, 16)[0]},${iso(-24, 24, 16)[1]} ${iso(-10, 24, 16)[0]},${iso(-10, 24, 16)[1]}`}
            fill="rgba(224, 108, 112, 0.22)"
            stroke={CRIMSON_GLOW}
            strokeWidth="0.9"
          />
        </g>

        {/* LAYER 4: MOVING TAGGED WIREFRAME ASSET */}
        <g id="binaraiq-s5-moving-asset" className="binaraiq-s5-asset">
          <IsoBox iso={iso} u0={-92} u1={-72} v0={10} v1={30} h0={0.5} h1={4} topFill={DARK_TOP} leftFill={DARK_LEFT} rightFill={DARK_RIGHT} stroke={WIRE_DIM} strokeWidth={0.85} />
          <IsoBox iso={iso} u0={-90} u1={-74} v0={12} v1={28} h0={4} h1={20} topFill={DARK_TOP} leftFill={DARK_LEFT} rightFill={DARK_RIGHT} stroke={WIRE} strokeWidth={1} />
          <circle cx={iso(-82, 28.2, 12)[0]} cy={iso(-82, 28.2, 12)[1]} r="2" fill={CRIMSON_GLOW} />
        </g>

        {/* LAYER 5: HORIZONTAL HAIRLINE SPEC CALLOUTS */}
        <g id="binaraiq-s5-callouts">
          <LeaderCallout
            className="binaraiq-s5-bay-glow"
            anchorX={iso(66, -22, 48)[0]}
            anchorY={iso(66, -22, 48)[1]}
            labelX={342}
            label="BAY B-04"
            color={BLUE_GLOW}
          />
          <LeaderCallout
            anchorX={iso(78, -22, 18)[0]}
            anchorY={iso(78, -22, 18)[1]}
            labelX={342}
            label="UHF SYNC"
            color={WIRE}
          />
        </g>
      </svg>
    </div>
  );
}
