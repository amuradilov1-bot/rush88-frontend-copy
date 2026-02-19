# Native Binary Corruption Debugging

## Problem when running commands inside Docker containers

- Exit code 135
- silent failures
- Apps crashing when running
- Turbopack watches too many files

## Fix

```bash
docker compose exec app rm -rf node_modules package-lock.json
docker compose exec app npm install
```

## Prevention

Always run `npm install` inside the container:

```bash
# Correct
docker compose exec app npm install

# Incorrect - downloads glibc binaries
npm install
```
