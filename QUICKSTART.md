# Quick Start Guide 🚀

Get DinoVentures Video Player running in under 5 minutes!

## Prerequisites

- Node.js 18+ installed ([Download here](https://nodejs.org/))
- npm (comes with Node.js) or yarn
- A code editor (VS Code recommended)
- A terminal/command prompt

## Step 1: Get the Code

```bash
# Navigate to your projects folder
cd ~/projects

# Clone or extract the project
# If you have the zip file, extract it and navigate to it:
cd dino-ventures
```

## Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- React & React DOM
- TypeScript
- Vite
- Framer Motion
- Tailwind CSS
- And more...

⏱️ Takes about 1-2 minutes depending on your internet speed.

## Step 3: Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## Step 4: Open in Browser

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see the DinoVentures home page with video categories! 🎉

## What to Try

1. **Browse Videos**: Scroll through the video feed
2. **Play a Video**: Click any video card
3. **Use Controls**: The player controls auto-hide after 3 seconds
4. **View Related**: Tap the "Related" button to see more videos
5. **Minimize**: Drag the player down to create a mini-player
6. **Navigate**: Browse the home page while video continues playing
7. **Restore**: Tap the mini-player to go full-screen again

## Next Steps

### For Development

- Edit components in `src/components/`
- Modify styles in `src/index.css`
- Add videos in `src/data/videos.ts`
- Hot reload is enabled - changes appear instantly!

### For Production

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Deploy to the Web

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

**Quick deploy to Vercel:**
```bash
npm install -g vercel
vercel
```

## Troubleshooting

### Port 3000 already in use?
```bash
# Option 1: Kill the process using port 3000
# On Mac/Linux:
lsof -ti:3000 | xargs kill

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Option 2: Use a different port
npm run dev -- --port 3001
```

### Dependencies not installing?
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Build errors?
```bash
# Make sure you're using Node.js 18+
node --version

# Update npm
npm install -g npm@latest
```

### Videos not loading?
- Check your internet connection
- YouTube embeds require network access
- Check browser console for errors (F12)

## Project Structure Quick Reference

```
dino-ventures/
├── src/
│   ├── components/       # React components
│   ├── data/            # Video dataset
│   ├── types/           # TypeScript definitions
│   ├── utils/           # Helper functions
│   └── App.tsx          # Main app
├── public/              # Static files
└── package.json         # Dependencies
```

## Common Tasks

**Add a new video:**
1. Open `src/data/videos.ts`
2. Add to appropriate category's `contents` array
3. Save - changes appear automatically

**Change colors:**
1. Open `tailwind.config.js`
2. Modify the `colors` in theme
3. Save to see changes

**Modify animations:**
1. Open `src/index.css`
2. Edit keyframes and durations
3. Or modify Framer Motion props in components

## Development Tips

- Use React DevTools browser extension
- Keep browser console open (F12) to catch errors
- Use TypeScript - it catches bugs before they happen
- Test on mobile using browser dev tools (F12 → Toggle device toolbar)

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

## Need Help?

- Check [README.md](./README.md) for full documentation
- See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment help
- Open an issue on GitHub
- Check browser console for error messages

---

**Happy coding! 🎬**

Made with ❤️ for the DinoVentures assignment
