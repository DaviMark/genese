# Instala as skills essenciais do Gênese.
# Uso: .\scripts\instalar.ps1

if (-not (Get-Command npx -ErrorAction SilentlyContinue)) {
    Write-Host "x npx não encontrado. Instale o Node.js 18+ e rode de novo." -ForegroundColor Red
    exit 1
}

function Instalar($nome, [string[]]$argumentos) {
    Write-Host "`n-> $nome" -ForegroundColor Yellow
    & npx @argumentos
    if ($LASTEXITCODE -eq 0) {
        Write-Host "OK $nome" -ForegroundColor Green
    } else {
        Write-Host "x $nome (veja o erro acima)" -ForegroundColor Red
    }
}

Instalar "impeccable"            @("-y", "skills", "add", "pbakaus/impeccable")
Instalar "Emil Kowalski"         @("-y", "skills@latest", "add", "emilkowalski/skills")
Instalar "web-design-guidelines" @("-y", "skills", "add", "https://github.com/vercel-labs/agent-skills", "--skill", "web-design-guidelines")
Instalar "owasp-security"        @("-y", "skills", "add", "https://github.com/agamm/claude-code-owasp")

Write-Host @"

------------------------------------------------------------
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
------------------------------------------------------------
"@
