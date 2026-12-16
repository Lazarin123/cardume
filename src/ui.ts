import { makeDraggable, makeDropZone } from './dnd';
import { type Action, type BoardState, type Card, COLUMNS, PRIORITY_LABELS } from './types';

type Dispatch = (action: Action) => void;

/** Typed element factory: h('button') returns HTMLButtonElement. Text is never parsed as HTML. */
function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.className = className;
  element.append(...children);
  return element;
}

function button(label: string, title: string, onClick: () => void, className = 'icon'): HTMLButtonElement {
  const element = h('button', className, label);
  element.type = 'button';
  element.title = title;
  element.setAttribute('aria-label', title);
  element.addEventListener('click', onClick);
  return element;
}

function renderCard(card: Card, dispatch: Dispatch): HTMLLIElement {
  const { id, priority } = card;
  const actions = h(
    'div',
    'card__actions',
    button(
      PRIORITY_LABELS[priority],
      `Prioridade ${PRIORITY_LABELS[priority]}. Clique para mudar`,
      () => dispatch({ type: 'cyclePriority', id }),
      'badge',
    ),
  );

  // Arrow buttons cover keyboard and touch, where HTML5 drag and drop is limited.
  const index = COLUMNS.findIndex((c) => c.id === card.columnId);
  for (const [step, arrow] of [[-1, '‹'], [1, '›']] as const) {
    const target = COLUMNS[index + step];
    if (target) {
      actions.append(
        button(arrow, `Mover para ${target.title}`, () =>
          dispatch({ type: 'move', id, to: target.id, beforeId: null }),
        ),
      );
    }
  }
  actions.append(button('×', 'Excluir card', () => dispatch({ type: 'remove', id })));

  const item = h('li', `card card--${priority}`, h('p', 'card__title', card.title), actions);
  item.dataset.id = id;
  makeDraggable(item, id);
  return item;
}

export function renderBoard(root: HTMLElement, state: BoardState, dispatch: Dispatch): void {
  root.replaceChildren(
    ...COLUMNS.map((column) => {
      const cards = state.cards.filter((c) => c.columnId === column.id);
      const list = h('ul', 'column__list', ...cards.map((c) => renderCard(c, dispatch)));
      if (cards.length === 0) list.append(h('li', 'column__empty', 'Arraste um card para cá'));

      const section = h(
        'section',
        `column column--${column.id}`,
        h('h2', 'column__title', column.title, h('span', 'column__count', String(cards.length))),
        list,
      );
      makeDropZone(section, (id, beforeId) => dispatch({ type: 'move', id, to: column.id, beforeId }));
      return section;
    }),
  );
}
