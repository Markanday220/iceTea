import React from 'react';

const Description = () => {
  return (
    <section className="py-24 md:py-32 bg-[#FDDBB4] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Image Container */}
        <div className="relative flex justify-center items-center">
          {/* Decorative Blob */}
          <div className="absolute w-72 h-72 md:w-[32rem] md:h-[32rem] bg-white/40 rounded-full blur-3xl mix-blend-overlay"></div>
          
          <img 
            src="/images/ezgif-frame-001.png" 
            alt="Just Iced Tea Can" 
            className="relative z-10 w-full max-w-md object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
          />

          {/* Floating elements */}
          <div className="absolute top-10 left-0 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-[#C0510A]/10 animate-bounce" style={{ animationDuration: '3s' }}>
            <span className="text-[#C0510A] font-bold text-xs uppercase tracking-widest">Ice Cold 🧊</span>
          </div>
          <div className="absolute bottom-20 right-0 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-[#C0510A]/10 animate-bounce" style={{ animationDuration: '4s' }}>
            <span className="text-[#C0510A] font-bold text-xs uppercase tracking-widest">Real Peach 🍑</span>
          </div>
        </div>

        {/* Right: Content */}
        <div className="space-y-10">
          <div className="space-y-4">
            <span className="text-[#C0510A]/60 font-bold uppercase tracking-[0.4em] text-[10px]">
              The Perfect Brew
            </span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-[#B84A08] leading-[0.9]">
              Real Tea.<br />
              Real Fruit.<br />
              <span className="italic text-[#E8882A]">Zero Compromise.</span>
            </h2>
          </div>

          <p className="text-[#8B4513]/80 text-lg md:text-xl leading-relaxed font-medium max-w-lg">
            We don't do shortcuts. Every can starts with hand-picked, single-origin Assam long-leaf tea, slow-steeped in cold water for 24 hours to extract the smoothest, least bitter flavour possible.
          </p>

          <p className="text-[#8B4513]/70 text-lg leading-relaxed max-w-lg">
            Then, we blend it with real fruit juice. No powders, no artificial colourants, no syrupy sweetness. Just clean, crisp, ice-cold refreshment the way nature intended.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-6">
            <div className="space-y-2">
              <h4 className="text-3xl font-black text-[#B84A08]">24h</h4>
              <p className="text-[#8B4513]/60 text-xs uppercase tracking-widest font-bold">Slow Steeping</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-3xl font-black text-[#B84A08]">0g</h4>
              <p className="text-[#8B4513]/60 text-xs uppercase tracking-widest font-bold">Added Sugar</p>
            </div>
          </div>

          <div className="pt-8">
            <button className="bg-[#B84A08] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-[#7A3210] transition-all hover:-translate-y-1 transform shadow-xl">
              Grab a Case
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Description;
