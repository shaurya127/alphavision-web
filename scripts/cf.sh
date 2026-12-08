#!/usr/bin/env bash
set -euo pipefail
TOKEN_FILE="${CODEBRIX_CF_TOKEN_FILE:-$HOME/.config/codebrix-cf/token}"
if [[ ! -r "$TOKEN_FILE" ]]; then
  echo "Cloudflare token not found at $TOKEN_FILE" >&2
  exit 1
fi
export CLOUDFLARE_API_TOKEN="$(tr -d '[:space:]' < "$TOKEN_FILE")"
export CLOUDFLARE_ACCOUNT_ID="6543930d35c43b115d84572398fae138"
cd "$(dirname "$0")/.."
exec "$@"
