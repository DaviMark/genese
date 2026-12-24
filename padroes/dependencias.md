# Padrão de dependências

Aproveitar biblioteca pronta é o caminho padrão; quais usar está em [`bibliotecas.md`](bibliotecas.md). Este arquivo diz como escolher uma **fora do catálogo** e como cuidar de todas, porque cada uma é código de outra pessoa rodando com as permissões do seu sistema.

## Antes de adicionar

1. A linguagem, o navegador ou uma biblioteca já instalada resolve? Então não adicione outra. Criptografia, autenticação e datas com fuso nunca são feitas à mão.
2. Confira:

| Pergunta | Aceite |
|---|---|
| O nome está certo? | Confirmado na documentação oficial do projeto |
| Está viva? | Versão ou correção nos últimos 12 meses, ou projeto pequeno e estável |
| É usada? | Comunidade real, não só estrelas |
| Tem falha conhecida sem correção? | Não |
| A licença permite? | Veja a tabela abaixo |
| Quanto pesa? | Proporcional ao que resolve |

3. Coloque no plano, com o motivo, e espere a aprovação.

**Regra para o agente:** IA às vezes inventa nome de pacote, e há quem publique código malicioso com esses nomes. Nunca instale um pacote sem confirmar que ele existe no registro oficial e aponta para o repositório certo.

## Licenças

| Licença | Uso em produto fechado |
|---|---|
| MIT, BSD, Apache 2.0, ISC | Pode, mantendo o aviso de licença |
| LGPL, MPL | Pode com condições; registre e confirme |
| GPL, AGPL | Pare e confirme com a pessoa responsável |
| Sem licença, ou "não comercial" | Não use |

Vale também para fonte, ícone, imagem e trecho copiado.

## Versões

- Versão exata fixada, com arquivo de trava no repositório (`package-lock.json` ou equivalente).
- Python: `requirements.txt` com todas as versões, inclusive as indiretas.
- No CI, instale a partir da trava: `npm ci`, não `npm install`.
- Ferramenta de desenvolvimento separada do que vai para produção.

## Atualização

- Falha grave de segurança: atualize assim que houver correção.
- Correções menores: uma vez por mês, juntas.
- Versão com mudança que quebra: uma por vez, lendo as notas da versão.
- Sem urgência de segurança, espere uma semana antes de adotar versão recém-publicada.

## Não use

- Script de site alheio direto na página sem necessidade. Se precisar, fixe a versão e use `integrity`.
- Duas bibliotecas para a mesma função.
- `latest` como versão.
- `curl ... | bash` sem ler o conteúdo.

## Como conferir

- [ ] Toda dependência tem uso no código e motivo no plano
- [ ] `pip-audit` ou `npm audit` sem falha alta ou crítica
- [ ] Licenças conferidas
- [ ] Instalação do zero gera as mesmas versões
