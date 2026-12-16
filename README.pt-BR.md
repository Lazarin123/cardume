# 🐟 Cardume

[English](README.md) | **Português**

Um quadro Kanban local-first feito com TypeScript estrito e SCSS, sem framework de interface. Como num cardume, seus cards nadam na mesma direção.

## Funcionalidades
- Três colunas: A Fazer, Em Progresso e Concluído
- Criação e exclusão de cards, com três prioridades (clique no selo para mudar)
- Drag and drop nativo do HTML5, com reordenação
- Botões de seta para uso por teclado e toque
- Temas claro e escuro, seguindo o sistema no primeiro acesso
- Dados salvos no seu navegador e sincronizados entre abas

## Como rodar
Requer Node.js 20+.

```bash
npm install
npm run dev        # servidor de desenvolvimento
npm run typecheck  # apenas checagem de tipos
npm run build      # build de produção em dist/
```

## Destaques em TypeScript
- Tipos derivados de dados `as const` e `CardId` como branded type
- Ações em união discriminada, com checagem de exaustividade via `never`
- `localStorage` tipado por chave, com type guards para validar dados `unknown`
- Eventos `DragEvent` tipados e fábrica genérica de elementos DOM

## Destaques em SCSS
Mapas de tema convertidos em variáveis CSS por um `@mixin`, `@each` para as prioridades e os estados `.card--dragging` e `.column--over`.

## Próximos passos
- [ ] Editar título dos cards
- [ ] Testes unitários do reducer
- [ ] Importar/exportar JSON

## Licença
[MIT](LICENSE)
