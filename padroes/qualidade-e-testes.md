# Padrão de qualidade e testes

O **como** escrever teste antes do código é da skill `test-driven-development`. Este arquivo diz **o que** testar e quanto.

## O que testar

| Tipo | Testa | Quanto |
|---|---|---|
| **Unidade** | Regra de negócio, sem banco nem rede | A maioria |
| **Integração** | Rota da API com banco de teste de verdade | Toda rota |
| **Ponta a ponta** | A pessoa usando a tela no navegador | Só os 3 a 5 caminhos que não podem quebrar |

### Por tipo de projeto

| Tipo | Mínimo |
|---|---|
| Site | Formulário envia, links funcionam, páginas abrem no celular |
| Sistema | Tabela acima completa, mais permissão de cada perfil |
| Desktop | Regra de negócio, mais abrir, salvar e fechar sem perder dado |
| Script | Entrada normal, entrada vazia, entrada inválida e rodar duas vezes seguidas |

## Casos que sempre entram

- O caminho feliz.
- Vazio, nulo e zero.
- O limite e um depois do limite.
- Entrada inválida, com a mensagem de erro certa.
- Pessoa sem permissão, e pessoa tentando ver dado de outra.
- Serviço externo fora do ar.

## Regras

- **Bug corrigido ganha teste** que falhava antes da correção.
- Nome do teste conta o comportamento: `test_pedido_sem_itens_retorna_erro`.
- Cada teste cria o próprio dado e funciona em qualquer ordem.
- Dado de teste é inventado. Nunca copie dado real de cliente.
- Simule (mock) só o que está fora do sistema: e-mail, pagamento, API de terceiros.
- Cobertura ajuda a achar o que falta testar. Meta: **80% nas regras de negócio**, sem perseguir 100%.

## Não use

- Teste que só confirma que o código foi chamado, sem conferir o resultado.
- `sleep` para esperar a tela. Espere o elemento aparecer.
- Pular, apagar ou afrouxar teste para o CI passar.
- Teste que às vezes passa e às vezes falha. Conserte ou remova com motivo escrito.

## Como conferir

- [ ] Todos os testes passam, e o resultado foi mostrado
- [ ] Cada critério de sucesso da spec tem um teste ou uma conferência manual anotada
- [ ] Permissões testadas para cada perfil
- [ ] Os caminhos principais foram percorridos no navegador
