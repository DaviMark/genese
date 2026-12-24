# Padrão de SEO na construção

**Opcional.** Só para site público que precisa ser encontrado no Google ou nas IAs. A conferência é o [`checklists/seo-e-geo.md`](../checklists/seo-e-geo.md), e a auditoria é da skill `claude-seo`.

## No plano

Uma linha por página, antes do layout:

| Página | O que a pessoa busca | Título | Próximo passo |
|---|---|---|---|
| `/clareamento-dental` | "clareamento dental em Curitiba" | Clareamento dental em Curitiba \| Clínica X | Agendar avaliação |

Vai substituir um site existente? Liste as URLs antigas **antes** de começar.

## Na construção

- Título (cerca de 60 caracteres) e descrição (cerca de 155) únicos por página, com URL canônica e Open Graph.
- Conteúdo principal já no HTML, sem depender de JavaScript. A resposta vem no começo.
- URL curta, com palavras. Mudou? Redirecione com `301` para a página equivalente.
- Dados estruturados em JSON-LD, só com o que está visível na página.
- Homologação protegida por senha.
- Para tirar uma página da busca, use `noindex` e **não** a bloqueie no `robots.txt`: bloqueada, o buscador não lê o `noindex`.

## Não use

- Dezenas de páginas iguais trocando só a cidade.
- Avaliação ou depoimento inventado.
- Promessa de primeira posição no Google.

## Como conferir

- [ ] O conteúdo aparece com o JavaScript desligado
- [ ] URLs antigas redirecionam para a página certa
- [ ] O `noindex` da homologação não foi para a produção
