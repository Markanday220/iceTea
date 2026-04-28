import { useEffect, useRef } from 'react';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

const problems = [
  {
    icon: '🧪',
    title: 'Loaded with Preservatives',
    desc: 'Most bottled teas are packed with artificial preservatives that harm your gut and strip away real flavour.',
    color: '#fde8c8',
    border: '#f4a261',
  },
  {
    icon: '🍬',
    title: 'Hidden Sugar Overload',
    desc: 'Sugary commercial teas spike your blood sugar and leave you with an energy crash minutes later.',
    color: '#fef3c7',
    border: '#fbbf24',
  },
  {
    icon: '🏭',
    title: 'Fake "Tea" Flavour',
    desc: 'Artificial flavourings pass as tea. You deserve the real thing — cold-brewed from actual leaves.',
    color: '#fee2e2',
    border: '#f87171',
  },
];

export default function ProblemSection() {
  const titleRef = useReveal();
  const subRef = useReveal();

  return (
    <section
      id="problem"
      className="section-pad relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f8f3e3 0%, #fefdf8 100%)' }}
    >
      {/* Decorative dot pattern */}
      <div className="absolute inset-0 pattern-dots opacity-40 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{
              background: 'linear-gradient(135deg, #fee2e2, #fef3c7)',
              color: '#b45309',
              border: '1px solid rgba(244,162,97,0.4)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            The Problem
          </span>
          <h2
            ref={titleRef}
            className="reveal text-4xl md:text-5xl font-bold leading-tight mb-4"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            What's Really in Your
            <br />
            <em style={{ color: '#f4a261', fontStyle: 'normal' }}>Iced Tea?</em>
          </h2>
          <p
            ref={subRef}
            className="reveal text-base md:text-lg max-w-xl mx-auto"
            style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif', transitionDelay: '0.1s' }}
          >
            The iced tea you've been drinking isn't actually tea. It's a chemistry experiment in a bottle.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <ProblemCard key={p.title} item={p} delay={i * 120} />
          ))}
        </div>

        {/* Bottom CTA nudge */}
        <div className="text-center mt-16">
          <p
            className="text-lg font-medium mb-1"
            style={{ color: '#1a2e1f', fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            There's a better way to stay refreshed. ↓
          </p>
          <p
            className="text-sm"
            style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}
          >
            Real tea. Cold brewed. Zero compromise.
          </p>
        </div>
      </div>
    </section>
  );
}

function ProblemCard({ item, delay }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal rounded-3xl p-8 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
      style={{
        background: `linear-gradient(135deg, ${item.color}, rgba(254,253,248,0.9))`,
        border: `1.5px solid ${item.border}40`,
        transitionDelay: `${delay}ms`,
      }}
    >
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-15 blur-2xl -translate-y-6 translate-x-6"
        style={{ background: item.border }}
      />
      <div className="text-4xl mb-4">{item.icon}</div>
      <h3
        className="text-xl font-bold mb-3"
        style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
      >
        {item.title}
      </h3>
      <p
        className="text-sm leading-relaxed"
        style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}
      >
        {item.desc}
      </p>
    </div>
  );
}
