# Padrão de SEO na construção

Como **construir** o site para ser encontrado. A conferência final é o [`checklists/seo-e-geo.md`](../checklists/seo-e-geo.md), e a auditoria é da skill `claude-seo`.

Vale para páginas públicas. Área logada não entra em buscador.

## No plano

Antes do layout, faça uma tabela com uma linha por página:

| Página | O que a pessoa busca | Título | Próximo passo |
|---|---|---|---|
| `/clareamento-dental` | "clareamento dental em Curitiba" | Clareamento dental em Curitiba \| Clínica X | Agendar avaliação |

- Uma intenção de busca por página, uma página por intenção.
- Se o site é novo ou local, prefira busca específica à genérica.
- Se está trocando um site existente, liste as URLs antigas **antes** de começar.

## Em cada página

```html
<title>Clareamento dental em Curitiba | Clínica X</title>
<meta name="description" content="Como funciona, quanto dura e quanto custa. Agende uma avaliação.">
<link rel="canonical" href="https://exemplo.com.br/clareamento-dental">
<meta property="og:title" content="Clareamento dental em Curitiba">
<meta property="og:image" content="https://exemplo.com.br/img/clareamento-og.jpg">
```

- Título único, com o assunto primeiro, em torno de 60 caracteres.
- Descrição única, em torno de 155 caracteres, que dê vontade de clicar.
- Um `<h1>`; `<h2>` e `<h3>` em ordem.
- Conteúdo principal já no HTML, sem depender de JavaScript.
- A resposta vem no começo; o detalhe, depois.
- Link com texto que diz para onde vai, não "clique aqui".
- Dados estruturados em JSON-LD, só com o que está visível na página.

## No site

- URL curta, com palavras e hífens. Não muda depois de publicada.
- Mudou? Redirecione com `301` para a página equivalente, não para a inicial.
- Página que não existe responde `404` de verdade.
- `sitemap.xml` só com páginas que devem aparecer.
- Homologação protegida por senha, para não ir parar no Google.
- Para tirar uma página da busca, use `noindex` e **não** a bloqueie no `robots.txt`: bloqueada, o buscador não lê o `noindex`.
- Velocidade segue [`performance.md`](performance.md).

## Não use

- Repetição forçada de palavra-chave ou texto escondido.
- Dezenas de páginas iguais trocando só a cidade.
- Texto de IA publicado sem revisão de quem entende do assunto.
- Avaliação, nota ou depoimento inventado, na página ou nos dados estruturados.
- Promessa de primeira posição no Google para o cliente.

## Como conferir

- [ ] O conteúdo principal aparece com o JavaScript desligado
- [ ] Título e descrição únicos em todas as páginas
- [ ] URLs antigas redirecionam para a página certa
- [ ] O `noindex` da homologação não foi para a produção
- [ ] [`checklists/seo-e-geo.md`](../checklists/seo-e-geo.md) completo
