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

const ingredients = [
  { name: 'Darjeeling First Flush', icon: '🌱', desc: 'The "Champagne of teas" — light, floral, irreplaceable.' },
  { name: 'Himalayan Spring Water', icon: '💧', desc: 'Mineral-balanced water for the cleanest cold brew possible.' },
  { name: 'Raw Cane Sugar', icon: '🌾', desc: 'Unrefined, minimally processed. Sweetness with soul.' },
  { name: 'Fresh Citrus Peel', icon: '🍋', desc: 'Real dried citrus zest, never artificial flavouring.' },
  { name: 'Dried Rose Petals', icon: '🌸', desc: 'Hand-picked, food-grade petals for floral depth.' },
  { name: 'Organic Spearmint', icon: '🌿', desc: 'Cool, clean, refreshing. Grown without pesticides.' },
  { name: 'Hibiscus Flower', icon: '🌺', desc: 'Packed with antioxidants and a beautiful ruby colour.' },
  { name: 'Alphonso Mango', icon: '🥭', desc: 'Sun-dried at source in Ratnagiri. 100% real fruit.' },
];

export default function IngredientsSection() {
  const headRef = useReveal(0);
  const subRef = useReveal(100);

  return (
    <section
      id="ingredients"
      className="section-pad relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #e8f4fd 0%, #d4f5e2 50%, #fefdf8 100%)' }}
    >
      {/* Rotating decorative ring */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-dashed border-[#4a9e8e]/15 animate-spin-slow pointer-events-none"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-dashed border-[#2d6a4f]/10 animate-spin-slow pointer-events-none"
        style={{ animationDirection: 'reverse', animationDuration: '14s' }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5"
            style={{
              background: 'linear-gradient(135deg, #bde0fe, #d4f5e2)',
              color: '#1e40af',
              border: '1px solid rgba(74,158,142,0.3)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            What's Inside
          </span>
          <h2
            ref={headRef}
            className="reveal text-4xl md:text-5xl font-bold leading-tight mb-4"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            Nothing Hidden.
            <br />
            <em style={{ color: '#2d6a4f', fontStyle: 'normal' }}>Everything Natural.</em>
          </h2>
          <p
            ref={subRef}
            className="reveal text-base md:text-lg max-w-xl mx-auto"
            style={{ color: '#3d5a46', fontFamily: 'DM Sans, sans-serif', transitionDelay: '0.1s' }}
          >
            We source every single ingredient with intention. You can pronounce everything on our label — because it's all real.
          </p>
        </div>

        {/* Ingredients grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {ingredients.map((ing, i) => (
            <IngredientCard key={ing.name} item={ing} delay={i * 80} />
          ))}
        </div>

        {/* "Not in our bottle" strip */}
        <div
          className="glass-card rounded-2xl p-6 md:p-8 text-center"
        >
          <h3
            className="text-xl font-bold mb-4"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            What You'll <span style={{ color: '#dc2626' }}>Never</span> Find in Our Bottle
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Artificial Colours', 'Synthetic Flavours', 'Chemical Preservatives',
              'High-Fructose Syrup', 'MSG', 'Stabilisers', 'GMO Ingredients',
            ].map((bad) => (
              <span
                key={bad}
                className="px-4 py-2 rounded-full text-sm font-medium line-through"
                style={{
                  background: 'rgba(254, 226, 226, 0.7)',
                  color: '#9ca3af',
                  border: '1px solid rgba(252,165,165,0.5)',
                  fontFamily: 'DM Sans, sans-serif',
                  textDecorationColor: '#ef4444',
                }}
              >
                {bad}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function IngredientCard({ item, delay }) {
  const ref = useReveal(delay);
  return (
    <div
      ref={ref}
      className="reveal glass-card rounded-2xl p-5 text-center group hover:scale-105 transition-all duration-300 cursor-default"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300"
        style={{ background: 'linear-gradient(135deg, #d4f5e2, #e8f4fd)' }}
      >
        {item.icon}
      </div>
      <h4
        className="text-sm font-bold mb-1 leading-snug"
        style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
      >
        {item.name}
      </h4>
      <p
        className="text-xs leading-relaxed"
        style={{ color: '#6b7280', fontFamily: 'DM Sans, sans-serif' }}
      >
        {item.desc}
      </p>
    </div>
  );
}
