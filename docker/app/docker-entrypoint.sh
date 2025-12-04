#!/usr/bin/env sh

set -e 

npm install

while true; do
    nx dev rush88 || {
        echo "WARNING: nx dev rush88 exited unexpectedly"
        sleep 60
    }
done
