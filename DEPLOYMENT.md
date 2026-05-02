# Deployment & Versioning Guide

## Creating a Version Release

### Option A: Using GitHub Releases (Recommended)

1. **Tag your version locally:**
   ```bash
   git tag -a v1.0.0 -m "Initial release: AI Automation Landing Page"
   git push origin v1.0.0
   ```

2. **Create a GitHub Release:**
   - Go to: https://github.com/Mariia17123/ai-automation-landing-page/releases
   - Click "Create a new release"
   - Select tag: v1.0.0
   - Title: "v1.0.0 - AI Automation Landing Page"
   - Description: List features and improvements
   - Click "Publish release"

### Option B: Semantic Versioning

Follow semantic versioning (MAJOR.MINOR.PATCH):
- **MAJOR** (1.x.x): Breaking changes
- **MINOR** (x.1.x): New features, backwards compatible
- **PATCH** (x.x.1): Bug fixes

Example versions:
- v1.0.0 - Initial release
- v1.1.0 - Added new survey question
- v1.1.1 - Fixed form validation bug

## Deployment Options

### Option 1: Static Hosting (Recommended for Landing Pages)

**Vercel (Free, Easiest):**
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Configure:
   - Build Command: `pnpm build`
   - Output Directory: `dist`
4. Deploy - Gets automatic HTTPS + custom domain support

**Netlify:**
1. Go to [netlify.com](https://netlify.com)
2. Connect GitHub repo
3. Build settings:
   - Build command: `pnpm build`
   - Publish directory: `dist`

**GitHub Pages:**
```bash
# Add to package.json scripts:
"deploy": "vite build && gh-pages -d dist"

# Install gh-pages
pnpm add -D gh-pages

# Deploy
pnpm run deploy
```

### Option 2: Integration with Existing Website

See INTEGRATION.md for detailed instructions on adding this as a service page.

## Environment Variables

If you need environment variables (API keys, etc.):

**Create `.env` file:**
```env
VITE_API_URL=https://api.yoursite.com
VITE_ANALYTICS_ID=your-analytics-id
```

**Access in code:**
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

## Build for Production

```bash
# Install dependencies
pnpm install

# Build optimized production bundle
pnpm build

# Preview production build locally
pnpm preview
```

## Continuous Deployment

Set up automatic deployments when you push to main:

**GitHub Actions (.github/workflows/deploy.yml):**
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Version Changelog

Maintain a CHANGELOG.md to track versions:

```markdown
# Changelog

## [1.0.0] - 2026-05-01
### Added
- Initial release of AI Automation Landing Page
- Hero section with animated statistics
- 4-step interactive survey form
- Live trending services chart
- AI Integration section
- Responsive design for mobile and desktop

### Tech Stack
- React 18 + TypeScript
- Tailwind CSS 4
- Vite 6
- Motion (Framer Motion)
```
