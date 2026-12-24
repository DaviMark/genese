# Padrão de performance

**Meça, mude uma coisa, meça de novo.** Otimização sem número antes e depois não entra.

## Metas

### Páginas

Valores que o Google considera bons, para pelo menos 75% das visitas:

| Métrica | O que é | Meta |
|---|---|---|
| **LCP** | Quando o conteúdo principal aparece | até 2,5 s |
| **INP** | Quanto a tela demora a reagir ao toque | até 200 ms |
| **CLS** | Quanto o layout pula | até 0,1 |

### Back-end

| O que | Meta (p95) |
|---|---|
| Leitura simples | até 300 ms |
| Gravação ou busca com filtro | até 800 ms |
| Relatório pesado | Segundo plano, com aviso quando terminar |

São metas do Gênese. Ajuste na spec se o projeto pedir outra coisa.

## Front-end

- Imagem do hero: WebP ou AVIF, no tamanho exibido, **sem** `loading="lazy"` e com `fetchpriority="high"`.
- Demais imagens: `loading="lazy"`, com `width` e `height`.
- No máximo duas famílias de fonte, em WOFF2, com `font-display: swap`.
- Script com `defer`. Rastreamento só depois do consentimento.
- Site: até 150 KB de JavaScript comprimido por página.
- Anime só `transform` e `opacity`.
- Busca enquanto digita: espere 300 ms sem tecla antes de chamar a API.

## Back-end e banco

- Índice nas colunas usadas em `WHERE`, `JOIN` e `ORDER BY` das consultas frequentes.
- Sem **N+1**: uma consulta para a lista, não uma por item.
- Toda lista tem paginação e limite máximo.
- Traga só as colunas usadas.
- Reaproveite conexões com o banco.
- Cache só depois de índice e consulta revisados, sempre com validade definida.

## Percepção

- Resposta visual ao clique em até 100 ms.
- Espera acima de 1 segundo mostra progresso ou *skeleton*.
- Espera acima de 10 segundos vai para segundo plano, e a pessoa segue usando o sistema.

## Não use

- Biblioteca inteira para usar uma função.
- Vídeo com reprodução automática no hero em rede móvel.
- Teste só com dez registros no banco. Teste com o volume esperado em dois anos.

## Como conferir

- [ ] LCP, INP e CLS dentro da meta, medidos no perfil de celular
- [ ] Telas principais testadas com volume realista de dados
- [ ] Nenhuma consulta dentro de laço
- [ ] Números de antes e depois anotados, se houve otimização
