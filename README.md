# Memory Match Game made with AI 🎮

A beautiful, playful memory card matching game built with React and Tailwind CSS. Features smooth animations, local score tracking, and a distinctive retro-modern design.

## 🎯 Features

- **16 Cards** - 8 pairs of colorful emoji cards to match
- **Move Counter** - Track how many moves you take
- **Timer** - See how fast you can complete the game
- **Best Score Tracking** - Your best score is saved locally
- **Smooth Animations** - 3D card flip effects and win celebrations
- **Responsive Design** - Works perfectly on mobile and desktop
- **No Backend Required** - Pure frontend, perfect for Vercel

## 🚀 Deploy to Vercel

### Option 1: Quick Deploy (Recommended)

1. Create a new React app:
```bash
npx create-react-app memory-game
cd memory-game
```

2. Replace `src/App.js` with the contents of `memory-game.jsx`

3. Install Tailwind CSS:
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

4. Configure `tailwind.config.js`:
```js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

5. Replace `src/index.css` with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

6. Install lucide-react:
```bash
npm install lucide-react
```

7. Deploy to Vercel:
```bash
npm install -g vercel
vercel
```

Follow the prompts and your game will be live!

### Option 2: Import to Vercel from Git

1. Create a new repository on GitHub
2. Push your React app with the game code
3. Go to [Vercel](https://vercel.com)
4. Click "Import Project"
5. Select your repository
6. Vercel will auto-detect it's a React app and deploy it

## 🎨 Customization

- **Change Colors**: Modify the gradient classes (from-orange-500, to-pink-500, etc.)
- **Change Emojis**: Edit the `emojis` array at the top of the component
- **Adjust Grid Size**: Change `grid-cols-4` to make it easier (3x3) or harder (5x5)
- **Add More Pairs**: Add more emojis to the array and adjust the grid accordingly

## 🛠️ Tech Stack

- **React** - UI framework
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Google Fonts** - Fredoka & Nunito fonts
- **LocalStorage** - Best score persistence

## 🎮 How to Play

1. Click any card to flip it over
2. Click a second card to find its match
3. If the cards match, they stay face up
4. If they don't match, they flip back over
5. Try to match all pairs in the fewest moves and fastest time!

## 📱 Browser Support

Works on all modern browsers including:
- Chrome
- Firefox
- Safari
- Edge

---

Made with ❤️ - Ready to deploy on Vercel!
