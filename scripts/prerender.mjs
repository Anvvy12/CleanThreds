// SEO: вписує готовий текст сторінки в dist/index.html після збірки,
// щоб пошуковики бачили його одразу, без запуску JavaScript.
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const FILE = 'dist/index.html'
const ROOT = '<div id="root"></div>'

const vite = await createServer({
  mode: 'production',
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
})
try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
  const html = await readFile(FILE, 'utf8')
  if (!html.includes(ROOT)) throw new Error(`${FILE}: не знайдено ${ROOT}`)
  const body = render()
  await writeFile(FILE, html.replace(ROOT, () => `<div id="root">${body}</div>`))
  console.log(`prerender: ${FILE}, ${Math.round(body.length / 1024)} kB тексту`)
} finally {
  await vite.close()
}
