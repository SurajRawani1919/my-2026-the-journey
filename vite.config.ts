import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/**
 * Social platforms (LinkedIn, X, Slack…) need ABSOLUTE URLs for Open Graph
 * images. This resolves the public site URL at build time from, in order:
 *   1. VITE_SITE_URL                    (set it yourself in .env or your host's dashboard)
 *   2. URL                              (provided automatically by Netlify)
 *   3. VERCEL_PROJECT_PRODUCTION_URL    (provided automatically by Vercel)
 * and replaces every `__SITE_URL__` token in index.html. Without one, the
 * token becomes an empty string, so tags fall back to root-relative paths.
 */
function resolveSiteUrl(env: Record<string, string>): string {
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL
  const raw = env.VITE_SITE_URL || env.URL || (vercel ? `https://${vercel}` : '')
  return raw.replace(/\/+$/, '')
}

function injectSiteUrl(siteUrl: string): Plugin {
  return {
    name: 'inject-site-url',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    // Sub-path hosting (e.g. GitHub Pages at /my-2026-the-journey/) sets BASE_PATH.
    // Vercel / Netlify serve from the domain root, so the default '/' is right there.
    base: env.BASE_PATH || '/',
    plugins: [react(), tailwindcss(), injectSiteUrl(resolveSiteUrl(env))],
    build: {
      target: 'es2022',
      cssMinify: true,
      sourcemap: false,
      rolldownOptions: {
        output: {
          // Vendor code changes rarely: separate chunks stay cached between
          // deploys and download in parallel with the app code.
          codeSplitting: {
            groups: [
              { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/, priority: 20 },
              { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/, priority: 10 },
            ],
          },
        },
      },
    },
  }
})
