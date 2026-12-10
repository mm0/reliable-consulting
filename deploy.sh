#!/bin/bash
set -e

echo "Building client bundle..."
npx vite build

echo "Building server bundle (used to prerender)..."
npx vite build --ssr src/entry-server.jsx --outDir dist-ssr

echo "Prerendering routes to static HTML..."
node scripts/prerender.mjs dist dist-ssr

echo "Restoring GitHub Pages files..."
echo "www.reliable.consulting" > dist/CNAME
touch dist/.nojekyll
# dist/404.html is a real prerendered page (scripts/prerender.mjs); don't overwrite it.

echo "Committing dist changes..."
git add dist/
git commit -m "Deploy: update build" || true  # Allow commit to fail if no changes

echo "Deploying to gh-pages..."
# never delete gh-pages: GitHub turns Pages off with it
sha=$(git subtree split --prefix dist)
git push -f origin "$sha:refs/heads/gh-pages"

sh scripts/indexnow.sh

echo "Done! Site deployed to https://www.reliable.consulting/"
