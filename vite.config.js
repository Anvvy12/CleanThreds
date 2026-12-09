import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// У dev-режимі lead.php і /api/lead — заглушка: заявка виводиться в консоль сервера.
// На продакшні працює public/lead.php (Namecheap) або api/lead.js (Vercel) → Telegram.
const devLeadMock = {
  name: 'dev-lead-mock',
  configureServer(server) {
    const mock = (req, res) => {
      let body = ''
      req.on('data', (c) => (body += c))
      req.on('end', () => {
        console.log('\n[lead]', body)
        res.setHeader('Content-Type', 'application/json')
        res.end('{"ok":true}')
      })
    }
    server.middlewares.use('/lead.php', mock)
    server.middlewares.use('/api/lead', mock)
  },
}

// SEO: адреса сайту для canonical, Open Graph, JSON-LD, robots.txt і sitemap.xml.
// Задайте SITE_URL (у .env або в налаштуваннях хостингу), коли буде власний домен.
const DEFAULT_SITE_URL = 'https://anvvy12.github.io/CleanThreds/'

function seo(siteUrl) {
  const url = siteUrl.endsWith('/') ? siteUrl : siteUrl + '/'
  return {
    name: 'seo',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', url),
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *
Allow: /

Sitemap: ${url}sitemap.xml
`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  // base './' — відносні шляхи: працює і в корені домену, і на GitHub Pages (/CleanThreds/)
  base: './',
  plugins: [react(), devLeadMock, seo(loadEnv(mode, process.cwd(), '').SITE_URL || DEFAULT_SITE_URL)],
  // @/… — імпорт від src/ (замість ../../..)
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
}))
