import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import FlavoursSection from './components/FlavoursSection';
import HeritageSection from './components/HeritageSection';
import IngredientsSection from './components/IngredientsSection';
import ComparisonSection from './components/ComparisonSection';
import HowItWorksSection from './components/HowItWorksSection';
import TestimonialsSection from './components/TestimonialsSection';
import TrialSection from './components/TrialSection';
import FAQSection from './components/FAQSection';
import FooterSection from './components/FooterSection';
import './App.css';

function App() {
  return (
    <div className="min-h-screen" style={{ background: '#fefdf8' }}>
      {/* Sticky navigation */}
      <Navbar />

      {/* 1 — Hero: Scroll-driven frame animation */}
      <HeroSection />

      {/* 2 — Problem: What's wrong with bottled tea */}
      <ProblemSection />

      {/* 3 — Solution: The Just Tea difference + stats */}
      <SolutionSection />

      {/* 4 — Flavours: Interactive 6-flavour selector */}
      <FlavoursSection />

      {/* 5 — Heritage: Brand story + timeline */}
      <HeritageSection />

      {/* 6 — Ingredients: What's inside */}
      <IngredientsSection />

      {/* 7 — Comparison: vs bottled vs powder */}
      <ComparisonSection />

      {/* 8 — How It Works: 4-step process + marquee */}
      <HowItWorksSection />

      {/* 9 — Testimonials: Auto-rotating reviews */}
      <TestimonialsSection />

      {/* 10 — Trial CTA: Pack selector + order */}
      <TrialSection />

      {/* 11 — FAQ: Accordion */}
      <FAQSection />

      {/* Footer */}
      <FooterSection />
    </div>
  );
}

export default App;
