# Local development environment, brought up by `mise run dev` (= `tilt up`).
# A single resource: the Astro dev server, which runs the Worker on local workerd.
# There are no local dependencies (no database, no containers).

PORT = int(os.getenv('SITE_PORT', '3000'))  # pyright: ignore[reportUndefinedVariable]

local_resource(  # pyright: ignore[reportUndefinedVariable]
  'site',
  serve_cmd='./node_modules/.bin/astro dev --port %d' % PORT,
  # Astro 7 detaches into the background when it detects an AI agent, and Tilt
  # would then see its server exit. This keeps it in the foreground, supervised.
  serve_env={'ASTRO_DEV_BACKGROUND': '1'},
  readiness_probe=probe(http_get=http_get_action(port=PORT, path='/')),  # pyright: ignore[reportUndefinedVariable]
  links=['http://localhost:%d' % PORT],
)
