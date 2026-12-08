import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// У dev-режимі /api/lead — заглушка: заявка виводиться в консоль сервера.
// На продакшні працює serverless-функція api/lead.js (Telegram).
const devLeadMock = {
  name: 'dev-lead-mock',
  configureServer(server) {
    server.middlewares.use('/api/lead', (req, res) => {
      let body = ''
      req.on('data', (c) => (body += c))
      req.on('end', () => {
        console.log('\n[lead]', body)
        res.setHeader('Content-Type', 'application/json')
        res.end('{"ok":true}')
      })
    })
  },
}

export default defineConfig({
  // base './' — відносні шляхи: працює і в корені домену, і на GitHub Pages (/CleanThreds/)
  base: './',
  plugins: [react(), devLeadMock],
  // @/… — імпорт від src/ (замість ../../..)
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
