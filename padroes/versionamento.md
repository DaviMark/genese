# Padrão de versões e changelog

Commits e branches estão em [`codigo-e-git.md`](codigo-e-git.md). Aqui é sobre o que chega a quem usa.

## Quando usar

| Projeto | O que fazer |
|---|---|
| Site | Não precisa de versão; o Git basta |
| Sistema | Versão e changelog a cada publicação relevante |
| Desktop | Obrigatório: a pessoa precisa saber qual versão tem |
| Biblioteca ou API pública | Obrigatório, seguindo à risca a tabela abaixo |

## Número da versão

`MAIOR.MENOR.CORREÇÃO`, no padrão [SemVer](https://semver.org/lang/pt-BR/):

| Mudou o quê | Exemplo |
|---|---|
| Quebra algo que já funcionava | `1.4.2` → `2.0.0` |
| Funcionalidade nova, sem quebrar | `1.4.2` → `1.5.0` |
| Só correção | `1.4.2` → `1.4.3` |

Antes do primeiro uso real, fique em `0.x`. A versão mora em um lugar só no código e aparece no rodapé ou em "Sobre".

## Changelog

`CHANGELOG.md` na raiz, da versão mais nova para a mais antiga, escrito para **quem usa**:

```markdown
## [1.5.0] - 2026-12-24

### Adicionado
- Exportação de pedidos para Excel.

### Corrigido
- O filtro por data ignorava o último dia do período.
```

Seções possíveis: Adicionado, Alterado, Obsoleto, Removido, Corrigido, Segurança. O que ainda não saiu fica em `## [Não publicado]`.

## Publicar uma versão

1. Atualize o número e o changelog no mesmo commit.
2. Crie a tag `v1.5.0` no commit publicado.
3. Se algo quebra, escreva o passo a passo de atualização.
4. Falha de segurança: publique a correção antes de detalhar o problema.

## Não use

- Lista de commits copiada como changelog.
- "Melhorias e correções diversas".
- Tag movida ou reaproveitada. Errou, publique outra versão.
- Mudança que quebra escondida em versão menor.

## Como conferir

- [ ] A versão na tela, a tag e o changelog são iguais
- [ ] Alguém que não programa entende o changelog
- [ ] Mudança que quebra tem instrução de atualização
