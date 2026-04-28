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

const milestones = [
  { year: '2019', event: 'The Idea', desc: 'Two tea lovers, fed up with fake bottled tea, cold-brewed their first batch at home.' },
  { year: '2020', event: 'The Lab', desc: 'Partnered with Darjeeling tea gardens and spent months perfecting the cold-brew ratio.' },
  { year: '2021', event: 'The Launch', desc: 'Just Tea launched with 3 flavours and sold out in 72 hours from a single Instagram post.' },
  { year: '2024', event: 'Today', desc: '6 flavours, 40,000+ subscribers, and a mission to make real tea accessible to everyone.' },
];

export default function HeritageSection() {
  const headRef = useReveal(0);
  const subRef = useReveal(120);

  return (
    <section
      id="heritage"
      className="section-pad relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fefdf8 0%, #f8f3e3 100%)' }}
    >
      {/* Background botanical deco */}
      <div
        className="absolute right-0 top-0 w-[380px] h-[380px] opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='80' fill='none' stroke='%232d6a4f' stroke-width='2'/%3E%3Ccircle cx='100' cy='100' r='55' fill='none' stroke='%232d6a4f' stroke-width='1.5'/%3E%3Ccircle cx='100' cy='100' r='30' fill='none' stroke='%232d6a4f' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          {/* Left — story text */}
          <div>
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5"
              style={{
                background: 'linear-gradient(135deg, #fde8c8, #d4f5e2)',
                color: '#2d6a4f',
                border: '1px solid rgba(74,158,142,0.3)',
                fontFamily: 'DM Sans, sans-serif',
              }}
            >
              Our Story
            </span>
            <h2
              ref={headRef}
              className="reveal text-4xl md:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
            >
              Born from a
              <br />
              <em style={{ color: '#2d6a4f' }}>Love of Real Tea</em>
            </h2>
            <p
              ref={subRef}
              className="reveal text-base leading-relaxed mb-5"
              style={{ color: '#3d5a46', fontFamily: 'DM Sans, sans-serif', transitionDelay: '0.12s' }}
            >
              It started with a simple frustration — every bottled iced tea on the market tasted like sweetened chemicals. So we decided to brew our own.
            </p>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: '#3d5a46', fontFamily: 'DM Sans, sans-serif' }}
            >
              We spent months in the tea gardens of Darjeeling and Assam, learning from third-generation tea farmers, understanding what makes a truly great cup. That knowledge is in every bottle of Just Tea.
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                { num: '40K+', label: 'Happy Subscribers' },
                { num: '6', label: 'Unique Flavours' },
                { num: '3', label: 'Tea Gardens' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="glass-card rounded-2xl px-5 py-4 text-center"
                >
                  <div className="stat-number text-2xl font-bold">{s.num}</div>
                  <p className="text-xs font-medium mt-0.5" style={{ color: '#6b7280', fontFamily: 'DM Sans, sans-serif' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — decorative visual */}
          <div className="relative">
            <div
              className="rounded-3xl p-10 relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #d4f5e2, #e8f4fd)',
                border: '1px solid rgba(74,158,142,0.2)',
              }}
            >
              <div className="text-center mb-6">
                <span className="text-8xl animate-float block">🫖</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { emoji: '🌿', label: 'Darjeeling Leaves' },
                  { emoji: '🏔️', label: 'Himalayan Origin' },
                  { emoji: '❄️', label: 'Cold-Brewed 16h' },
                  { emoji: '🌾', label: 'Raw Cane Sugar' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="glass-card rounded-xl px-3 py-3 flex items-center gap-2"
                  >
                    <span className="text-lg">{item.emoji}</span>
                    <span className="text-xs font-medium" style={{ color: '#2d6a4f', fontFamily: 'DM Sans, sans-serif' }}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3
            className="text-2xl font-bold text-center mb-10"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            Our Journey
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div
              className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block"
              style={{ background: 'linear-gradient(180deg, transparent, #4a9e8e50, transparent)' }}
            />
            <div className="flex flex-col gap-8">
              {milestones.map((m, i) => (
                <TimelineItem key={m.year} item={m} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }) {
  const ref = useReveal(index * 120);
  const isEven = index % 2 === 0;
  return (
    <div
      ref={ref}
      className={`reveal grid md:grid-cols-2 gap-6 items-center`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {isEven ? (
        <>
          <div className="text-right md:pr-12">
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-2"
              style={{ background: 'linear-gradient(135deg, #d4f5e2, #e8f4fd)', color: '#2d6a4f', fontFamily: 'DM Sans, sans-serif' }}
            >
              {item.year}
            </span>
            <h4 className="text-lg font-bold" style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}>
              {item.event}
            </h4>
            <p className="text-sm leading-relaxed mt-1" style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}>
              {item.desc}
            </p>
          </div>
          <div className="hidden md:flex justify-start pl-12">
            <div
              className="w-4 h-4 rounded-full"
              style={{ background: 'linear-gradient(135deg, #2d6a4f, #4a9e8e)', boxShadow: '0 0 0 4px rgba(74,158,142,0.2)' }}
            />
          </div>
        </>
      ) : (
        <>
          <div className="hidden md:flex justify-end pr-12">
            <div
              className="w-4 h-4 rounded-full"
              style={{ background: 'linear-gradient(135deg, #2d6a4f, #4a9e8e)', boxShadow: '0 0 0 4px rgba(74,158,142,0.2)' }}
            />
          </div>
          <div className="text-left md:pl-12">
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-2"
              style={{ background: 'linear-gradient(135deg, #d4f5e2, #e8f4fd)', color: '#2d6a4f', fontFamily: 'DM Sans, sans-serif' }}
            >
              {item.year}
            </span>
            <h4 className="text-lg font-bold" style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}>
              {item.event}
            </h4>
            <p className="text-sm leading-relaxed mt-1" style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}>
              {item.desc}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
