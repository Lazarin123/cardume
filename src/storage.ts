import { type BoardState, type Card, isColumnId, isPriority } from './types';

/** Maps each localStorage key to the type stored in it. */
interface StorageSchema {
  'cardume:board': { version: 1; state: BoardState };
  'cardume:theme': 'light' | 'dark';
}

export function save<K extends keyof StorageSchema>(key: K, value: StorageSchema[K]): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Could not save "${key}"`, error);
  }
}

/** Data on disk is `unknown` until a type guard proves otherwise. */
export function load<K extends keyof StorageSchema>(
  key: K,
  guard: (value: unknown) => value is StorageSchema[K],
): StorageSchema[K] | null {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    try {
      const parsed: unknown = JSON.parse(raw);
      if (guard(parsed)) return parsed;
    } catch {
      // Invalid JSON: handled by the backup below.
    }
    localStorage.setItem(`${key}:backup`, raw); // never lose user data silently
  } catch (error) {
    console.warn(`Could not read "${key}"`, error);
  }
  return null;
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null;

const isCard = (v: unknown): v is Card =>
  isRecord(v) &&
  typeof v.id === 'string' &&
  typeof v.title === 'string' &&
  typeof v.createdAt === 'number' &&
  isPriority(v.priority) &&
  isColumnId(v.columnId);

export const isStoredBoard = (v: unknown): v is StorageSchema['cardume:board'] =>
  isRecord(v) &&
  v.version === 1 &&
  isRecord(v.state) &&
  Array.isArray(v.state.cards) &&
  v.state.cards.every(isCard);

export const isTheme = (v: unknown): v is StorageSchema['cardume:theme'] =>
  v === 'light' || v === 'dark';
