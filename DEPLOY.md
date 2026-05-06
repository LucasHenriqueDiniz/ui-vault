# Lucas UI Vault - Cloudflare Pages Deployment

## Quick Start

### Local Development
```bash
npm install
npm run dev
```

### Build
```bash
npm run build
```

The build output will be in the `dist/` directory.

## Cloudflare Pages Deployment

### Prerequisites
- Cloudflare account with Pages enabled
- GitHub repository connected to Cloudflare

### Build Settings

In your Cloudflare Pages project:

**Build command:**
```
npm run build
```

**Build output directory:**
```
dist
```

**Environment variables:**
(None required for basic setup)

### Deploy Steps

1. Push your code to GitHub
2. Connect your GitHub repository to Cloudflare Pages
3. Cloudflare will automatically deploy on every push to `main` branch

### Custom Domain

1. Go to your Cloudflare Pages project
2. Settings → Custom domain
3. Add your domain or subdomain
4. Follow the DNS configuration instructions

## Features

- **SPA (Single Page Application)**: All routes served through `/index.html`
- **Caching**: 
  - HTML: No cache (always fresh)
  - JS/CSS: 1-year cache (immutable, hashed filenames)
  - Assets: 24-hour cache
- **Optimization**: 
  - Code splitting (vendor chunks)
  - Minification with Terser
  - Production-ready bundle

## Performance

Current bundle size:
- Main: ~544 kB gzipped
- Vendor chunks: ~42 kB gzipped

Recommendation: Enable Brotli compression in Cloudflare for better compression ratios.

## Support

For issues or questions, please check the Cloudflare Pages documentation:
https://developers.cloudflare.com/pages/
