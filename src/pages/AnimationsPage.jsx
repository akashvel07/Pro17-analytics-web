import React from 'react';
import { CheckCircle2, Layers } from 'lucide-react';
import { PRODUCTS } from '../data/content';
import BinaraIQStyle1Svg from '../components/illustrations/BinaraIQStyle1Svg';
import ProNexaIQSvg from '../components/illustrations/ProNexaIQSvg';
import MetaFlowIQSvg from '../components/illustrations/MetaFlowIQSvg';
import BinaraIQSvg from '../components/illustrations/BinaraIQSvg';
import ProNexaIQHardwareSvg from '../components/illustrations/ProNexaIQHardwareSvg';
import MetaFlowIQHardwareSvg from '../components/illustrations/MetaFlowIQHardwareSvg';
import BinaraIQStyle3Svg from '../components/illustrations/BinaraIQStyle3Svg';
import ProNexaIQStyle3Svg from '../components/illustrations/ProNexaIQStyle3Svg';
import MetaFlowIQStyle3Svg from '../components/illustrations/MetaFlowIQStyle3Svg';
import BinaraIQStyle4Svg from '../components/illustrations/BinaraIQStyle4Svg';
import ProNexaIQStyle4Svg from '../components/illustrations/ProNexaIQStyle4Svg';
import MetaFlowIQStyle4Svg from '../components/illustrations/MetaFlowIQStyle4Svg';
import BinaraIQStyle5Svg from '../components/illustrations/BinaraIQStyle5Svg';
import ProNexaIQStyle5Svg from '../components/illustrations/ProNexaIQStyle5Svg';
import MetaFlowIQStyle5Svg from '../components/illustrations/MetaFlowIQStyle5Svg';
import BinaraIQStyle6Svg from '../components/illustrations/BinaraIQStyle6Svg';

const STYLE_CATALOG = [
  {
    id: 'style-01',
    number: '01',
    title: 'Architectural Isometric Slab & Console Card',
    summary: 'Sharp-bevel isometric platforms paired with dedicated status HUD cards and crisp telemetry routing.',
    status: 'Built',
    renderProduct: (productId) => {
      if (productId === 'binaraiq') return <BinaraIQStyle1Svg />;
      if (productId === 'pronexaiq') return <ProNexaIQSvg className="pronexaiq-stage--flush" />;
      return <MetaFlowIQSvg className="metaflowiq-stage--flush" />;
    }
  },
  {
    id: 'style-02',
    number: '02',
    title: 'Tactile Rounded Hardware & Orbital Ring',
    summary: 'Filleted isometric hardware chassis, dark grounded shadows, socketed conduits, front-skirt LEDs, and vertical projection columns.',
    status: 'Built',
    renderProduct: (productId) => {
      if (productId === 'binaraiq') return <BinaraIQSvg className="binaraiq-stage--flush" />;
      if (productId === 'pronexaiq') return <ProNexaIQHardwareSvg />;
      return <MetaFlowIQHardwareSvg />;
    }
  },
  {
    id: 'style-03',
    number: '03',
    title: 'Technical Isometric Schematic & Callout Pills',
    summary: 'Full-bleed diagonal aisle geometry, thin-stroke navy racks, conical scan fans, dashed 3D target wireframes, and pointer callout pills.',
    status: 'Built',
    renderProduct: (productId) => {
      if (productId === 'binaraiq') return <BinaraIQStyle3Svg />;
      if (productId === 'pronexaiq') return <ProNexaIQStyle3Svg />;
      return <MetaFlowIQStyle3Svg />;
    }
  },
  {
    id: 'style-04',
    number: '04',
    title: 'Industrial Blueprint Line-Art & Spec Leaders',
    summary: 'Monochrome off-white mechanical linework, fine louver vents, selective translucent brand-blue active highlights, and horizontal spec leaders.',
    status: 'Built',
    renderProduct: (productId) => {
      if (productId === 'binaraiq') return <BinaraIQStyle4Svg />;
      if (productId === 'pronexaiq') return <ProNexaIQStyle4Svg />;
      return <MetaFlowIQStyle4Svg />;
    }
  },
  {
    id: 'style-05',
    number: '05',
    title: 'Dark CAD Wireframe & Luminous Accent',
    summary: 'Obsidian-charcoal studio canvas with crisp off-white wireframe hardware on rounded skids and translucent luminous blue/crimson telemetry accents.',
    status: 'Built',
    renderProduct: (productId) => {
      if (productId === 'binaraiq') return <BinaraIQStyle5Svg />;
      if (productId === 'pronexaiq') return <ProNexaIQStyle5Svg />;
      return <MetaFlowIQStyle5Svg />;
    }
  },
  {
    id: 'style-06',
    number: '06',
    title: 'Vision Putaway & Real-Time Telemetry Ledger',
    summary: 'Diagonal operational aisle featuring automated carrier putaway, optical ID scan cone, dashed 3D target bay wireframe, synchronized step progress, and live inventory sync card.',
    status: 'Partial',
    badgeLabel: '1 / 3 Ready · BinaraIQ™',
    renderProduct: (productId) => {
      if (productId === 'binaraiq') return <BinaraIQStyle6Svg />;
      return null;
    }
  },
  {
    id: 'style-07',
    number: '07',
    title: 'Bento Micro-Workflow Sequence',
    summary: 'Multi-tile operational matrix animating state transitions step by step.',
    status: 'Placeholder'
  },
  {
    id: 'style-08',
    number: '08',
    title: 'Monochrome Ink & Crimson Signal',
    summary: 'High-contrast charcoal linework accented solely by intentional crimson active beacons.',
    status: 'Placeholder'
  },
  {
    id: 'style-09',
    number: '09',
    title: 'Node Graph & Topology Mesh',
    summary: 'Connected architectural node-link diagrams highlighting live routing and governance.',
    status: 'Placeholder'
  },
  {
    id: 'style-10',
    number: '10',
    title: 'Exploded Hardware Cutaway',
    summary: 'Layered isometric stack revealing internal data, governance, and automation tiers.',
    status: 'Placeholder'
  }
];

export default function AnimationsPage() {
  const products = PRODUCTS.slice(0, 3);

  return (
    <main>
      {/* Header */}
      <section className="section-spacing bg-white" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: '2.75rem' }}>
        <div className="site-container">
          <div style={{ maxWidth: '820px' }}>
            <span className="label-eyebrow">Illustration Lab &amp; Confirmation</span>
            <h1 className="display-title" style={{ marginTop: '0.75rem', marginBottom: '1.15rem' }}>
              Product Animation <span className="text-red">Style Gallery.</span>
            </h1>
            <p className="body-large">
              Review and confirm animated inline SVG styles across <strong>BinaraIQ™</strong>, <strong>ProNexaIQ™</strong>, and <strong>MetaFlowIQ™</strong> in one place before applying updates to the main website.
            </p>
          </div>
        </div>
      </section>

      {/* 10 Illustration Style Slots */}
      <section className="section-spacing bg-warm-gray" style={{ borderTop: '1px solid #E5E1E2', paddingTop: '3rem' }}>
        <div className="site-container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {STYLE_CATALOG.map((style) => {
              const isBuilt = style.status === 'Built';
              const hasAnyBuilt = isBuilt || style.status === 'Partial';

              return (
                <article
                  key={style.id}
                  style={{
                    backgroundColor: hasAnyBuilt ? '#FFFFFF' : '#FAF9F8',
                    border: '1px solid #E5E1E2',
                    borderRadius: '20px',
                    padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                    boxShadow: hasAnyBuilt ? '0 8px 24px rgba(45, 40, 42, 0.04)' : 'none'
                  }}
                >
                  {/* Style Header */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.45rem' }}>
                        <span
                          className={`pill-badge ${hasAnyBuilt ? 'pill-badge-blue' : ''}`}
                          style={!hasAnyBuilt ? { backgroundColor: '#EFECEC', color: '#6E686A' } : undefined}
                        >
                          Style {style.number}
                        </span>
                        <span
                          className={`pill-badge ${hasAnyBuilt ? 'pill-badge-red' : ''}`}
                          style={!hasAnyBuilt ? { backgroundColor: '#FFFFFF', border: '1px solid #E5E1E2', color: '#6E686A' } : undefined}
                        >
                          {hasAnyBuilt ? <CheckCircle2 size={12} /> : <Layers size={12} />}
                          <span>{style.badgeLabel || (isBuilt ? 'Ready · 3 Products' : 'Placeholder Slot')}</span>
                        </span>
                      </div>
                      <h2 style={{ fontSize: 'clamp(1.25rem, 2vw, 1.55rem)', color: '#2D282A', marginBottom: '0.3rem' }}>
                        {style.title}
                      </h2>
                      <p className="body-normal" style={{ fontSize: '0.92rem' }}>
                        {style.summary}
                      </p>
                    </div>
                  </div>

                  {/* 3-Product Preview Grid or Placeholder Cards */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(270px, 100%), 1fr))',
                      gap: '1.25rem'
                    }}
                  >
                    {products.map((prod) => {
                      const rendered = style.renderProduct ? style.renderProduct(prod.id) : null;

                      return (
                        <div
                          key={`${style.id}-${prod.id}`}
                          style={{
                            backgroundColor: rendered ? '#FAF9F8' : '#FFFFFF',
                            border: rendered ? '1px solid #E5E1E2' : '1px dashed #D6D1D3',
                            borderRadius: '14px',
                            padding: '1rem'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#2D282A' }}>{prod.name}</span>
                            <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#6E686A' }}>{prod.badge}</span>
                          </div>

                          {rendered ? (
                            rendered
                          ) : (
                          <div
                            style={{
                              width: '100%',
                              aspectRatio: '420 / 250',
                              borderRadius: '12px',
                              border: '1px dashed #D8D4D6',
                              backgroundColor: '#FAF9F8',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '0.35rem',
                              color: '#6E686A',
                              textAlign: 'center',
                              padding: '1rem'
                            }}
                          >
                            <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#243D88' }}>
                              Style {style.number}
                            </span>
                            <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                              {prod.name} Animation Placeholder
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
