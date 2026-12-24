# Checklist: sistema antes de lançar

Peça ao agente: *"Audite o sistema contra `checklists/saas-pre-lancamento.md`, item por item."*

> No projeto pequeno ou local, pule o que não existe nele: preços, checkout, SEO, analytics e os padrões que não foram usados.

## Estrutura e experiência
- [ ] Página 404 personalizada
- [ ] Navegação simples, seguindo o `twenty-style`
- [ ] URLs limpas e legíveis
- [ ] Responsivo nas telas em que o sistema vai ser usado
- [ ] Ação principal clara em cada tela

## Entrada do usuário
- [ ] Login seguindo a skill `tela-de-login`
- [ ] Cadastro, se houver
- [ ] Recuperação de senha funcionando de ponta a ponta
- [ ] Onboarding ou estado vazio que ensina o primeiro passo
- [ ] Todos os estados de erro com mensagem clara

## Conversão e confiança
- [ ] Página de preços clara, se for vendido
- [ ] Perguntas frequentes com as principais objeções
- [ ] Canal de suporte visível
- [ ] Próximo passo óbvio em cada tela

## Pagamento e funcionamento
- [ ] Checkout testado com pagamento de teste
- [ ] Troca e cancelamento de plano
- [ ] Webhooks recebidos e tratados
- [ ] E-mails transacionais (boas-vindas, recuperação, recibo)

## Segurança
- [ ] Todos os itens de [`padroes/seguranca.md`](../padroes/seguranca.md)
- [ ] Revisão com a skill `owasp-security`

## Qualidade e operação
- [ ] Seção "Como conferir" de [`qualidade-e-testes.md`](../padroes/qualidade-e-testes.md)
- [ ] Seção "Como conferir" de [`performance.md`](../padroes/performance.md)
- [ ] Seção "Como conferir" de [`acessibilidade.md`](../padroes/acessibilidade.md)
- [ ] Seção "Como conferir" de [`ci-cd.md`](../padroes/ci-cd.md)
- [ ] Seção "Como conferir" de [`observabilidade.md`](../padroes/observabilidade.md)
- [ ] Seção "Como conferir" de [`privacidade-lgpd.md`](../padroes/privacidade-lgpd.md)
- [ ] Seção "Como conferir" de [`api.md`](../padroes/api.md)
- [ ] Seção "Como conferir" de [`dados-e-migracoes.md`](../padroes/dados-e-migracoes.md)
- [ ] Seção "Como conferir" de [`erros-e-resiliencia.md`](../padroes/erros-e-resiliencia.md)
- [ ] Seção "Como conferir" de [`dependencias.md`](../padroes/dependencias.md)
- [ ] Seção "Como conferir" de [`configuracao-e-segredos.md`](../padroes/configuracao-e-segredos.md)
- [ ] Seção "Como conferir" de [`backup-e-recuperacao.md`](../padroes/backup-e-recuperacao.md)

## SEO e compartilhamento (páginas públicas)
- [ ] Sitemap e `robots.txt`
- [ ] Títulos únicos e meta descriptions
- [ ] Imagem de compartilhamento

## Obrigatório e monitoramento
- [ ] Termos de uso e política de privacidade
- [ ] Analytics instalado
- [ ] Monitoramento de erros (Sentry ou equivalente)
- [ ] Backup do banco com teste de restauração

## Teste final
- [ ] Criar uma conta nova e percorrer o sistema inteiro como alguém que nunca viu o produto
