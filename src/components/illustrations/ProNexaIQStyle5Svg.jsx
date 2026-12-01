import React from 'react';
import { createIso, IsoRoundedChassis, IsoBox, LeaderCallout } from './isoPrimitives';
import './ProNexaIQStyle5Svg.css';

const iso = createIso(192, 154);
const WIRE = '#CFCAC7';
const WIRE_DIM = '#756F72';
const DARK_TOP = '#221E20';
const DARK_LEFT = '#1B1819';
const DARK_RIGHT = '#151213';
const BLUE_GLOW = '#7290E6';
const CRIMSON_GLOW = '#E06C70';

export default function ProNexaIQStyle5Svg({ className = '' }) {
  // Multi-column observatory skid (u: -102..94, v: -26..26)
  // Left: Floating Luminous Governance Funnel above Control Plinth
  // Right: 3 graduated vertical source telemetry towers (ERP, CLOUD, APIs)

  const columns = [
    { u0: -18, u1: 2, h: 40, id: 'erp' },
    { u0: 14, u1: 34, h: 30, id: 'cloud' },
    { u0: 46, u1: 66, h: 48, id: 'api' }
  ];

  const tracePath = `M ${iso(-54, 0, 12)[0]} ${iso(-54, 0, 12)[1]} L ${iso(24, 0, 12)[0]} ${iso(24, 0, 12)[1]}`;

  return (
    <div className={`pronexa-s5-stage ${className}`.trim()}>
      <svg
        className="pronexa-s5-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="pronexa-s5-title pronexa-s5-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="pronexa-s5-title">ProNexaIQ Style 5 — Dark CAD Wireframe Observatory</title>
        <desc id="pronexa-s5-desc">
          Dark-canvas isometric wireframe telemetry skid with graduated ERP, Cloud, and API source columns feeding a luminous floating Control Tower collector that traces quality drift back to Cloud.
        </desc>

        {/* LAYER 1: LONG ROUNDED DARK CAD BASE SKID */}
        <g id="pronexa-s5-skid">
          <IsoRoundedChassis
            iso={iso}
            u0={-96}
            u1={86}
            v0={-30}
            v1={30}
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
          {/* Base rail guide & lineage trace */}
          <line x1={iso(-54, 0, 0.2)[0]} y1={iso(-54, 0, 0.2)[1]} x2={iso(62, 0, 0.2)[0]} y2={iso(62, 0, 0.2)[1]} stroke={WIRE_DIM} strokeWidth="0.9" strokeDasharray="3 3" />
          <path className="pronexa-s5-trace-line" d={tracePath} fill="none" stroke={CRIMSON_GLOW} strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* LAYER 2: CONTROL TOWER PLINTH & FLOATING LUMINOUS GOVERNANCE HOPPER */}
        <g id="pronexa-s5-tower">
          <IsoBox iso={iso} u0={-78} u1={-36} v0={-20} v1={20} h0={0} h1={14} topFill={DARK_TOP} leftFill={DARK_LEFT} rightFill={DARK_RIGHT} stroke={WIRE} strokeWidth={0.9} />

          {/* Floating Luminous Governance Collector (Blue Verified <-> Crimson Drift) */}
          <g className="pronexa-s5-ok">
            <IsoBox
              iso={iso}
              u0={-74}
              u1={-40}
              v0={-16}
              v1={16}
              h0={28}
              h1={46}
              topFill="rgba(114, 144, 230, 0.22)"
              leftFill="rgba(114, 144, 230, 0.14)"
              rightFill="rgba(114, 144, 230, 0.08)"
              stroke={BLUE_GLOW}
              strokeWidth={1.15}
            />
            <IsoBox
              iso={iso}
              u0={-62}
              u1={-52}
              v0={-5}
              v1={5}
              h0={54}
              h1={62}
              topFill="rgba(114, 144, 230, 0.28)"
              leftFill="rgba(114, 144, 230, 0.18)"
              rightFill="rgba(114, 144, 230, 0.1)"
              stroke={BLUE_GLOW}
              strokeWidth={1}
            />
          </g>

          <g className="pronexa-s5-alert">
            <IsoBox
              iso={iso}
              u0={-74}
              u1={-40}
              v0={-16}
              v1={16}
              h0={28}
              h1={46}
              topFill="rgba(224, 108, 112, 0.22)"
              leftFill="rgba(224, 108, 112, 0.14)"
              rightFill="rgba(224, 108, 112, 0.08)"
              stroke={CRIMSON_GLOW}
              strokeWidth={1.15}
            />
            <IsoBox
              iso={iso}
              u0={-62}
              u1={-52}
              v0={-5}
              v1={5}
              h0={54}
              h1={62}
              topFill="rgba(224, 108, 112, 0.28)"
              leftFill="rgba(224, 108, 112, 0.18)"
              rightFill="rgba(224, 108, 112, 0.1)"
              stroke={CRIMSON_GLOW}
              strokeWidth={1}
            />
          </g>
        </g>

        {/* LAYER 3: 3 GRADUATED SOURCE METERING COLUMNS (ERP, CLOUD, APIs) */}
        <g id="pronexa-s5-columns">
          {columns.map((col) => {
            const isCloud = col.id === 'cloud';
            return (
              <g key={col.id}>
                <IsoBox iso={iso} u0={col.u0} u1={col.u1} v0={-10} v1={10} h0={0} h1={col.h} topFill={DARK_TOP} leftFill={DARK_LEFT} rightFill={DARK_RIGHT} stroke={WIRE} strokeWidth={0.9} />
                {/* Vertical telemetry louvers */}
                <line x1={iso(col.u0 + 6, 10.2, 6)[0]} y1={iso(col.u0 + 6, 10.2, 6)[1]} x2={iso(col.u0 + 6, 10.2, col.h - 6)[0]} y2={iso(col.u0 + 6, 10.2, col.h - 6)[1]} stroke={WIRE_DIM} strokeWidth="0.8" />
                <line x1={iso(col.u0 + 12, 10.2, 6)[0]} y1={iso(col.u0 + 12, 10.2, 6)[1]} x2={iso(col.u0 + 12, 10.2, col.h - 6)[0]} y2={iso(col.u0 + 12, 10.2, col.h - 6)[1]} stroke={WIRE_DIM} strokeWidth="0.8" />
                {isCloud && (
                  <g className="pronexa-s5-alert">
                    <IsoBox
                      iso={iso}
                      u0={col.u0}
                      u1={col.u1}
                      v0={-10}
                      v1={10}
                      h0={0}
                      h1={col.h}
                      topFill="rgba(224, 108, 112, 0.18)"
                      leftFill="rgba(224, 108, 112, 0.12)"
                      rightFill="rgba(224, 108, 112, 0.06)"
                      stroke={CRIMSON_GLOW}
                      strokeWidth={1.1}
                    />
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* LAYER 4: HORIZONTAL HAIRLINE SPEC CALLOUTS */}
        <g id="pronexa-s5-callouts">
          <LeaderCallout
            className="pronexa-s5-ok"
            anchorX={iso(66, 0, 48)[0]}
            anchorY={iso(66, 0, 48)[1]}
            labelX={334}
            label="99.4% OK"
            color={BLUE_GLOW}
          />
          <LeaderCallout
            className="pronexa-s5-alert"
            anchorX={iso(34, 0, 30)[0]}
            anchorY={iso(34, 0, 30)[1]}
            labelX={334}
            label="TRACE"
            color={CRIMSON_GLOW}
          />
          <LeaderCallout
            anchorX={iso(66, 0, 16)[0]}
            anchorY={iso(66, 0, 16)[1]}
            labelX={334}
            label="GOVERN"
            color={WIRE}
          />
        </g>
      </svg>
    </div>
  );
}
