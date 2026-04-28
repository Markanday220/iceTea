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

const testimonials = [
  {
    name: 'Ananya Sharma',
    role: 'Nutritionist, Mumbai',
    text: 'Finally an iced tea I can recommend to my clients! Zero preservatives, real leaves — it tastes exactly like a freshly brewed cup, just cold. I order the Lemon and Mint every week.',
    rating: 5,
    avatar: '👩‍⚕️',
    flavour: 'Classic Lemon + Mint Glacier',
  },
  {
    name: 'Rohan Mehta',
    role: 'Marathon Runner, Pune',
    text: 'Post-run hydration just got a serious upgrade. The Berry Burst is loaded with antioxidants and tastes incredible. No sugar crash, no weird aftertaste. This is my new ritual.',
    rating: 5,
    avatar: '🏃‍♂️',
    flavour: 'Berry Burst',
  },
  // {
  //   name: 'Priya Kulkarni',
  //   role: 'Home Baker, Bengaluru',
  //   text: 'The Peach Blossom is just… magical. I've started pairing it with my scones and honestly it's a match made in heaven. Clean, elegant, and genuinely refreshing.',
  //   rating: 5,
  //   avatar: '👩‍🍳',
  //   flavour: 'Peach Blossom',
  // },
  // {
  //   name: 'Vivek Iyer',
  //   role: 'Product Designer, Hyderabad',
  //   text: 'I was skeptical at ₹99 — thought it was a gimmick. Ordered one pack on a whim and I'm now on a monthly subscription.The Mango Tango is unlike anything I've tasted.',
  //   rating: 5,
  //   avatar: '🧑‍💻',
  //   flavour: 'Mango Tango',
  // },
  {
    name: 'Meera Nair',
    role: 'Yoga Instructor, Kerala',
    text: 'The Rose Petal flavour is absolutely sublime. It\'s the kind of drink you sip slowly and savour. Real floral notes, gentle sweetness. I gift it to all my wellness clients.',
    rating: 5,
    avatar: '🧘‍♀️',
    flavour: 'Rose Petal',
  },
  {
    name: 'Arjun Patel',
    role: 'Student, Ahmedabad',
    text: 'Best iced tea I\'ve had outside of a fancy café — and it costs way less. The Classic Lemon is so crisp and clean. My entire hostel floor is hooked now!',
    rating: 5,
    avatar: '👨‍🎓',
    flavour: 'Classic Lemon',
  },
];

export default function TestimonialsSection() {
  const headRef = useReveal(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="reviews"
      className="section-pad relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #fefdf8 0%, #d4f5e2 60%, #e8f4fd 100%)' }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, #fefdf8, transparent)' }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5"
            style={{
              background: 'linear-gradient(135deg, #fde8c8, #d4f5e2)',
              color: '#2d6a4f',
              border: '1px solid rgba(74,158,142,0.3)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            Real Reviews
          </span>
          <h2
            ref={headRef}
            className="reveal text-4xl md:text-5xl font-bold leading-tight mb-4"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            Sip. Love.
            <br />
            <em style={{ color: '#2d6a4f', fontStyle: 'normal' }}>Repeat.</em>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="star text-xl">★</span>
            ))}
            <span
              className="text-sm font-medium ml-2"
              style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}
            >
              4.9 / 5 from 2,400+ reviews
            </span>
          </div>
        </div>

        {/* Featured testimonial */}
        <div
          className="glass-card rounded-3xl p-8 md:p-12 mb-10 transition-all duration-500 soft-shadow"
          key={active}
          style={{ animation: 'fadeInUp 0.5s cubic-bezier(0.22,1,0.36,1) both' }}
        >
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-3xl flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #d4f5e2, #bde0fe)' }}
            >
              {testimonials[active].avatar}
            </div>
            <div className="flex-1">
              <div className="flex mb-3">
                {[...Array(testimonials[active].rating)].map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
              </div>
              <p
                className="text-lg md:text-xl leading-relaxed mb-4 italic"
                style={{
                  fontFamily: 'Cormorant Garamond, Georgia, serif',
                  color: '#1a2e1f',
                  fontWeight: 400,
                }}
              >
                "{testimonials[active].text}"
              </p>
              <div className="flex items-center gap-3">
                <div>
                  <p
                    className="font-bold text-sm"
                    style={{ color: '#1a2e1f', fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {testimonials[active].name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: '#6b7280', fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {testimonials[active].role}
                  </p>
                </div>
                <span
                  className="ml-auto px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: 'linear-gradient(135deg, #d4f5e2, #e8f4fd)',
                    color: '#2d6a4f',
                    fontFamily: 'DM Sans, sans-serif',
                  }}
                >
                  🍵 {testimonials[active].flavour}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Dot navigation */}
        <div className="flex justify-center gap-2 mb-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === active ? '28px' : '8px',
                height: '8px',
                background: i === active
                  ? 'linear-gradient(90deg, #2d6a4f, #4a9e8e)'
                  : 'rgba(45,106,79,0.2)',
              }}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>

        {/* Grid of mini cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <MiniCard key={t.name} t={t} i={i} active={active} setActive={setActive} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MiniCard({ t, i, active, setActive }) {
  const ref = useReveal(i * 80);
  return (
    <div
      ref={ref}
      className={`reveal testimonial-card p-5 cursor-pointer transition-all duration-300 ${active === i ? 'ring-2 ring-[#2d6a4f]/40' : ''}`}
      style={{ transitionDelay: `${i * 80}ms` }}
      onClick={() => setActive(i)}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #d4f5e2, #e8f4fd)' }}
        >
          {t.avatar}
        </div>
        <div>
          <p className="text-sm font-bold" style={{ color: '#1a2e1f', fontFamily: 'DM Sans, sans-serif' }}>
            {t.name}
          </p>
          <p className="text-xs" style={{ color: '#9ca3af', fontFamily: 'DM Sans, sans-serif' }}>
            {t.role}
          </p>
        </div>
      </div>
      <div className="flex mb-2">
        {[...Array(t.rating)].map((_, k) => (
          <span key={k} className="star text-sm">★</span>
        ))}
      </div>
      <p
        className="text-xs leading-relaxed line-clamp-3"
        style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}
      >
        {t.text}
      </p>
    </div>
  );
}
