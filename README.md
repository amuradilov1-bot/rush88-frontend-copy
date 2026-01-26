## Project Setup

1. Copy [.env.dist](.env.dist.dev) file to `.env` - `cp .env.dist .env`
2. Copy [rush88/.env.dist](app/apps/rush88/.env.dist) file to `app/apps/rush88/.env` - `cp app/apps/rush88/.env.dist app/apps/rush88/.env`
3. Run project `docker compose up -d`
4. Go to `http://localhost:3000/`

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
