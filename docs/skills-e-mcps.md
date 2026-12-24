# Skills e MCPs

Tudo o que o Gênese usa, para que serve e como instalar. O script [`scripts/instalar.sh`](../scripts/instalar.sh) instala as skills marcadas como **essenciais**.

> Antes de instalar uma skill de terceiros, dê uma olhada no conteúdo dela. Uma skill são instruções que o agente vai seguir.

### Já configurado neste repositório (Claude Code)

O repositório já declara três itens para o Claude Code:

| Item | Onde está |
|---|---|
| Superpowers (inclui `brainstorming`) | Plugin declarado em `.claude/settings.json` |
| caveman | Plugin declarado em `.claude/settings.json`; começa desligado por causa de `.caveman/config.json` |
| graphify | Skill copiada em `.claude/skills/graphify` |

O graphify funciona direto. Os plugins são oferecidos quando você confia na pasta. Se aparecer o aviso de que um deles não está instalado, rode uma vez:

```bash
claude plugin install superpowers@superpowers-marketplace --scope project
```

```bash
claude plugin install caveman@caveman --scope project
```

As instruções abaixo valem para os outros agentes e para usar as skills em outros projetos.

---

## Metodologia

### Superpowers · essencial
A coluna vertebral do fluxo: brainstorming, planos, TDD, debugging sistemático, subagentes e review.
Repositório: [obra/superpowers](https://github.com/obra/superpowers)

| Agente | Instalação |
|---|---|
| Claude Code | `/plugin marketplace add obra/superpowers-marketplace` e depois `/plugin install superpowers@superpowers-marketplace` |
| Antigravity | `agy plugin install https://github.com/obra/superpowers` |
| Copilot CLI | `copilot plugin marketplace add obra/superpowers-marketplace` e depois `copilot plugin install superpowers@superpowers-marketplace` |
| Gemini CLI | `gemini extensions install https://github.com/obra/superpowers` |
| Codex | Suporte experimental; ver o repositório |

---

## Design

### impeccable · essencial
**Principal de UI.** Vocabulário de designer, comandos de design e regras contra os vícios visuais de IA.
`npx skills add pbakaus/impeccable`

### Skills do Emil Kowalski · essencial
**Principal de motion.** Quando animar, com que curva, por quanto tempo e quando não animar.
`npx skills@latest add emilkowalski/skills`

### web-design-guidelines (Vercel) · essencial
Auditoria da interface depois de construída: acessibilidade, desempenho e boas práticas.
`npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines`

### designer-skills (Owl-Listener) · opcional
Pacote grande de pesquisa, crítica e estratégia de UX. Instale **só os plugins de que precisar**.
`/plugin marketplace add Owl-Listener/designer-skills` e escolha em `/plugin`.

### taste-skill · opcional
Consulta para sites de marketing.
`npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`

### frontend-design (Anthropic) · consulta
Já disponível no Claude.

---

## Segurança

### owasp-security · essencial
OWASP Top 10:2025, ASVS 5.0, segurança de IA agêntica e particularidades de mais de 20 linguagens.
`npx skills add https://github.com/agamm/claude-code-owasp`

### OWASP Secure Agent Playbook · quando houver IA
Mantido pela OWASP. Use em projetos com agentes de IA.
`npx skills add https://github.com/OWASP/secure-agent-playbook`

---

## SEO

### claude-seo · para sites
Auditoria técnica de SEO, prioridades de correção e presença em respostas de IA.
`npx skills add https://github.com/AgriciDaniel/claude-seo`

---

## Contexto e eficiência

### graphify · opcional
Mapeia o projeto em um grafo que o agente consulta em vez de ler arquivo por arquivo. Útil em projetos grandes.
```bash
uv tool install graphifyy
graphify install
```
No Claude Code: `/graphify .` · No Codex: `$graphify .`

Neste repositório, a skill já está em `.claude/skills/graphify` e instala o programa `graphifyy` no primeiro uso, se ele faltar. Para atualizar a cópia, rode `graphify install --project` em uma pasta temporária e copie só a pasta da skill: rodar aqui dentro altera o `CLAUDE.md` e cria hooks que falham para quem não tem o programa.

### caveman · opcional
Faz o agente responder em frases curtas. **Só na conversa**, nunca em spec, plano, README, commit ou texto de interface.
```bash
claude plugin marketplace add JuliusBrussee/caveman
claude plugin install caveman@caveman
```

Neste repositório, ele começa desligado. Ligue com `/caveman:caveman` e desligue com "stop caveman".

---

## MCPs

| MCP | Para quê | Prioridade |
|---|---|---|
| **Playwright** | O agente abre o site, navega e tira print | Essencial |
| **Chrome DevTools** | O agente vê erros no navegador real e corrige | Essencial |
| **shadcn** | Biblioteca de componentes prontos | Opcional |
| **Magic (21st.dev)** | Componentes e animações prontos | Opcional |
| **Figma** | Ler designs e desenhar telas | Opcional |

---

## Compatibilidade

| Agente | Onde lê as instruções |
|---|---|
| Claude Code | `CLAUDE.md` → `AGENTS.md` |
| Codex | `AGENTS.md` |
| Gemini CLI | `GEMINI.md` → `AGENTS.md` |
| Antigravity | `.agent/rules/genese.md` → `AGENTS.md` |
| GitHub Copilot | `.github/copilot-instructions.md` → `AGENTS.md` |
