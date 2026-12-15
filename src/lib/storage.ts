import { PRELOADED_BOOKS } from '@/data/catalog';
import { isValidBook, type Book } from './library';

const STORAGE_KEY = 'estante_books_v2';
const HIDDEN_PRELOADED_STORAGE_KEY = 'estante_hidden_preloaded_v1';
const RECENT_STORAGE_KEY = 'estante_recent_v1';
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

export function loadInitialBooks(): Book[] {
  const parsedBooks = readStoredJson(STORAGE_KEY);
  const userBooks = Array.isArray(parsedBooks) ? parsedBooks.filter(isValidBook) : [];
  const preloadedIds = new Set(PRELOADED_BOOKS.map(book => book.id));
  // Evita chaves duplicadas na lista, inclusive em cadastros antigos do navegador.
  const extraIds = new Set<string>();
  const extras = userBooks.filter(book => {
    if (preloadedIds.has(book.id) || extraIds.has(book.id)) return false;
    extraIds.add(book.id);
    return true;
  });

  const hiddenRaw = readStoredJson(HIDDEN_PRELOADED_STORAGE_KEY);
  const hidden = new Set(
    Array.isArray(hiddenRaw) ? hiddenRaw.filter((id): id is string => typeof id === 'string') : []
  );

  return [...PRELOADED_BOOKS.filter(book => !hidden.has(book.id)), ...extras];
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



// ─── Favoritos ────────────────────────────────────────────────────────────────

const FAVORITES_STORAGE_KEY = 'estante_favorites_v1';

function writeStoredJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* armazenamento cheio ou bloqueado — estes dados são opcionais */
  }
}

export function loadFavoriteIds(): string[] {
  const raw = readStoredJson(FAVORITES_STORAGE_KEY);
  return Array.isArray(raw) ? [...new Set(raw.filter((id): id is string => typeof id === 'string'))] : [];
}

export function saveFavoriteIds(ids: string[]) {
  writeStoredJson(FAVORITES_STORAGE_KEY, ids);
}

// ─── Progresso de leitura ─────────────────────────────────────────────────────

const PROGRESS_STORAGE_KEY = 'estante_progress_v1';
const MAX_PROGRESS_ENTRIES = 200;

/** Onde o leitor parou: página (PDF) ou posição CFI (EPUB), mais o total para mostrar a barrinha. */
export interface ReadingProgress {
  page?: number;
  total?: number;
  cfi?: string;
  updatedAt: number;
}

export type ProgressMap = Record<string, ReadingProgress>;

function isProgress(value: unknown): value is ReadingProgress {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<ReadingProgress>;
  return (
    typeof item.updatedAt === 'number' &&
    (item.page === undefined || (typeof item.page === 'number' && item.page >= 1)) &&
    (item.total === undefined || (typeof item.total === 'number' && item.total >= 1)) &&
    (item.cfi === undefined || typeof item.cfi === 'string')
  );
}

export function loadProgress(): ProgressMap {
  const raw = readStoredJson(PROGRESS_STORAGE_KEY);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  return Object.fromEntries(Object.entries(raw).filter(([, value]) => isProgress(value)));
}

export function saveBookProgress(bookId: string, progress: Omit<ReadingProgress, 'updatedAt'>) {
  const all = loadProgress();
  all[bookId] = { ...progress, updatedAt: Date.now() };

  // Mantém só os mais recentes para o armazenamento do navegador nunca encher.
  const entries = Object.entries(all).sort((a, b) => b[1].updatedAt - a[1].updatedAt).slice(0, MAX_PROGRESS_ENTRIES);
  writeStoredJson(PROGRESS_STORAGE_KEY, Object.fromEntries(entries));
}

/** 0–100, ou null quando ainda não dá para calcular. */
export function progressPercent(progress?: ReadingProgress): number | null {
  if (!progress?.page || !progress.total || progress.total < 2) return null;
  return Math.min(100, Math.max(0, Math.round(((progress.page - 1) / (progress.total - 1)) * 100)));
}

// ─── Preferências de exibição ─────────────────────────────────────────────────

const PREFS_STORAGE_KEY = 'estante_prefs_v1';

export interface ViewPrefs {
  viewMode: 'grid' | 'list';
  sortMode: 'default' | 'title' | 'recent';
}

export const DEFAULT_PREFS: ViewPrefs = { viewMode: 'grid', sortMode: 'default' };

export function loadPrefs(): ViewPrefs {
  const raw = readStoredJson(PREFS_STORAGE_KEY) as Partial<ViewPrefs> | null;
  return {
    viewMode: raw?.viewMode === 'list' ? 'list' : 'grid',
    sortMode: raw?.sortMode === 'title' || raw?.sortMode === 'recent' ? raw.sortMode : 'default',
  };
}

export function savePrefs(prefs: ViewPrefs) {
  writeStoredJson(PREFS_STORAGE_KEY, prefs);
}
