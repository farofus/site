import {defineConfig} from 'cf/config'

// The entrypoint and the assets binding are filled in by the Astro adapter.
export default defineConfig({
  // The Farofus Cloudflare account. An account ID is not a secret.
  accountId: '5a8345971a98ef08f0560d0fa8176447',
  worker: {
    name: 'farofus-com',
    compatibilityDate: '2026-12-01',
    // The farofus.com domain is attached to this Worker by the OpenTofu code in
    // farofus/sysadmin (cloudflare-site.tf), not by the deploy. No `workers.dev`:
    // the site only answers on the domain.
    workersDev: false,
    previewUrls: false,
    observability: {enabled: true},
  },
})
