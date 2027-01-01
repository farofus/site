import {defineConfig} from 'astro/config'

import cloudflare from '@astrojs/cloudflare'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://farofus.com',
  // Dynamic: every page is rendered in the Worker on each request.
  output: 'server',
  compressHTML: true,
  // No sessions, so there is no KV to provision on deploy.
  session: false,
  // The site does not transform images: no Cloudflare Images binding needed.
  adapter: cloudflare({imageService: 'passthrough'}),
  // CSS always in a file: allows `style-src 'self'` in the CSP, nothing inline.
  build: {inlineStylesheets: 'never'},

  vite: {
    plugins: [tailwindcss()],
  },
})
