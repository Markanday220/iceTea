import { useEffect, useRef } from 'react';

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

const rows = [
  { feature: 'Real Tea Leaves', justtea: true, bottled: false, powdered: false },
  { feature: 'Zero Preservatives', justtea: true, bottled: false, powdered: false },
  { feature: 'Cold-Brewed Process', justtea: true, bottled: false, powdered: false },
  { feature: 'Natural Sweetener Only', justtea: true, bottled: false, powdered: false },
  { feature: 'No Artificial Flavour', justtea: true, bottled: false, powdered: false },
  { feature: 'Antioxidant-Rich', justtea: true, bottled: true, powdered: false },
  { feature: 'Ready to Drink', justtea: true, bottled: true, powdered: false },
  { feature: 'Affordable (₹99 trial)', justtea: true, bottled: false, powdered: true },
];

export default function ComparisonSection() {
  const headRef = useReveal(0);

  return (
    <section
      id="compare"
      className="section-pad relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f8f3e3 0%, #fefdf8 100%)' }}
    >
      <div className="absolute inset-0 pattern-dots opacity-30 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5"
            style={{
              background: 'linear-gradient(135deg, #d4f5e2, #bde0fe)',
              color: '#2d6a4f',
              border: '1px solid rgba(74,158,142,0.3)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            See the Difference
          </span>
          <h2
            ref={headRef}
            className="reveal text-4xl md:text-5xl font-bold leading-tight"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            Why Just Tea Wins
            <br />
            <em style={{ color: '#2d6a4f', fontStyle: 'normal' }}>Every Time</em>
          </h2>
        </div>

        {/* Comparison Table */}
        <div className="glass-card rounded-3xl overflow-hidden soft-shadow">
          {/* Column Headers */}
          <div className="grid grid-cols-4 bg-gradient-to-r from-[#d4f5e2] to-[#e8f4fd] px-6 py-4">
            <div className="col-span-1" />
            <div className="text-center">
              <div
                className="inline-flex flex-col items-center gap-1 px-4 py-2 rounded-2xl"
                style={{ background: 'linear-gradient(135deg, #2d6a4f, #1b4332)' }}
              >
                <span className="text-xl">🍵</span>
                <span
                  className="text-white text-xs font-bold"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Just Tea
                </span>
              </div>
            </div>
            <div className="text-center">
              <div
                className="inline-flex flex-col items-center gap-1 px-4 py-2 rounded-2xl"
                style={{ background: 'rgba(156,163,175,0.2)', border: '1px solid rgba(156,163,175,0.3)' }}
              >
                <span className="text-xl">🧴</span>
                <span
                  className="text-gray-500 text-xs font-medium"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Bottled Tea
                </span>
              </div>
            </div>
            <div className="text-center">
              <div
                className="inline-flex flex-col items-center gap-1 px-4 py-2 rounded-2xl"
                style={{ background: 'rgba(156,163,175,0.2)', border: '1px solid rgba(156,163,175,0.3)' }}
              >
                <span className="text-xl">🧪</span>
                <span
                  className="text-gray-500 text-xs font-medium"
                  style={{ fontFamily: 'DM Sans, sans-serif' }}
                >
                  Powder Mix
                </span>
              </div>
            </div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-[#d4f5e2]/50">
            {rows.map((row, i) => (
              <ComparisonRow key={row.feature} row={row} index={i} />
            ))}
          </div>
        </div>

        {/* Bottom nudge */}
        <div className="text-center mt-10">
          <a href="#trial" className="btn-primary">
            Switch to Just Tea →
          </a>
        </div>
      </div>
    </section>
  );
}

function ComparisonRow({ row, index }) {
  const ref = useReveal(index * 60);
  return (
    <div
      ref={ref}
      className="reveal grid grid-cols-4 items-center px-6 py-4 hover:bg-[#d4f5e2]/20 transition-colors duration-200"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      {/* Feature name */}
      <span
        className="text-sm font-medium col-span-1"
        style={{ color: '#1a2e1f', fontFamily: 'DM Sans, sans-serif' }}
      >
        {row.feature}
      </span>

      {/* Just Tea */}
      <div className="flex justify-center">
        <div
          className="comparison-check"
          style={{
            background: row.justtea ? 'linear-gradient(135deg, #d4f5e2, #a8d5b5)' : 'rgba(254,226,226,0.6)',
          }}
        >
          {row.justtea ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7L5.5 10L11.5 4" stroke="#2d6a4f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 3L9 9M9 3L3 9" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </div>
      </div>

      {/* Bottled */}
      <div className="flex justify-center">
        <div
          className="comparison-check"
          style={{
            background: row.bottled ? 'rgba(212,245,226,0.5)' : 'rgba(254,226,226,0.5)',
          }}
        >
          {row.bottled ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7L5.5 10L11.5 4" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 3L9 9M9 3L3 9" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </div>
      </div>

      {/* Powdered */}
      <div className="flex justify-center">
        <div
          className="comparison-check"
          style={{
            background: row.powdered ? 'rgba(212,245,226,0.5)' : 'rgba(254,226,226,0.5)',
          }}
        >
          {row.powdered ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7L5.5 10L11.5 4" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 3L9 9M9 3L3 9" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
