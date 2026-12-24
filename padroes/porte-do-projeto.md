# Porte do projeto

**Escolha o menor porte que resolve.** Estrutura de sistema grande em projeto pequeno só gasta tempo, dinheiro e atenção. Decida o porte na triagem, junto com o tipo.

## Como decidir

| Pergunta | Pequeno | Médio | Grande |
|---|---|---|---|
| Quem usa? | Você ou poucas pessoas | Uma equipe ou empresa | Muitos clientes ou várias empresas |
| Onde roda? | Na própria máquina, ou site simples | Em um servidor | Em servidor, com alta disponibilidade |
| Se parar um dia? | Incomoda | Atrapalha o trabalho | Dá prejuízo sério |
| Quanto tempo vai durar? | Teste, uso pessoal, algo pontual | Anos | Anos, com time mantendo |

Vale o porte em que cair a maioria das respostas. **Na dúvida entre dois, fique no menor** e anote o que faria subir. Não faça todas as perguntas se a resposta já ficou clara na conversa; proponha o porte com o motivo e peça confirmação.

## O que muda em cada porte

| | Pequeno | Médio | Grande |
|---|---|---|---|
| **Plano** | Resumo de até 10 linhas na conversa | Spec e plano curtos em `docs/` | Spec, plano e registro de decisões |
| **Tela** | HTML com biblioteca pronta; Streamlit só para ver dados | HTML, CSS e JavaScript com bibliotecas prontas | React com componentes prontos |
| **Back-end** | Nenhum, ou Python em um só processo | FastAPI | FastAPI, com fila ou cache se a medição pedir |
| **Dados** | Arquivo ou SQLite | SQL Server | SQL Server, com alta disponibilidade |
| **Login** | Não, se roda só na sua máquina | Sim, com perfis | Sim, com perfis, 2FA e auditoria |
| **Testes** | A regra principal e abrir para ver | Regras e rotas | Regras, rotas e caminhos principais no navegador |
| **Publicação** | Rodar local ou hospedagem simples | CI e homologação simples | CI/CD completo |
| **Monitoramento** | Mensagem de erro clara | Log e aviso de queda | Logs, métricas e alertas |

React no médio só se houver muitas telas com estado compartilhado.

## Projeto pequeno e local

| Quero… | Comece por |
|---|---|
| Uma calculadora ou ferramenta de uma tela | Um arquivo `index.html`, que abre com dois cliques |
| Só ver gráficos e explorar uma planilha, sem cadastrar | Streamlit |
| Cadastrar e preencher coisas | FastAPI, HTMX e SQLite em `127.0.0.1`, com o layout [`twenty-style`](../design-systems/twenty-style/DESIGN.md) |
| Um programa com janela, em `.exe` | pywebview com PyInstaller |
| Automatizar uma tarefa | Um script Python |
| Só controlar uma lista | Uma planilha. Diga isso e não construa nada |

No pequeno:

- Tem cadastro ou preenchimento? O visual é o `twenty-style`, na "Versão pequena".
- Poucos arquivos. Sem pasta com um arquivo só, sem camada que apenas repassa.
- Rodar com **um comando**, escrito no `README.md`.
- Servidor local escuta só em `127.0.0.1`, nunca em `0.0.0.0`.
- SQLite: `PRAGMA foreign_keys = ON`, dinheiro em centavos (inteiro) e cópia de segurança com o comando de backup do SQLite, não copiando o arquivo aberto.
- **Não ofereça** login, pagamento, nuvem, Docker, CI, painel de administração ou vários idiomas se a pessoa não pediu.
- Não crie spec em arquivo, subagentes nem várias rodadas de revisão. O resumo aprovado na conversa basta.

## O que vale em qualquer porte

O porte diminui a estrutura, nunca o cuidado. Se o projeto tiver um destes assuntos, leia o padrão, mesmo sendo pequeno:

| Assunto | Leia |
|---|---|
| Fica aberto na internet com login, formulário ou envio de arquivo | [`seguranca.md`](seguranca.md) |
| Guarda dado de outras pessoas | [`privacidade-lgpd.md`](privacidade-lgpd.md) |
| Usa senha ou chave de API | [`configuracao-e-segredos.md`](configuracao-e-segredos.md) |
| Recebe pagamento ou chama outro sistema | [`erros-e-resiliencia.md`](erros-e-resiliencia.md) |
| Guarda dado que não dá para refazer | [`backup-e-recuperacao.md`](backup-e-recuperacao.md) |

## Crescer depois

Suba de porte quando o sinal aparecer, não antes:

| Sinal | Próximo passo |
|---|---|
| Outra pessoa precisa usar ao mesmo tempo | Servidor e login |
| SQLite travando com várias gravações simultâneas | SQL Server |
| Medo de mexer porque algo quebra | Mais testes e CI |
| Problema descoberto só quando alguém reclama | Logs e alertas |

Para crescer sem refazer, mesmo no pequeno: regra de negócio separada da tela e SQL em um lugar só. Isso basta.

Ao subir, avise a pessoa, diga o que muda e espere a confirmação.

## Como conferir

- [ ] O porte e o motivo foram confirmados pela pessoa
- [ ] Nada foi construído "para o futuro"
- [ ] Os assuntos da tabela "O que vale em qualquer porte" foram verificados
