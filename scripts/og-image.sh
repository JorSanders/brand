#!/bin/sh
# Renders a 1200 by 630 Open Graph image from og-template.html with the headless Chromium shell.
set -eu

script_directory=$(cd "$(dirname "$0")" && pwd)
brand_directory=$(dirname "$script_directory")
chrome=${CHROME_PATH:-"$HOME/.cache/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"}

if [ "${1:-}" = "--help" ] || [ "${1:-}" = "-h" ] || [ $# -ne 3 ]; then
  cat <<HELP
Usage: og-image.sh "<title>" "<description>" <output.png>

Renders og-template.html with the title and description into a 1200 by 630 PNG.
Needs a headless Chromium: set CHROME_PATH or install the Playwright chromium shell.
HELP
  [ $# -eq 3 ] || exit 1
  exit 0
fi

title=$1
description=$2
output=$3

if [ ! -x "$chrome" ]; then
  echo "no headless Chromium at $chrome, set CHROME_PATH" >&2
  exit 1
fi

encode() {
  printf '%s' "$1" | od -An -tx1 -v | tr -d '\n' | sed 's/ \([0-9a-f][0-9a-f]\)/%\1/g'
}

url="file://$brand_directory/og-template.html?title=$(encode "$title")&description=$(encode "$description")"
"$chrome" --headless --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --window-size=1200,630 --screenshot="$output" "$url" >/dev/null 2>&1
echo "wrote $output"
