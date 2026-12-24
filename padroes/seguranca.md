# Padrão de segurança

Base para todo projeto com login, dados pessoais ou dados da empresa. A skill `owasp-security` revisa o código contra o OWASP Top 10:2025 e o ASVS 5.0; este arquivo é o mínimo que nunca falta.

## Autenticação

- [ ] Senha com hash **argon2** ou **bcrypt**. Nunca em texto, nunca MD5 ou SHA puro.
- [ ] Mínimo de 8 caracteres; sem regras bizarras de composição.
- [ ] Limite de tentativas de login por IP e por conta, com bloqueio temporário.
- [ ] Mensagem de erro genérica: "E-mail ou senha incorretos."
- [ ] Recuperação de senha com token de uso único e validade curta (até 30 minutos).
- [ ] Opção de 2FA para perfis administrativos.

## Sessão

- [ ] Cookie com `HttpOnly`, `Secure` e `SameSite=Lax`.
- [ ] Expiração por inatividade e expiração absoluta.
- [ ] Logout invalida a sessão no servidor.
- [ ] Proteção contra CSRF em toda requisição que altera dados.

## Autorização

- [ ] Toda permissão é verificada **no back-end**. Esconder botão no front não é segurança.
- [ ] Perfis definidos (por exemplo: admin, gestor, operador) e checados em cada rota.
- [ ] Ninguém acessa dado de outro só trocando o ID na URL.

## Entrada de dados

- [ ] Toda entrada validada no back-end com Pydantic.
- [ ] SQL sempre parametrizado.
- [ ] Upload de arquivo com tipo e tamanho limitados, e nome gerado pelo servidor.
- [ ] Saída escapada para evitar XSS.

## Segredos

Regras completas em [`configuracao-e-segredos.md`](configuracao-e-segredos.md).

- [ ] Senhas, tokens e chaves no `.env` local e em cofre nos outros ambientes, nunca no código.
- [ ] `.env` no `.gitignore`.
- [ ] Nenhum segredo no front-end.
- [ ] Chaves de produção diferentes das de desenvolvimento.

## Transporte e headers

- [ ] HTTPS em homologação e produção.
- [ ] Headers: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`.
- [ ] CORS liberado só para os domínios do próprio sistema.

## Dados e privacidade

Regras completas em [`privacidade-lgpd.md`](privacidade-lgpd.md).

- [ ] Logs sem senha, token, CPF ou dados de cartão.
- [ ] Dados pessoais com acesso restrito e registro de quem acessou.
- [ ] Política de privacidade publicada (LGPD).
- [ ] Backup do banco com teste de restauração.

## Dependências

Regras completas em [`dependencias.md`](dependencias.md).

- [ ] Versões fixadas no `requirements.txt` e no `package.json`.
- [ ] Verificação periódica de vulnerabilidades (`pip-audit`, `npm audit`).

## Projetos com agentes de IA

Use também o **OWASP Secure Agent Playbook**. No mínimo:

- [ ] O agente só acessa as ferramentas e dados de que precisa.
- [ ] Conteúdo vindo de fora (e-mail, página, arquivo) é tratado como dado, nunca como instrução.
- [ ] Ações irreversíveis pedem confirmação humana.
