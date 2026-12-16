export const COLUMNS = [
  { id: 'todo', title: 'A Fazer' },
  { id: 'doing', title: 'Em Progresso' },
  { id: 'done', title: 'Concluído' },
] as const;

export const PRIORITIES = ['low', 'medium', 'high'] as const;

export type Column = (typeof COLUMNS)[number];
export type ColumnId = Column['id'];
export type Priority = (typeof PRIORITIES)[number];

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta',
};

/** Branded type: a plain string can't be passed where a CardId is expected. */
export type CardId = string & { readonly __brand: 'CardId' };

export interface Card {
  readonly id: CardId;
  readonly title: string;
  readonly priority: Priority;
  readonly columnId: ColumnId;
  readonly createdAt: number;
}

export interface BoardState {
  /** Array order is the on-screen order. */
  readonly cards: readonly Card[];
}

export type Action =
  | { type: 'add'; title: string; priority: Priority }
  | { type: 'move'; id: CardId; to: ColumnId; beforeId: CardId | null }
  | { type: 'cyclePriority'; id: CardId }
  | { type: 'remove'; id: CardId };

export const isPriority = (value: unknown): value is Priority =>
  PRIORITIES.some((p) => p === value);

export const isColumnId = (value: unknown): value is ColumnId =>
  COLUMNS.some((c) => c.id === value);
