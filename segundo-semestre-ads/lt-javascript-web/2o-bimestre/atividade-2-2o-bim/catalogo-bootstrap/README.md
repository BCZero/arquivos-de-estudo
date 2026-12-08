# Catálogo responsivo com Bootstrap

Catálogo de atividades da Semana Acadêmica feito com React + Vite + Bootstrap 5.

```bash
npm install
npm run dev
```

## Onde está cada requisito

| Requisito | Arquivo |
|---|---|
| Bootstrap importado | `src/main.jsx` |
| Array com 6 atividades, `map()` e `key={atividade.id}` | `src/App.jsx` |
| Grid 1 / 2 / 3 colunas (`row-cols-1 row-cols-md-2 row-cols-lg-3`) | `src/App.jsx` |
| Props nome, categoria, data, local, vagas (+ horario) | `src/components/CardAtividade.jsx` |
| `card`, `card-body`, sombra, `w-100`, `h-100` | `src/components/CardAtividade.jsx` |
| Badge verde/vermelha conforme `vagas` | `src/components/CardAtividade.jsx` |
| Cabeçalho (alinhamento, cor, tipografia, espaçamento) | `src/components/Cabecalho.jsx` |
| Rodapé (alinhamento, cor, borda, espaçamento) | `src/components/Rodape.jsx` |
| Estilo próprio de hover | `src/App.css` |

## Personalizações (marcadas com `PERSONALIZAÇÃO` nos comentários)

1. Cor do cabeçalho: `bg-dark` com detalhes `text-warning` / `border-warning`.
2. Sombra dos cards: `shadow-lg`.
3. Borda em cada card: `border border-2 border-secondary-subtle` em vez de `border-0`.
4. Espaçamentos: cabeçalho `py-5`, rodapé `py-4 mt-5`.
5. Nova prop: `horario`.
6. Classe própria `card-atividade` no `App.css`: o card sobe e a borda fica âmbar no hover.

## Breakpoints do grid

- menos de 768px (celular): 1 coluna (`row-cols-1`)
- a partir de 768px (tablet): 2 colunas (`row-cols-md-2`)
- a partir de 992px (computador): 3 colunas (`row-cols-lg-3`)
