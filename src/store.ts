import { isStoredBoard, load, save } from './storage';
import { type Action, type BoardState, type Card, type CardId, PRIORITIES } from './types';

/** Pure function: same state + action always gives the same result (except new ids). */
export function reducer(state: BoardState, action: Action): BoardState {
  switch (action.type) {
    case 'add': {
      const card: Card = {
        id: crypto.randomUUID() as CardId,
        title: action.title,
        priority: action.priority,
        columnId: 'todo',
        createdAt: Date.now(),
      };
      return { cards: [...state.cards, card] };
    }
    case 'move': {
      const card = state.cards.find((c) => c.id === action.id);
      if (!card) return state;
      const cards = state.cards.filter((c) => c.id !== action.id);
      const index = cards.findIndex((c) => c.id === action.beforeId);
      cards.splice(index === -1 ? cards.length : index, 0, { ...card, columnId: action.to });
      return { cards };
    }
    case 'cyclePriority':
      return {
        cards: state.cards.map((c) =>
          c.id === action.id
            ? { ...c, priority: PRIORITIES[(PRIORITIES.indexOf(c.priority) + 1) % PRIORITIES.length]! }
            : c,
        ),
      };
    case 'remove':
      return { cards: state.cards.filter((c) => c.id !== action.id) };
    default: {
      const unhandled: never = action; // compile error if an action is forgotten
      return unhandled;
    }
  }
}

const read = (): BoardState => load('cardume:board', isStoredBoard)?.state ?? { cards: [] };

export function createStore(onChange: (state: BoardState) => void) {
  let state = read();

  // Keeps other open tabs in sync.
  window.addEventListener('storage', (event) => {
    if (event.key !== 'cardume:board') return;
    state = read();
    onChange(state);
  });

  onChange(state);

  return {
    dispatch(action: Action): void {
      state = reducer(state, action);
      save('cardume:board', { version: 1, state });
      onChange(state);
    },
  };
}
