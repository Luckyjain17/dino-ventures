# DinoVentures Video Player 🦖

A modern, mobile-first video player application built with React, TypeScript, and Framer Motion. Features a seamless user experience similar to YouTube mobile app with smooth playback, gesture-based interactions, and high performance.

![DinoVentures](https://img.shields.io/badge/React-18.3-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue) ![Vite](https://img.shields.io/badge/Vite-5.3-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-cyan)

## ✨ Features

### 🏠 Home Page - Video Feed
- **Scrollable video list** grouped by category
- **Beautiful video cards** with:
  - High-quality thumbnails
  - Video titles
  - Category badges with icons
  - Smooth hover animations
- **Smooth transitions** between list view and player view
- **Responsive grid layout** that adapts to all screen sizes

### 🎬 Full-Page Video Player
- **Auto-play on opening** for seamless viewing
- **YouTube embed integration** with optimal settings
- **Gesture-based controls**:
  - Drag down to minimize
  - Tap to show/hide controls
- **Related videos list**:
  - Swipe up to reveal
  - Filtered by same category
  - Instant video switching with auto-play
- **Smooth animations** at 60fps
- **Auto-hiding controls** for distraction-free viewing

### 📱 Drag-to-Minimize (Picture-in-App)
- **Drag gesture** to minimize video player
- **Beautiful mini-player** with:
  - Live video preview (continues playing)
  - Video title and category
  - Close button
- **Persistent playback** while browsing
- **Tap to restore** full-screen mode
- **Glassmorphism design** with backdrop blur

### 🎨 Design & UX
- **Mobile-first** responsive design
- **Modern gradient themes** with deep slate and indigo colors
- **Smooth animations** using Framer Motion
- **Touch-optimized** interactions
- **No generic AI aesthetics** - unique, professional design
- **Performance optimized** for 60fps animations

## 🚀 Tech Stack

- **React 18.3** - UI framework
- **TypeScript 5.5** - Type safety
- **Vite 5.3** - Build tool
- **Framer Motion 11** - Animations
- **Tailwind CSS 3.4** - Styling
- **YouTube Embed API** - Video playback

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd dino-ventures

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Build the project
npm run build

# Deploy the dist folder to Netlify
```

### Other Platforms
The app can be deployed to any static hosting service:
- Cloudflare Pages
- GitHub Pages
- Firebase Hosting
- AWS S3 + CloudFront

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Project Structure

```
dino-ventures/
├── src/
│   ├── components/
│   │   ├── HomePage.tsx       # Home page with video feed
│   │   ├── VideoCard.tsx      # Individual video card
│   │   ├── VideoPlayer.tsx    # Full-screen video player
│   │   └── MiniPlayer.tsx     # Minimized player
│   ├── data/
│   │   └── videos.ts          # Video dataset
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   ├── utils/
│   │   └── helpers.ts         # Utility functions
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # Entry point
│   └── index.css              # Global styles
├── public/                    # Static assets
├── index.html                 # HTML template
├── package.json               # Dependencies
├── vite.config.ts            # Vite configuration
├── tailwind.config.js        # Tailwind configuration
└── tsconfig.json             # TypeScript configuration
```

## 🎮 Usage

1. **Browse Videos**: Scroll through categorized video feed on home page
2. **Play Video**: Click any video card to open full-screen player
3. **View Related**: Tap "Related" button or swipe up to see more videos
4. **Minimize**: Drag player down to create mini-player
5. **Navigate**: Browse home page while video continues playing
6. **Restore**: Tap mini-player to return to full-screen

## 🔧 Configuration

### Adding Videos
Edit `src/data/videos.ts` to add more videos or categories:

```typescript
{
  category: {
    slug: "category-slug",
    name: "Category Name",
    iconUrl: "icon-url"
  },
  contents: [
    {
      title: "Video Title",
      mediaUrl: "https://youtube.com/embed/VIDEO_ID",
      mediaType: "YOUTUBE",
      thumbnailUrl: "thumbnail-url",
      slug: "video-slug"
    }
  ]
}
```

### Customizing Styles
- Colors: Edit `tailwind.config.js`
- Animations: Modify `src/index.css`
- Component styles: Update individual component files

## 📊 Performance

- **60fps animations** using Framer Motion
- **Lazy loading** for images
- **Optimized bundle size** with Vite
- **CSS-based animations** where possible
- **Touch-optimized** interactions

## 🐛 Known Issues

- YouTube iframe controls cannot be fully customized due to API limitations
- Some animations may vary on older devices

## 🔮 Future Enhancements

- [ ] Auto-play next video with countdown
- [ ] Browser Picture-in-Picture API support
- [ ] Virtual scrolling for large datasets
- [ ] Video quality selection
- [ ] Playlist management
- [ ] Video search functionality
- [ ] User preferences/settings
- [ ] Watch history

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 👨‍💻 Development

Built with attention to:
- Clean, maintainable code
- Type safety with TypeScript
- Component reusability
- Performance optimization
- Mobile-first design
- Accessibility

## 🙏 Acknowledgments

- Design inspired by modern video platforms
- Icons from category data
- Animations powered by Framer Motion
- UI components styled with Tailwind CSS

---

Made with ❤️ for DinoVentures Frontend Assignment
