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

const steps = [
  {
    num: '01',
    icon: '📦',
    title: 'Pick Your Pack',
    desc: 'Choose your favourite flavour or grab our mixed trial pack with all 6 varieties. Start for just ₹99.',
    color: '#d4f5e2',
  },
  {
    num: '02',
    icon: '🚀',
    title: 'We Ship Fast',
    desc: 'Your order ships within 24 hours in our temperature-controlled packaging to preserve peak freshness.',
    color: '#bde0fe',
  },
  {
    num: '03',
    icon: '❄️',
    title: 'Chill & Enjoy',
    desc: 'Pop it in the fridge or pour over ice. Best served between 4–8°C for the ultimate cold-brew experience.',
    color: '#fde8c8',
  },
  {
    num: '04',
    icon: '🔄',
    title: 'Subscribe & Save',
    desc: 'Love it? Join 40,000+ subscribers and save 20% on every order with free delivery, always.',
    color: '#ede9fe',
  },
];

export default function HowItWorksSection() {
  const headRef = useReveal(0);

  return (
    <section
      id="how"
      className="section-pad relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fefdf8 0%, #f8f3e3 100%)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5"
            style={{
              background: 'linear-gradient(135deg, #d4f5e2, #bde0fe)',
              color: '#2d6a4f',
              border: '1px solid rgba(74,158,142,0.3)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            How It Works
          </span>
          <h2
            ref={headRef}
            className="reveal text-4xl md:text-5xl font-bold leading-tight"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            From Garden to Glass
            <br />
            <em style={{ color: '#2d6a4f', fontStyle: 'normal' }}>in 4 Simple Steps</em>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, i) => (
            <StepCard key={step.num} step={step} delay={i * 100} />
          ))}
        </div>

        {/* Marquee strip */}
        <div
          className="rounded-2xl overflow-hidden py-4 marquee-pause"
          style={{ background: 'linear-gradient(135deg, #2d6a4f, #1b4332)' }}
        >
          <div className="marquee-track animate-marquee">
            {[...Array(2)].map((_, ri) => (
              <div key={ri} className="flex items-center gap-8 px-8">
                {[
                  '🌿 Real Tea Leaves',
                  '❄️ Cold-Brewed 16h',
                  '✨ Zero Preservatives',
                  '🍋 Natural Flavours',
                  '🌾 Raw Cane Sugar',
                  '🏔️ Himalayan Water',
                  '🔬 Lab Tested',
                  '💚 100% Natural',
                ].map((item) => (
                  <span
                    key={item}
                    className="text-white/90 text-sm font-medium whitespace-nowrap flex items-center gap-2"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {item}
                    <span className="text-white/30 mx-2">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, delay }) {
  const ref = useReveal(delay);
  return (
    <div
      ref={ref}
      className="reveal relative group"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="rounded-3xl p-7 h-full transition-all duration-400 group-hover:scale-[1.03] group-hover:shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${step.color}80, rgba(254,253,248,0.95))`,
          border: `1.5px solid ${step.color}`,
        }}
      >
        {/* Number badge */}
        <div className="flex items-center justify-between mb-5">
          <span
            className="text-4xl font-black opacity-10 select-none"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            {step.num}
          </span>
          <span className="text-3xl">{step.icon}</span>
        </div>
        <h3
          className="text-lg font-bold mb-2"
          style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
        >
          {step.title}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}
        >
          {step.desc}
        </p>
      </div>
    </div>
  );
}
