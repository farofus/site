import {defineConfig} from 'vitest/config'

export default defineConfig({
  test: {
    // The site has no tests yet: `mise run test` stays green until the first one lands.
    passWithNoTests: true,
  },
})
