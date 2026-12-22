import {defineConfig} from 'astro/config'

import cloudflare from '@astrojs/cloudflare'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://farofus.com',
  // Dinâmico: toda página é renderizada no Worker a cada pedido.
  output: 'server',
  compressHTML: true,
  // Sem sessão não há KV para provisionar no deploy.
  session: false,
  // O site não transforma imagens: dispensa o binding de Cloudflare Images.
  adapter: cloudflare({imageService: 'passthrough'}),
  // CSS sempre em arquivo: permite `style-src 'self'` na CSP, sem inline.
  build: {inlineStylesheets: 'never'},

  vite: {
    plugins: [tailwindcss()],
  },
})
