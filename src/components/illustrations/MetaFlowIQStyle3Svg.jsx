import React from 'react';
import { createIso, IsoBox, CalloutPill } from './isoPrimitives';
import './MetaFlowIQStyle3Svg.css';

const iso = createIso(204, 148);
const NAVY_STROKE = '#1B2E66';

function pts(coords) {
  return coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
}

function pathIso(coords) {
  return coords.map(([u, v, h = 0], idx) => `${idx === 0 ? 'M' : 'L'} ${iso(u, v, h).join(' ')}`).join(' ');
}

const feedA = pathIso([[-74, -40, 1], [-48, -40, 1], [-48, -12, 1], [-26, -12, 1]]);
const feedB = pathIso([[-74, 0, 1], [-26, 0, 1]]);
const feedC = pathIso([[-74, 40, 1], [-48, 40, 1], [-48, 12, 1], [-26, 12, 1]]);
const outBridge = pathIso([[18, 0, 1], [60, 0, 1]]);

const hubEmitter = iso(-4, 0, 38);
const hubSpread = iso(16, 0, 12);

export default function MetaFlowIQStyle3Svg({ className = '' }) {
  return (
    <div className={`metaflow-s3-stage ${className}`.trim()}>
      <svg
        className="metaflow-s3-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="metaflow-s3-title metaflow-s3-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="metaflow-s3-title">MetaFlowIQ Style 3 — Technical Pipeline Orchestration Schematic</title>
        <desc id="metaflow-s3-desc">
          Full-bleed diagonal integration floor showing DB, SaaS, and File sources feeding an open-frame metadata orchestration gantry with dashed target volume and pointer callout pills.
        </desc>

        <defs>
          <linearGradient id="metaflow-s3-aisle" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F7FC" />
            <stop offset="100%" stopColor="#E6ECF8" />
          </linearGradient>
          <linearGradient id="metaflow-s3-cone" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A21D21" stopOpacity="0.42" />
            <stop offset="65%" stopColor="#243D88" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#243D88" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* LAYER 1: DIAGONAL PIPELINE FLOOR & RAILS */}
        <g id="metaflow-s3-floor">
          <polygon points={pts([[-180, -18, 0], [180, -18, 0], [180, 18, 0], [-180, 18, 0]])} fill="url(#metaflow-s3-aisle)" />
          <line x1={iso(-180, -18, 0)[0]} y1={iso(-180, -18, 0)[1]} x2={iso(180, -18, 0)[0]} y2={iso(180, -18, 0)[1]} stroke="#C7D3EA" strokeWidth="1" />
          <line x1={iso(-180, 18, 0)[0]} y1={iso(-180, 18, 0)[1]} x2={iso(180, 18, 0)[0]} y2={iso(180, 18, 0)[1]} stroke="#C7D3EA" strokeWidth="1" />

          <g fill="none" stroke="#B6C6E2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d={feedA} />
            <path d={feedB} />
            <path d={feedC} />
          </g>
          <path d={outBridge} fill="none" stroke="#243D88" strokeWidth="2" strokeDasharray="5 4" strokeOpacity="0.5" />
        </g>

        {/* LAYER 2: 3 DISTINCT ENTERPRISE SOURCES */}
        <g id="metaflow-s3-sources">
          {/* DB */}
          <IsoBox iso={iso} u0={-96} u1={-74} v0={-51} v1={-29} h0={0} h1={8} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#C5D2EC" stroke={NAVY_STROKE} strokeWidth={0.85} />
          <IsoBox iso={iso} u0={-96} u1={-74} v0={-51} v1={-29} h0={10} h1={20} topFill="#3A56AB" leftFill="#243D88" rightFill="#1B2E66" stroke={NAVY_STROKE} strokeWidth={0.85} />
          {/* SaaS */}
          <IsoBox iso={iso} u0={-96} u1={-74} v0={-11} v1={11} h0={0} h1={14} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#CED9EE" stroke={NAVY_STROKE} strokeWidth={0.9} />
          <IsoBox iso={iso} u0={-96} u1={-74} v0={-11} v1={-3} h0={14} h1={18} topFill="#3E373A" leftFill="#2D282A" rightFill="#1C1819" stroke={NAVY_STROKE} strokeWidth={0.8} />
          {/* Files */}
          <IsoBox iso={iso} u0={-96} u1={-74} v0={29} v1={51} h0={0} h1={10} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#CED9EE" stroke={NAVY_STROKE} strokeWidth={0.9} />
          <IsoBox iso={iso} u0={-92} u1={-78} v0={33} v1={47} h0={10} h1={17} topFill="#4A4245" leftFill="#2D282A" rightFill="#1C1819" stroke={NAVY_STROKE} strokeWidth={0.8} />
        </g>

        {/* LAYER 3: STAGE 1 RAW PACKETS */}
        <g id="metaflow-s3-raw-packets">
          <g className="metaflow-s3-pkt-a">
            <IsoBox iso={iso} u0={-75} u1={-67} v0={-44} v1={-36} h0={1} h1={7} topFill="#FFFFFF" leftFill="#DCE4F4" rightFill="#243D88" stroke={NAVY_STROKE} strokeWidth={0.75} />
          </g>
          <g className="metaflow-s3-pkt-b">
            <IsoBox iso={iso} u0={-75} u1={-67} v0={-4} v1={4} h0={1} h1={7} topFill="#F8D8D9" leftFill="#CA5D60" rightFill="#A21D21" stroke="#A21D21" strokeWidth={0.75} />
          </g>
          <g className="metaflow-s3-pkt-c">
            <IsoBox iso={iso} u0={-75} u1={-67} v0={36} v1={44} h0={1} h1={7} topFill="#FFFFFF" leftFill="#D6DFF0" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.75} />
          </g>
        </g>

        {/* LAYER 4: OPEN-FRAME METADATA ORCHESTRATION GANTRY */}
        <g id="metaflow-s3-hub">
          {/* Base deck */}
          <IsoBox iso={iso} u0={-26} u1={18} v0={-20} v1={20} h0={0} h1={12} topFill="#FFFFFF" leftFill="#E6ECF8" rightFill="#C2CFE8" stroke={NAVY_STROKE} strokeWidth={0.95} />

          {/* Back gantry uprights */}
          <IsoBox iso={iso} u0={-24} u1={-21} v0={-19} v1={-16} h0={12} h1={42} topFill="#3A56AB" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.7} />
          <IsoBox iso={iso} u0={13} u1={16} v0={-19} v1={-16} h0={12} h1={42} topFill="#3A56AB" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.7} />

          {/* 3 Metadata Rule Blades */}
          <IsoBox iso={iso} u0={-14} u1={8} v0={-14} v1={-6} h0={12} h1={26} topFill="#3A56AB" leftFill="#243D88" rightFill="#1B2E66" stroke={NAVY_STROKE} strokeWidth={0.75} />
          <IsoBox iso={iso} u0={-14} u1={8} v0={-4} v1={4} h0={12} h1={32} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#CFD9EE" stroke={NAVY_STROKE} strokeWidth={0.85} />
          <circle cx={hubEmitter[0]} cy={hubEmitter[1] + 5} r="2.2" fill="#A21D21" />
          <IsoBox iso={iso} u0={-14} u1={8} v0={6} v1={14} h0={12} h1={26} topFill="#3A56AB" leftFill="#243D88" rightFill="#1B2E66" stroke={NAVY_STROKE} strokeWidth={0.75} />

          {/* Front gantry frame */}
          <IsoBox iso={iso} u0={-24} u1={-21} v0={16} v1={19} h0={12} h1={42} topFill="#3A56AB" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.7} />
          <IsoBox iso={iso} u0={13} u1={16} v0={16} v1={19} h0={12} h1={42} topFill="#3A56AB" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.7} />
          <IsoBox iso={iso} u0={-24} u1={16} v0={16} v1={19} h0={39} h1={42} topFill="#243D88" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.7} />

          {/* Conical metadata routing fan */}
          <polygon
            className="metaflow-s3-fan"
            points={`${hubEmitter[0]},${hubEmitter[1] + 5} ${hubSpread[0] - 8},${hubSpread[1] - 12} ${hubSpread[0] + 10},${hubSpread[1] + 12}`}
            fill="url(#metaflow-s3-cone)"
          />
        </g>

        {/* LAYER 5: ORDERED STREAM & TARGET WITH WIREFRAME */}
        <g id="metaflow-s3-output">
          <g className="metaflow-s3-out-1">
            <IsoBox iso={iso} u0={18} u1={25} v0={-3.5} v1={3.5} h0={1} h1={7} topFill="#5C78CC" leftFill="#3A56AB" rightFill="#243D88" stroke={NAVY_STROKE} strokeWidth={0.75} />
          </g>
          <g className="metaflow-s3-out-2">
            <IsoBox iso={iso} u0={18} u1={25} v0={-3.5} v1={3.5} h0={1} h1={7} topFill="#FFFFFF" leftFill="#DCE4F4" rightFill="#243D88" stroke={NAVY_STROKE} strokeWidth={0.75} />
          </g>
          <g className="metaflow-s3-out-3">
            <IsoBox iso={iso} u0={18} u1={25} v0={-3.5} v1={3.5} h0={1} h1={7} topFill="#5C78CC" leftFill="#3A56AB" rightFill="#243D88" stroke={NAVY_STROKE} strokeWidth={0.75} />
          </g>

          {/* Target Warehouse Block */}
          <IsoBox iso={iso} u0={58} u1={92} v0={-16} v1={18} h0={0} h1={16} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#C5D2EC" stroke={NAVY_STROKE} strokeWidth={0.95} />
          {/* Dashed 3D wireframe volume above Target */}
          <g className="metaflow-s3-wireframe" fill="none" stroke="#243D88" strokeWidth="1.3" strokeDasharray="3.5 2.5">
            <polygon points={pts([[62, -12, 17], [88, -12, 17], [88, 14, 17], [62, 14, 17]])} fill="rgba(36, 61, 136, 0.1)" />
            <polygon points={pts([[62, -12, 31], [88, -12, 31], [88, 14, 31], [62, 14, 31]])} />
            <polygon points={pts([[62, 14, 17], [88, 14, 17], [88, 14, 31], [62, 14, 31]])} />
          </g>
        </g>

        {/* LAYER 6: POINTER CALLOUT PILLS */}
        <g id="metaflow-s3-callouts">
          <CalloutPill
            x={32}
            y={38}
            width={116}
            pointerX={iso(-85, -40, 20)[0]}
            pointerY={iso(-85, -40, 20)[1]}
            dotColor="#243D88"
            label="3 Enterprise Inputs"
          />

          <CalloutPill
            className="metaflow-s3-pill-sync"
            x={224}
            y={64}
            width={132}
            pointerX={iso(-3, 0, 42)[0]}
            pointerY={iso(-3, 0, 42)[1]}
            dotColor="#A21D21"
            label="Metadata Routing"
          />
          <CalloutPill
            className="metaflow-s3-pill-auto"
            x={236}
            y={94}
            width={138}
            pointerX={iso(74, 0, 31)[0]}
            pointerY={iso(74, 0, 31)[1]}
            dotColor="#243D88"
            label="Automated Stream"
          />
        </g>
      </svg>
    </div>
  );
}
