# Padrão de idiomas e formatos

## Primeiro decida

| Situação | O que fazer |
|---|---|
| Só Brasil, sem plano de outro idioma | Só a seção "Sempre" |
| Outro idioma já previsto na spec | Tudo deste arquivo, desde o começo |
| "Talvez um dia" | Só a seção "Sempre". Não construa tradução que ninguém pediu |

## Sempre

- Arquivos e banco em **UTF-8** (no SQL Server, `NVARCHAR`). Teste com "João", "Conceição" e emoji.
- `<html lang="pt-BR">`.
- Hora gravada em UTC e mostrada no fuso da pessoa. Use o nome do fuso (`America/Sao_Paulo`), não `-03:00`: o Brasil tem mais de um.
- Número, data e moeda formatados pela plataforma, nunca à mão:

```js
new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(1499.9);
// R$ 1.499,90
new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeZone: "America/Sao_Paulo" }).format(data);
// 24/12/2026
```

- Campo de valor aceita vírgula como decimal.
- Nome em um campo só. Não exija sobrenome nem recuse nome curto ou com apóstrofo.
- Busca ignora acento e maiúscula: "jose" encontra "José".

## Com mais de um idioma

- Nenhum texto solto no código. Cada um tem chave por significado: `pedido.erro.sem_itens`, não `texto_12`.
- Um arquivo por idioma: `locales/pt-BR.json`, `locales/en.json`.
- Frase inteira com variável (`"Olá, {nome}"`). Nunca monte frase juntando pedaços.
- Plural com `Intl.PluralRules` ou biblioteca aprovada no plano, não com `if (n > 1)`.
- Sobra de espaço: o texto traduzido pode crescer 30% ou mais.
- Idioma escolhido pela pessoa vence o do navegador e fica salvo.
- Em site, cada idioma tem URL própria (`/en/`) e `hreflang`; veja [`seo.md`](seo.md).
- E-mails, PDFs e mensagens de erro também são traduzidos.
- Tradução feita por IA é revisada por uma pessoa em texto jurídico, de pagamento ou de saúde.

## Não use

- Bandeira para representar idioma. Escreva o nome: "Português", "English".
- Texto dentro de imagem.
- Troca de idioma pela localização, sem opção de voltar.

## Como conferir

- [ ] Datas, valores e acentos corretos em tela, e-mail, PDF e planilha exportada
- [ ] Data perto da meia-noite aparece no dia certo
- [ ] Com mais de um idioma: nenhuma chave faltando e nenhum texto cortado
