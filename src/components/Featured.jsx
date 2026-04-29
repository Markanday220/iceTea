import React from 'react';

const stats = [
  { label: "Tea Source", value: "Long-Leaf Assam" },
  { label: "Brewed with", value: "Real Lemon Juice" },
  { label: "Sugar", value: "Zero Added" },
  { label: "Calories", value: "Only 15 kcal" },
];

const Featured = () => {
  return (
    <section className="bg-white overflow-hidden min-h-[100svh] flex flex-col lg:flex-row relative">
      
      {/* LEFT — Content */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-20 lg:py-0 z-10">
        <div className="max-w-xl">
          {/* Top label */}
          <div className="mb-10">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#C0510A]/50 bg-[#C0510A]/5 px-4 py-2 rounded-full">
              Featured Flavour
            </span>
          </div>

          <div className="flex flex-col gap-10">
            {/* Big headline */}
            <div>
              <h2 className="text-7xl md:text-[7rem] xl:text-[9rem] font-black tracking-tighter leading-[0.88] text-[#C0510A]">
                JUST
              </h2>
              <h2 className="text-7xl md:text-[7rem] xl:text-[9rem] font-black tracking-tighter leading-[0.88] italic text-[#8DC63F]">
                lemon
              </h2>
              <h2 className="text-7xl md:text-[7rem] xl:text-[9rem] font-black tracking-tighter leading-[0.88] text-[#C0510A]">
                ICED TEA
              </h2>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-lg leading-loose max-w-md font-medium">
              Long-leaf Assam tea slow-brewed and blended with zesty real lemon juice. Zero sugar. Super crisp. Ice cold and ready to crack open.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 max-w-md">
              {stats.map((s, i) => (
                <div key={i} className="bg-gray-50 rounded-2xl px-6 py-5 border border-gray-100 space-y-1 hover:bg-white hover:shadow-lg transition-all duration-300">
                  <p className="text-[9px] font-bold uppercase tracking-[0.35em] text-gray-400">{s.label}</p>
                  <p className="text-base font-bold text-[#C0510A]">{s.value}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-6 mt-4">
              <button className="bg-[#8DC63F] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-[#7AB030] transition-all hover:-translate-y-1 transform shadow-xl shadow-[#8DC63F]/30">
                Try Now
              </button>
              <p className="text-[#C0510A] font-bold text-lg">from Rs. 342</p>
            </div>

            {/* Badge line */}
            <p className="text-[9px] uppercase tracking-[0.5em] text-gray-400 font-bold mt-2">
              Made the old-school way since 1992
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT — Photo Card */}
      <div className="flex-1 flex items-center justify-center py-16 lg:py-0 w-full relative">
        {/* Subtle background element */}
        <div className="absolute w-72 h-72 md:w-[32rem] md:h-[32rem] bg-[#8DC63F]/10 rounded-full blur-3xl z-0" />

        <div className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[26rem] lg:h-[26rem] xl:w-[30rem] xl:h-[30rem] rounded-[2rem] overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500 border-8 border-white bg-white">
          <img
            src="/images/ezgif-frame-195.png"
            alt="Just Lemon Iced Tea"
            className="w-full h-full object-cover object-center"
            onError={(e) => { e.target.style.display = 'none'; }}
          />

          {/* Floating badge over image */}
          <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-md rounded-full px-5 py-2 text-[10px] font-bold uppercase tracking-widest text-[#C0510A] shadow-lg">
            Zesty & Crisp 🍋
          </div>
        </div>
      </div>

    </section>
  );
};

export default Featured;
