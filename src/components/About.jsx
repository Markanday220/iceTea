import React from 'react';

const About = () => {
  return (
    <section id="about" className="section-padding flex flex-col md:flex-row items-center gap-12 max-w-7xl mx-auto">
      <div className="flex-1 space-y-6">
        <div className="space-y-2">
          <span className="text-tea-accent font-bold uppercase tracking-[0.3em] text-xs">Our Heritage</span>
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            Crafted by <span className="text-tea-green">Nature</span>, Chilled for <span className="text-tea-accent">You</span>.
          </h2>
        </div>
        <p className="text-lg text-tea-dark/70 leading-relaxed">
          At Just Iced Tea, we believe real refreshment needs nothing artificial. Our journey begins in the lush tea gardens of Darjeeling, where every leaf is hand-picked at peak freshness. We slow-brew our tea for 24 hours, then flash-chill it — locking in natural flavour and antioxidants, never heat-stripping them away.
        </p>
        <div className="grid grid-cols-3 gap-4 py-8 border-y border-tea-dark/10">
          <div>
            <div className="text-3xl font-bold text-tea-green">100%</div>
            <div className="text-[10px] uppercase tracking-widest font-bold opacity-50">Whole Leaf</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-tea-green">Zero</div>
            <div className="text-[10px] uppercase tracking-widest font-bold opacity-50">Added Sugar</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-tea-green">24h</div>
            <div className="text-[10px] uppercase tracking-widest font-bold opacity-50">Cold Brew</div>
          </div>
        </div>
        <button className="px-10 py-4 bg-tea-dark text-white rounded-full font-semibold hover:bg-tea-green transition-all transform hover:-translate-y-1 shadow-xl hover:shadow-tea-green/20">
          Discover Our Process
        </button>
      </div>
      <div className="flex-1 w-full aspect-square bg-tea-green/5 rounded-[2rem] overflow-hidden relative group shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-tr from-tea-green/20 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity"></div>
        <img 
          src="https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=1000&auto=format&fit=crop&q=80" 
          alt="Tea Garden" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute bottom-8 left-8 z-20 text-white">
          <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-80">Origin</p>
          <p className="text-xl font-bold">Makaibari Estate, Darjeeling</p>
        </div>
      </div>
    </section>
  );
};

export default About;
