---
trigger: always_on
---

# Forbidden Destructive Commands

NEVER execute any of these commands without explicit user approval:

## Production

- `mise run deploy` / `cf deploy` (publishes the `farofus-com` Worker to farofus.com)
- `cf workers delete`, and any other `cf` command that changes or deletes remote Cloudflare resources
- `tofu apply` / `tofu destroy` (this repo has no IaC; the zone lives in `farofus/sysadmin`)

## Git

- `git push --force` / `--force-with-lease` (in any position)
- `git reset --hard`
- `git clean -fd` (`mise run clean` wraps it and is for humans)
- `git commit --no-verify` / `--no-gpg-sign`

## System & Containers

- `rm -rf` (especially in `/`, `$HOME`, `/etc`, `.git`)
- `chmod -R 777`
- `chown -R`
- `docker system prune`

If the user asks for any of these commands, ALWAYS confirm before executing.
