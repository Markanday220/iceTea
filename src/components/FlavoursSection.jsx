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

const flavours = [
  {
    name: 'Classic Lemon',
    tagline: 'Bright & zesty',
    desc: 'Sun-kissed Darjeeling leaves cold-brewed with fresh lemon zest. Crisp, clean, and endlessly refreshing.',
    emoji: '\ud83c\udf4b',
    accent: '#fef9c3',
    border: '#fbbf24',
    tag: '#854d0e',
    badge: 'Bestseller',
  },
  {
    name: 'Peach Blossom',
    tagline: 'Sweet & floral',
    desc: 'Himalayan green tea steeped with real dried peach slices. Delicate, fragrant, and absolutely divine.',
    emoji: '\ud83c\udf51',
    accent: '#fde8c8',
    border: '#f4a261',
    tag: '#9a3412',
    badge: 'New',
  },
  {
    name: 'Berry Burst',
    tagline: 'Bold & fruity',
    desc: 'Hibiscus cold brew with a medley of dried berries. Vivid, antioxidant-packed, and full of character.',
    emoji: '\ud83e\uded0',
    accent: '#ede9fe',
    border: '#a78bfa',
    tag: '#5b21b6',
    badge: 'Limited',
  },
  {
    name: 'Mint Glacier',
    tagline: 'Cool & invigorating',
    desc: "Spearmint and white tea cold-brewed to perfection. The coolest sip you'll ever take.",
    emoji: '\ud83c\udf3f',
    accent: '#d4f5e2',
    border: '#4a9e8e',
    tag: '#065f46',
    badge: 'Fan Fave',
  },
  {
    name: 'Mango Tango',
    tagline: 'Tropical & vibrant',
    desc: 'Assam black tea with sun-dried Alphonso mango. Sweet, tropical, and utterly irresistible.',
    emoji: '\ud83e\udd6d',
    accent: '#fef3c7',
    border: '#f59e0b',
    tag: '#92400e',
    badge: 'Seasonal',
  },
  {
    name: 'Rose Petal',
    tagline: 'Elegant & soft',
    desc: 'Oolong tea infused with dried rose petals and a hint of lychee. Sophisticated and beautifully aromatic.',
    emoji: '\ud83c\udf38',
    accent: '#fce7f3',
    border: '#f9a8d4',
    tag: '#9d174d',
    badge: 'Premium',
  },
];

export default function FlavoursSection() {
  const [active, setActive] = useState(0);
  const headRef = useReveal(0);

  return (
    <section
      id="flavours"
      className="section-pad relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #fefdf8 0%, #f8f3e3 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{
              background: 'linear-gradient(135deg, #d4f5e2, #fde8c8)',
              color: '#2d6a4f',
              border: '1px solid rgba(74,158,142,0.3)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            Our Collection
          </span>
          <h2
            ref={headRef}
            className="reveal text-4xl md:text-5xl font-bold leading-tight mb-4"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            Find Your Perfect
            <br />
            <em style={{ color: '#4a9e8e', fontStyle: 'normal' }}>Flavour</em>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}
          >
            Six cold-brewed iced teas crafted from the world&apos;s finest tea gardens.
          </p>
        </div>

        <div
          className="rounded-3xl p-8 md:p-12 mb-10 transition-all duration-500 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${flavours[active].accent}, rgba(254,253,248,0.9))`,
            border: `2px solid ${flavours[active].border}50`,
          }}
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div
              className="w-40 h-40 rounded-full flex items-center justify-center text-7xl flex-shrink-0 animate-float shadow-lg"
              style={{
                background: `${flavours[active].border}20`,
                border: `2px solid ${flavours[active].border}40`,
              }}
            >
              {flavours[active].emoji}
            </div>
            <div className="flex-1 text-left">
              <div
                className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3"
                style={{
                  background: `${flavours[active].border}30`,
                  color: flavours[active].tag,
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                {flavours[active].badge}
              </div>
              <h3
                className="text-3xl md:text-4xl font-bold mb-1"
                style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
              >
                {flavours[active].name}
              </h3>
              <p
                className="text-sm font-medium mb-3"
                style={{ color: flavours[active].tag, fontFamily: 'DM Sans, sans-serif' }}
              >
                {flavours[active].tagline}
              </p>
              <p
                className="text-base leading-relaxed max-w-md mb-6"
                style={{ color: '#3d5a46', fontFamily: 'DM Sans, sans-serif' }}
              >
                {flavours[active].desc}
              </p>
              <a href="#trial" className="btn-primary">
                Order This Flavour -
                {'>'}
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {flavours.map((flavour, index) => (
            <button
              key={flavour.name}
              onClick={() => setActive(index)}
              className={`flavor-card p-4 text-center cursor-pointer transition-all duration-300 ${
                active === index ? 'ring-2 ring-offset-2' : ''
              }`}
              style={{
                ringColor: flavour.border,
                boxShadow:
                  active === index
                    ? `0 0 0 2px ${flavour.border}, 0 8px 24px ${flavour.border}30`
                    : '',
              }}
            >
              <div className="text-3xl mb-2">{flavour.emoji}</div>
              <p
                className="text-xs font-semibold"
                style={{ color: '#1a2e1f', fontFamily: 'DM Sans, sans-serif' }}
              >
                {flavour.name}
              </p>
              <p className="text-[10px] mt-0.5" style={{ color: '#6b7280' }}>
                {flavour.tagline}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
