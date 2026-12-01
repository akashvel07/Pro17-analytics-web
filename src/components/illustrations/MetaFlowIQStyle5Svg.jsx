import React from 'react';
import { createIso, IsoRoundedChassis, IsoCylinder, IsoBox, LeaderCallout } from './isoPrimitives';
import './MetaFlowIQStyle5Svg.css';

const iso = createIso(192, 150);
const WIRE = '#CFCAC7';
const WIRE_DIM = '#756F72';
const DARK_TOP = '#221E20';
const DARK_LEFT = '#1B1819';
const DARK_RIGHT = '#151213';
const BLUE_GLOW = '#7290E6';
const CRIMSON_GLOW = '#E06C70';

export default function MetaFlowIQStyle5Svg({ className = '' }) {
  // Left: 3 compact CAD source terminals (DB, SaaS, Files)
  // Center: 3-tier stacked Metadata Cylinder Drum (R1 / R2 / R3) with vertical scale mast
  // Right: Target Vault receiving ordered blue wireframe packets

  const feedPath = `M ${iso(-68, 0, 2)[0]} ${iso(-68, 0, 2)[1]} L ${iso(-30, 0, 2)[0]} ${iso(-30, 0, 2)[1]}`;
  const outTrack = `M ${iso(12, 0, 2)[0]} ${iso(12, 0, 2)[1]} L ${iso(56, 0, 2)[0]} ${iso(56, 0, 2)[1]}`;

  return (
    <div className={`metaflow-s5-stage ${className}`.trim()}>
      <svg
        className="metaflow-s5-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="metaflow-s5-title metaflow-s5-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="metaflow-s5-title">MetaFlowIQ Style 5 — Dark CAD Wireframe Pipeline</title>
        <desc id="metaflow-s5-desc">
          Dark-canvas isometric wireframe integration pipeline mounted on a rounded skid showing three source terminals feeding a 3-tier cylindrical metadata drum and streaming ordered packets to the target vault.
        </desc>

        {/* LAYER 1: LONG ROUNDED DARK CAD BASE SKID */}
        <g id="metaflow-s5-skid">
          <IsoRoundedChassis
            iso={iso}
            u0={-106}
            u1={92}
            v0={-46}
            v1={46}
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
          <line x1={iso(-72, 0, 0.2)[0]} y1={iso(-72, 0, 0.2)[1]} x2={iso(66, 0, 0.2)[0]} y2={iso(66, 0, 0.2)[1]} stroke={WIRE_DIM} strokeWidth="0.9" strokeDasharray="3 3" />
          <path className="metaflow-s5-in" d={feedPath} fill="none" stroke={CRIMSON_GLOW} strokeWidth="2.2" strokeLinecap="round" />
          <path d={outTrack} fill="none" stroke={WIRE_DIM} strokeWidth="1" />
        </g>

        {/* LAYER 2: 3 SOURCE INPUT TERMINALS (LEFT) */}
        <g id="metaflow-s5-sources">
          {[-26, 0, 26].map((vPos, idx) => (
            <g key={`m5src-${vPos}`}>
              <IsoBox iso={iso} u0={-92} u1={-70} v0={vPos - 9} v1={vPos + 9} h0={0} h1={14} topFill={DARK_TOP} leftFill={DARK_LEFT} rightFill={DARK_RIGHT} stroke={WIRE} strokeWidth={0.9} />
              <circle cx={iso(-81, vPos, 14.2)[0]} cy={iso(-81, vPos, 14.2)[1]} r="1.8" fill={idx === 1 ? CRIMSON_GLOW : BLUE_GLOW} />
            </g>
          ))}
        </g>

        {/* LAYER 3: 3-TIER CYLINDRICAL METADATA ORCHESTRATION DRUM */}
        <g id="metaflow-s5-drum">
          <IsoRoundedChassis iso={iso} u0={-34} u1={14} v0={-24} v1={24} h0={0} h1={12} r={6} topFill={DARK_TOP} sideFill={DARK_RIGHT} stroke={WIRE} strokeWidth={0.95} shadowOffset={0} />
          {/* 3 Stacked Metadata Rule Discs */}
          <g className="metaflow-s5-disc-1">
            <IsoCylinder iso={iso} u={-10} v={0} radius={18} h0={12} h1={24} topFill={DARK_TOP} sideFill={DARK_LEFT} stroke={WIRE} strokeWidth={0.95} />
          </g>
          <g className="metaflow-s5-disc-2">
            <IsoCylinder iso={iso} u={-10} v={0} radius={18} h0={24} h1={36} topFill={DARK_TOP} sideFill={DARK_LEFT} stroke={CRIMSON_GLOW} strokeWidth={0.95} />
          </g>
          <g className="metaflow-s5-disc-3">
            <IsoCylinder iso={iso} u={-10} v={0} radius={18} h0={36} h1={48} topFill={DARK_TOP} sideFill={DARK_LEFT} stroke={BLUE_GLOW} strokeWidth={1} rimStroke={BLUE_GLOW} />
          </g>

          {/* Vertical Calibration Mast */}
          <IsoBox iso={iso} u0={8} u1={12} v0={-22} v1={-18} h0={12} h1={54} topFill={DARK_TOP} leftFill={DARK_LEFT} rightFill={DARK_RIGHT} stroke={WIRE} strokeWidth={0.8} />
        </g>

        {/* LAYER 4: ORDERED OUTPUT PACKETS & LUMINOUS TARGET VAULT */}
        <g id="metaflow-s5-output">
          <g className="metaflow-s5-out-1">
            <IsoBox iso={iso} u0={14} u1={21} v0={-3.5} v1={3.5} h0={1} h1={7} topFill="rgba(114, 144, 230, 0.25)" leftFill="rgba(114, 144, 230, 0.16)" rightFill="rgba(114, 144, 230, 0.1)" stroke={BLUE_GLOW} strokeWidth={0.95} />
          </g>
          <g className="metaflow-s5-out-2">
            <IsoBox iso={iso} u0={14} u1={21} v0={-3.5} v1={3.5} h0={1} h1={7} topFill="rgba(114, 144, 230, 0.25)" leftFill="rgba(114, 144, 230, 0.16)" rightFill="rgba(114, 144, 230, 0.1)" stroke={BLUE_GLOW} strokeWidth={0.95} />
          </g>

          <IsoBox iso={iso} u0={54} u1={82} v0={-16} v1={16} h0={0} h1={24} topFill={DARK_TOP} leftFill={DARK_LEFT} rightFill={DARK_RIGHT} stroke={WIRE} strokeWidth={0.95} />
          <g className="metaflow-s5-target-glow">
            <IsoBox
              iso={iso}
              u0={58}
              u1={78}
              v0={-12}
              v1={12}
              h0={24}
              h1={34}
              topFill="rgba(114, 144, 230, 0.22)"
              leftFill="rgba(114, 144, 230, 0.14)"
              rightFill="rgba(114, 144, 230, 0.08)"
              stroke={BLUE_GLOW}
              strokeWidth={1.1}
            />
          </g>
        </g>

        {/* LAYER 5: HORIZONTAL HAIRLINE SPEC CALLOUTS */}
        <g id="metaflow-s5-callouts">
          <LeaderCallout
            anchorX={iso(-10, -18, 48)[0]}
            anchorY={iso(-10, -18, 48)[1]}
            labelX={334}
            label="METADATA"
            color={WIRE}
          />
          <LeaderCallout
            className="metaflow-s5-target-glow"
            anchorX={iso(78, 0, 28)[0]}
            anchorY={iso(78, 0, 28)[1]}
            labelX={334}
            label="STREAM OK"
            color={BLUE_GLOW}
          />
        </g>
      </svg>
    </div>
  );
}
