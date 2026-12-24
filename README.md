<div align="center">

# Gênese

**Comece qualquer projeto com a IA já sabendo o que fazer.**

Um modelo de projeto com as regras prontas: conversa, visual, código e segurança.
Você conta a ideia, e a IA pergunta, planeja, constrói e confere.

[**Como usar →**](#como-usar)

<sub>Funciona com Claude Code · Codex · Gemini CLI · Antigravity · GitHub Copilot</sub>

</div>

---

## O que muda

| Sem o Gênese | Com o Gênese |
|---|---|
| Você explica tudo de novo a cada projeto | A IA já lê as regras ao abrir |
| Ela sai escrevendo código | Ela conversa primeiro e mostra uma tela antes de construir |
| Chat novo não sabe de nada | Qualquer chat continua de onde o outro parou |
| Tela com cara de IA | Visual limpo, já definido |
| Estrutura gigante para uma ideia pequena | Estrutura do tamanho do projeto |

---

## Como usar

**1. Abra sua IA em uma pasta ou repositório novo.**

**2. Mande esta mensagem,** trocando a última linha pela sua ideia:

```
Use https://github.com/DaviMark/genese como base deste projeto.
Copie as regras para cá e siga o AGENTS.md.
Quero controlar meus gastos, só no meu computador, com uns gráficos.
```

**3. Aprove o resumo.** Ela copia as regras, faz poucas perguntas e diz o que vai fazer.

**4. Mostre ao cliente.** Ela faz uma tela simples e a mensagem pronta para você mandar. Só constrói depois do sim.

**Vai continuar outro dia?** Abra qualquer chat no projeto e diga "continue". O que foi combinado fica no `PROJETO.md`.

<details>
<summary><b>Primeira vez nesta máquina?</b> Instale as skills de apoio</summary>

Dentro da pasta do projeto:

```bash
./scripts/instalar.sh
```

No Windows, use `.\scripts\instalar.ps1`. A lista completa está em [`docs/skills-e-mcps.md`](docs/skills-e-mcps.md).

</details>

---

## A IA escolhe o tamanho certo

| | Para | O que você recebe |
|---|---|---|
| **Pequeno** | Algo seu, uma ideia, uma automação | Roda no seu computador, com poucos arquivos |
| **Médio** | Uma equipe | Servidor, login e testes |
| **Grande** | Muitos clientes | Estrutura completa, com monitoramento |

Ela sempre propõe o menor que resolve. E, se uma planilha bastar, ela diz.

---

## O que nunca muda

- **Olhou, entendeu.** Tudo se explica em 5 segundos.
- **Nada começa sem você aprovar.**
- **Pronto antes de criar do zero.** Usa boas bibliotecas gratuitas.
- **Sem cara de IA.** Cadastros seguem o visual do [Twenty CRM](design-systems/twenty-style/DESIGN.md).
- **Seguro desde o começo.**

---

## Quer mudar alguma regra?

| Para mudar | Abra |
|---|---|
| Como a IA trabalha | [`AGENTS.md`](AGENTS.md) |
| Como o código é feito | [`padroes/`](padroes) |
| Como as telas ficam | [`design-systems/`](design-systems) |
| O que é conferido no final | [`checklists/`](checklists) |
| Como ela conduz a conversa, o login e a UX | [`skills/`](skills) |

Para contribuir com o Gênese, veja o [`CONTRIBUTING.md`](CONTRIBUTING.md).

<div align="center">
<sub>Feito por <a href="https://github.com/DaviMark">Davi</a> · DM Inteligência de Dados</sub>
</div>
