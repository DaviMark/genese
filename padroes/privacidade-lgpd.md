# Padrão de privacidade e LGPD

Vale para todo projeto que guarda **dado pessoal**: qualquer informação que identifica alguém ou permite identificar, como nome, e-mail, CPF, telefone, IP e localização.

> Isto é orientação técnica, não parecer jurídico. O agente implementa e aponta dúvidas; base legal, contrato e política de privacidade são aprovados por uma pessoa responsável.

## Antes de criar o campo

Todo dado pessoal entra em uma tabela em `docs/dados-pessoais.md`:

| Dado | Para quê | Base legal | Quem acessa | Por quanto tempo |
|---|---|---|---|---|
| E-mail | Login e avisos do pedido | Execução de contrato | Suporte, admin | Enquanto a conta existir |
| Telefone | Contato comercial | Consentimento | Vendas | Até a pessoa retirar o consentimento |

**Se não souber preencher "Para quê", não peça o dado.**

Consentimento é só uma das bases legais (art. 7º). Não o use quando o dado é indispensável para o contrato ou exigido por lei.

## Dado sensível e crianças

- **Sensível** (art. 11): saúde, biometria, religião, raça, opinião política, filiação sindical, genética e vida sexual. Evite. Se for indispensável, pare e confirme com a pessoa responsável antes de construir.
- **Criança e adolescente** (art. 14): o tratamento segue o melhor interesse deles. Para criança, também pare e confirme como será o consentimento de um dos pais ou responsável.

## O sistema precisa permitir

Direitos da pessoa (art. 18):

- Ver e exportar os próprios dados.
- Corrigir dado errado.
- Retirar o consentimento com a mesma facilidade com que deu.
- Pedir a exclusão. O que a lei manda guardar, como nota fiscal, fica, e a pessoa é informada.
- Saber com quem os dados foram compartilhados.
- Encontrar o contato do encarregado (DPO) ou o canal de atendimento.

## Regras de construção

- **Consentimento:** caixa desmarcada, uma por finalidade, com registro de data e versão do texto.
- **Cookies:** o que não é essencial só carrega depois do aceite. "Recusar" tem o mesmo destaque que "Aceitar".
- **Prazo:** cada dado tem data para sair, e a limpeza é automática.
- **Exclusão:** apaga ou anonimiza de verdade, incluindo arquivos e cópias em outros sistemas. Defina quando some do backup.
- **Tela:** CPF e telefone mascarados (`***.456.789-**`) para quem não precisa ver tudo.
- **Homologação e testes:** só dado inventado ou anonimizado.
- **Exportação em massa:** só com permissão própria e registro de auditoria.
- **Serviços de terceiros**, inclusive IA: anote quais dados recebem, para quê e em que país ficam. Dado de cliente só vai para serviço previsto no plano.

## Registros de acesso

O Marco Civil da Internet (Lei 12.965/2014, art. 15) obriga empresas que oferecem aplicação de internet a guardar os registros de acesso (data, hora e IP) por **seis meses**, em sigilo. Guarde só isso, com acesso restrito, e separado do log técnico.

## Se vazar

1. Contenha: feche o acesso e troque as chaves.
2. Preserve os registros. Não apague nada.
3. Levante quais dados, de quantas pessoas e desde quando.
4. Avise imediatamente a pessoa responsável. Com risco ou dano relevante, a comunicação à ANPD e às pessoas afetadas deve sair em até **três dias úteis** (Resolução CD/ANPD nº 15/2024).

O agente nunca comunica incidente por conta própria.

## Não use

- "Ao continuar, você concorda" como consentimento.
- Campo de CPF ou data de nascimento "porque pode ser útil".
- Dado pessoal em URL, log, título de página ou ferramenta de análise.
- Cópia do banco de produção na máquina de alguém.

## Como conferir

- [ ] `docs/dados-pessoais.md` bate com os campos do banco
- [ ] Exportar e excluir a própria conta funciona de ponta a ponta
- [ ] Antes do aceite, nenhum cookie não essencial foi criado
- [ ] A política de privacidade descreve o que o sistema realmente faz
- [ ] As dúvidas jurídicas foram listadas para a pessoa responsável
