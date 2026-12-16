import type { CardId } from './types';

/** Custom MIME type, so files or text dragged from outside are ignored. */
const MIME = 'application/x-cardume-card';

export function makeDraggable(element: HTMLElement, id: CardId): void {
  element.draggable = true;
  element.addEventListener('dragstart', (event: DragEvent) => {
    if (!event.dataTransfer) return;
    event.dataTransfer.setData(MIME, id);
    event.dataTransfer.effectAllowed = 'move';
    element.classList.add('card--dragging');
  });
  element.addEventListener('dragend', () => element.classList.remove('card--dragging'));
}

export function makeDropZone(
  zone: HTMLElement,
  onDrop: (id: CardId, beforeId: CardId | null) => void,
): void {
  const accepts = (event: DragEvent): boolean => event.dataTransfer?.types.includes(MIME) ?? false;

  zone.addEventListener('dragover', (event: DragEvent) => {
    if (!accepts(event)) return;
    event.preventDefault(); // required to allow dropping
    zone.classList.add('column--over');
  });

  zone.addEventListener('dragleave', (event: DragEvent) => {
    const next = event.relatedTarget;
    if (next instanceof Node && zone.contains(next)) return;
    zone.classList.remove('column--over');
  });

  zone.addEventListener('drop', (event: DragEvent) => {
    if (!accepts(event)) return;
    event.preventDefault();
    zone.classList.remove('column--over');
    const id = event.dataTransfer?.getData(MIME) as CardId;

    // Insert before the first card whose middle is below the pointer.
    const before = [...zone.querySelectorAll<HTMLElement>('.card:not(.card--dragging)')].find((el) => {
      const { top, height } = el.getBoundingClientRect();
      return event.clientY < top + height / 2;
    });
    onDrop(id, (before?.dataset.id as CardId | undefined) ?? null);
  });
}
