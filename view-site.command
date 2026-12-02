#!/bin/zsh
# Double-click to VIEW the site the smooth way — a production build.
# No dev watchers, no hot-reload hiccups, no random refreshes: this is how the
# real site will feel. Use start-server.command instead while actively editing.
export PATH="/opt/anaconda3/envs/bbliving-node/bin:$PATH"
cd "$(dirname "$0")"
clear
echo "▲  Bel-la Mondè — building the production site (1–3 min, one time)…"
node node_modules/next/dist/bin/next build --webpack || exit 1
# Free the port, then serve.
lsof -ti tcp:8090 | xargs kill -9 2>/dev/null
echo
echo "✓  Built. Serving at:  http://localhost:8090"
echo "   Keep this window open while you browse. Ctrl-C or close to stop."
exec node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 8090
