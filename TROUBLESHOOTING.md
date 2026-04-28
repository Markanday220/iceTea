# Troubleshooting Guide

## ✅ Build Status: SUCCESSFUL

The project builds without errors. If you're experiencing issues, here are common problems and solutions:

## 🔍 Common Issues & Solutions

### 1. Page Not Loading / Blank Screen

**Problem**: Browser shows blank page or nothing loads

**Solutions**:
```bash
# Clear cache and restart
rm -rf node_modules/.vite
npm run dev
```

**Check**:
- Open browser console (F12) and look for errors
- Verify dev server is running on http://localhost:5174
- Check if JavaScript is enabled in browser

### 2. Images Not Showing (Hero Animation)

**Problem**: Hero section shows no animation or broken images

**Solutions**:
- The frames are in `/public/ezgif-761e4283c78fa44d-png-split/`
- If images don't load, a fallback emoji icon (🧋) will display
- Check browser console for 404 errors

**Verify frames exist**:
```bash
ls public/ezgif-761e4283c78fa44d-png-split
```

**Fallback**: If frames are missing, the hero will show a gradient background with an emoji icon

### 3. Styles Not Applying

**Problem**: Page looks unstyled or broken

**Solutions**:
```bash
# Reinstall Tailwind
npm install -D @tailwindcss/postcss autoprefixer

# Clear cache
rm -rf node_modules/.vite
rm -rf dist

# Rebuild
npm run dev
```

**Check**:
- Verify `tailwind.config.js` exists
- Check `postcss.config.js` has correct plugins
- Look for CSS errors in browser console

### 4. Animations Not Working

**Problem**: Hero animation, testimonial scroll, or countdown not working

**Hero Animation**:
- Should cycle through 240 frames at 50ms intervals
- Check browser console for image loading errors
- Verify frames 001-240 exist in public folder

**Testimonial Scroll**:
- Should auto-scroll horizontally
- Uses JavaScript setInterval
- Check if JavaScript is enabled

**Countdown Timer**:
- Should count down from 4:23:00
- Resets when it reaches 0
- Check browser console for errors

### 5. Mobile Responsiveness Issues

**Problem**: Layout broken on mobile devices

**Solutions**:
- Use browser dev tools (F12) → Toggle device toolbar
- Test at breakpoints: 375px, 768px, 1024px, 1440px
- Check if viewport meta tag is present in index.html

**Verify**:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

### 6. Forms Not Submitting

**Problem**: Forms reload page or don't work

**Current Behavior**:
- Forms show alert message (demo mode)
- Page doesn't reload (preventDefault is set)
- No actual data is sent

**To Add Real Functionality**:
Edit `TrialSection.jsx` and `FooterSection.jsx`:
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  // Add your API call here
  console.log(Object.fromEntries(formData));
};
```

### 7. Smooth Scrolling Not Working

**Problem**: Anchor links don't scroll smoothly

**Check**:
- `scroll-behavior: smooth` is set in `index.css`
- Links use `href="#section-id"`
- Sections have matching `id` attributes

**Sections with IDs**:
- `#flavours` - Flavours Section
- `#trial` - Trial Pack Section

### 8. Performance Issues

**Problem**: Page loads slowly or animations are choppy

**Solutions**:

**Optimize Images**:
```bash
# Convert PNG frames to WebP (optional)
# Reduce frame count from 240 to 120 for faster loading
```

**Reduce Animation Speed**:
Edit `HeroSection.jsx`:
```javascript
// Change from 50ms to 100ms
setInterval(() => { ... }, 100);
```

**Lazy Load Sections**:
```javascript
import { lazy, Suspense } from 'react';
const HeavySection = lazy(() => import('./components/HeavySection'));
```

### 9. Build Errors

**Problem**: `npm run build` fails

**Common Errors**:

**PostCSS Error**:
```bash
npm install -D @tailwindcss/postcss
```

**Import Errors**:
- Check all component imports in `App.jsx`
- Verify file names match exactly (case-sensitive)
- Ensure all components export default

**Syntax Errors**:
- Check browser console
- Look for unclosed tags or brackets
- Verify JSX syntax

### 10. Port Already in Use

**Problem**: Port 5173 or 5174 is already in use

**Solutions**:
```bash
# Kill process on port (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or use different port
npm run dev -- --port 3000
```

## 🧪 Testing Checklist

Run through this checklist to verify everything works:

- [ ] Dev server starts without errors
- [ ] Page loads in browser
- [ ] Hero section displays (with animation or fallback)
- [ ] All 11 sections are visible
- [ ] Scroll indicator animates
- [ ] Smooth scrolling works for anchor links
- [ ] Flavour cards display correctly
- [ ] Testimonials auto-scroll
- [ ] Countdown timer counts down
- [ ] Forms show alert on submit
- [ ] Footer displays correctly
- [ ] Mobile responsive (test at 375px width)
- [ ] No console errors
- [ ] Build completes successfully

## 🔧 Debug Mode

Add this to any component to debug:

```javascript
useEffect(() => {
  console.log('Component mounted');
  return () => console.log('Component unmounted');
}, []);
```

## 📊 Performance Check

```bash
# Build and check sizes
npm run build

# Preview production build
npm run preview
```

## 🌐 Browser Compatibility

**Tested On**:
- ✅ Chrome 120+
- ✅ Firefox 120+
- ✅ Edge 120+
- ✅ Safari 17+

**Known Issues**:
- Older browsers may not support backdrop-filter (glassmorphism)
- IE11 not supported (uses modern JavaScript)

## 📱 Mobile Testing

**Test Devices**:
- iPhone SE (375px)
- iPhone 12 Pro (390px)
- iPad (768px)
- Desktop (1440px)

**Use Browser Dev Tools**:
1. Press F12
2. Click device toolbar icon
3. Select device or enter custom dimensions

## 🆘 Still Having Issues?

### Check These Files:

1. **package.json** - Dependencies installed?
2. **tailwind.config.js** - Correct paths?
3. **postcss.config.js** - Correct plugins?
4. **vite.config.js** - Correct configuration?
5. **index.html** - Script tag present?

### Get Detailed Error Info:

```bash
# Run with verbose logging
npm run dev -- --debug

# Check for dependency issues
npm list

# Verify Node version
node --version  # Should be 22.11.0 or higher
```

### Clean Install:

```bash
# Remove everything and start fresh
rm -rf node_modules
rm -rf dist
rm -rf node_modules/.vite
rm package-lock.json

# Reinstall
npm install

# Try again
npm run dev
```

## ✅ Verification Commands

```bash
# Check if server is running
curl http://localhost:5174

# Check build output
ls -la dist/

# Check for syntax errors
npm run lint
```

## 📞 Quick Fixes

**Nothing works?**
```bash
npm install && npm run dev
```

**Styles broken?**
```bash
rm -rf node_modules/.vite && npm run dev
```

**Build fails?**
```bash
npm install -D @tailwindcss/postcss && npm run build
```

## 🎯 Expected Behavior

When everything works correctly:

1. **Dev Server**: Starts on http://localhost:5174
2. **Hero**: Shows animated frames or fallback icon
3. **Sections**: All 11 sections load in order
4. **Animations**: Smooth transitions and effects
5. **Forms**: Show alert on submit
6. **Mobile**: Responsive layout on all screen sizes
7. **Build**: Completes in ~1-2 seconds
8. **Console**: No errors (warnings are okay)

## 🔍 What to Check First

1. **Browser Console** (F12) - Any red errors?
2. **Network Tab** - Are files loading?
3. **Dev Server Terminal** - Any error messages?
4. **File Structure** - All files in correct locations?

---

## 📝 Report Issues

If you're still experiencing problems, provide:

1. **Error message** (from console or terminal)
2. **What you're trying to do**
3. **What's actually happening**
4. **Browser and version**
5. **Node version** (`node --version`)

This will help diagnose the specific issue!
