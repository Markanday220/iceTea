# Quick Start Guide - Just Iced Tea Website

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
cd Icedrink
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

## 📁 What's Inside

This is a complete iced tea landing page with:

✅ **12 Sections** - From hero to footer, fully designed
✅ **240 Animation Frames** - Smooth product animation
✅ **5 Product Flavors** - Each with unique descriptions
✅ **Responsive Design** - Works on all devices
✅ **Modern UI** - Built with React + Tailwind CSS

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js` or update the gradient classes in components:
- `from-emerald-600 to-teal-600` (Primary gradient)
- `bg-emerald-500` (Solid colors)

### Update Content
Each section is a separate component in `src/components/`:
- `HeroSection.jsx` - Main banner
- `FlavoursSection.jsx` - Product flavors
- `TestimonialsSection.jsx` - Customer reviews
- etc.

### Add/Remove Flavors
Edit the `flavours` array in `src/components/FlavoursSection.jsx`

### Change Images
Replace frame images in `public/images/` folder or update image paths in components

## 🔧 Common Tasks

### Update Trial Price
Edit `src/components/TrialSection.jsx` - Look for `₹79`

### Change Contact Info
Edit `src/components/FooterSection.jsx`

### Modify FAQ Questions
Edit `src/components/FAQSection.jsx` - Update the `faqs` array

### Update Testimonials
Edit `src/components/TestimonialsSection.jsx` - Update the `testimonials` array

## 📱 Testing

### Desktop
Open in browser at `http://localhost:5173`

### Mobile
1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Open `http://YOUR_IP:5173` on mobile device

## 🌐 Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify
```bash
# Build first
npm run build

# Drag and drop the 'dist' folder to Netlify
```

## 🎯 Key Features

- ✨ Animated hero with 240 frames
- 🍃 5 unique iced tea flavors
- 📊 Comparison table
- 💬 Auto-scrolling testimonials
- ⏱️ Countdown timer for offers
- 📱 Fully responsive
- 🎨 Modern gradient design

## 🐛 Troubleshooting

### Images not loading?
- Check that images exist in `public/images/`
- Verify image paths start with `/images/`

### Build fails?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Styles not applying?
- Ensure Tailwind CSS is properly configured
- Check `tailwind.config.js` and `postcss.config.js`

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)

## 💡 Tips

1. **Animation Speed**: Adjust frame interval in `HeroSection.jsx` (currently 50ms)
2. **Scroll Speed**: Modify animation duration in `TestimonialsSection.jsx` (currently 30s)
3. **Colors**: Use emerald/teal theme for consistency
4. **Images**: Use high-quality images for best results

---

Need help? Contact: help@drinkjust.in
