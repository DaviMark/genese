---
name: tela-de-login
description: Use sempre que for criar ou alterar uma tela de login, cadastro ou recuperação de senha. Define o layout dividido meio a meio e as regras de segurança da tela.
---

# Tela de login

## Regra principal

**Proibido** o layout de card centralizado com inputs no meio da tela.

A tela é **dividida meio a meio**:

```
┌──────────────────────────────┬──────────────────────────────┐
│                              │                              │
│   Logo                       │                              │
│                              │        Entrar                │
│   O que você vai             │                              │
│   encontrar aqui dentro      │        E-mail                │
│                              │        [                  ]  │
│   ┌──────────────────────┐   │                              │
│   │                      │   │        Senha                 │
│   │  Prévia real da      │   │        [                  ]  │
│   │  plataforma          │   │                              │
│   │  (print, dashboard,  │   │        Esqueci a senha       │
│   │   lista de recursos) │   │                              │
│   │                      │   │        [     Entrar      ]   │
│   └──────────────────────┘   │                              │
│                              │                              │
└──────────────────────────────┴──────────────────────────────┘
        ESQUERDA: contexto              DIREITA: ação
```

## Lado esquerdo: o que a pessoa vai encontrar

- Logo e nome da plataforma no topo.
- Uma frase curta dizendo **para que serve** a plataforma.
- **Prévia real** do que existe lá dentro: um print do painel, uma tabela de exemplo ou de três a quatro recursos com ícone. Nada de ilustração genérica de banco de imagens.
- Fundo levemente diferente do lado direito (um cinza bem claro ou a cor da marca com pouca saturação). Sem gradiente chamativo.

## Lado direito: o formulário

- Título simples: "Entrar".
- Campos com `<label>` visível acima do input. Placeholder não substitui label.
- Campo de e-mail com `type="email"` e `autocomplete="email"`.
- Campo de senha com `autocomplete="current-password"` e botão para mostrar a senha.
- Link "Esqueci a senha" perto do campo de senha.
- Um único botão primário, largura total do formulário, com no mínimo 44px de altura.
- Mensagem de erro abaixo do campo, em texto, não só em cor.
- Estado de carregamento no botão enquanto envia.

## No celular

Abaixo de 768px, o lado esquerdo vira um **cabeçalho curto** acima do formulário: logo e a frase de propósito. A prévia some. O formulário ocupa a tela.

## Segurança da tela

- A mensagem de erro é sempre genérica: **"E-mail ou senha incorretos."** Nunca diga qual dos dois está errado.
- Limite de tentativas no back-end, com bloqueio temporário.
- Formulário enviado por POST, nunca com senha na URL.
- Proteção contra CSRF.
- Sessão em cookie `HttpOnly`, `Secure` e `SameSite=Lax`.
- Ver [`padroes/seguranca.md`](../../padroes/seguranca.md).

## Auditoria

- [ ] Layout dividido, sem card central?
- [ ] O lado esquerdo mostra uma prévia real da plataforma?
- [ ] Todos os campos têm label visível?
- [ ] O botão primário tem pelo menos 44px?
- [ ] A mensagem de erro é genérica?
- [ ] No celular, o formulário aparece sem precisar rolar?
