# Motion

Animação existe para **explicar** e para **dar retorno**. Nunca para enfeitar. Para curva, duração e implementação, a palavra final é das skills do Emil Kowalski.

## Regras gerais

| Princípio | Regra |
|---|---|
| **Tempo** | Animação de interface abaixo de 300ms. |
| **Entrada e saída suaves** | Acelera e freia; nunca velocidade constante. Padrão: `ease-out` ao entrar. |
| **Frequência de uso** | Quanto mais usada a ação, menos animação. Atalho de teclado não anima. |
| **Movimento interrompível** | Dá para cancelar ou reverter no meio sem esperar terminar. |
| **Origem do toque** | O que abre cresce a partir de onde foi clicado. |
| **Stagger** | Itens de uma lista entram um depois do outro, com 30 a 50ms de diferença. |

## Princípios de reforço (usar com moderação)

| Princípio | Quando usar |
|---|---|
| **Antecipação** | Um pequeno recuo antes de uma ação grande (arrastar, enviar). |
| **Continuidade** | Detalhes que seguem se mexendo um instante depois do principal. |
| **Ação secundária** | Um detalhe que reforça a principal (ícone que gira ao salvar). |
| **Efeito elástico** | Passou do limite ao arrastar ou rolar: estica e volta. |
| **Arcos** | O que viaja pela tela vai em curva, não em linha reta. |
| **Exagero** | Só em feedback importante (sucesso de pagamento, conquista). |
| **Comprimir e esticar** | Quase nunca em interface de trabalho. |
| **Volume** | Profundidade com luz ou sombra sutil na interação, nunca brilho. |

## Proibido

- Animar ao carregar a página inteira, seção por seção, só para impressionar.
- Animação que bloqueia a pessoa de agir.
- Parallax pesado em site institucional.
- Ignorar `prefers-reduced-motion`.

## Auditar

- [ ] Toda animação tem menos de 300ms?
- [ ] Existe `@media (prefers-reduced-motion: reduce)` desligando o que não é essencial?
- [ ] Alguma animação aparece em ação que a pessoa repete muitas vezes por dia?
- [ ] Alguma animação impede o clique enquanto roda?
