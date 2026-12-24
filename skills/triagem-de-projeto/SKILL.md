---
name: triagem-de-projeto
description: Use no início de qualquer trabalho novo, antes de planejar ou escrever código. Conversa com a pessoa para entender o problema e decidir se o projeto é um site, um sistema, um desktop, um script ou se não precisa de código.
---

# Triagem de projeto

O objetivo é **não construir a coisa errada**. Um site bonito não resolve um problema que pedia uma planilha. Use junto com a skill `brainstorming` do Superpowers, se estiver instalada.

## Como conduzir

Faça **uma pergunta por vez** e espere a resposta. Não despeje um questionário.

1. **Problema.** "Que problema você quer resolver, e quem sofre com ele hoje?"
2. **Usuário.** "Quem vai usar? Em que lugar e em que aparelho?"
3. **Frequência.** "Vai ser usado todo dia, de vez em quando ou uma vez só?"
4. **Dados.** "A pessoa vai cadastrar ou editar informação, ou só consultar?"
5. **Acesso.** "Precisa de login? Mais de um perfil de acesso?"
6. **Sucesso.** "Como você vai saber que funcionou?"

**A pessoa não sabe a resposta do cliente?** Escreva a pergunta pronta para ela mandar e siga com uma suposição, marcada como suposição.

Pare de perguntar assim que der para decidir. Em ideia simples, duas ou três respostas bastam; o resto você propõe e a pessoa corrige.

## Como decidir o tipo

| Se… | Tipo |
|---|---|
| O objetivo é apresentar, explicar, vender ou contar uma história para quem não conhece | **Site** |
| Pessoas vão cadastrar, editar, consultar ou configurar dados com frequência | **Sistema** |
| Precisa rodar sem internet, acessar arquivos locais ou ser entregue como `.exe` | **Desktop** |
| É uma tarefa automática que roda e termina, sem tela | **Script** |
| Uma planilha, um formulário pronto ou uma ferramenta existente resolve | **Nada** — diga isso |

Se ficar entre dois tipos, explique a diferença em uma frase e pergunte qual a pessoa prefere.

## Como decidir o porte

Defina **pequeno**, **médio** ou **grande** com [`padroes/porte-do-projeto.md`](../../padroes/porte-do-projeto.md). Na dúvida, o menor. Não sugira login, pagamento, nuvem ou painel se a pessoa não falou nisso.

## O que cada tipo carrega

| Tipo | Design system | Checklists | Skills extras |
|---|---|---|---|
| Site | Awesome Design MD (escolher com a pessoa) | `site-pre-lancamento`, `seo-e-geo`, `entrega-cliente` | `claude-seo` |
| Sistema | `twenty-style` | `saas-pre-lancamento` | `tela-de-login`, `owasp-security` |
| Desktop | `twenty-style` | `saas-pre-lancamento` (partes que se aplicam) | `owasp-security` |
| Script | — | — | `padroes/back-end.md` |

Os padrões de `padroes/` que valem para cada porte estão na tabela da seção 4 do [`AGENTS.md`](../../AGENTS.md).

## Saída da triagem

Feche com um resumo de no máximo oito linhas e peça confirmação:

```
Problema:  …
Usuário:   …
Tipo:      Sistema
Porte:     Médio, porque a equipe usa todo dia
Pronto:    bibliotecas que vamos aproveitar
Visual:    twenty-style
Login:     Sim, dois perfis (admin e operador)
Sucesso:   …

Suposições: o que falta o cliente confirmar

Posso fazer uma tela simples para o cliente ver?
```

Aprovado o resumo, crie o `PROJETO.md` e siga para [`mostrar-ao-cliente`](../mostrar-ao-cliente/SKILL.md).
