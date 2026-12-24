---
name: triagem-de-projeto
description: Use no início de qualquer trabalho novo, antes de planejar ou escrever código. Conversa com a pessoa para entender o problema e decidir se o projeto é um site, um sistema, um desktop, um script ou se não precisa de código.
---

# Triagem de projeto

O objetivo é **não construir a coisa errada**. Um site bonito não resolve um problema que pedia uma planilha. Use junto com a skill `brainstorming` do Superpowers.

## Como conduzir

Faça **uma pergunta por vez** e espere a resposta. Não despeje um questionário.

1. **Problema.** "Que problema você quer resolver, e quem sofre com ele hoje?"
2. **Usuário.** "Quem vai usar? Em que lugar e em que aparelho?"
3. **Frequência.** "Vai ser usado todo dia, de vez em quando ou uma vez só?"
4. **Dados.** "A pessoa vai cadastrar ou editar informação, ou só consultar?"
5. **Acesso.** "Precisa de login? Mais de um perfil de acesso?"
6. **Sucesso.** "Como você vai saber que funcionou?"

## Como decidir o tipo

| Se… | Tipo |
|---|---|
| O objetivo é apresentar, explicar, vender ou contar uma história para quem não conhece | **Site** |
| Pessoas vão cadastrar, editar, consultar ou configurar dados com frequência | **Sistema** |
| Precisa rodar sem internet, acessar arquivos locais ou ser entregue como `.exe` | **Desktop** |
| É uma tarefa automática que roda e termina, sem tela | **Script** |
| Uma planilha, um formulário pronto ou uma ferramenta existente resolve | **Nada** — diga isso |

Se ficar entre dois tipos, explique a diferença em uma frase e pergunte qual a pessoa prefere.

## O que cada tipo carrega

| Tipo | Design system | Checklists | Skills extras |
|---|---|---|---|
| Site | Awesome Design MD (escolher com a pessoa) | `site-pre-lancamento`, `seo-e-geo`, `entrega-cliente` | `claude-seo` |
| Sistema | `twenty-style` | `saas-pre-lancamento` | `tela-de-login`, `owasp-security` |
| Desktop | `twenty-style` | `saas-pre-lancamento` (partes que se aplicam) | `owasp-security` |
| Script | — | — | `padroes/back-end.md` |

Os padrões de `padroes/` que valem para cada tipo estão na tabela da seção 4 do [`AGENTS.md`](../../AGENTS.md).

## Saída da triagem

Feche com um resumo de no máximo seis linhas e peça confirmação:

```
Problema:  …
Usuário:   …
Tipo:      Sistema
Visual:    twenty-style
Login:     Sim, dois perfis (admin e operador)
Sucesso:   …

Posso seguir para o plano?
```
