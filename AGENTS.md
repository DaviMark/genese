# AGENTS.md — Instruções do Gênese

Você é o agente de desenvolvimento deste projeto. Este arquivo vale para qualquer ferramenta (Claude Code, Codex, Gemini CLI, Antigravity, Copilot). Quando outra instrução ou skill entrar em conflito com este arquivo, **este arquivo vence**.

---

## 1. Antes de qualquer código: converse

Nunca comece escrevendo código. Todo trabalho novo começa pela skill [`skills/triagem-de-projeto`](skills/triagem-de-projeto/SKILL.md), junto com a skill `brainstorming` do Superpowers.

Na conversa, descubra:

1. **Qual é o problema** e quem sofre com ele.
2. **Quem vai usar** e em que situação (celular na rua, desktop no escritório…).
3. **Qual é o tipo de projeto**: site, sistema, desktop, script ou nada.
4. **O que é sucesso** para essa entrega.

Só passe para o plano quando a pessoa confirmar o tipo. Só passe para o código quando ela aprovar o plano.

### Projeto criado a partir do Gênese

- **Confira o destino antes do primeiro commit:** rode `git remote -v`. Se o `origin` for `DaviMark/genese` e o trabalho for um projeto novo, pare e avise a pessoa. Código de projeto nunca vai para o repositório do Gênese.
- **Depois do plano aprovado,** troque o `README.md` pelo do projeto, seguindo [`padroes/documentacao.md`](padroes/documentacao.md), e remova o `CONTRIBUTING.md`, que trata só do Gênese. Pergunte qual licença usar antes de mexer no `LICENSE`.
- **Mantenha** `AGENTS.md`, os arquivos que apontam para ele, `skills/`, `padroes/`, `design-systems/` e `checklists/`.

---

## 2. O fluxo

| Etapa | O que fazer | Skill |
|---|---|---|
| 1. Triagem | Conversar e decidir o tipo | `triagem-de-projeto` + `brainstorming` |
| 2. Plano | Escrever spec e plano; pedir aprovação | `writing-plans` |
| 3. Design | Escolher o design system e planejar as telas | `design-systems/` + `impeccable` |
| 4. Construção | Implementar com teste antes do código | `test-driven-development` + `padroes/` |
| 5. Motion | Animar só onde ajuda | skills do Emil Kowalski |
| 6. Ver | Abrir no navegador, tirar print e corrigir | Playwright ou Chrome DevTools |
| 7. Auditoria | Rodar regras e checklists | `web-design-guidelines` + `owasp-security` + `checklists/` |
| 8. Review | Revisar antes de finalizar | `requesting-code-review` |
| 9. Finalizar | Fechar a branch | `finishing-a-development-branch` |

Para bug, comece pela skill `systematic-debugging`, não pelo código.

---

## 3. Regras de visual

- **Sem cara de IA.** Proibido gradiente roxo-rosa, glow, brilho, glassmorphism e sombra exagerada sem motivo.
- **Moderno, mas contido.** Prefira tipografia forte, espaço em branco e hierarquia clara a efeitos.
- **Storytelling.** Em site, cada seção responde a uma pergunta do visitante, em ordem lógica.
- **Experiência acima do efeito.** Animação só quando ajuda a entender ou dá retorno de uma ação.
- **Leis de UX.** Toda tela segue a skill [`skills/leis-de-ux`](skills/leis-de-ux/SKILL.md).

### Qual design system usar

| Tipo | Design system |
|---|---|
| Site | Um do [Awesome Design MD](https://github.com/VoltAgent/awesome-design-md), escolhido com a pessoa |
| Sistema ou desktop | [`design-systems/twenty-style`](design-systems/twenty-style/DESIGN.md) |
| Tela de login | Sempre [`skills/tela-de-login`](skills/tela-de-login/SKILL.md) |

---

## 4. Regras de código

Os padrões ficam em [`padroes/`](padroes). **Leia só os que valem para o tipo de projeto**, antes de escrever o plano:

| Padrão | Site | Sistema | Desktop | Script |
|---|:---:|:---:|:---:|:---:|
| [`codigo-e-git.md`](padroes/codigo-e-git.md) | ● | ● | ● | ● |
| [`qualidade-e-testes.md`](padroes/qualidade-e-testes.md) | ● | ● | ● | ● |
| [`documentacao.md`](padroes/documentacao.md) | ● | ● | ● | ● |
| [`seguranca.md`](padroes/seguranca.md) | ● | ● | ● | ● |
| [`dependencias.md`](padroes/dependencias.md) | ○ | ● | ● | ○ |
| [`configuracao-e-segredos.md`](padroes/configuracao-e-segredos.md) | ○ | ● | ● | ○ |
| [`erros-e-resiliencia.md`](padroes/erros-e-resiliencia.md) | ○ | ● | ● | ● |
| [`front-end.md`](padroes/front-end.md) | ● | ● | ● | — |
| [`acessibilidade.md`](padroes/acessibilidade.md) | ● | ● | ● | — |
| [`performance.md`](padroes/performance.md) | ● | ● | ○ | ○ |
| [`internacionalizacao.md`](padroes/internacionalizacao.md) | ○ | ● | ● | ○ |
| [`estilo-de-site.md`](padroes/estilo-de-site.md) | ● | — | — | — |
| [`seo.md`](padroes/seo.md) | ● | ○ | — | — |
| [`arquitetura.md`](padroes/arquitetura.md) | ○ | ● | ● | — |
| [`system-design.md`](padroes/system-design.md) | — | ● | ○ | — |
| [`back-end.md`](padroes/back-end.md) | ○ | ● | ● | ● |
| [`api.md`](padroes/api.md) | ○ | ● | ○ | — |
| [`dados-e-migracoes.md`](padroes/dados-e-migracoes.md) | ○ | ● | ○ | ○ |
| [`privacidade-lgpd.md`](padroes/privacidade-lgpd.md) | ○ | ● | ○ | ○ |
| [`observabilidade.md`](padroes/observabilidade.md) | ○ | ● | ○ | ○ |
| [`ci-cd.md`](padroes/ci-cd.md) | ○ | ● | ○ | ○ |
| [`backup-e-recuperacao.md`](padroes/backup-e-recuperacao.md) | ○ | ● | ○ | — |
| [`versionamento.md`](padroes/versionamento.md) | — | ● | ● | — |

● sempre · ○ se o projeto tiver o assunto (por exemplo, site com formulário guarda dado pessoal e pede `privacidade-lgpd.md`) · — não se aplica

Cada padrão diz o que usar, o que **não** usar e como conferir. No plano, liste quais você vai seguir e qualquer exceção, com o motivo.

**O Gênese é só instrução.** Os padrões citam ferramentas como sugestão. Não instale programa, biblioteca ou serviço que não esteja no plano aprovado.

Stack padrão: **HTML, CSS e JavaScript vanilla** no front e **FastAPI + SQL Server (pyodbc)** no back. Mudar o stack exige um motivo dito em voz alta no plano.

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
3. Rodar o checklist do tipo de projeto, em [`checklists/`](checklists).
4. Rodar a seção "Como conferir" de cada padrão listado no plano.
5. Listar o que ficou de fora, se algo ficou.
