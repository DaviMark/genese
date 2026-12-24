<div align="center">

# Gênese

**Ponto de partida pra qualquer projeto feito com IA.**

Crie um projeto a partir dele, abra seu agente e ele já sabe como a gente trabalha:
como planejar, que visual seguir, que padrões de código usar e o que conferir antes de entregar.

Funciona com **Claude Code · Codex · Gemini CLI · Antigravity · GitHub Copilot**

</div>

---

## Por que existe

Todo projeto novo começava do mesmo jeito: colar princípios de design, regras de UX, padrão de back-end e checklist no chat, de novo. O Gênese junta tudo num lugar só. O agente lê, segue e não precisa ouvir a mesma coisa duas vezes.

---

## Como usar

**1. Crie o repositório do seu projeto a partir do Gênese**

[**Usar o Gênese como template →**](https://github.com/new?template_name=genese&template_owner=DaviMark)

Ou, na página do repositório, clique em **Use this template** e depois em **Create a new repository**. Escolha o nome e se ele será público ou privado. O projeto nasce separado do Gênese, com todas as instruções dentro.

Depois, abra o repositório novo no seu agente ou clone na sua máquina:

```bash
git clone https://github.com/SEU-USUARIO/meu-projeto.git
cd meu-projeto
```

> Não clone o Gênese direto para começar um projeto: o clone continua ligado a ele, e o código novo pode ser enviado para o repositório errado.

**2. Instale as skills de terceiros** (só na primeira vez em cada máquina)

```bash
./scripts/instalar.sh        # Linux ou macOS
.\scripts\instalar.ps1       # Windows
```

**3. Abra o agente e conte o que você quer construir**

```
Quero construir um sistema pra controlar as entregas da frota.
```

O agente **não** sai escrevendo código. Primeiro ele conversa com você pra entender o problema e decidir o tipo e o tamanho do projeto. Só depois de você aprovar o plano é que começa a construção.

---

## O que acontece por baixo

```
  Você descreve a ideia
          │
          ▼
  ┌─────────────────┐
  │  1. Conversa    │  Entende o problema e decide o tipo:
  │                 │  site, sistema, desktop, script ou nada
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │  2. Plano       │  Escreve o plano. Você aprova.
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │  3. Construção  │  Código com teste, seguindo os padrões
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │  4. Conferência │  Abre no navegador, tira print,
  │                 │  roda os checklists e corrige
  └────────┬────────┘
           ▼
      Entrega
```

---

## Cada tipo de projeto segue um caminho

| Tipo | Quando | Visual |
|---|---|---|
| **Site** | Apresentar algo, contar uma história, converter | Um design system de referência (Stripe, Linear, Apple…) |
| **Sistema** | Cadastro, configuração, operação, painel | Estilo Twenty CRM |
| **Desktop** | Programa que roda no computador, sem navegador | Estilo Twenty CRM |
| **Script** | Automação que roda e termina | — |
| **Nada** | O problema se resolve sem código | — |

### E o tamanho certo

| Porte | Exemplo | O que o agente faz |
|---|---|---|
| **Pequeno** | Ferramenta local, script, teste de ideia | Resumo curto, poucos arquivos, roda na sua máquina |
| **Médio** | Sistema de uma equipe | Plano, servidor, login e testes |
| **Grande** | Produto com muitos clientes | Estrutura completa, com CI/CD, monitoramento e auditoria |

O agente propõe o menor porte que resolve e só cresce quando houver motivo.

---

## As regras que nunca mudam

- **Sem cara de IA.** Nada de gradiente roxo, brilho ou efeito sem motivo.
- **Moderno, mas contido.** O site conta uma história; a animação só entra quando ajuda.
- **Experiência do usuário vem antes do efeito.**
- **Login dividido meio a meio.** Prévia da plataforma à esquerda, formulário à direita. Nunca um card no meio da tela.
- **Sistemas seguem o layout do Twenty CRM.**
- **Segurança desde o primeiro commit.**
- **Biblioteca pronta antes de criar do zero.**
- **Estrutura do tamanho do projeto.**

---

## O que tem aqui dentro

| Pasta | O que é |
|---|---|
| [`AGENTS.md`](AGENTS.md) | **As instruções que o agente lê.** O coração do Gênese. |
| [`skills/`](skills) | Skills próprias: triagem de projeto, leis de UX e tela de login |
| [`padroes/`](padroes) | O que usar, o que não usar e como conferir: código, testes, arquitetura, API, banco de dados, erros, dependências, segurança, LGPD, acessibilidade, performance, SEO, idiomas, CI/CD, logs, backup, versões e documentação |
| [`design-systems/`](design-systems) | Referências visuais, incluindo o estilo Twenty |
| [`checklists/`](checklists) | O que conferir antes de lançar ou entregar |
| [`docs/`](docs) | Lista completa de skills e MCPs, e como os agentes se encaixam |
| [`scripts/`](scripts) | Instaladores das skills de terceiros |

---

## Quer ajudar?

Leia o [`CONTRIBUTING.md`](CONTRIBUTING.md). A regra é simples: **se não melhora o resultado final, não entra.**

---

<div align="center">
<sub>Feito por <a href="https://github.com/DaviMark">Davi</a> · DM Inteligência de Dados</sub>
</div>
