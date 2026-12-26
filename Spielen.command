#!/bin/bash
# Двойной клик: запускает локальный сервер и открывает игру в Chrome.
# (Микрофон и модули работают только через http://localhost, не через file://)
cd "$(dirname "$0")"
PORT=8765
if ! lsof -i :$PORT >/dev/null 2>&1; then
  python3 -m http.server $PORT >/dev/null 2>&1 &
  sleep 1
fi
open -a "Google Chrome" "http://localhost:$PORT/"
