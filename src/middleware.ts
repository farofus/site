import {defineMiddleware} from 'astro:middleware'

// `public/_headers` only applies to static files. The pages come out of the
// Worker, so their security headers are set here.
const securityHeaders: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}

const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "font-src 'self'",
  "img-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next()

  for (const [name, value] of Object.entries(securityHeaders)) response.headers.set(name, value)
  // In development Vite injects inline scripts and styles, which the CSP would block.
  if (import.meta.env.PROD) response.headers.set('Content-Security-Policy', contentSecurityPolicy)

  return response
})
