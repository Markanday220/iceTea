import { useEffect, useRef, useState } from 'react';

function useReveal(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const perks = [
  { icon: '🌿', text: 'Zero preservatives, always' },
  { icon: '❄️', text: 'Cold-brewed from real leaves' },
  { icon: '🚀', text: 'Ships within 24 hours' },
  { icon: '💚', text: 'Love it or full refund' },
];

export default function TrialSection() {
  const [selected, setSelected] = useState('mixed');
  const headRef = useReveal(0);

  const packs = [
    { id: 'mixed', label: 'Mixed Trial', flavours: 'All 6 flavours', price: '₹99', bottles: '6 × 250ml', badge: 'Most Popular' },
    { id: 'single', label: 'Single Flavour', flavours: 'Your choice', price: '₹69', bottles: '3 × 250ml', badge: null },
    { id: 'subscribe', label: 'Monthly Box', flavours: 'Customise monthly', price: '₹399', bottles: '12 × 250ml', badge: 'Best Value' },
  ];

  return (
    <section
      id="trial"
      className="section-pad relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1b4332 0%, #2d6a4f 40%, #1a3a2e 100%)' }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #4a9e8e, transparent)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #d4f5e2, transparent)' }}
      />
      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5"
            style={{
              background: 'rgba(212,245,226,0.15)',
              color: '#a8d5b5',
              border: '1px solid rgba(212,245,226,0.25)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            Start Today
          </span>
          <h2
            ref={headRef}
            className="reveal text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5 text-white"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            Your First Sip
            <br />
            <em style={{ color: '#a8d5b5' }}>Starts at ₹99</em>
          </h2>
          <p
            className="text-base md:text-lg max-w-xl mx-auto"
            style={{ color: '#a8d5b5', fontFamily: 'DM Sans, sans-serif' }}
          >
            Try Just Tea risk-free. If you don't love it, we'll refund every rupee — no questions asked.
          </p>
        </div>

        {/* Pack selector */}
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {packs.map((pack, i) => (
            <PackCard
              key={pack.id}
              pack={pack}
              selected={selected === pack.id}
              onSelect={() => setSelected(pack.id)}
              delay={i * 100}
            />
          ))}
        </div>

        {/* Perks strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {perks.map((p, i) => (
            <div
              key={p.text}
              className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <span className="text-xl">{p.icon}</span>
              <span
                className="text-xs font-medium"
                style={{ color: '#a8d5b5', fontFamily: 'DM Sans, sans-serif' }}
              >
                {p.text}
              </span>
            </div>
          ))}
        </div>

        {/* Main CTA */}
        <div className="text-center">
          <a
            href="#"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #d4f5e2, #a8d5b5)',
              color: '#1b4332',
              fontFamily: 'DM Sans, sans-serif',
              boxShadow: '0 8px 32px rgba(212,245,226,0.25)',
            }}
          >
            <span>Order My Trial Pack</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12M11 5l5 5-5 5" stroke="#1b4332" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <p
            className="text-xs mt-4"
            style={{ color: '#6b8f71', fontFamily: 'DM Sans, sans-serif' }}
          >
            Free shipping on orders above ₹299 · Delivered in 2–3 days
          </p>
        </div>
      </div>
    </section>
  );
}

function PackCard({ pack, selected, onSelect, delay }) {
  const ref = useReveal(delay);
  return (
    <button
      ref={ref}
      className="reveal text-left w-full transition-all duration-300 rounded-3xl p-6 cursor-pointer"
      onClick={onSelect}
      style={{
        transitionDelay: `${delay}ms`,
        background: selected
          ? 'linear-gradient(135deg, rgba(212,245,226,0.18), rgba(74,158,142,0.12))'
          : 'rgba(255,255,255,0.05)',
        border: selected
          ? '2px solid rgba(168,213,181,0.6)'
          : '2px solid rgba(255,255,255,0.08)',
        boxShadow: selected ? '0 0 0 4px rgba(168,213,181,0.08)' : 'none',
      }}
    >
      {pack.badge && (
        <span
          className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4"
          style={{
            background: selected ? 'rgba(212,245,226,0.3)' : 'rgba(255,255,255,0.1)',
            color: '#a8d5b5',
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          {pack.badge}
        </span>
      )}
      {!pack.badge && <div className="h-7 mb-4" />}

      <div
        className="text-3xl font-black mb-1 text-white"
        style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
      >
        {pack.price}
      </div>
      <p
        className="font-bold text-base mb-1"
        style={{ color: '#d4f5e2', fontFamily: 'DM Sans, sans-serif' }}
      >
        {pack.label}
      </p>
      <p className="text-xs mb-1" style={{ color: '#6b8f71', fontFamily: 'DM Sans, sans-serif' }}>
        {pack.bottles}
      </p>
      <p className="text-xs" style={{ color: '#a8d5b5', fontFamily: 'DM Sans, sans-serif' }}>
        {pack.flavours}
      </p>

      {/* Selection indicator */}
      <div className="flex items-center gap-2 mt-5">
        <div
          className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300"
          style={{
            borderColor: selected ? '#a8d5b5' : 'rgba(255,255,255,0.2)',
            background: selected ? '#a8d5b5' : 'transparent',
          }}
        >
          {selected && (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5l2.5 2.5L8 3" stroke="#1b4332" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
        <span className="text-xs" style={{ color: selected ? '#a8d5b5' : 'rgba(255,255,255,0.3)', fontFamily: 'DM Sans, sans-serif' }}>
          {selected ? 'Selected' : 'Select'}
        </span>
      </div>
    </button>
  );
}
