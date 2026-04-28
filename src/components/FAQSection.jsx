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

const faqs = [
  {
    q: 'What makes Just Tea different from regular bottled iced tea?',
    a: 'Most bottled teas are made with tea concentrates, artificial flavours, and preservatives. Just Tea is cold-brewed from whole tea leaves — no heat, no shortcuts, no additives. The result is a smoother, cleaner taste with more antioxidants.',
  },

  {
    q: 'Is it suitable for diabetics or those watching sugar?',
    a: 'Each 250ml bottle contains just 6–8g of raw cane sugar — significantly less than commercial teas. We also offer an unsweetened variant on request. As always, consult your doctor for personalised dietary advice.',
  },
  {
    q: 'What\'s inside the ₹99 trial pack?',
    a: 'The trial pack includes 2 × 250ml bottles — you choose one flavour, and we surprise you with a second from our collection. It\'s our way of letting you experience the Just Tea difference risk-free.',
  },
  {
    q: 'Do you ship across India?',
    a: 'Yes! We ship to 500+ cities across India via our cold-chain logistics partners. Standard delivery takes 2–3 business days. Subscribers in metro cities receive next-day delivery.',
  },
  {
    q: 'Can I customise my subscription?',
    a: 'Absolutely. Subscribers can mix and match flavours each month, pause anytime, and change delivery frequency. Your subscription, your rules.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const headRef = useReveal(0);

  return (
    <section
      id="faq"
      className="section-pad relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #e8f4fd 0%, #d4f5e2 50%, #fefdf8 100%)' }}
    >
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5"
            style={{
              background: 'linear-gradient(135deg, #bde0fe, #d4f5e2)',
              color: '#1e40af',
              border: '1px solid rgba(74,158,142,0.3)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            Got Questions?
          </span>
          <h2
            ref={headRef}
            className="reveal text-4xl md:text-5xl font-bold leading-tight"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            We've Got
            <br />
            <em style={{ color: '#2d6a4f', fontStyle: 'normal' }}>Answers</em>
          </h2>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        {/* Still have questions CTA */}
        <div
          className="glass-card rounded-2xl p-6 mt-10 text-center"
        >
          <p
            className="text-base font-medium mb-1"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            Still have questions?
          </p>
          <p
            className="text-sm mb-4"
            style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}
          >
            Our tea experts are happy to help you find your perfect brew.
          </p>
          <a
            href="mailto:hello@justtea.in"
            className="btn-outline text-sm"
          >
            Chat with Us →
          </a>
        </div>
      </div>
    </section>
  );
}

function FAQItem({ faq, index, isOpen, onToggle }) {
  const ref = useReveal(index * 80);
  return (
    <div
      ref={ref}
      className="reveal faq-item"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <button
        className="w-full flex items-center justify-between py-5 text-left group"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span
          className="text-base font-semibold pr-4 leading-snug group-hover:text-[#2d6a4f] transition-colors"
          style={{ fontFamily: 'DM Sans, sans-serif', color: '#1a2e1f' }}
        >
          {faq.q}
        </span>
        <span
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
          style={{
            background: isOpen
              ? 'linear-gradient(135deg, #2d6a4f, #4a9e8e)'
              : 'linear-gradient(135deg, #d4f5e2, #e8f4fd)',
            transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path
              d="M6 1v10M1 6h10"
              stroke={isOpen ? 'white' : '#2d6a4f'}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-400"
        style={{ maxHeight: isOpen ? '300px' : '0' }}
      >
        <p
          className="pb-5 text-sm leading-relaxed"
          style={{ color: '#5a6e5d', fontFamily: 'DM Sans, sans-serif' }}
        >
          {faq.a}
        </p>
      </div>
    </div>
  );
}
