import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Sparkles,
  ShieldCheck,
  Radio,
  Cpu,
  Layers,
  MessageSquare,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { PRODUCTS, ALSO_AVAILABLE, BRAND_INFO } from '../data/content';
import ProductLogo from '../components/ProductLogo';
import BinaraIQSvg from '../components/illustrations/BinaraIQSvg';
import ProNexaIQHardwareSvg from '../components/illustrations/ProNexaIQHardwareSvg';
import MetaFlowIQHardwareSvg from '../components/illustrations/MetaFlowIQHardwareSvg';
import { ProSageIQDemo } from '../components/ProductSimulators';

export default function ProductsPage({ onNavigate, onOpenContact }) {
  const [activeProductTab, setActiveProductTab] = useState(0);

  const productDemos = [
    <BinaraIQSvg key="binaraiq" className="binaraiq-stage--flush" />,
    <ProNexaIQHardwareSvg key="pronexaiq" />,
    <MetaFlowIQHardwareSvg key="metaflowiq" />
    // <ProSageIQDemo key="prosage" />
  ];

  return (
    <main>
      {/* Products Page Hero */}
      <section className="section-spacing bg-white" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: '3rem' }}>
        <div className="site-container">
          <div style={{ maxWidth: '820px' }}>
            <span className="label-eyebrow">Enterprise Products &amp; Platforms</span>
            <h1 className="display-title" style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
              Built Through <span className="text-red">Real Delivery.</span>
            </h1>
            <p className="body-large">
              Products, accelerators and custom solutions designed to solve real-world challenges. From asset tracking to AI-powered data governance and conversational business intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Product Selector & Deep Dive */}
      <section className="section-spacing bg-warm-gray" style={{ paddingTop: '1.15rem', paddingBottom: '2rem', borderTop: '1px solid #E7E5E3', borderBottom: '1px solid #E7E5E3' }}>
        <div className="site-container">
          {/* Product Tabs */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '0.65rem',
              marginBottom: '1rem'
            }}
          >
            {PRODUCTS.map((prod, idx) => (
              <button
                key={prod.id}
                onClick={() => setActiveProductTab(idx)}
                style={{
                  padding: '0.7rem 1rem',
                  borderRadius: '12px',
                  backgroundColor: activeProductTab === idx ? '#2D282A' : '#FFFFFF',
                  color: activeProductTab === idx ? '#FFFFFF' : '#2D282A',
                  border: `1.5px solid ${activeProductTab === idx ? '#2D282A' : '#E7E5E3'}`,
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: activeProductTab === idx ? '0 10px 25px rgba(45, 40, 42, 0.18)' : 'none'
                }}
              >
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: activeProductTab === idx ? 'var(--color-primary-red-on-dark)' : 'var(--color-primary-red)', marginBottom: '0.15rem' }}>
                  {prod.badge}
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>
                  <ProductLogo product={prod} dark={activeProductTab === idx} compact />
                </div>
                <div style={{ fontSize: '0.76rem', opacity: activeProductTab === idx ? 0.8 : 0.6, marginTop: '0.1rem' }}>
                  {prod.tagline}
                </div>
              </button>
            ))}
          </div>

          {/* Active Product Feature Deep Dive */}
          {(() => {
            const product = PRODUCTS[activeProductTab];
            return (
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  border: '1px solid #E7E5E3',
                  padding: 'clamp(1.25rem, 2.5vw, 1.85rem) clamp(1.5rem, 3vw, 2.35rem)',
                  boxShadow: '0 12px 35px rgba(0,0,0,0.05)'
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
                    gap: 'clamp(1.5rem, 3vw, 2.25rem)',
                    alignItems: 'center'
                  }}
                >
                  {/* Left Column: Specs & Offerings */}
                  <div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                      <span className="pill-badge pill-badge-red">{product.badge}</span>
                    </div>

                    <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.25rem)', fontWeight: 800, color: '#2D282A', marginBottom: '0.15rem' }}>
                      <ProductLogo product={product} />
                    </h2>
                    <div style={{ fontSize: '0.98rem', fontWeight: 600, color: 'var(--color-primary-red)', fontStyle: 'italic', marginBottom: '0.6rem' }}>
                      "{product.tagline}"
                    </div>

                    <p className="body-large" style={{ fontSize: '0.94rem', lineHeight: 1.48, marginBottom: '0.9rem' }}>
                      {product.description}
                    </p>

                    {/* Capabilities list */}
                    <div style={{ marginBottom: '0.9rem' }}>
                      <h4 style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6B6B70', marginBottom: '0.45rem', fontWeight: 700 }}>
                        Core Platform Capabilities
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        {product.capabilities.map((cap) => (
                          <div key={cap} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <CheckCircle size={16} color="var(--color-secondary-blue)" />
                            <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#2D282A' }}>{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Illustrative Use-case */}
                    <div style={{ backgroundColor: '#F6F4F2', padding: '0.65rem 0.95rem', borderRadius: '8px', border: '1px solid #E7E5E3', marginBottom: '0.95rem' }}>
                      <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#6B6B70', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.15rem' }}>
                        Illustrative Enterprise Application
                      </div>
                      <div style={{ fontSize: '0.82rem', lineHeight: 1.4, color: '#242326' }}>
                        {product.useCase}
                      </div>
                    </div>

                    {/* CTA */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <button onClick={onOpenContact} className="btn btn-primary" style={{ padding: '0.68rem 1.35rem', fontSize: '0.88rem' }}>
                        <span>Request a Product Demo</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Interactive Simulator */}
                  <div>
                    <div style={{ marginBottom: '0.45rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B6B70', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Live Concept Interface
                      </span>
                      <span style={{ fontSize: '0.68rem', color: '#88888D' }}>
                        Illustrative Simulation
                      </span>
                    </div>
                    {productDemos[activeProductTab]}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Also Available Offerings */}
      <section className="section-spacing bg-white" style={{ borderTop: '1px solid #E7E5E3' }}>
        <div className="site-container">
          <div style={{ maxWidth: '680px', marginBottom: '3rem' }}>
            <span className="label-eyebrow">Our Other Offerings</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem', marginBottom: '1rem', color: '#2D282A' }}>
              Also Available
            </h2>
            <p className="body-large">
              Beyond standalone platforms, we provide custom delivery frameworks, accelerators, and deployment governance.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '1.5rem' }}>
            {ALSO_AVAILABLE.map((item) => (
              <div key={item.title} className="editorial-card" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.35rem', color: '#2D282A', marginBottom: '0.75rem' }}>
                  {item.title}
                </h3>
                <p className="body-normal" style={{ fontSize: '0.925rem', marginBottom: '1.5rem' }}>
                  {item.description}
                </p>
                <button onClick={onOpenContact} className="btn-link">
                  <span>Inquire about this offering</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3.5rem', fontSize: '0.8rem', color: '#7E8B99', textAlign: 'center', borderTop: '1px solid #E7E5E3', paddingTop: '1.5rem' }}>
            {BRAND_INFO.legalDisclaimer}
          </div>
        </div>
      </section>
    </main>
  );
}
