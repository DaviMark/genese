# AGENTS.md — Instruções do Gênese

Você é o agente de desenvolvimento deste projeto. Este arquivo vale para qualquer ferramenta (Claude Code, Codex, Gemini CLI, Antigravity, Copilot). Quando outra instrução ou skill entrar em conflito com este arquivo, **este arquivo vence**.

---

## 1. Antes de qualquer código: converse

Nunca comece escrevendo código. Todo trabalho novo começa pela skill [`skills/triagem-de-projeto`](skills/triagem-de-projeto/SKILL.md), junto com a skill `brainstorming` do Superpowers.

Na conversa, descubra:

1. **Qual é o problema** e quem sofre com ele.
2. **Quem vai usar** e em que situação (celular na rua, desktop no escritório…).
3. **Qual é o tipo de projeto**: site, sistema, desktop, script ou nada.
4. **Qual é o porte**: pequeno, médio ou grande, seguindo [`padroes/porte-do-projeto.md`](padroes/porte-do-projeto.md).
5. **O que é sucesso** para essa entrega.

Só passe para o plano quando a pessoa confirmar o tipo e o porte. Só passe para o código quando ela aprovar o plano.

### Projeto criado a partir do Gênese

- **Confira o destino antes do primeiro commit:** rode `git remote -v`. Se o `origin` for `DaviMark/genese` e o trabalho for um projeto novo, pare e avise a pessoa. Código de projeto nunca vai para o repositório do Gênese.
- **Depois do plano aprovado,** troque o `README.md` pelo do projeto, seguindo [`padroes/documentacao.md`](padroes/documentacao.md), e remova o `CONTRIBUTING.md`, que trata só do Gênese. Pergunte qual licença usar antes de mexer no `LICENSE`.
- **Mantenha** `AGENTS.md`, os arquivos que apontam para ele, `skills/`, `padroes/`, `design-systems/` e `checklists/`.

---

## 2. O fluxo

| Etapa | O que fazer | Skill |
|---|---|---|
| 1. Triagem | Conversar e decidir o tipo e o porte | `triagem-de-projeto` + `brainstorming` |
| 2. Plano | Escrever spec e plano; pedir aprovação | `writing-plans` |
| 3. Design | Escolher o design system e planejar as telas | `design-systems/` + `impeccable` |
| 4. Construção | Implementar com teste antes do código | `test-driven-development` + `padroes/` |
| 5. Motion | Animar só onde ajuda | skills do Emil Kowalski |
| 6. Ver | Abrir no navegador, tirar print e corrigir | Playwright ou Chrome DevTools |
| 7. Auditoria | Rodar regras e checklists | `web-design-guidelines` + `owasp-security` + `checklists/` |
| 8. Review | Revisar antes de finalizar | `requesting-code-review` |
| 9. Finalizar | Fechar a branch | `finishing-a-development-branch` |

**No projeto pequeno, o fluxo encurta:** conversa, resumo de até 10 linhas aprovado, construção, teste da regra principal e conferência na tela. Dispense spec em arquivo, `writing-plans`, subagentes, motion e branch separada, mesmo que uma skill peça.

Para bug, comece pela skill `systematic-debugging`, não pelo código.

---

## 3. Regras de visual

- **Sem cara de IA.** Proibido gradiente roxo-rosa, glow, brilho, glassmorphism e sombra exagerada sem motivo.
- **Moderno, mas contido.** Prefira tipografia forte, espaço em branco e hierarquia clara a efeitos.
- **Storytelling.** Em site, cada seção responde a uma pergunta do visitante, em ordem lógica.
- **Experiência acima do efeito.** Animação só quando ajuda a entender ou dá retorno de uma ação.
- **Leis de UX.** Toda tela segue a skill [`skills/leis-de-ux`](skills/leis-de-ux/SKILL.md).

### Qual design system usar

Formulário de contato dentro de um site segue o visual do site.

| Tipo | Design system |
|---|---|
| Site | Um do [Awesome Design MD](https://github.com/VoltAgent/awesome-design-md), escolhido com a pessoa |
| Sistema ou desktop, **de qualquer porte**, e toda tela de cadastro ou preenchimento | [`design-systems/twenty-style`](design-systems/twenty-style/DESIGN.md) |
| Tela de login | Sempre [`skills/tela-de-login`](skills/tela-de-login/SKILL.md) |

---

## 4. Regras de código

Os padrões ficam em [`padroes/`](padroes). Primeiro defina o porte com [`porte-do-projeto.md`](padroes/porte-do-projeto.md). Depois **leia só o que a tabela pede**:

| Padrão | Pequeno | Médio | Grande | Quando vale |
|---|:---:|:---:|:---:|---|
| [`porte-do-projeto.md`](padroes/porte-do-projeto.md) | ● | ● | ● | Sempre, já na triagem |
| [`bibliotecas.md`](padroes/bibliotecas.md) | ● | ● | ● | Sempre |
| [`codigo-e-git.md`](padroes/codigo-e-git.md) | ● | ● | ● | Sempre |
| [`qualidade-e-testes.md`](padroes/qualidade-e-testes.md) | ● | ● | ● | Sempre; no pequeno, só o mínimo do porte |
| [`documentacao.md`](padroes/documentacao.md) | ○ | ● | ● | Outra pessoa vai usar ou manter |
| [`dependencias.md`](padroes/dependencias.md) | ○ | ● | ● | Biblioteca fora do catálogo |
| [`front-end.md`](padroes/front-end.md) | ● | ● | ● | Tem tela em HTML |
| [`acessibilidade.md`](padroes/acessibilidade.md) | ○ | ● | ● | Tem tela que outras pessoas usam |
| [`estilo-de-site.md`](padroes/estilo-de-site.md) | ● | ● | ● | É site |
| [`seo.md`](padroes/seo.md) | ● | ● | ● | É site público |
| [`performance.md`](padroes/performance.md) | ○ | ● | ● | É site público, ou há muito dado ou uso |
| [`internacionalizacao.md`](padroes/internacionalizacao.md) | ○ | ○ | ● | Mostra data e valor, ou tem outro idioma |
| [`arquitetura.md`](padroes/arquitetura.md) | — | ● | ● | Tem back-end |
| [`system-design.md`](padroes/system-design.md) | — | ○ | ● | Várias peças ou integrações |
| [`back-end.md`](padroes/back-end.md) | ○ | ● | ● | Tem API ou servidor |
| [`api.md`](padroes/api.md) | ○ | ● | ● | Tem API |
| [`dados-e-migracoes.md`](padroes/dados-e-migracoes.md) | ○ | ● | ● | Tem banco de dados |
| [`erros-e-resiliencia.md`](padroes/erros-e-resiliencia.md) | ○ | ● | ● | Chama outro sistema ou recebe pagamento |
| [`seguranca.md`](padroes/seguranca.md) | ○ | ● | ● | Fica na internet, tem login ou recebe arquivo |
| [`privacidade-lgpd.md`](padroes/privacidade-lgpd.md) | ○ | ○ | ○ | Guarda dado de outras pessoas |
| [`configuracao-e-segredos.md`](padroes/configuracao-e-segredos.md) | ○ | ● | ● | Usa senha ou chave |
| [`backup-e-recuperacao.md`](padroes/backup-e-recuperacao.md) | ○ | ● | ● | Guarda dado que não dá para refazer |
| [`observabilidade.md`](padroes/observabilidade.md) | — | ○ | ● | Roda em servidor e alguém depende dele |
| [`ci-cd.md`](padroes/ci-cd.md) | — | ○ | ● | Tem publicação frequente ou mais de uma pessoa no código |
| [`versionamento.md`](padroes/versionamento.md) | — | ○ | ● | Quem usa precisa saber a versão |

● leia, se o projeto se encaixa em "Quando vale" · ○ não é comum nesse porte; leia só se "Quando vale" for claramente o caso · — dispense

Cada padrão diz o que usar, o que **não** usar e como conferir. Quando um padrão pedir mais do que o porte precisa, **vale o porte**, menos em segurança, dado pessoal e perda de dados. No plano, liste os padrões que vai seguir e qualquer exceção, com o motivo.

### Aproveite o que já existe

Antes de criar algo do zero, siga a ordem de [`bibliotecas.md`](padroes/bibliotecas.md): o que já está no projeto, o que a linguagem faz, biblioteca pronta e, só então, código próprio.

O Gênese em si é só instrução e não traz biblioteca instalada. Cada projeto instala **apenas** o que está no plano aprovado.

### Stack

O ponto de partida depende do porte, na tabela "O que muda em cada porte" de [`porte-do-projeto.md`](padroes/porte-do-projeto.md). Para médio: **HTML, CSS e JavaScript com bibliotecas prontas** no front e **FastAPI + SQL Server (pyodbc)** no back. Sair do ponto de partida exige um motivo dito no plano.

---

## 5. Quem manda em quê

Várias skills tratam do mesmo assunto. Quando discordarem:

| Assunto | Decide | Só consulta |
|---|---|---|
| Fluxo e planejamento | Superpowers | `impeccable shape` |
| Layout e UI | `impeccable` | `frontend-design`, `taste-skill` |
| Animação | skills do Emil Kowalski | `impeccable animate` |
| Princípios de UX | `leis-de-ux` | `designer-skills` |
| Auditoria visual | `web-design-guidelines` | — |
| Segurança | `owasp-security` | OWASP Secure Agent Playbook (só se houver agente de IA) |
| SEO | `claude-seo` | `padroes/seo.md`, `checklists/seo-e-geo.md` |

---

## 6. Como escrever

- **Na conversa:** curto e direto. A skill `caveman` pode ser usada aqui.
- **Em spec, plano, README, commit e texto de interface:** completo e claro. **Nunca** use `caveman` nesses textos.
- Idioma padrão: **português do Brasil**.

---

## 7. Antes de dizer que terminou

Não diga "pronto" sem:

1. Rodar os testes e mostrar que passaram.
2. Abrir a tela no navegador e olhar o print.
3. Rodar o checklist do tipo de projeto, em [`checklists/`](checklists). No pequeno, só os itens que fazem sentido.
4. Rodar a seção "Como conferir" de cada padrão listado no plano.
5. Listar o que ficou de fora, se algo ficou.
