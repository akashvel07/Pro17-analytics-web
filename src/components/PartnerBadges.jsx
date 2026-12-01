import React from 'react';

function GdprOfficialSeal() {
  const starPoints = (cx, cy, outerR, innerR) => {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(' ');
  };

  return (
    <svg width="68" height="68" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GDPR EU Privacy Standards">
      <circle cx="40" cy="40" r="36" fill="#003399" />
      <circle cx="40" cy="40" r="32.5" stroke="#FFCC00" strokeOpacity="0.35" strokeWidth="1" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const cx = 40 + 25.5 * Math.sin(angle);
        const cy = 40 - 25.5 * Math.cos(angle);
        return <polygon key={i} points={starPoints(cx, cy, 3.1, 1.3)} fill="#FFCC00" />;
      })}
      <text
        x="40"
        y="44"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
        fontWeight="800"
        fontSize="12.5"
        letterSpacing="0.06em"
      >
        GDPR
      </text>
    </svg>
  );
}

const PARTNER_ITEMS = [
  {
    id: 'microsoft',
    src: '/images/partners/microsoft-solutions-partner.png',
    alt: 'Microsoft Solutions Partner Data & AI Azure',
    maxHeight: '76px',
    label: 'Microsoft Partner',
    pillText: 'Data & AI · Azure',
    accent: '#00A4EF',
    pillColor: '#0078D4',
    pillBg: 'rgba(0, 164, 239, 0.1)',
    pillBgDark: 'rgba(0, 120, 212, 0.18)',
  },
  {
    id: 'timextender',
    src: '/images/partners/timextender.png',
    alt: 'TimeXtender Certified Partner',
    maxHeight: '28px',
    label: 'Certified Partner',
    pillText: 'Data Integration',
    accent: '#FF5500',
    pillColor: '#C2410C',
    pillBg: 'rgba(255, 85, 0, 0.1)',
    pillBgDark: 'rgba(255, 85, 0, 0.18)',
  },
  {
    id: 'iso-27001',
    src: '/images/partners/iso-27001.png',
    alt: 'ISO 27001 INTERCERT Certified',
    maxHeight: '74px',
    label: 'ISO/IEC 27001',
    pillText: 'Information Security',
    accent: '#D97706',
    pillColor: '#B45309',
    pillBg: 'rgba(245, 158, 11, 0.12)',
    pillBgDark: 'rgba(217, 119, 6, 0.18)',
  },
  {
    id: 'aicpa-soc',
    src: '/images/partners/aicpa-soc.png',
    alt: 'AICPA SOC 2 Type II',
    maxHeight: '68px',
    label: 'AICPA SOC',
    pillText: 'SOC 2 Type II',
    accent: '#A21D21',
    pillColor: '#A21D21',
    pillBg: 'rgba(162, 29, 33, 0.08)',
    pillBgDark: 'rgba(162, 29, 33, 0.22)',
  },
  {
    id: 'hipaa',
    src: '/images/partners/hipaa-compliant.png',
    alt: 'HIPAA Compliant',
    maxHeight: '62px',
    label: 'HIPAA Compliant',
    pillText: 'Health Data Protection',
    accent: '#0066B2',
    pillColor: '#0369A1',
    pillBg: 'rgba(3, 105, 161, 0.08)',
    pillBgDark: 'rgba(56, 189, 248, 0.18)',
  },
  {
    id: 'gdpr',
    customMark: <GdprOfficialSeal />,
    alt: 'GDPR Compliant',
    label: 'GDPR Compliant',
    pillText: 'Regulation (EU)',
    accent: '#003399',
    pillColor: '#1E40AF',
    pillBg: 'rgba(37, 99, 235, 0.08)',
    pillBgDark: 'rgba(37, 99, 235, 0.2)',
  },
];

/**
 * Partner and compliance certification marks rendered in a 6-column desktop grid.
 */
export default function PartnerBadges({ isDark = false }) {
  const badgeBg = isDark ? '#2D282A' : '#FFFFFF';
  const borderColor = isDark ? '#433C3F' : '#E5E1E2';
  const textColor = isDark ? '#FFFFFF' : '#2D282A';
  const baseShadow = isDark
    ? '0 4px 20px rgba(0,0,0,0.25)'
    : '0 4px 16px rgba(45, 40, 42, 0.04)';
  const hoverShadow = isDark
    ? '0 8px 24px rgba(0,0,0,0.4)'
    : '0 8px 24px rgba(45, 40, 42, 0.08)';

  return (
    <div style={{ width: '100%' }}>
      <div className="partner-badges-grid">
        {PARTNER_ITEMS.map((item) => (
          <div
            key={item.id}
            className="partner-badge-card"
            style={{
              backgroundColor: badgeBg,
              border: `1px solid ${borderColor}`,
              borderRadius: '12px',
              padding: '1.1rem 0.75rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              textAlign: 'center',
              boxShadow: baseShadow,
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              position: 'relative',
              overflow: 'hidden',
              minHeight: '156px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = hoverShadow;
              e.currentTarget.style.borderColor = item.accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = baseShadow;
              e.currentTarget.style.borderColor = borderColor;
            }}
          >
            <div
              style={{
                height: '78px',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 0.25rem',
              }}
            >
              {item.src ? (
                <img
                  src={item.src}
                  alt={item.alt}
                  style={{
                    maxHeight: item.maxHeight,
                    maxWidth: '94%',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                  }}
                />
              ) : (
                item.customMark
              )}
            </div>

            <div style={{ marginTop: '0.55rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: textColor, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
                {item.label}
              </div>
              <div
                style={{
                  fontSize: '0.62rem',
                  color: item.pillColor,
                  backgroundColor: isDark ? item.pillBgDark : item.pillBg,
                  padding: '2px 7px',
                  borderRadius: '9999px',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                }}
              >
                {item.pillText}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
