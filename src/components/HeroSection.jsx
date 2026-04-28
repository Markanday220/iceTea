import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 240;

function padFrame(n) {
  return String(n).padStart(3, '0');
}

export default function HeroSection() {
  const [frameIndex, setFrameIndex] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const loadedCountRef = useRef(0);

  // Preload first batch eagerly, rest lazily
  useEffect(() => {
    const images = [];
    let loaded = 0;

    // Load first 30 frames eagerly
    const eagerCount = 30;

    const onLoad = () => {
      loaded++;
      loadedCountRef.current = loaded;
      const pct = Math.round((loaded / TOTAL_FRAMES) * 100);
      setLoadProgress(pct);
      if (loaded >= eagerCount && !imagesLoaded) {
        setImagesLoaded(true);
      }
    };

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/images/ezgif-frame-${padFrame(i)}.png`;
      img.onload = onLoad;
      img.onerror = onLoad;
      images.push(img);
    }

    imagesRef.current = images;
  }, []);

  // Draw current frame to canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = imagesRef.current[frameIndex];
    if (img && img.complete && img.naturalWidth > 0) {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Cover fit
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = canvas.width / canvas.height;
      let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
      if (imgAspect > canvasAspect) {
        sw = img.naturalHeight * canvasAspect;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = img.naturalWidth / canvasAspect;
        sy = (img.naturalHeight - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    }
  }, [frameIndex, imagesLoaded]);

  // Scroll → frame mapping
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const totalScrollHeight = container.scrollHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolled / (totalScrollHeight * 0.85));
      const index = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(progress * (TOTAL_FRAMES - 1))
      );
      setFrameIndex(index);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      style={{ height: '500vh' }}
      className="relative"
    >
      {/* Sticky canvas area */}
      <div className="canvas-sticky bg-[#f8f3e3]">
        {/* Background decorative blobs */}
        <div
          className="absolute top-10 left-10 w-72 h-72 opacity-30 blur-3xl blob"
          style={{ background: 'radial-gradient(circle, #d4f5e2, #bde0fe)' }}
        />
        <div
          className="absolute bottom-10 right-10 w-64 h-64 opacity-25 blur-3xl blob"
          style={{ background: 'radial-gradient(circle, #fde8c8, #d4f5e2)', borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }}
        />

        {/* Loader overlay */}
        {!imagesLoaded && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#f8f3e3]">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2d6a4f] to-[#4a9e8e] flex items-center justify-center mb-6 animate-pulse-soft">
              <span className="text-3xl">🍵</span>
            </div>
            <p className="text-[#2d6a4f] font-medium mb-4" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Loading frames…
            </p>
            <div className="w-48 h-1.5 bg-[#d4f5e2] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#2d6a4f] to-[#4a9e8e] rounded-full transition-all duration-300"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <p className="text-[#4a9e8e] text-sm mt-2">{loadProgress}%</p>
          </div>
        )}

        {/* Hero text LEFT side */}
        <div className="absolute left-8 md:left-16 top-1/2 -translate-y-1/2 z-10 max-w-xs">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-semibold tracking-wider uppercase"
            style={{
              background: 'linear-gradient(135deg, #d4f5e2, #e8f4fd)',
              color: '#2d6a4f',
              border: '1px solid rgba(74,158,142,0.3)',
              fontFamily: 'DM Sans, sans-serif'
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2d6a4f] animate-pulse-soft inline-block" />
            Cold-Brewed
          </div>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-4"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#1a2e1f' }}
          >
            Tea Like
            <br />
            <em className="not-italic" style={{ color: '#2d6a4f' }}>Nature</em>
            <br />
            Intended
          </h1>
          <p
            className="text-sm md:text-base leading-relaxed mb-6"
            style={{ color: '#3d5a46', fontFamily: 'DM Sans, sans-serif' }}
          >
            Zero preservatives. Real tea leaves.
            <br />
            Pure bliss in every sip.
          </p>
          <a href="#trial" className="btn-primary text-sm">
            Try ₹99 Pack ✦
          </a>
        </div>

        {/* Hero text RIGHT side */}
        <div className="absolute right-8 md:right-16 bottom-1/3 z-10 text-right max-w-[180px]">
          <div className="flex flex-col gap-3">
            {[
              { icon: '🌿', label: 'Real Tea Leaves' },
              { icon: '❄️', label: 'Cold Brewed' },
              { icon: '✨', label: 'Zero Preservatives' },
            ].map((b) => (
              <div
                key={b.label}
                className="flex items-center gap-2 justify-end"
              >
                <span
                  className="text-xs font-medium"
                  style={{ color: '#3d5a46', fontFamily: 'DM Sans, sans-serif' }}
                >
                  {b.label}
                </span>
                <span className="w-7 h-7 rounded-full bg-white/80 backdrop-blur flex items-center justify-center text-base shadow-sm border border-[#d4f5e2]/60">
                  {b.icon}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Canvas - center */}
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ opacity: imagesLoaded ? 1 : 0, transition: 'opacity 0.5s ease' }}
        />

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <p
            className="text-xs font-medium tracking-widest uppercase"
            style={{ color: '#4a9e8e', fontFamily: 'DM Sans, sans-serif' }}
          >
            Scroll to explore
          </p>
          <div className="w-5 h-9 rounded-full border-2 border-[#4a9e8e]/50 flex items-start justify-center p-1">
            <div className="w-1 h-2.5 rounded-full bg-[#2d6a4f] animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
