import React from 'react';
import { ArrowRight } from 'lucide-react';

const flavors = [
  {
    name: "Classic Green",
    desc: "Crisp & Clean",
    price: "₹99",
    color: "bg-[#E8F3E6]",
    tag: "Bestseller",
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&auto=format&fit=crop&q=80"
  },
  {
    name: "Peach Oolong",
    desc: "Sweet & Floral",
    price: "₹119",
    color: "bg-[#FFF4E6]",
    tag: "Fan Favourite",
    img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500&auto=format&fit=crop&q=80"
  },
  {
    name: "Lemon Ginger",
    desc: "Zesty & Bold",
    price: "₹109",
    color: "bg-[#F7F3E6]",
    tag: "New",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=80"
  },
  {
    name: "Hibiscus Rose",
    desc: "Tangy & Fragrant",
    price: "₹129",
    color: "bg-[#F3E6E6]",
    tag: "Limited",
    img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80"
  }
];

const Flavors = () => {
  return (
    <section id="flavors" className="section-padding bg-tea-dark text-tea-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="space-y-4">
            <span className="text-tea-accent font-bold uppercase tracking-[0.3em] text-xs">The Collection</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Iced Tea Blends</h2>
          </div>
          <button className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-tea-accent transition-colors">
            View All Flavours <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {flavors.map((f, i) => (
            <div key={i} className="group cursor-pointer">
              <div className={`aspect-[4/5] rounded-[2rem] overflow-hidden mb-6 ${f.color} relative`}>
                <div className="absolute top-4 left-4 z-20 bg-tea-dark/80 text-white text-[9px] uppercase tracking-widest font-bold px-3 py-1 rounded-full">
                  {f.tag}
                </div>
                <img 
                  src={f.img} 
                  alt={f.name} 
                  className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-tea-dark px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    Try This
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{f.name}</h3>
                  <p className="text-xs opacity-50 uppercase tracking-[0.2em] font-bold">{f.desc}</p>
                </div>
                <div className="text-lg font-bold text-tea-accent">{f.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Flavors;
