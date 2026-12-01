import React, { useState } from 'react';
import { 
  Radio, 
  Activity, 
  Database, 
  CheckCircle2, 
  Cpu, 
  BarChart3, 
  MessageSquare, 
  Layers, 
  Search, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  FileCheck
} from 'lucide-react';

/* 1. BinaraIQ™ Simulator: Live Asset Intelligence Console */
export function BinaraIQDemo() {
  const [activeAsset, setActiveAsset] = useState(0);

  const assets = [
    { id: 'AST-8041', name: 'Mobile Surgical Imaging Unit', type: 'Clinical Asset', location: 'Wing B · OR Suite 4', signal: 'UHF Active', status: 'Optimal', temp: '20.4°C', battery: '94%' },
    { id: 'AST-5120', name: 'Automated Guided Vehicle (AGV-03)', type: 'Robotics', location: 'Assembly Line 2 · Bay 6', signal: 'IoT Telemetry', status: 'In Transit', temp: '34.1°C', battery: '78%' },
    { id: 'AST-9932', name: 'Cold-Chain Biological Consignment', type: 'Cold Storage', location: 'Logistics Dock 12', signal: 'Sensory Beacon', status: 'Monitored', temp: '-18.2°C', battery: '99%' }
  ];

  return (
    <div style={{ backgroundColor: '#1E1A1B', borderRadius: '14px', border: '1px solid #3F373A', overflow: 'hidden', color: '#FFFFFF', fontSize: '0.875rem' }}>
      {/* Console Top Bar */}
      <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #3F373A', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#2D282A' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981', boxShadow: '0 0 8px #10B981' }}></div>
          <span style={{ fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.05em', color: '#EDE8EA' }}>BINARAIQ™ LIVE ASSET RADAR</span>
        </div>
        <div style={{ fontSize: '0.75rem', color: '#A8A0A3', display: 'flex', gap: '0.75rem' }}>
          <span>Protocol: UHF / BLE / QR</span>
          <span>Status: 100% Synced</span>
        </div>
      </div>

      {/* Asset Switcher */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderBottom: '1px solid #3F373A', backgroundColor: '#252022' }}>
        {assets.map((asset, idx) => (
          <button
            key={asset.id}
            onClick={() => setActiveAsset(idx)}
            style={{
              padding: '0.65rem 0.5rem',
              textAlign: 'center',
              background: activeAsset === idx ? '#3A3336' : 'transparent',
              border: 'none',
              borderBottom: activeAsset === idx ? '2px solid var(--color-primary-red)' : 'none',
              color: activeAsset === idx ? '#FFFFFF' : '#A8A0A3',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {asset.id}
          </button>
        ))}
      </div>

      {/* Asset Detail */}
      <div style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FFFFFF' }}>{assets[activeAsset].name}</div>
            <div style={{ fontSize: '0.75rem', color: '#A8A0A3', marginTop: '2px' }}>{assets[activeAsset].type} · {assets[activeAsset].location}</div>
          </div>
          <span style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', border: '1px solid #10B981', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 700 }}>
            {assets[activeAsset].status}
          </span>
        </div>

        {/* Telemetry Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
          <div style={{ backgroundColor: '#2D282A', padding: '0.75rem', borderRadius: '8px', border: '1px solid #3F373A' }}>
            <div style={{ fontSize: '0.7rem', color: '#A8A0A3' }}>Signal Type</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: '2px', color: '#EDE8EA' }}>{assets[activeAsset].signal}</div>
          </div>
          <div style={{ backgroundColor: '#2D282A', padding: '0.75rem', borderRadius: '8px', border: '1px solid #3F373A' }}>
            <div style={{ fontSize: '0.7rem', color: '#A8A0A3' }}>Sensor Reading</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: '2px', color: '#EDE8EA' }}>{assets[activeAsset].temp}</div>
          </div>
          <div style={{ backgroundColor: '#2D282A', padding: '0.75rem', borderRadius: '8px', border: '1px solid #3F373A' }}>
            <div style={{ fontSize: '0.7rem', color: '#A8A0A3' }}>Battery Health</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: '2px', color: '#10B981' }}>{assets[activeAsset].battery}</div>
          </div>
        </div>

        <div style={{ marginTop: '1rem', padding: '0.6rem 0.8rem', backgroundColor: 'color-mix(in srgb, var(--color-primary-red) 12%, transparent)', border: '1px solid color-mix(in srgb, var(--color-primary-red) 30%, transparent)', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--color-primary-red-on-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Radio size={14} color="var(--color-secondary-blue-on-dark)" />
          <span>Real-time predictive telemetry: No maintenance anomalies detected in past 30 days.</span>
        </div>
      </div>
    </div>
  );
}

/* 2. ProNexaIQ™ Simulator: AI Data Control Tower */
export function ProNexaIQDemo() {
  const [activeTab, setActiveTab] = useState('quality');

  return (
    <div style={{ backgroundColor: '#1E1A1B', borderRadius: '14px', border: '1px solid #3F373A', overflow: 'hidden', color: '#FFFFFF', fontSize: '0.875rem' }}>
      <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #3F373A', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#2D282A' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Cpu size={16} color="var(--color-secondary-blue-on-dark)" />
          <span style={{ fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.05em', color: '#EDE8EA' }}>PRONEXAIQ™ DATA GOVERNANCE HUB</span>
        </div>
        <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 600 }}>● Pipelines Healthy</span>
      </div>

      <div style={{ padding: '1.25rem' }}>
        {/* Control Tower Architecture Pipeline */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginBottom: '1.25rem', textAlign: 'center' }}>
          <div style={{ backgroundColor: '#2D282A', border: '1px solid #40383B', padding: '0.6rem 0.4rem', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.68rem', color: '#A8A0A3' }}>01 CONNECT</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#FFFFFF', marginTop: '2px' }}>14 Connectors</div>
          </div>
          <div style={{ backgroundColor: '#2D282A', border: '1px solid #40383B', padding: '0.6rem 0.4rem', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.68rem', color: '#A8A0A3' }}>02 GOVERN</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-secondary-blue-on-dark)', marginTop: '2px' }}>Catalog &amp; RBAC</div>
          </div>
          <div style={{ backgroundColor: '#2D282A', border: '1px solid #40383B', padding: '0.6rem 0.4rem', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.68rem', color: '#A8A0A3' }}>03 OBSERVE</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#10B981', marginTop: '2px' }}>99.8% Quality</div>
          </div>
          <div style={{ backgroundColor: '#2D282A', border: '1px solid #40383B', padding: '0.6rem 0.4rem', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.68rem', color: '#A8A0A3' }}>04 ACT</div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary-red-on-dark)', marginTop: '2px' }}>Auto-Dispatch</div>
          </div>
        </div>

        {/* Live Observability Matrix */}
        <div style={{ backgroundColor: '#252022', borderRadius: '8px', padding: '1rem', border: '1px solid #3F373A' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#EDE8EA' }}>AI-Ready Data Assets</span>
            <span style={{ fontSize: '0.7rem', color: '#A8A0A3' }}>Auto-validated across 24 rules</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.2rem' }}>
                <span style={{ color: '#D0C9CC' }}>Customer 360 Feature Store</span>
                <span style={{ color: '#10B981', fontWeight: 600 }}>100% Integrity</span>
              </div>
              <div style={{ width: '100%', height: '5px', backgroundColor: '#3A3336', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: '100%', height: '100%', backgroundColor: '#10B981' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.2rem' }}>
                <span style={{ color: '#D0C9CC' }}>Enterprise Financial Ledgers</span>
                <span style={{ color: 'var(--color-secondary-blue-on-dark)', fontWeight: 600 }}>99.8% Verified</span>
              </div>
              <div style={{ width: '100%', height: '5px', backgroundColor: '#3A3336', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: '99.8%', height: '100%', backgroundColor: 'var(--color-secondary-blue-on-dark)' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. MetaFlowIQ™ Simulator: Data Integration and Orchestration */
export function MetaFlowIQDemo() {
  const [tab, setTab] = useState('connect');

  return (
    <div style={{ backgroundColor: '#FFFFFF', borderRadius: '14px', border: '1px solid #E7E5E3', overflow: 'hidden', color: '#242326', fontSize: '0.875rem', boxShadow: '0 8px 24px rgba(0,0,0,0.06)' }}>
      {/* Top Header */}
      <div style={{ padding: '0.85rem 1.25rem', borderBottom: '1px solid #E7E5E3', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F6F4F2' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '6px', backgroundColor: '#2D282A', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.75rem' }}>M</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#2D282A' }}>MetaFlowIQ™</div>
            <div style={{ fontSize: '0.65rem', color: '#6B6B70' }}>Intelligent Data Integration &amp; Orchestration</div>
          </div>
        </div>
        <span className="pill-badge" style={{ fontSize: '0.7rem' }}>Integrated Operations</span>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid #E7E5E3', backgroundColor: '#FFFFFF' }}>
        {[
          { id: 'connect', label: 'Data Sources' },
          { id: 'pipelines', label: 'Pipelines' },
          { id: 'workflows', label: 'Workflows' }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              flex: 1,
              padding: '0.7rem 0.5rem',
              border: 'none',
              background: 'none',
              borderBottom: tab === t.id ? '2px solid var(--color-primary-red)' : 'none',
              color: tab === t.id ? 'var(--color-primary-red)' : '#6B6B70',
              fontWeight: tab === t.id ? 700 : 500,
              fontSize: '0.78rem',
              cursor: 'pointer'
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ padding: '1.25rem' }}>
        {tab === 'connect' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ padding: '0.75rem', backgroundColor: '#F6F4F2', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.7rem', color: '#6B6B70' }}>Connected Sources</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#2D282A', marginTop: '2px' }}>24</div>
                <div style={{ fontSize: '0.68rem', color: '#059669', fontWeight: 600, marginTop: '2px' }}>APIs, databases &amp; files</div>
              </div>
              <div style={{ padding: '0.75rem', backgroundColor: '#F6F4F2', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.7rem', color: '#6B6B70' }}>Active Integrations</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#2D282A', marginTop: '2px' }}>18 Live</div>
                <div style={{ fontSize: '0.68rem', color: '#059669', fontWeight: 600, marginTop: '2px' }}>Healthy connections</div>
              </div>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#6B6B70', borderTop: '1px solid #E7E5E3', paddingTop: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle2 size={14} color="#059669" />
              <span>Enterprise systems connected through reusable integration profiles.</span>
            </div>
          </div>
        )}

        {tab === 'pipelines' && (
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0.75rem', backgroundColor: '#F6F4F2', borderRadius: '6px', fontSize: '0.78rem' }}>
                <span style={{ fontWeight: 600 }}>Customer 360 Pipeline</span>
                <span style={{ color: '#059669', fontWeight: 600 }}>Running</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0.75rem', backgroundColor: '#F6F4F2', borderRadius: '6px', fontSize: '0.78rem' }}>
                <span style={{ fontWeight: 600 }}>Operational Metrics Pipeline</span>
                <span style={{ color: '#D97706', fontWeight: 600 }}>Scheduled</span>
              </div>
            </div>
            <div style={{ fontSize: '0.72rem', color: '#6B6B70' }}>Metadata-driven orchestration coordinates extraction, transformation, and delivery.</div>
          </div>
        )}

        {tab === 'workflows' && (
          <div>
            <div style={{ padding: '0.75rem', backgroundColor: '#F6F4F2', borderRadius: '8px', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600 }}>
                <span>Workflow Success Rate</span>
                <span style={{ color: '#2D282A' }}>99.8%</span>
              </div>
              <div style={{ fontSize: '0.7rem', color: '#6B6B70', marginTop: '0.2rem' }}>Automated data processing and exception handling across dependent steps.</div>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#6B6B70', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle2 size={14} color="#059669" />
              <span>Workflows execute reliably from event triggers and schedules.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* 4. ProSageIQ™ Simulator: Conversational Enterprise Intelligence */
export function ProSageIQDemo() {
  const [selectedPrompt, setSelectedPrompt] = useState(0);

  const prompts = [
    {
      q: "Compare Q3 operating margins across manufacturing plants",
      a: "Analyzing ERP ledgers and plant telemetry: Plant Alpha achieved a 22.4% operating margin (highest), driven by automated batch scheduling. Plant Beta averaged 18.1%, with a 4.2% dip attributed to auxiliary equipment maintenance in August."
    },
    {
      q: "What were our top 3 supply chain bottlenecks this month?",
      a: "1. Logistics inbound buffer at Dock 4 (average 42 min delay).\n2. Critical SKU component AST-401 custom clearance backlog.\n3. Regional warehouse cross-dock handoff variance."
    },
    {
      q: "Show projected inventory shortage risks for next quarter",
      a: "Based on historical run-rates and incoming ERP sales orders, 2 raw material categories (Polymer Batch 9 and Circuit Modules) will reach re-order threshold within 18 days if current production rate sustains."
    }
  ];

  return (
    <div style={{ backgroundColor: '#1E1A1B', borderRadius: '14px', border: '1px solid #3F373A', overflow: 'hidden', color: '#FFFFFF', fontSize: '0.875rem' }}>
      <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #3F373A', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#2D282A' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Sparkles size={16} color="var(--color-secondary-blue-on-dark)" />
          <span style={{ fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.05em', color: '#EDE8EA' }}>PROSAGEIQ™ ENTERPRISE COPILOT</span>
        </div>
        <span style={{ fontSize: '0.75rem', color: '#A8A0A3' }}>Natural Language Query</span>
      </div>

      <div style={{ padding: '1.25rem' }}>
        {/* Sample Prompt Selector */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ fontSize: '0.72rem', color: '#A8A0A3', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Click an enterprise question to test:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {prompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPrompt(idx)}
                style={{
                  textAlign: 'left',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '6px',
                  backgroundColor: selectedPrompt === idx ? '#3A3336' : '#2D282A',
                  border: `1px solid ${selectedPrompt === idx ? 'var(--color-primary-red)' : '#3F373A'}`,
                  color: selectedPrompt === idx ? '#FFFFFF' : '#D0C9CC',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Search size={12} color={selectedPrompt === idx ? '#FFFFFF' : '#A8A0A3'} />
                <span>"{p.q}"</span>
              </button>
            ))}
          </div>
        </div>

        {/* Simulated Conversational Response */}
        <div style={{ backgroundColor: '#252022', borderRadius: '8px', padding: '1rem', border: '1px solid #3F373A' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <div style={{ width: '18px', height: '18px', borderRadius: '4px', backgroundColor: 'var(--color-primary-red)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sparkles size={11} color="#FFFFFF" />
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#EDE8EA' }}>ProSageIQ Response:</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: '#DCD6D8', lineHeight: 1.5, whiteSpace: 'pre-line' }}>
            {prompts[selectedPrompt].a}
          </p>
        </div>
      </div>
    </div>
  );
}
