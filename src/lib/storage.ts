import { PRELOADED_BOOKS } from '@/data/catalog';
import { siteKey } from './siteStorage';
import type { Book } from './library';

// Namespace por site: o MV-Biblioteca usa a mesma chave no mesmo origin.
export const RECENT_STORAGE_KEY = siteKey('estante_recent_v1');
export const MAX_RECENT = 8;


function readStoredJson(key: string): unknown {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// O catálogo do código é a única fonte de livros.
export function loadInitialBooks(): Book[] {
  return PRELOADED_BOOKS;
}

export function loadRecentIds(): string[] {
  const raw = readStoredJson(RECENT_STORAGE_KEY);
  return Array.isArray(raw) ? [...new Set(raw.filter((id): id is string => typeof id === 'string'))].slice(0, MAX_RECENT) : [];
}

export function saveRecentIds(ids: string[]) {
  try {
    window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    /* armazenamento cheio ou bloqueado — o histórico é opcional */
  }
}


