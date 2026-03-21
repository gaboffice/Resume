#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ ! -f .env.local ]]; then
  echo >&2 "Crie .env.local na raiz do projeto (veja .env.example)."
  exit 1
fi

set -a
# shellcheck disable=SC1091
source .env.local
set +a

if [[ -z "${SHADCNBLOCKS_API_KEY:-}" ]]; then
  echo >&2 "Defina SHADCNBLOCKS_API_KEY em .env.local (painel Shadcn Blocks)."
  exit 1
fi

exec npx -y shadcn@latest add "$@"
