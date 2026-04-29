import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Flavors from './components/Flavors';
import Description from './components/Description';

import Products from './components/Products';
import Featured from './components/Featured';
import Footer from './components/Footer';




function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-tea-cream selection:bg-tea-green selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Featured />
        <Flavors />
        <Description />

      </main>
      <Footer />

    </div>
  );
}

export default App;
