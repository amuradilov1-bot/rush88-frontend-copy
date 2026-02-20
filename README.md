## Project Setup

1. Add `rush88.com` to `/etc/hosts`
2. Copy [.env.dist](.env.dist.dev) file to `.env` - `cp .env.dist .env`
3. Copy [rush88/.env.dist](app/apps/rush88/.env.dist) file to `app/apps/rush88/.env` - `cp app/apps/rush88/.env.dist app/apps/rush88/.env`
4. Copy [accounts/.env.dist](app/apps/modules/account/.env.dist) file to `app/apps/modules/account/.env` - `cp app/apps/modules/account/.env.dist app/apps/modules/account/.env`
5. Copy [profile/.env.dist](app/apps/modules/profile/.env.dist) file to `app/apps/modules/profile/.env` - `cp app/apps/modules/profile/.env.dist app/apps/modules/profile/.env`
6. Run project `docker compose up -d`
7. Run `bin/nx run-many --target=dev --all`
   **Note**: If the command exited silently go to docs/docker-compose-not-running.md and follow the troubleshooting steps.
8. Visit `localhost` or `rush88.com`

## Project synchronization

To synchronize our nx monorepo so that our references and configs are up to date and correct we can run:

```bash
cd app
npx nx sync
```

To reset the project to a clean state we can run:

```bash
cd app
npx nx reset
```

or

```bash
cd app
npm run sync-monorepo
```

## Documentation

See the [docs/](./docs/) folder for more information.

## Commands

To access `npm` inside container run `bin/npm {command}`\
To access `nx` inside container run `bin/nx {command}`\
To run lint for project `bin/nx lint rush88`\
To run type-check for project `bin/nx typecheck rush88`

To run all frontends apps (useful for multizone) you can use the command: `nx run-many --target=dev --all` (optional parameter: `--output-style=stream`)

## Playwright

- All available commands are located in the `bin/playwright` directory

## Development rules

Before you start making any changes, please check the project [development rules](./docs/developmentRules.md).

## MACOS workaround for network_mode:host

- create a file docker-compose.override.yml
- file contents:

```
name: 'dan-frontend'

services:
  app:
    network_mode: 'bridge'
    ports:
      - "${DOCKER_NETWORK_IP:-127.0.0.1}:3000:3000"
```

restart container
