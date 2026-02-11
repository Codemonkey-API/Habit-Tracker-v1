#!/usr/bin/env bash
set -euo pipefail

echo "This script removes node_modules and package-lock.json and reinstalls dependencies."

if [ ! -f package.json ]; then
  echo "No package.json found in the current directory. Run this from the repo root." >&2
  exit 1
fi

echo "Checking for Node.js..."
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js not found. Install Node.js (https://nodejs.org/) and try again." >&2
  exit 1
fi

echo "Removing node_modules and package-lock.json (if present)..."
rm -rf node_modules
rm -f package-lock.json

if command -v npm >/dev/null 2>&1; then
  echo "Installing dependencies with npm..."
  npm install
elif command -v pnpm >/dev/null 2>&1; then
  echo "Installing dependencies with pnpm..."
  pnpm install
elif command -v yarn >/dev/null 2>&1; then
  echo "Installing dependencies with yarn..."
  yarn install
else
  echo "No supported package manager found (npm/pnpm/yarn). Install one and re-run." >&2
  exit 1
fi

echo "Dependencies reinstalled. If ESLint still reports the resolver error, run the installer again or try clearing any global caches."
