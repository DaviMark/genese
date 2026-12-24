<div align="center">

# Gênese

**Conte a ideia. A IA já sabe como construir direito.**

O Gênese é um pacote de regras prontas. Você manda o link para a sua IA,
e ela passa a conversar, desenhar, programar e conferir como um bom time faria.

[**Começar agora →**](#comece-em-1-minuto)

<picture>
  <source media="(max-width: 640px)" srcset="docs/imagens/capa-celular.png">
  <img src="docs/imagens/capa.png" alt="À esquerda, uma conversa: a pessoa diz que um cliente quer controlar os banhos do pet shop, a IA pergunta o que dá problema e pede aprovação. À direita, o sistema construído, com a lista de banhos do dia." width="100%">
</picture>

<sub>Funciona com Claude Code · Codex · Gemini CLI · Antigravity · GitHub Copilot</sub>

</div>

---

## Como funciona

<picture>
  <source media="(max-width: 640px)" srcset="docs/imagens/passos-celular.png">
  <img src="docs/imagens/passos.png" alt="Quatro passos. 1: conte a ideia do seu jeito. 2: aprove o resumo que a IA faz. 3: mostre a tela ao cliente antes de construir. 4: receba construído, testado e conferido." width="100%">
</picture>

Nada é construído sem o seu sim. E, se você voltar outro dia, qualquer chat continua de onde o outro parou.

---

## Comece em 1 minuto

**1.** Abra sua IA em uma pasta ou repositório novo.

**2.** Mande esta mensagem, trocando a última linha pela sua ideia:

```
Use https://github.com/DaviMark/genese como base deste projeto.
Copie as regras para cá e siga o AGENTS.md.
Quero controlar os banhos agendados de um pet shop.
```

**3.** Responda às perguntas. Não sabe uma resposta? Ela escreve a pergunta pronta para você mandar ao cliente.

**Vai continuar depois?** Abra um chat no projeto e diga "continue".

<details>
<summary><b>Quer um resultado ainda melhor?</b> Instale as skills de apoio (opcional)</summary>

Dentro da pasta do projeto:

```bash
./scripts/instalar.sh
```

No Windows, use `.\scripts\instalar.ps1`. A lista completa está em [`docs/skills-e-mcps.md`](docs/skills-e-mcps.md).

</details>

---

## O que já vem pronto

<picture>
  <source media="(max-width: 640px)" srcset="docs/imagens/alicerce-celular.png">
  <img src="docs/imagens/alicerce.png" alt="Uma casa chamada Seu projeto, que pode ser site, sistema, desktop ou script, apoiada em dez blocos: cliente, UX, design e layout, arquitetura, código, dados e backup, segurança, governança, testes e publicação." width="100%">
</picture>

Cada bloco responde a uma pergunta. Clique para ver as regras:

| Bloco | A pergunta que ele responde |
|---|---|
| [**Cliente**](skills/mostrar-ao-cliente/SKILL.md) | É isso mesmo que ele precisa? |
| [**UX**](skills/leis-de-ux/SKILL.md) | Dá para usar sem ninguém explicar? |
| [**Design e layout**](design-systems/README.md) | Está bonito, limpo e sem cara de IA? |
| [**Arquitetura**](padroes/arquitetura.md) | A estrutura tem o tamanho certo? |
| [**Código**](padroes/codigo-e-git.md) | Outra pessoa entende e consegue mexer? |
| [**Dados e backup**](padroes/dados.md) | E se algo for apagado? |
| [**Segurança**](padroes/seguranca.md) | Só entra quem pode? |
| [**Governança**](#governança-em-uma-olhada) | Quem aprova, o que fica registrado e o que a lei pede? |
| [**Testes**](padroes/qualidade-e-testes.md) | Funciona mesmo? |
| [**Publicação**](padroes/publicacao-e-monitoramento.md) | Está no ar? Alguém avisa se cair? |

A IA não lê tudo sempre. Ela abre só o que o seu projeto pede.

### Governança em uma olhada

- **Quem decide:** você. A IA para e espera antes de construir, gastar ou apagar.
- **O que fica registrado:** o combinado, no [`PROJETO.md`](AGENTS.md#memória-do-projeto-projetomd), e as [decisões importantes](padroes/arquitetura.md#registro-de-decisões).
- **O que a lei pede:** cuidados da [LGPD](padroes/privacidade-lgpd.md) e das [licenças de bibliotecas](padroes/bibliotecas.md#antes-de-usar-uma-fora-do-catálogo).

---

## Do tamanho da sua ideia

| | Para | O que você recebe |
|---|---|---|
| **Pequeno** | Algo seu, uma ideia, uma automação | Roda no seu computador, com poucos arquivos |
| **Médio** | Uma equipe | Servidor, login e testes |
| **Grande** | Muitos clientes | Estrutura completa, com monitoramento |

A IA propõe sempre o menor que resolve. Se uma planilha bastar, ela diz.

---

Quer mudar uma regra? Comece pelo [`AGENTS.md`](AGENTS.md). Quer contribuir? Veja o [`CONTRIBUTING.md`](CONTRIBUTING.md).

<div align="center">
<sub>Feito por <a href="https://github.com/DaviMark">Davi</a> · DM Inteligência de Dados</sub>
</div>
