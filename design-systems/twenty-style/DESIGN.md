# twenty-style

Design system para **sistemas internos**: cadastro, configuração, operação e painéis. Inspirado no layout do [Twenty CRM](https://github.com/twentyhq/twenty), um CRM open source.

![Referência](referencia.png)

## A ideia

Ferramenta de trabalho bonita e silenciosa. Muita informação, pouco ruído. A pessoa passa horas aqui, então nada pode cansar a vista.

---

## Layout

```
┌──────────────┬──────────────────────────────────────────────────────┐
│ ▣ Empresa  ⌄ │  ▥ Clientes                       [+ Novo registro] │
│ 🔍  ⇤        ├──────────────────────────────────────────────────────┤
│              │  ☰ Todos os clientes · 9 ⌄       Filtrar  Ordenar ⋯ │
│ ⌂ Início     ├──────────────────────────────────────────────────────┤
│              │ ☐ ▥ Nome        🔗 Site       👤 Responsável  ...    │
│ FAVORITOS    │ ☐ ◼ Anthropic   (anthropic.com)  ◯ Dario            │
│ ● Painel     │ ☐ ◼ Linear      (linear.app)     ◯ Karri            │
│              │ ☐ ◼ Stripe      (stripe.com)     ◯ Patrick          │
│ WORKSPACE    │                                                      │
│ ▥ Clientes   │   Calcular ⌄                                         │
│ 👤 Pessoas   │                                                      │
│ ◎ Negócios   │                                                      │
│ ☑ Tarefas    │                                                      │
│ ▤ Notas      │                                                      │
└──────────────┴──────────────────────────────────────────────────────┘
```

### Sidebar (esquerda)

- Largura fixa de **220px**, recolhível.
- Topo: logo e nome do workspace com seletor (⌄), busca e botão de recolher.
- **Início** logo abaixo.
- Seção **Favoritos** (rótulo em cinza, caixa baixa, 12px).
- Seção **Workspace** com os objetos do sistema, cada um com **ícone colorido** à esquerda.
- Item ativo: fundo cinza bem claro, texto mais escuro.

### Barra do topo

- À esquerda: ícone e nome do objeto atual.
- À direita: **um único botão primário azul** ("+ Novo registro") e setas para navegar entre registros.

### Barra da visão

- À esquerda: nome da visão e contagem ("Todos os clientes · 9") com seletor de visões.
- À direita, em texto simples sem borda: **Filtrar · Ordenar · Opções**.

### Tabela

- Linhas de **32px**, densas.
- Cabeçalho com **ícone + nome** em cada coluna, texto cinza.
- Checkbox na primeira coluna.
- Primeira coluna com **ícone ou logo** do registro ao lado do nome.
- Links e domínios em **chip** arredondado com borda cinza.
- Pessoas sempre com **avatar redondo de 16px** ao lado do nome.
- Booleanos como **✓ Sim** e **✕ Não**, em texto.
- Divisórias verticais finas entre colunas.
- Coluna "+" no cabeçalho para adicionar campo.
- Rodapé com **"Calcular ⌄"** por coluna (soma, média, contagem).
- Hover na linha: fundo cinza bem claro.

### Cadastro e edição

Preencher acontece **no painel da direita**, sem sair da lista:

```
┌──────────┬───────────────────────────┬────────────────────────────┐
│ ▣ Empresa│ ▥ Clientes  [+ Novo reg.] │ ◼ Padaria Central        ✕ │
│          ├───────────────────────────┼────────────────────────────┤
│ ▥ Client.│ ☐ ◼ Padaria Central   ◀── │ GERAL                      │
│ ◎ Pedidos│ ☐ ◼ Mercado Sol           │ ▤ CNPJ         12.ABC.345… │
│          │ ☐ ◼ Auto Peças Lima       │ ☏ Telefone     (41) 9999…  │
│          │                           │ 👤 Responsável ◯ Ana       │
│          │                           │ ENDEREÇO                   │
│          │                           │ ⌖ Cidade       Curitiba    │
└──────────┴───────────────────────────┴────────────────────────────┘
```

- **"+ Novo registro"** abre o painel vazio, com o foco no primeiro campo.
- Cada campo é uma linha: ícone e rótulo à esquerda, valor à direita. Campos agrupados por assunto, com título pequeno.
- O rótulo fica sempre visível e em `--text-secondary`. `--text-tertiary` não serve para texto que precisa ser lido.
- **Editar:** clicar no valor transforma em campo. `Enter` ou sair do campo salva, `Esc` cancela, e um aviso curto confirma.
- **Criar:** só grava ao clicar em "Salvar", no rodapé do painel. Enquanto o painel estiver aberto para criar, "Salvar" é o único botão azul.
- Peça só o obrigatório para criar; o resto a pessoa completa depois.
- O erro aparece logo abaixo do campo e diz como corrigir. Nada do que foi digitado se perde.
- Fechar com algo não salvo pede confirmação.
- Tipo certo de campo: data com seletor, opção com lista, pessoa e empresa com busca, sim ou não com chave.
- Cadastro longo, com mais de 15 campos: página própria, com as mesmas linhas e grupos.
- No celular, o painel ocupa a tela toda, e campos e botões têm 44px.

### Versão pequena

Em ferramenta local ou projeto pequeno, mantenha tabela, painel, tokens e botão único. Pode tirar:

- a sidebar, se houver só um tipo de registro;
- Favoritos, seletor de workspace, visões salvas e a coluna "+";
- checkbox por linha, se não houver ação em lote.

---

## Tokens

```css
:root {
  /* Cores */
  --bg:              #FFFFFF;
  --bg-sidebar:      #FBFBFB;
  --bg-hover:        #F1F1F1;
  --bg-active:       #EBEBEB;
  --border:          #EBEBEB;
  --border-strong:   #D6D6D6;
  --text:            #333333;
  --text-secondary:  #666666;
  --text-tertiary:   #999999;
  --accent:          #3B63F6;   /* azul do botão primário */
  --accent-hover:    #2F51D4;
  --danger:          #E5484D;
  --success:         #30A46C;

  /* Tipografia */
  --font:            "Inter", system-ui, -apple-system, sans-serif;
  --text-xs:         12px;
  --text-sm:         13px;      /* tamanho padrão da interface */
  --text-base:       14px;
  --weight-regular:  400;
  --weight-medium:   500;
  --weight-semibold: 600;

  /* Espaçamento */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;
  --space-4: 16px; --space-6: 24px;

  /* Forma */
  --radius-sm:       4px;
  --radius-md:       6px;
  --radius-pill:     999px;
  --row-height:      32px;
  --sidebar-width:   220px;

  /* Sombra — só em menus e modais flutuantes */
  --shadow-float:    0 4px 16px rgba(0, 0, 0, 0.08);
}
```

---

## Componentes

| Componente | Regra |
|---|---|
| **Botão primário** | Fundo `--accent`, texto branco, 32px de altura, `--radius-md`, ícone "+" à esquerda. Um por tela. |
| **Botão secundário** | Sem fundo, texto `--text-secondary`, hover `--bg-hover`. |
| **Chip** | Borda `--border`, `--radius-pill`, 20px de altura, texto 12px. |
| **Avatar** | Redondo, 16px na tabela e 24px em detalhes; iniciais quando não há foto. |
| **Input** | 32px de altura, borda `--border`, foco com borda `--accent`. |
| **Menu flutuante** | Fundo branco, `--shadow-float`, `--radius-md`, itens de 32px. |
| **Painel de detalhe** | Abre à direita, por cima da tabela, com 480px de largura. Ver "Cadastro e edição". |

## Estados

- **Vazio:** ícone, uma frase que diz para que serve a tela e o botão de criar o primeiro registro.
- **Carregando:** skeleton das linhas da tabela, nunca spinner na tela toda.
- **Erro:** faixa discreta acima da tabela, com ação para tentar de novo.

## O que nunca fazer

- Gradiente, glow ou sombra em cards fixos.
- Mais de um botão azul na mesma tela.
- Linhas altas e espaçadas como em site de marketing.
- Cores fortes no fundo das colunas.
- Tabela sem filtro e sem ordenação.
- Formulário em card no meio da tela ou em modal.
