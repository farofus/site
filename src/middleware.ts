import {defineMiddleware} from 'astro:middleware'

// O `public/_headers` só vale para arquivos estáticos. As páginas saem do
// Worker, então os cabeçalhos de segurança delas são postos aqui.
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
  // Em desenvolvimento o Vite injeta script e estilo inline, que a CSP barraria.
  if (import.meta.env.PROD) response.headers.set('Content-Security-Policy', contentSecurityPolicy)

  return response
})
