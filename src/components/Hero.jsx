import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    const frameCount = 240;
    const currentFrame = (index) => (
      `/images/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.png`
    );

    const images = [];
    const airpods = {
      frame: 0
    };

    // Preload images
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }

    const render = () => {
      const img = images[airpods.frame];
      if (!img) return;

      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;
      
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // Initial setup
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    gsap.to(airpods, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=500%", // Slightly longer for more precision
        scrub: 1.5, // Smoother inertia
        pin: true,
      },
      onUpdate: render
    });

    // Fade out text overlay as we scroll
    gsap.to(".hero-text", {
      opacity: 0,
      y: -100,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom center",
        scrub: true
      }
    });

    images[0].onload = render;

    const handleResize = () => {
      render();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen w-full bg-[#FDFCF7] overflow-hidden">
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0" />
      
      {/* Hero Text Overlay */}
      <div className="hero-text absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 px-6">
        <h1 className="text-6xl md:text-[10rem] font-black text-tea-green/5 uppercase tracking-tighter leading-none text-center">
          JUST<br/>ICED TEA
        </h1>
        <div className="mt-4 md:mt-8 text-center max-w-xl">
          <p className="text-lg md:text-xl font-light text-tea-dark/60 tracking-[0.2em] uppercase">
            Cold. Refreshing. Pure.
          </p>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20 pointer-events-none">
        <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-tea-green/40">Scroll to Chill</span>
        <div className="w-[1px] h-16 bg-tea-green/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-tea-green origin-top animate-scroll-indicator"></div>
        </div>
      </div>

      {/* Floating Elements */}

      <div className="absolute bottom-1/4 right-10 md:right-24 hidden lg:block z-10 text-right">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold uppercase tracking-widest text-tea-accent">Benefits</span>
          <span className="text-sm font-medium text-tea-dark/60">Zero Sugar. Zero Guilt.</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
