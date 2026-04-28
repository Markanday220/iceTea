# 🚀 Quick Start Guide

## Get Up and Running in 2 Minutes!

### Step 1: Install Dependencies
```bash
cd Icedrink
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Visit: `http://localhost:5173`

That's it! 🎉

---

## 📝 What You'll See

Your iced tea landing page with:
- ✨ Animated hero section with video frames
- 🧋 5 flavour variants
- 💬 Auto-scrolling testimonials
- ⏱️ Live countdown timer
- 📊 Comparison table
- ❓ Interactive FAQ
- And 5 more sections!

---

## 🎨 Quick Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#YOUR_COLOR',
  secondary: '#YOUR_COLOR',
}
```

### Update Content
Edit files in `src/components/`:
- `HeroSection.jsx` - Hero content
- `FlavoursSection.jsx` - Product flavours
- `TestimonialsSection.jsx` - Customer reviews
- etc.

### Replace Images
Put your images in `public/` folder and reference them:
```jsx
<img src="/your-image.png" alt="Description" />
```

---

## 🏗️ Build for Production

```bash
npm run build
```

Output will be in `/dist` folder - ready to deploy!

---

## 📚 Need More Help?

- **Full Documentation**: See `README.md`
- **Features List**: See `FEATURES.md`
- **Development Guide**: See `DEVELOPMENT.md`
- **Project Summary**: See `PROJECT_SUMMARY.md`

---

## 🎯 Common Commands

| Command | What It Does |
|---------|--------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code quality |

---

## ✨ Pro Tips

1. **Hot Reload**: Changes appear instantly while dev server is running
2. **Mobile View**: Use browser dev tools to test responsive design
3. **Console**: Check browser console for any errors
4. **Build First**: Always run `npm run build` before deploying

---

## 🆘 Troubleshooting

**Server won't start?**
- Run `npm install` again
- Check if port 5173 is available

**Styles not working?**
- Clear cache: Delete `node_modules/.vite`
- Restart dev server

**Build fails?**
- Check for syntax errors
- Ensure all imports are correct

---

## 🎉 You're All Set!

Your iced tea landing page is ready to customize and deploy.

**Happy building! 🧋**
