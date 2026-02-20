#!/bin/sh
set -e

APP_NAME="${1:-${APP_NAME:-rush88}}"

case "$APP_NAME" in
  rush88|main)
    echo "Starting rush88 app on port 3000..."
    cd /app && exec nx start rush88 -p 3000
    ;;
  account)
    echo "Starting account app on port 3001..."
    cd /app && exec nx start account -p 3001
    ;;
  profile)
    echo "Starting profile app on port 3002..."
    cd /app && exec nx start profile -p 3002
    ;;
  *)
    echo "Error: Unknown app name: $APP_NAME"
    echo "Valid options: rush88, account, profile"
    exit 1
    ;;
esac
