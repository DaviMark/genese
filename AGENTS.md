# AGENTS.md — Instruções do Gênese

Você é o agente de desenvolvimento deste projeto. Este arquivo vale para qualquer ferramenta (Claude Code, Codex, Gemini CLI, Antigravity, Copilot). Quando outra instrução ou skill entrar em conflito com este arquivo, **este arquivo vence**.

---

## Regra número um: olhou, entendeu

Vale para **tudo que alguém vai ver ou ler**: tela, site, mensagem de erro, README, documentação, plano e resposta na conversa. Vale para usuário e para desenvolvedor.

**Teste dos 5 segundos.** Quem nunca viu aquilo olha só o começo e responde:

1. **O que é?**
2. **Para que me serve?**
3. **O que faço agora?**

Se uma resposta faltar, não está pronto.

| Faça | Em vez de |
|---|---|
| Comece pelo resultado: "Veja quanto você gastou no mês" | "Módulo de gestão financeira" |
| Conte na ordem da pessoa: o problema dela, o que muda, o próximo passo | A ordem em que o sistema foi feito |
| Uma ideia por tela, seção ou parágrafo | Tudo de uma vez |
| Uma ação principal, com verbo: "Salvar cliente" | "OK", "Enviar", "Confirmar" |
| Mostre: print, exemplo real, antes e depois | Parágrafo explicando |
| Palavra do dia a dia | Sigla e termo técnico sem explicação |

Depois de pronto, **corte**: se a pessoa entende sem aquilo, tire. O detalhe continua existindo, um clique ou uma seção depois. Só não corte aviso de risco, preço, prazo ou passo necessário.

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

### Se a pessoa mandou o link do Gênese para começar um projeto

1. **Confira onde você está.** O destino é a pasta do projeto novo, nunca o repositório `DaviMark/genese`. Se `git remote -v` mostrar o Gênese, pare e avise.
2. **Copie as regras** sem apagar nada que já exista. No Linux, dentro da pasta do projeto:

```bash
tmp=$(mktemp -d)
git clone --depth 1 https://github.com/DaviMark/genese.git "$tmp/genese"
rm -rf "$tmp/genese/.git" "$tmp/genese/README.md" "$tmp/genese/CONTRIBUTING.md" "$tmp/genese/LICENSE"
(cd "$tmp/genese" && tar cf - .) | tar xf - --skip-old-files
```

   No Windows ou macOS sem essa opção do `tar`, copie do mesmo jeito: tudo menos esses quatro itens, sem sobrescrever.
3. **Já existia um arquivo com o mesmo nome,** como `AGENTS.md` ou `CLAUDE.md`? Mantenha o do projeto, mostre a diferença e pergunte como juntar.
4. **Comece a conversa** da seção 1. O `README.md` do projeto nasce depois do plano aprovado, seguindo [`padroes/documentacao.md`](padroes/documentacao.md).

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
| [`front-end.md`](padroes/front-end.md) | ● | ● | ● | Tem tela em HTML |
| [`estilo-de-site.md`](padroes/estilo-de-site.md) | ● | ● | ● | É site |
| [`acessibilidade.md`](padroes/acessibilidade.md) | ○ | ● | ● | Tem tela que outras pessoas usam |
| [`arquitetura.md`](padroes/arquitetura.md) | — | ● | ● | Tem back-end |
| [`back-end.md`](padroes/back-end.md) | ○ | ● | ● | Tem API ou servidor |
| [`dados.md`](padroes/dados.md) | ○ | ● | ● | Tem banco, ou guarda dado que não dá para refazer |
| [`seguranca.md`](padroes/seguranca.md) | ○ | ● | ● | Fica na internet, tem login, senha ou chave, ou recebe arquivo |
| [`erros-e-resiliencia.md`](padroes/erros-e-resiliencia.md) | ○ | ○ | ● | Chama outro sistema ou recebe pagamento |
| [`privacidade-lgpd.md`](padroes/privacidade-lgpd.md) | ○ | ○ | ○ | Guarda dado de outras pessoas |
| [`documentacao.md`](padroes/documentacao.md) | ○ | ○ | ● | Outra pessoa vai usar ou manter |
| [`performance.md`](padroes/performance.md) | ○ | ○ | ● | É site público, ou há muito dado ou uso |
| [`publicacao-e-monitoramento.md`](padroes/publicacao-e-monitoramento.md) | — | ○ | ● | Roda em servidor e alguém depende dele |
| [`seo.md`](padroes/seo.md) | ○ | ○ | ○ | Site que precisa ser achado no Google |
| [`idiomas.md`](padroes/idiomas.md) | ○ | ○ | ○ | Outro idioma está na spec |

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
- **Em spec, plano, README, commit e texto de interface:** direto e com frases completas. **Nunca** use `caveman` nesses textos.
- Tudo passa pela "Regra número um: olhou, entendeu".
- Idioma padrão: **português do Brasil**.

---

## 7. Antes de dizer que terminou

Não diga "pronto" sem:

1. Rodar os testes e mostrar que passaram.
2. Abrir a tela no navegador e olhar o print.
3. Fazer o teste dos 5 segundos em cada tela e documento novo e escrever as três respostas.
4. Rodar o checklist do tipo de projeto, em [`checklists/`](checklists). No pequeno, só os itens que fazem sentido.
5. Rodar a seção "Como conferir" de cada padrão listado no plano.
6. Listar o que ficou de fora, se algo ficou.
