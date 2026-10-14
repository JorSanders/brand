#!/bin/sh
# Copies the brand files into a project: brand/ with tokens, base styles, fonts and logos,
# plus the favicon set at the project root.
set -eu

script_directory=$(cd "$(dirname "$0")" && pwd)
brand_directory=$(dirname "$script_directory")

if [ "${1:-}" = "--help" ] || [ "${1:-}" = "-h" ] || [ -z "${1:-}" ]; then
  cat <<HELP
Usage: install.sh <project directory>

Copies into <project directory>:
  brand/tokens.css, brand/base.css, brand/theme.js, brand/fonts/, brand/logo/   the shared styling, theme picker and logos
  favicon.svg, favicon.ico, apple-touch-icon.png                the icon set, at the root
Existing files are overwritten, so run it again to pull in brand updates.
HELP
  exit 0
fi

project_directory=$1
if [ ! -d "$project_directory" ]; then
  echo "no such directory: $project_directory" >&2
  exit 1
fi

target="$project_directory/brand"
mkdir -p "$target/fonts" "$target/logo"
cp "$brand_directory/tokens.css" "$brand_directory/base.css" "$brand_directory/theme.js" "$target/"
cp "$brand_directory"/fonts/* "$target/fonts/"
cp "$brand_directory"/logo/*.svg "$target/logo/"
cp "$brand_directory/logo/icon.svg" "$project_directory/favicon.svg"
cp "$brand_directory/logo/png/favicon.ico" "$project_directory/favicon.ico"
cp "$brand_directory/logo/png/apple-touch-icon.png" "$project_directory/apple-touch-icon.png"
echo "installed brand into $project_directory"
