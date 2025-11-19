#!/usr/bin/env sh

set -e 

npm install

while true; do
    nx start rush88 || {
        echo "WARNING: nx start rush88 exited unexpectedly"
        sleep 60
    }
done
