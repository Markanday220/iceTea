const footerLinks = {
  Explore: ['Our Story', 'Flavours', 'Ingredients', 'How It Works'],
  Support: ['FAQ', 'Shipping Policy', 'Returns', 'Contact Us'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

const socials = [
  { label: 'Instagram', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  )},
  { label: 'Twitter', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )},
  { label: 'YouTube', href: '#', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  )},
];

export default function FooterSection() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1a2e1f 0%, #0f1e14 100%)' }}
    >
      {/* Top wave */}
      <div className="w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full block" style={{ height: '60px' }}>
          <path
            d="M0,0 C240,60 480,60 720,30 C960,0 1200,0 1440,40 L1440,0 Z"
            fill="#fefdf8"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        {/* Top row */}
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #2d6a4f, #4a9e8e)' }}
              >
                <span className="text-xl">🍵</span>
              </div>
              <span
                className="text-2xl font-bold text-white"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
              >
                Just<span style={{ color: '#4a9e8e' }}>Tea</span>
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-6 max-w-xs"
              style={{ color: '#6b8f71', fontFamily: 'DM Sans, sans-serif' }}
            >
              Premium cold-brewed iced tea, crafted from the finest tea gardens of India. Real leaves. Zero compromise. Pure refreshment.
            </p>

            {/* Newsletter */}
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-3"
              style={{ color: '#a8d5b5', fontFamily: 'DM Sans, sans-serif' }}
            >
              Get 10% off your first order
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: 'white',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              />
              <button
                className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:opacity-90"
                style={{
                  background: 'linear-gradient(135deg, #2d6a4f, #4a9e8e)',
                  color: 'white',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                Join
              </button>
            </div>

            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#a8d5b5',
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-xs font-bold uppercase tracking-widest mb-5"
                style={{ color: '#a8d5b5', fontFamily: 'DM Sans, sans-serif' }}
              >
                {category}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors duration-200 hover:text-[#a8d5b5]"
                      style={{ color: '#6b8f71', fontFamily: 'DM Sans, sans-serif' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(74,158,142,0.3), transparent)' }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs"
            style={{ color: '#4a6651', fontFamily: 'DM Sans, sans-serif' }}
          >
            © {new Date().getFullYear()} Just Tea India Pvt. Ltd. · Made with 🍵 in India
          </p>
          <div className="flex items-center gap-4">
            {['FSSAI Certified', '100% Natural', 'Lab Tested'].map((badge) => (
              <span
                key={badge}
                className="text-xs px-3 py-1 rounded-full"
                style={{
                  background: 'rgba(74,158,142,0.12)',
                  color: '#4a9e8e',
                  border: '1px solid rgba(74,158,142,0.2)',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                ✓ {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
