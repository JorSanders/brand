#!/bin/sh
# Exports the favicon and app icon PNGs from logo/icon.svg into logo/png/.
set -eu

script_directory=$(cd "$(dirname "$0")" && pwd)
brand_directory=$(dirname "$script_directory")
source_svg="$brand_directory/logo/icon.svg"
output_directory="$brand_directory/logo/png"

if [ "${1:-}" = "--help" ] || [ "${1:-}" = "-h" ]; then
  cat <<HELP
Usage: export-png.sh

Renders logo/icon.svg to the PNG sizes a website needs:
  favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180px),
  icon-192.png, icon-512.png, and favicon.ico when ImageMagick is installed.
Requires rsvg-convert (librsvg).
HELP
  exit 0
fi

if ! command -v rsvg-convert >/dev/null 2>&1; then
  echo "rsvg-convert is not installed (package librsvg2-bin on Debian and Ubuntu)" >&2
  exit 1
fi

if [ ! -f "$source_svg" ]; then
  echo "missing $source_svg, run 'npm run build:logos' first" >&2
  exit 1
fi

mkdir -p "$output_directory"

render() {
  rsvg-convert --width "$1" --height "$1" "$source_svg" --output "$output_directory/$2"
  echo "wrote logo/png/$2"
}

render 16 favicon-16x16.png
render 32 favicon-32x32.png
render 180 apple-touch-icon.png
render 192 icon-192.png
render 512 icon-512.png

if command -v convert >/dev/null 2>&1; then
  convert "$output_directory/favicon-16x16.png" "$output_directory/favicon-32x32.png" "$output_directory/favicon.ico"
  echo "wrote logo/png/favicon.ico"
else
  echo "skipped favicon.ico, ImageMagick is not installed" >&2
fi
