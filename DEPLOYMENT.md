# Deployment Guide

This guide provides step-by-step instructions for deploying the DinoVentures Video Player to various platforms.

## Quick Deploy Options

### Option 1: Vercel (Recommended - Easiest)

#### Method A: Using Vercel CLI
```bash
# Install Vercel CLI globally
npm install -g vercel

# Navigate to project directory
cd dino-ventures

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - What's your project's name? dino-ventures
# - In which directory is your code located? ./
# - Want to override settings? No

# For production deployment
vercel --prod
```

#### Method B: Using Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in
3. Click "Add New Project"
4. Import your Git repository
5. Vercel will auto-detect Vite settings
6. Click "Deploy"
7. Your app will be live in ~1 minute!

---

### Option 2: Netlify

#### Method A: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy

# For production
netlify deploy --prod
```

#### Method B: Netlify Drop
1. Build the project: `npm run build`
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag and drop the `dist` folder
4. Your app is live!

#### Method C: Netlify Dashboard
1. Push code to GitHub/GitLab/Bitbucket
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your Git repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

---

### Option 3: GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Update vite.config.ts - add base:
export default defineConfig({
  base: '/dino-ventures/',  // your repo name
  plugins: [react()],
})

# Deploy
npm run deploy
```

Visit: `https://yourusername.github.io/dino-ventures/`

---

### Option 4: Cloudflare Pages

#### Method A: Cloudflare Dashboard
1. Push code to GitHub
2. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
3. Create a new project
4. Connect Git repository
5. Build settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`
6. Deploy

#### Method B: Wrangler CLI
```bash
# Install Wrangler
npm install -g wrangler

# Build
npm run build

# Deploy
wrangler pages publish dist
```

---

### Option 5: Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting
# Select: dist directory
# Configure as single-page app: Yes
# Set up automatic builds: No

# Build
npm run build

# Deploy
firebase deploy
```

---

### Option 6: Railway

1. Go to [railway.app](https://railway.app)
2. Sign up / log in
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway auto-detects and deploys
6. App will be live with a URL

---

### Option 7: Render

1. Go to [render.com](https://render.com)
2. Sign up / log in
3. Click "New" → "Static Site"
4. Connect your repository
5. Settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Create static site

---

## Post-Deployment Checklist

- [ ] Test all video playback
- [ ] Verify mobile responsiveness
- [ ] Check mini-player functionality
- [ ] Test drag-to-minimize gesture
- [ ] Verify related videos list
- [ ] Test on different browsers
- [ ] Check load times
- [ ] Verify all animations work

## Custom Domain Setup

### Vercel
1. Go to project settings → Domains
2. Add your domain
3. Update DNS records as shown

### Netlify
1. Go to Site settings → Domain management
2. Add custom domain
3. Follow DNS instructions

### Cloudflare Pages
1. Go to Custom domains
2. Add domain
3. Update nameservers if needed

## Environment Variables

If you add any environment variables in the future:

### Vercel
```bash
vercel env add VARIABLE_NAME
```

### Netlify
1. Site settings → Build & deploy → Environment
2. Add variable

### In Code
```typescript
const apiKey = import.meta.env.VITE_API_KEY;
```

## Troubleshooting

### Build Fails
- Check Node.js version (should be 18+)
- Clear cache: `npm ci`
- Delete `node_modules` and reinstall

### 404 on Refresh
- Ensure SPA redirect is configured
- Check vercel.json or netlify.toml settings

### Videos Not Playing
- Check CORS settings
- Verify YouTube embed URLs
- Check browser console for errors

### Performance Issues
- Run `npm run build` to create optimized production build
- Enable CDN caching on your platform
- Consider lazy loading improvements

## Monitoring

After deployment, monitor:
- Page load times
- Error rates
- User engagement
- Mobile performance

Most platforms provide built-in analytics.

## Updating the Deployment

```bash
# Make your changes
git add .
git commit -m "Update description"
git push

# Vercel, Netlify, Cloudflare will auto-deploy
# For manual deployments, re-run the deploy command
```

---

**Ready to deploy?** Start with Vercel for the easiest experience!

Need help? Check the platform-specific documentation or create an issue in the repository.
