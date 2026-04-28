# Development Guide

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Development Server

The development server will start at `http://localhost:5173` with hot module replacement (HMR) enabled. Any changes you make to the code will be reflected immediately in the browser.

## Project Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## File Structure Explained

### `/public`
Static assets that are served as-is:
- `ezgif-761e4283c78fa44d-png-split/` - 240 PNG frames for hero animation
- `favicon.svg` - Browser tab icon
- `icons.svg` - SVG sprite sheet (if needed)

### `/src`
Source code for the application:

#### `/src/components`
React components for each section:
- Each component is self-contained
- Imports are at the top
- Export default at the bottom
- Tailwind classes for styling

#### `/src/App.jsx`
Main application component that:
- Imports all section components
- Arranges them in order
- Provides the overall structure

#### `/src/main.jsx`
Application entry point:
- Imports React and ReactDOM
- Renders the App component
- Mounts to `#root` div

#### `/src/index.css`
Global styles:
- Tailwind directives
- Google Fonts import
- Global CSS resets
- Custom utility classes

## Styling Guide

### Tailwind CSS

This project uses Tailwind CSS for styling. All styles are applied using utility classes directly in JSX.

**Common Patterns:**

```jsx
// Responsive design
<div className="text-4xl md:text-6xl">

// Hover effects
<button className="hover:bg-primary hover:scale-105">

// Gradients
<div className="bg-gradient-to-r from-primary to-emerald-600">

// Spacing
<div className="py-20 md:py-32 px-4">

// Flexbox
<div className="flex items-center justify-between gap-4">

// Grid
<div className="grid md:grid-cols-3 gap-8">
```

### Color System

Defined in `tailwind.config.js`:

```javascript
colors: {
  primary: '#2D5F3F',    // Deep green - main brand color
  secondary: '#8BC34A',  // Light green - accent color
  accent: '#FFA726',     // Orange - highlights
}
```

Usage:
- `text-primary` - Primary text color
- `bg-primary` - Primary background
- `border-primary` - Primary border
- `hover:bg-primary` - Primary on hover

### Responsive Breakpoints

Tailwind's default breakpoints:
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up
- `2xl:` - 1536px and up

## Component Development

### Creating a New Section

1. Create a new file in `/src/components/`:
```jsx
// NewSection.jsx
const NewSection = () => {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Your content here */}
      </div>
    </section>
  );
};

export default NewSection;
```

2. Import and add to `App.jsx`:
```jsx
import NewSection from './components/NewSection';

function App() {
  return (
    <div>
      {/* Other sections */}
      <NewSection />
    </div>
  );
}
```

### State Management

For simple state, use React hooks:

```jsx
import { useState, useEffect } from 'react';

const MyComponent = () => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    // Side effects here
  }, []);
  
  return <div>{count}</div>;
};
```

### Animation Patterns

**Frame Animation (Hero Section):**
```jsx
const [currentFrame, setCurrentFrame] = useState(1);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentFrame(prev => prev >= 240 ? 1 : prev + 1);
  }, 50);
  return () => clearInterval(interval);
}, []);
```

**Auto-scroll (Testimonials):**
```jsx
useEffect(() => {
  const scroll = () => {
    scrollAmount += 0.5;
    scrollContainer.scrollLeft = scrollAmount;
  };
  const intervalId = setInterval(scroll, 20);
  return () => clearInterval(intervalId);
}, []);
```

**Countdown Timer (Trial Section):**
```jsx
const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 23, seconds: 0 });

useEffect(() => {
  const timer = setInterval(() => {
    setTimeLeft(prev => {
      // Timer logic
    });
  }, 1000);
  return () => clearInterval(timer);
}, []);
```

## Customization Guide

### Changing Colors

Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#YOUR_COLOR',
      secondary: '#YOUR_COLOR',
      accent: '#YOUR_COLOR',
    },
  },
}
```

### Changing Fonts

1. Update Google Fonts import in `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap');
```

2. Update font family in `tailwind.config.js`:
```javascript
fontFamily: {
  sans: ['YourFont', 'system-ui', 'sans-serif'],
}
```

### Updating Content

Each section component contains its content as JavaScript objects or JSX. Simply edit the component file:

```jsx
// Example: FlavoursSection.jsx
const flavours = [
  {
    name: "Your Flavour",
    description: "Your description",
    // ... other properties
  },
  // Add more flavours
];
```

### Adding Images

1. Place images in `/public` folder
2. Reference them in components:
```jsx
<img src="/your-image.png" alt="Description" />
```

### Modifying Animation Speed

**Hero Animation:**
```jsx
// In HeroSection.jsx
setInterval(() => {
  // Change 50 to adjust speed (milliseconds)
}, 50);
```

**Testimonial Scroll:**
```jsx
// In TestimonialsSection.jsx
scrollAmount += 0.5; // Change 0.5 to adjust speed
```

## Building for Production

### Build Process

```bash
npm run build
```

This will:
1. Compile and optimize all code
2. Minify CSS and JavaScript
3. Generate production-ready files in `/dist`
4. Create source maps for debugging

### Build Output

```
dist/
├── index.html           # Main HTML file
├── assets/
│   ├── index-[hash].css # Minified CSS
│   └── index-[hash].js  # Minified JavaScript
```

### Deployment

The `/dist` folder can be deployed to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag and drop `/dist` folder
- **GitHub Pages**: Push `/dist` to gh-pages branch
- **Any static host**: Upload `/dist` contents

## Performance Optimization

### Current Optimizations

1. **Code Splitting**: Vite automatically splits code
2. **Tree Shaking**: Unused code is removed
3. **Minification**: CSS and JS are minified
4. **Asset Optimization**: Images and fonts are optimized

### Further Optimizations

1. **Image Optimization**:
   - Convert PNGs to WebP
   - Use responsive images
   - Lazy load images

2. **Font Optimization**:
   - Use font-display: swap
   - Subset fonts to needed characters
   - Self-host fonts

3. **Code Optimization**:
   - Lazy load components
   - Use React.memo for expensive components
   - Debounce scroll events

## Troubleshooting

### Common Issues

**Issue: Styles not applying**
- Solution: Check Tailwind config paths
- Ensure PostCSS is configured correctly
- Clear cache: `rm -rf node_modules/.vite`

**Issue: Build fails**
- Solution: Check for syntax errors
- Ensure all imports are correct
- Run `npm install` to fix dependencies

**Issue: Animation not smooth**
- Solution: Reduce frame count or increase interval
- Check browser performance
- Optimize image sizes

**Issue: Mobile layout broken**
- Solution: Test responsive classes
- Check viewport meta tag
- Use browser dev tools mobile view

## Best Practices

### Code Style

1. **Component Structure**:
   - Imports at top
   - Component definition
   - Export at bottom

2. **Naming Conventions**:
   - PascalCase for components
   - camelCase for variables
   - UPPER_CASE for constants

3. **File Organization**:
   - One component per file
   - Related components in same folder
   - Shared utilities in separate files

### Performance

1. **Avoid Inline Functions**: Define functions outside JSX
2. **Use Keys**: Always provide keys in lists
3. **Memoization**: Use React.memo for expensive renders
4. **Lazy Loading**: Load components on demand

### Accessibility

1. **Semantic HTML**: Use proper HTML elements
2. **Alt Text**: Provide for all images
3. **Keyboard Navigation**: Ensure all interactive elements are accessible
4. **Color Contrast**: Maintain WCAG AA standards

## Testing

### Manual Testing Checklist

- [ ] All sections render correctly
- [ ] Responsive design works on mobile, tablet, desktop
- [ ] Animations run smoothly
- [ ] Forms validate input
- [ ] Links navigate correctly
- [ ] Images load properly
- [ ] No console errors

### Browser Testing

Test in:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [MDN Web Docs](https://developer.mozilla.org)

## Support

For issues or questions:
1. Check this documentation
2. Review component code
3. Check browser console for errors
4. Refer to official documentation
