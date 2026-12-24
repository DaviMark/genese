# Padrão de bibliotecas prontas

**Não crie do zero o que já existe pronto e bom.** Economiza tempo, dinheiro e uso da IA, e costuma ter menos erro.

## Ordem de escolha

Pare no primeiro que resolver:

1. **Já está no projeto.** Procure antes de criar.
2. **O navegador ou a linguagem já faz:** `<dialog>`, `<input type="date">`, `Intl`, `sqlite3`.
3. **Biblioteca do catálogo abaixo.**
4. **Outra biblioteca**, conferida por [`dependencias.md`](dependencias.md).
5. **Código próprio**, só para o que é a regra do negócio ou para uma função pequena.

Biblioteca cuida do que é comum: tabela, gráfico, data, planilha, senha. O código do projeto cuida do que só ele tem.

## Catálogo: front-end

| Preciso de… | Use |
|---|---|
| Telas de cadastro, em qualquer porte | Tabulator para a tabela e Bootstrap para os campos, com os tokens do [`twenty-style`](../design-systems/twenty-style/DESIGN.md) |
| Ferramenta de uma tela, sem cadastro | Pico CSS (`@picocss/pico`) |
| Visual e componentes sem React | Bootstrap (`bootstrap`), com as cores e fontes do design system |
| Componentes com React | shadcn/ui (`shadcn`) com Tailwind CSS |
| Ícones | Lucide (`lucide`, `lucide-react`) |
| Interação sem escrever muito JavaScript | HTMX (`htmx.org`) ou Alpine.js (`alpinejs`) |
| Gráfico simples | Chart.js (`chart.js`) |
| Painel com muitos gráficos | Apache ECharts (`echarts`) |
| Tabela com filtro, ordem e edição | Tabulator (`tabulator-tables`); com React, TanStack Table |
| Agenda | FullCalendar (`fullcalendar`) |
| Arrastar e soltar | SortableJS (`sortablejs`) |
| Máscara de campo | IMask (`imask`) |
| Mapa | Leaflet (`leaflet`) |
| Formulário grande com React | React Hook Form com Zod |
| Dados do servidor com React | TanStack Query |
| Animação que o CSS não resolve | Motion (`motion`) |
| Mostrar HTML vindo de fora com segurança | DOMPurify (`dompurify`) |

## Catálogo: back-end e ferramentas em Python

| Preciso de… | Use |
|---|---|
| Painel local só para ver dados | Streamlit (`streamlit`) |
| Tela local com botões, só em Python, sem cadastro | NiceGUI (`nicegui`) |
| Janela de programa / gerar `.exe` | pywebview / PyInstaller |
| API | FastAPI com Pydantic |
| HTML gerado no servidor | Jinja2 (`jinja2`) |
| Ler configuração | `pydantic-settings` |
| Migração de banco, se já usa SQLAlchemy | Alembic (`alembic`) |
| Senha com hash | `argon2-cffi` ou `pwdlib` |
| Chamar outra API / tentar de novo | HTTPX (`httpx`) / Tenacity (`tenacity`) |
| Limitar tentativas em rota | SlowAPI (`slowapi`) |
| Tarefa agendada | Agendador do sistema; dentro do app, APScheduler |
| CPF e CNPJ, inclusive com letras | `validate-docbr`, versão 2 ou mais nova |
| Planilha | openpyxl; para analisar, pandas |
| Word / PDF a partir de HTML / PDF desenhado | `python-docx` / WeasyPrint / ReportLab |
| Comando de terminal | Typer (`typer`) com Rich (`rich`) |
| Testes / dado inventado | pytest / Faker |

Conferido em 24/12/2026: todas têm licença gratuita que permite uso comercial. Confirme versão e licença no registro oficial antes de usar.

## Como usar bem

- Liste as bibliotecas no plano, com o motivo de cada uma. Aprovado o plano, pode instalar.
- **Uma por função.** Não junte Bootstrap com Tailwind, nem Chart.js com ECharts.
- Use o que ela oferece antes de personalizar. Se precisar brigar com ela, é a errada.
- Leia a documentação da versão instalada; não escreva a chamada de memória.
- Ajuste cores, fonte e espaçamento pelos tokens, para não ficar com cara de modelo pronto.
- Biblioteca de tela não garante acessibilidade: teste com teclado.

## Economia

**Dinheiro**
- Comece pelo gratuito e pelo que roda local.
- Serviço pago só com aprovação, dizendo **preço por mês**, limite do plano grátis e o que acontece ao passar dele.

**Uso da IA**
- Leia só os padrões do porte e do assunto.
- Prefira componente pronto a gerar tela do zero.
- Procure o trecho certo antes de abrir arquivo inteiro.
- Mude o necessário; não reescreva arquivo que já funciona.
- Faça uma parte, mostre e siga. Refazer tudo sai mais caro.

## Não use

- Biblioteca grande para uma função que cabe em poucas linhas claras.
- Login, criptografia ou cálculo de fuso feitos à mão.
- React em página simples ou ferramenta de uma tela.
- Modelo pronto inteiro para aproveitar um botão.

## Como conferir

- [ ] Cada parte feita à mão é regra do negócio ou não tinha opção pronta boa
- [ ] Toda biblioteca instalada está no plano e é usada
- [ ] Não há duas bibliotecas para a mesma função
- [ ] Todo custo mensal foi aprovado
