# Padrão de mais de um idioma

**Opcional.** Só leia se outro idioma estiver na spec. "Talvez um dia" não conta. Data, moeda e acento em português já estão em [`front-end.md`](front-end.md).

- Nenhum texto solto no código. Cada um tem chave por significado: `pedido.erro.sem_itens`.
- Um arquivo por idioma: `locales/pt-BR.json`, `locales/en.json`.
- Frase inteira com variável (`"Olá, {nome}"`). Nunca junte pedaços.
- Plural com `Intl.PluralRules`, não com `if (n > 1)`.
- Deixe espaço: o texto pode crescer 30% ou mais.
- O idioma escolhido pela pessoa vence o do navegador e fica salvo.
- Em site, cada idioma tem URL própria (`/en/`) e `hreflang`.
- E-mails, PDFs e erros também são traduzidos.
- Escreva o nome do idioma ("English"), sem bandeira.
- Texto jurídico, de pagamento ou de saúde traduzido por IA é revisado por uma pessoa.

## Como conferir

- [ ] Nenhuma chave faltando e nenhum texto cortado, em todos os idiomas
