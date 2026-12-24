# Interação e alvo

## Lei de Fitts
**O que é:** um alvo é mais fácil de acertar quanto maior e mais perto ele estiver.
**Regra:** botão primário com no mínimo 44px de área de toque; ação destrutiva longe da primária.
**Auditar:** algum botão principal tem menos de 44px? "Excluir" está colado em "Salvar"?

## Limiar de Doherty
**O que é:** a produtividade cai quando o sistema demora mais de 400ms para responder.
**Regra:** toda ação dá retorno visual em menos de 400ms; se a operação demora, mostre carregamento ou atualização otimista.
**Auditar:** algum clique fica sem resposta visível por mais de meio segundo?

## Lei de Postel
**O que é:** seja tolerante com o que recebe e rigoroso com o que entrega.
**Regra:** aceite telefone com ou sem traço, CPF com ou sem ponto, e normalize no back-end.
**Auditar:** algum campo rejeita uma entrada válida só por causa da formatação?
