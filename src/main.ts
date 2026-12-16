import './styles/main.scss';
import { createStore } from './store';
import { initTheme } from './theme';
import { isPriority, PRIORITIES, PRIORITY_LABELS } from './types';
import { renderBoard } from './ui';

/** Fails loudly if the HTML and the code drift apart. */
function query<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) throw new Error(`Element not found: ${selector}`);
  return element;
}

const board = query('#board', HTMLElement);
const form = query('#new-card', HTMLFormElement);
const titleInput = query('#new-card input', HTMLInputElement);
const select = query('#new-card select', HTMLSelectElement);

for (const priority of PRIORITIES) {
  const isDefault = priority === 'medium';
  select.add(new Option(`Prioridade ${PRIORITY_LABELS[priority]}`, priority, isDefault, isDefault));
}

initTheme(query('#theme', HTMLButtonElement));

const store: ReturnType<typeof createStore> = createStore((state) =>
  renderBoard(board, state, (action) => store.dispatch(action)),
);

form.addEventListener('submit', (event: SubmitEvent) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title || !isPriority(select.value)) return;
  store.dispatch({ type: 'add', title, priority: select.value });
  titleInput.value = '';
  titleInput.focus();
});
