# Native Binary Corruption Debugging

## Problem

Exit code 135 or silent failures when running commands inside Alpine Docker containers. Cause: native binaries (`*-linux-x64-musl` packages) compiled for glibc on host are incompatible with musl libc in container.

## Diagnose

```bash
docker compose exec app sh -c "file node_modules/*musl*/*.node 2>/dev/null"
```

**Valid:** `ELF 64-bit LSB shared object, x86-64, ...`
**Corrupted:** `data` or `missing section headers`

## Fix

```bash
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
