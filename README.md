# Just Iced Tea - Premium Cold-Brewed Refreshment

A modern, responsive landing page for an iced tea brand, inspired by premium beverage websites. Built with React and Tailwind CSS.

## Features

- 🎨 **11 Sections**: Complete landing page with hero, problem, solution, flavours, heritage, comparison, testimonials, trial pack, how it works, ingredients, and FAQ sections
- 📱 **Fully Responsive**: Mobile-first design that looks great on all devices
- 🎬 **Animated Hero**: Frame-by-frame animation using video frames in the hero section
- ⚡ **Fast Performance**: Built with Vite for lightning-fast development and optimized production builds
- 🎯 **Modern UI**: Clean, professional design with smooth animations and transitions
- 🧋 **Product Showcase**: Beautiful flavour cards with gradient backgrounds
- 💬 **Auto-scrolling Testimonials**: Infinite scroll testimonial section
- ⏱️ **Countdown Timer**: Dynamic countdown in the trial section
- 📊 **Comparison Table**: Feature comparison with competitors
- ❓ **Interactive FAQ**: Accordion-style FAQ section

## Tech Stack

- **React 19.2.5** - UI library
- **Vite 5.4.21** - Build tool
- **Tailwind CSS 4.x** - Utility-first CSS framework
- **PostCSS** - CSS processing

## Getting Started

### Prerequisites

- Node.js (v22.11.0 or higher)
- npm (v10.9.0 or higher)

### Installation

1. Navigate to the project directory:
```bash
cd Icedrink
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
Icedrink/
├── public/
│   ├── ezgif-761e4283c78fa44d-png-split/  # Video frames for hero animation
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── HeroSection.jsx              # Section 1: Hero with animation
│   │   ├── ProblemSection.jsx           # Section 2: Problem statement
│   │   ├── SolutionSection.jsx          # Section 3: Solution features
│   │   ├── FlavoursSection.jsx          # Section 4: Product flavours
│   │   ├── HeritageSection.jsx          # Section 5: Brand story
│   │   ├── ComparisonSection.jsx        # Section 6: Comparison table
│   │   ├── TestimonialsSection.jsx      # Section 7: Customer reviews
│   │   ├── TrialSection.jsx             # Section 8: Trial pack CTA
│   │   ├── HowItWorksSection.jsx        # Section 9: Process steps
│   │   ├── IngredientsSection.jsx       # Section 10: Ingredients info
│   │   ├── FAQSection.jsx               # Section 11: FAQ accordion
│   │   └── FooterSection.jsx            # Footer with newsletter
│   ├── App.jsx                          # Main app component
│   ├── App.css                          # Additional styles
│   ├── index.css                        # Tailwind imports & global styles
│   └── main.jsx                         # App entry point
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Sections Overview

1. **Hero Section**: Eye-catching hero with animated video frames and CTA buttons
2. **Problem Section**: Highlights pain points with the current market
3. **Solution Section**: Showcases product benefits and features
4. **Flavours Section**: Product catalog with 5 different flavour variants
5. **Heritage Section**: Brand story and company statistics
6. **Comparison Section**: Feature comparison table with competitors
7. **Testimonials Section**: Auto-scrolling customer reviews
8. **Trial Section**: Special offer with countdown timer and lead capture form
9. **How It Works**: 3-step process explanation
10. **Ingredients Section**: Transparency about ingredients and nutrition
11. **FAQ Section**: Common questions with accordion interface

## Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: '#2D5F3F',    // Main brand color
  secondary: '#8BC34A',  // Accent color
  accent: '#FFA726',     // Highlight color
}
```

### Content

Each section component is self-contained. Edit the respective component file in `src/components/` to update content.

### Video Frames

The hero section uses frame-by-frame animation. Frames are located in `public/ezgif-761e4283c78fa44d-png-split/`. To use different frames:

1. Replace the frames in the folder
2. Update the `totalFrames` variable in `HeroSection.jsx`

## Performance

- Optimized images and assets
- Code splitting with Vite
- Lazy loading where applicable
- Minimal bundle size with tree-shaking

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for demonstration purposes.

## Credits

Design inspired by premium beverage landing pages with a focus on modern aesthetics and user experience.
