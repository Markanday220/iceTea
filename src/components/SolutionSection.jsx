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
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const stats = [
  { number: '0g', label: 'Preservatives', icon: '✅' },
  { number: '5s', label: 'Ready to Drink', icon: '⚡' },
  { number: '100%', label: 'Real Tea Leaves', icon: '🌿' },
  { number: '3x', label: 'More Antioxidants', icon: '💚' },
];

const steps = [
  {
    num: '01',
    title: 'Cold-Brewed Overnight',
    desc: 'We steep premium whole-leaf tea in cold water for 12–16 hours, extracting the purest flavour without heat.',
    icon: '🫖',
  },
  {
    num: '02',
    title: 'Naturally Sweetened',
    desc: 'A touch of raw cane sugar — nothing artificial, nothing fake. Just the right amount of sweetness.',
    icon: '🌾',
  },
  {
    num: '03',
    title: 'Sealed Fresh',
    desc: 'Bottled at peak freshness with a cold-chain seal, so every sip tastes like it was just brewed.',
    icon: '❄️',
  },
];

export default function SolutionSection() {
  const headRef = useReveal(0);
  const subRef = useReveal(100);

  return (
    <section
      id="story"
      className="section-pad relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #fefdf8 0%, #d4f5e2 40%, #e8f4fd 100%)' }}
    >
      {/* Large decorative circle */}
      <div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #4a9e8e, #d4f5e2)' }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2d6a4f, #a8d5b5)' }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Badge + Heading */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5"
            style={{
              background: 'linear-gradient(135deg, #d4f5e2, #bde0fe)',
              color: '#2d6a4f',
              border: '1px solid rgba(74,158,142,0.35)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            The Just Tea Difference
          </span>
          <h2
            ref={headRef}
            className="reveal text-4xl md:text-5xl font-bold leading-tight mb-5"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            Tea, the Way It's
            <br />
            <em style={{ fontStyle: 'italic', color: '#2d6a4f' }}>Meant to Be</em>
          </h2>
          <p
            ref={subRef}
            className="reveal text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#3d5a46', fontFamily: 'DM Sans, sans-serif', transitionDelay: '0.1s' }}
          >
            We're obsessed with one thing — giving you the most authentic, refreshing cold-brewed iced tea possible. No shortcuts. No compromises.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map((s, i) => (
            <StatCard key={s.label} stat={s} delay={i * 100} />
          ))}
        </div>

        {/* How it's made */}
        <div className="glass-card rounded-3xl p-8 md:p-12">
          <h3
            className="text-2xl md:text-3xl font-bold mb-8 text-center"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            How We Make It
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <StepCard key={step.num} step={step} delay={i * 150} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, delay }) {
  const ref = useReveal(delay);
  return (
    <div
      ref={ref}
      className="reveal glass-card rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-2xl mb-2">{stat.icon}</div>
      <div
        className="stat-number text-3xl md:text-4xl font-bold mb-1"
      >
        {stat.number}
      </div>
      <p
        className="text-xs font-medium uppercase tracking-wider"
        style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}
      >
        {stat.label}
      </p>
    </div>
  );
}

function StepCard({ step, delay }) {
  const ref = useReveal(delay);
  return (
    <div
      ref={ref}
      className="reveal flex flex-col items-start gap-4"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3">
        <div className="step-number">{step.num}</div>
        <span className="text-2xl">{step.icon}</span>
      </div>
      <h4
        className="text-lg font-bold"
        style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
      >
        {step.title}
      </h4>
      <p
        className="text-sm leading-relaxed"
        style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}
      >
        {step.desc}
      </p>
    </div>
  );
}
