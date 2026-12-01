import React from 'react';
import { createIso, IsoBox, CalloutPill } from './isoPrimitives';
import './ProNexaIQStyle3Svg.css';

const iso = createIso(204, 148);
const NAVY_STROKE = '#1B2E66';

function pts(coords) {
  return coords.map(([u, v, h = 0]) => iso(u, v, h).join(',')).join(' ');
}

function pathIso(coords) {
  return coords.map(([u, v, h = 0], idx) => `${idx === 0 ? 'M' : 'L'} ${iso(u, v, h).join(' ')}`).join(' ');
}

const lineErp = pathIso([[-74, -44, 1], [-22, -44, 1], [-22, -6, 1], [0, -6, 1]]);
const lineCloud = pathIso([[-74, 0, 1], [-28, 0, 1], [-28, 12, 1], [0, 12, 1]]);
const lineApi = pathIso([[-74, 44, 1], [-22, 44, 1], [-22, 26, 1], [0, 26, 1]]);
const lineAct = pathIso([[40, 12, 1], [68, 12, 1], [68, 34, 1], [78, 34, 1]]);

const towerScanner = iso(2, 12, 46);
const cloudTarget = iso(-84, 0, 14);

export default function ProNexaIQStyle3Svg({ className = '' }) {
  return (
    <div className={`pronexa-s3-stage ${className}`.trim()}>
      <svg
        className="pronexa-s3-svg"
        viewBox="0 0 420 250"
        role="img"
        aria-labelledby="pronexa-s3-title pronexa-s3-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="pronexa-s3-title">ProNexaIQ Style 3 — Technical Observability Schematic</title>
        <desc id="pronexa-s3-desc">
          Diagonal engineering floor showing ERP, Cloud, and API sources feeding a multi-blade data control tower rack with dashed governance wireframe, conical lineage scan fan, and status callout pills.
        </desc>

        <defs>
          <linearGradient id="pronexa-s3-aisle" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F7FC" />
            <stop offset="100%" stopColor="#E6ECF8" />
          </linearGradient>
          <linearGradient id="pronexa-s3-cone" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A21D21" stopOpacity="0.42" />
            <stop offset="65%" stopColor="#243D88" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#243D88" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* LAYER 1: DIAGONAL OBSERVATORY FLOOR & CONDUITS */}
        <g id="pronexa-s3-floor">
          <polygon points={pts([[-180, -18, 0], [180, -18, 0], [180, 48, 0], [-180, 48, 0]])} fill="url(#pronexa-s3-aisle)" />
          <line x1={iso(-180, -18, 0)[0]} y1={iso(-180, -18, 0)[1]} x2={iso(180, -18, 0)[0]} y2={iso(180, -18, 0)[1]} stroke="#C7D3EA" strokeWidth="1" />
          <line x1={iso(-180, 48, 0)[0]} y1={iso(-180, 48, 0)[1]} x2={iso(180, 48, 0)[0]} y2={iso(180, 48, 0)[1]} stroke="#C7D3EA" strokeWidth="1" />

          <g fill="none" stroke="#B6C6E2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d={lineErp} />
            <path d={lineCloud} />
            <path d={lineApi} />
            <path d={lineAct} />
          </g>

          <path className="pronexa-s3-flow-a" d={lineErp} fill="none" stroke="#243D88" strokeWidth="2.2" strokeLinecap="round" />
          <path className="pronexa-s3-flow-c" d={lineApi} fill="none" stroke="#243D88" strokeWidth="2.2" strokeLinecap="round" />
          <path className="pronexa-s3-trace" d={lineCloud} fill="none" stroke="#A21D21" strokeWidth="2.6" strokeLinecap="round" />
          <path className="pronexa-s3-remediate" d={`${lineCloud} ${lineAct}`} fill="none" stroke="#243D88" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* LAYER 2: 3 DATA SOURCE MODULES */}
        <g id="pronexa-s3-sources">
          {/* ERP */}
          <IsoBox iso={iso} u0={-96} u1={-74} v0={-55} v1={-33} h0={0} h1={22} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#CED9EE" stroke={NAVY_STROKE} strokeWidth={0.9} />
          <IsoBox iso={iso} u0={-96} u1={-74} v0={-55} v1={-33} h0={14} h1={17} topFill="#243D88" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.7} />

          {/* CLOUD (Lineage Target) */}
          <polygon className="pronexa-s3-alert" points={pts([[-99, -14, 0.3], [-71, -14, 0.3], [-71, 14, 0.3], [-99, 14, 0.3]])} fill="rgba(162, 29, 33, 0.14)" stroke="#A21D21" strokeWidth="1.2" strokeDasharray="3 2.5" />
          <IsoBox iso={iso} u0={-96} u1={-74} v0={-11} v1={11} h0={0} h1={20} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#CED9EE" stroke={NAVY_STROKE} strokeWidth={0.95} />
          <circle className="pronexa-s3-ok" cx={iso(-85, 11.2, 10)[0]} cy={iso(-85, 11.2, 10)[1]} r="2" fill="#243D88" />
          <circle className="pronexa-s3-alert" cx={iso(-85, 11.2, 10)[0]} cy={iso(-85, 11.2, 10)[1]} r="2.2" fill="#A21D21" />

          {/* APIs */}
          <IsoBox iso={iso} u0={-96} u1={-74} v0={33} v1={55} h0={0} h1={18} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#CED9EE" stroke={NAVY_STROKE} strokeWidth={0.9} />
          <IsoBox iso={iso} u0={-94} u1={-76} v0={35} v1={53} h0={18} h1={22} topFill="#3A56AB" leftFill="#243D88" rightFill="#1B2E66" stroke={NAVY_STROKE} strokeWidth={0.75} />
        </g>

        {/* LAYER 3: CONTROL TOWER CONSOLE RACK + DASHED WIREFRAME BLADE */}
        <g id="pronexa-s3-tower">
          {/* Open steel rack uprights */}
          <IsoBox iso={iso} u0={0} u1={3} v0={-12} v1={-9} h0={0} h1={62} topFill="#3A56AB" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.75} />
          <IsoBox iso={iso} u0={37} u1={40} v0={-12} v1={-9} h0={0} h1={62} topFill="#3A56AB" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.75} />

          {/* Lower ingestion blade */}
          <IsoBox iso={iso} u0={3} u1={37} v0={-9} v1={30} h0={2} h1={18} topFill="#FFFFFF" leftFill="#E6ECF8" rightFill="#C2CFE8" stroke={NAVY_STROKE} strokeWidth={0.9} />

          {/* Middle Governance Blade with Dashed Wireframe Highlight */}
          <IsoBox iso={iso} u0={5} u1={35} v0={-7} v1={28} h0={21} h1={36} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#CFD9EE" stroke={NAVY_STROKE} strokeWidth={0.9} />
          <g className="pronexa-s3-wireframe" fill="none" stroke="#243D88" strokeWidth="1.25" strokeDasharray="3.5 2.5">
            <polygon points={pts([[3, -9, 37], [37, -9, 37], [37, 30, 37], [3, 30, 37]])} />
            <polygon points={pts([[3, 30, 20], [37, 30, 20], [37, 30, 37], [3, 30, 37]])} />
          </g>

          {/* Upper AI Reasoning Crown */}
          <IsoBox iso={iso} u0={6} u1={34} v0={-6} v1={26} h0={40} h1={56} topFill="#3A56AB" leftFill="#243D88" rightFill="#1B2E66" stroke={NAVY_STROKE} strokeWidth={0.9} />

          {/* Front rack uprights */}
          <IsoBox iso={iso} u0={0} u1={3} v0={28} v1={31} h0={0} h1={62} topFill="#3A56AB" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.75} />
          <IsoBox iso={iso} u0={37} u1={40} v0={28} v1={31} h0={0} h1={62} topFill="#3A56AB" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.75} />
          <IsoBox iso={iso} u0={0} u1={40} v0={28} v1={31} h0={59} h1={62} topFill="#243D88" leftFill="#1B2E66" rightFill="#2D282A" stroke={NAVY_STROKE} strokeWidth={0.75} />
        </g>

        {/* LAYER 4: CONICAL LINEAGE INSPECTION FAN & ACTION ENGINE */}
        <g id="pronexa-s3-signals">
          <polygon
            className="pronexa-s3-fan"
            points={`${towerScanner[0]},${towerScanner[1]} ${cloudTarget[0] - 10},${cloudTarget[1] - 12} ${cloudTarget[0] + 8},${cloudTarget[1] + 12}`}
            fill="url(#pronexa-s3-cone)"
          />

          {/* Automated Action Engine Node */}
          <IsoBox iso={iso} u0={78} u1={98} v0={24} v1={44} h0={0} h1={16} topFill="#FFFFFF" leftFill="#EEF2FA" rightFill="#C5D2EC" stroke={NAVY_STROKE} strokeWidth={0.95} />
          <circle className="pronexa-s3-ok" cx={iso(88, 34, 16.5)[0]} cy={iso(88, 34, 16.5)[1]} r="3" fill="#243D88" />
        </g>

        {/* LAYER 5: POINTER CALLOUT PILLS */}
        <g id="pronexa-s3-callouts">
          {/* Pill 1: Cloud Lineage Trace */}
          <CalloutPill
            className="pronexa-s3-ok"
            x={26}
            y={30}
            width={106}
            pointerX={iso(-85, -44, 22)[0]}
            pointerY={iso(-85, -44, 22)[1]}
            dotColor="#243D88"
            label="3 Data Sources"
          />
          <CalloutPill
            className="pronexa-s3-alert"
            x={22}
            y={54}
            width={114}
            pointerX={iso(-85, 0, 20)[0]}
            pointerY={iso(-85, 0, 20)[1]}
            dotColor="#A21D21"
            label="Trace: Cloud"
          />

          {/* Pill 2: Control Tower Quality Status */}
          <CalloutPill
            className="pronexa-s3-alert"
            x={252}
            y={38}
            width={136}
            pointerX={iso(22, -6, 56)[0]}
            pointerY={iso(22, -6, 56)[1]}
            dotColor="#A21D21"
            label="Quality Drift Alert"
          />
          <CalloutPill
            className="pronexa-s3-ok"
            x={252}
            y={38}
            width={136}
            pointerX={iso(22, -6, 56)[0]}
            pointerY={iso(22, -6, 56)[1]}
            dotColor="#243D88"
            label="99.4% Verified"
          />
        </g>
      </svg>
    </div>
  );
}
