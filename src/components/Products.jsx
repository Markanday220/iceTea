import React from 'react';

const products = [
  {
    name: "JUST PEACH ICED TEA",
    price: "from Rs. 342.00",
    bg: "bg-[#FDDBB4]",
    img: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=600&auto=format&fit=crop&q=80",
    accent: "#E8602C"
  },
  {
    name: "JUST LEMON ICED TEA",
    price: "from Rs. 342.00",
    bg: "bg-[#F7E43A]",
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=80",
    accent: "#4CAF50"
  },
  {
    name: "JUST GREEN ICED TEA",
    price: "from Rs. 342.00",
    bg: "bg-[#C8E6C9]",
    img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=600&auto=format&fit=crop&q=80",
    accent: "#4A6741"
  },
  {
    name: "JUST HIBISCUS ICED TEA",
    price: "from Rs. 342.00",
    bg: "bg-[#F8C8C8]",
    img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80",
    accent: "#C0392B"
  }
];

const Products = () => {
  return (
    <section id="products" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-tea-accent font-bold uppercase tracking-[0.3em] text-xs">Our Range</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-tea-dark">
            Pick Your Chill
          </h2>
          <p className="text-tea-dark/50 max-w-md mx-auto text-lg">
            All natural. Zero sugar. Ice cold and ready to go.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <div key={i} className="group flex flex-col">
              {/* Image Card */}
              <div className={`${product.bg} rounded-2xl overflow-hidden relative aspect-square mb-0 flex items-center justify-center`}>
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-3/5 h-3/5 object-contain group-hover:scale-110 transition-transform duration-700 drop-shadow-xl"
                />
              </div>

              {/* View Options Button */}
              <button className="w-full bg-tea-dark text-white py-4 text-[11px] font-black uppercase tracking-[0.25em] hover:bg-tea-green transition-colors duration-300">
                View Options
              </button>

              {/* Product Info */}
              <div className="pt-4 text-center space-y-1">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-tea-dark">
                  {product.name}
                </h3>
                <p className="text-sm text-tea-dark/50 font-medium">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
