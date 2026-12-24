# Padrão de acessibilidade

Meta: **WCAG 2.2, nível AA**. No Brasil, a Lei Brasileira de Inclusão (Lei 13.146/2015, art. 63) exige acessibilidade nos sites de empresas e do governo.

## Teclado

- Tudo que se faz com o mouse se faz com o teclado, na ordem visual.
- Foco sempre visível. Nunca `outline: none` sem outro indicador no lugar.
- Primeiro item da página: link "Pular para o conteúdo".
- Modal: o foco entra nele, fica preso, `Esc` fecha e o foco volta ao botão que o abriu. O elemento `<dialog>` com `showModal()` já ajuda.

## Leitura

- Contraste de **4,5:1** no texto e **3:1** em texto grande, ícones e bordas de campo.
- Informação nunca só por cor. Junte ícone ou texto.
- A página funciona com zoom de 200% e em 320px de largura, sem rolagem lateral.
- Idioma declarado: `<html lang="pt-BR">`.
- Títulos em ordem, sem pular nível.

## Formulários

- Todo campo tem `<label>` visível. *Placeholder* não substitui rótulo.
- O erro aparece junto do campo, diz como resolver e fica ligado a ele por `aria-describedby`.
- Ao enviar com erro, o foco vai para o primeiro campo com problema.
- Use `autocomplete` e o `type` certo (`email`, `tel`).
- Permita colar senha e código.

## Imagem, vídeo e movimento

- Imagem com informação: `alt` que diz o que ela comunica. Imagem decorativa: `alt=""`.
- Botão só com ícone: nome acessível com `aria-label`.
- Vídeo com legenda e sem som automático.
- Respeite `prefers-reduced-motion`.

## Toque

- Botão primário com no mínimo 44px, como na skill `leis-de-ux`. Nenhum alvo abaixo de 24 × 24px.
- Ação de arrastar tem alternativa por clique.

## Avisos na tela

- Mensagem que aparece sozinha usa `role="status"`. Erro urgente usa `role="alert"`.

## Não use

- `<div>` ou `<span>` com clique no lugar de `<button>` ou `<a>`.
- ARIA para consertar HTML errado. Primeiro use o elemento certo.
- `tabindex` maior que zero.
- `maximum-scale=1` ou `user-scalable=no`.
- Widget que promete acessibilidade automática.

## Como conferir

- [ ] Fluxo principal completo só com o teclado
- [ ] Fluxo principal ouvido com leitor de tela (NVDA, VoiceOver ou TalkBack)
- [ ] Contraste conferido nos temas claro e escuro, se houver os dois
- [ ] Zoom de 200% sem conteúdo cortado
- [ ] Auditoria de acessibilidade do navegador sem erros. Ela encontra só parte dos problemas
