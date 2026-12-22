import {defineConfig} from 'cf/config'

// O entrypoint e o binding dos assets são preenchidos pelo adaptador do Astro.
export default defineConfig({
  // Conta Cloudflare da Farofus. ID de conta não é segredo.
  accountId: '5a8345971a98ef08f0560d0fa8176447',
  worker: {
    name: 'farofus-com',
    compatibilityDate: '2026-12-01',
    // O domínio farofus.com é ligado a este Worker pelo tofu do farofus/sysadmin
    // (cloudflare-site.tf), não pelo deploy. Sem `workers.dev`: o site só
    // responde no domínio.
    workersDev: false,
    previewUrls: false,
    observability: {enabled: true},
  },
})
