#!/usr/bin/env bash
#
# Build the GitHub Pages CLIENT PREVIEW and publish it to the gh-pages branch.
#   Live URL: https://badro99.github.io/athletica/
#
# This is ONLY for the preview. The real build (Nindohost / Kiwi Commerce, served
# at the domain root) is `npm run build` with no env vars and is unaffected.
#
# Requires: a local .env.local with NEXT_PUBLIC_SUPABASE_* (so prices/stock are
# live), and macOS `sed` (BSD). Run from anywhere: `bash scripts/build-pages.sh`.
set -euo pipefail
cd "$(dirname "$0")/.."
BASE=/athletica

echo "▲ Building static export with basePath=$BASE ..."
GITHUB_PAGES=true npm run build

# next/image prefixes _next assets with basePath but NOT the src of a public/
# file, so product and lifestyle images come out as bare /products, /lifestyle.
# Prefix them in the built output (HTML + RSC flight payloads).
echo "• Prefixing public asset paths ..."
find out -type f \( -name '*.html' -o -name '*.txt' \) -print0 | xargs -0 sed -i '' \
  -e "s#\"/products/#\"$BASE/products/#g" \
  -e "s#\"/lifestyle/#\"$BASE/lifestyle/#g"

# Staging hygiene: serve _next (no Jekyll), keep the preview out of search.
echo "• Adding .nojekyll + noindex ..."
touch out/.nojekyll
printf 'User-agent: *\nDisallow: /\n' > out/robots.txt
find out -type f -name '*.html' -print0 | xargs -0 sed -i '' \
  -e 's#<head>#<head><meta name="robots" content="noindex,nofollow"/>#'

# Publish the built site to the gh-pages branch (clean, force-replaced each run).
echo "• Publishing to gh-pages ..."
NAME="$(git config user.name || echo 'Athletica Deploy')"
EMAIL="$(git config user.email || echo 'deploy@athleticawear.com')"
ORIGIN="$(git remote get-url origin)"
rm -rf .pages-publish && mkdir .pages-publish
cp -R out/. .pages-publish/
cd .pages-publish
git init -b gh-pages -q
git add -A
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy storefront preview to GitHub Pages"
git push --force -q "$ORIGIN" HEAD:gh-pages
cd ..
rm -rf .pages-publish
echo "✓ Published → https://badro99.github.io/athletica/  (allow ~1 min for the Pages build)"
