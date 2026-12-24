# Padrão de front-end

## Stack padrão

- **HTML, CSS e JavaScript**, com bibliotecas prontas para o que é comum: ver [`bibliotecas.md`](bibliotecas.md).
- **React** no porte grande, ou quando há muitas telas com estado compartilhado, time que já usa ou biblioteca indispensável.
- Animação complexa em site: **Motion** (antigo Framer Motion) ou **CSS + Web Animations API**.
- No porte pequeno, um `index.html` com CSS e JavaScript junto pode bastar. A estrutura abaixo é para médio e grande.

## Estrutura de pastas

```
frontend/
├── index.html
├── assets/
│   ├── img/          # WebP sempre que possível
│   ├── icons/        # SVG
│   └── fonts/
├── css/
│   ├── tokens.css    # cores, espaçamentos, tipografia (variáveis CSS)
│   ├── base.css      # reset e estilos de elementos HTML
│   ├── components/   # um arquivo por componente
│   └── pages/        # ajustes específicos de página
└── js/
    ├── api.js        # todas as chamadas ao back-end num lugar só
    ├── components/
    └── pages/
```

## Tokens

Todo valor visual vem de uma variável CSS em `tokens.css`. Nunca escreva cor ou espaçamento solto no componente.

```css
:root {
  /* Espaçamento — escala de 4 */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-6: 24px; --space-8: 32px;

  /* Tipografia */
  --font-sans: "Inter", system-ui, sans-serif;
  --text-sm: 13px; --text-base: 14px; --text-lg: 16px;

  /* Raio */
  --radius-sm: 4px; --radius-md: 6px; --radius-lg: 8px;
}
```

## Regras

- **HTML semântico:** `<button>` para ação, `<a>` para navegação, `<label>` em todo campo.
- **Acessibilidade:** contraste mínimo 4.5:1, foco visível, navegação completa pelo teclado. Ver [`acessibilidade.md`](acessibilidade.md).
- **Responsivo:** mobile primeiro. Pontos de quebra em 640, 768, 1024 e 1280px.
- **Imagens:** WebP, `loading="lazy"` fora da primeira dobra, `width` e `height` sempre definidos.
- **Estados:** todo componente com dados tem os estados carregando, vazio, erro e sucesso.
- **Sem dados sensíveis** em `localStorage`.
- **Formato brasileiro:** `lang="pt-BR"`, data, número e moeda com `Intl`, hora mostrada em `America/Sao_Paulo` (ou no fuso da pessoa), vírgula aceita como decimal e busca que ignora acento.
- **`prefers-reduced-motion`** respeitado em toda animação.

## Nomes

- Arquivos e pastas: `kebab-case`.
- Classes CSS: `kebab-case`, no padrão `componente__parte--variante`.
- Funções e variáveis JS: `camelCase`.
