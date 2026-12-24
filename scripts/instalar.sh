#!/usr/bin/env bash
# Instala as skills essenciais do Gênese.
# Uso: ./scripts/instalar.sh
set -u

verde="\033[32m"; amarelo="\033[33m"; vermelho="\033[31m"; fim="\033[0m"

passo() { printf "\n${amarelo}→ %s${fim}\n" "$1"; }
ok()    { printf "${verde}✓ %s${fim}\n" "$1"; }
falha() { printf "${vermelho}✗ %s${fim}\n" "$1"; }

if ! command -v npx >/dev/null 2>&1; then
  falha "npx não encontrado. Instale o Node.js 18+ e rode de novo."
  exit 1
fi

instalar() {
  local nome="$1"; shift
  passo "$nome"
  if "$@"; then ok "$nome"; else falha "$nome (veja o erro acima)"; fi
}

instalar "impeccable"            npx -y skills add pbakaus/impeccable
instalar "Emil Kowalski"         npx -y skills@latest add emilkowalski/skills
instalar "web-design-guidelines" npx -y skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
instalar "owasp-security"        npx -y skills add https://github.com/agamm/claude-code-owasp

cat <<'EOF'

────────────────────────────────────────────────────────────
Falta instalar o Superpowers dentro do seu agente:

  Claude Code:
    /plugin marketplace add obra/superpowers-marketplace
    /plugin install superpowers@superpowers-marketplace

  Antigravity:
    agy plugin install https://github.com/obra/superpowers

  Copilot CLI:
    copilot plugin marketplace add obra/superpowers-marketplace
    copilot plugin install superpowers@superpowers-marketplace

Skills opcionais e MCPs: docs/skills-e-mcps.md
────────────────────────────────────────────────────────────
EOF
