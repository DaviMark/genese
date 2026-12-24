# Como contribuir

Obrigado por querer melhorar o Gênese.

## A regra de ouro

**Se não melhora o resultado final, não entra.** Skill demais confunde o agente. Antes de propor algo, pergunte: isso faz o agente entregar algo melhor, ou só adiciona texto? Antes de criar um padrão novo em `padroes/`, tente encaixar a regra em um que já existe.

## Como propor uma mudança

1. Crie uma branch: `git checkout -b feat/minha-melhoria`
2. Faça a mudança.
3. Teste: abra um agente num projeto de exemplo e veja se a mudança é seguida.
4. Abra um Pull Request dizendo:
   - **Qual problema resolve**
   - **Em que etapa do fluxo entra** (triagem, plano, design, construção, conferência)
   - **Com que skill existente ela conversa** e quem manda em caso de conflito

## Onde colocar cada coisa

| Você quer… | Coloque em |
|---|---|
| Mudar como o agente trabalha | `AGENTS.md` |
| Ensinar um processo com passos | `skills/<nome>/SKILL.md` |
| Definir como escrever código | `padroes/` |
| Adicionar uma referência visual | `design-systems/<nome>/DESIGN.md` |
| Adicionar uma lista de conferência | `checklists/` |
| Indicar uma skill ou MCP de terceiros | `docs/skills-e-mcps.md` |

## Como escrever uma skill

- Comece pelo `description`: ele decide **quando** o agente usa a skill. Diga "Use quando…".
- Regras curtas e verificáveis. "Botão com no mínimo 44px" é melhor que "botões confortáveis".
- Termine com uma seção de auditoria em checklist.
- Escreva em português do Brasil.

## Commits

Conventional Commits, em português:

```
feat: adiciona skill de onboarding
fix: corrige regra de espaçamento do twenty-style
docs: melhora explicação da triagem
```
