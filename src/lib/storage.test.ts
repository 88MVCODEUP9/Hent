import { describe, expect, it, vi } from 'vitest';
import { PRELOADED_BOOKS } from '@/data/catalog';
import {
  loadFavoriteIds,
  loadInitialBooks,
  loadPrefs,
  loadProgress,
  loadRecentIds,
  progressPercent,
  saveBookProgress,
  saveFavoriteIds,
  savePrefs,
  saveRecentIds,
  MAX_RECENT,
} from './storage';

const customBook = { ...PRELOADED_BOOKS[0], id: 'custom-book' };

describe('armazenamento da biblioteca', () => {
  it('mantém o catálogo quando os dados salvos estão corrompidos', () => {
    localStorage.setItem('estante_books_v2', '{quebrado');
    expect(loadInitialBooks()).toEqual(PRELOADED_BOOKS);
  });

  it('ignora dados inválidos e livros duplicados', () => {
    localStorage.setItem('estante_books_v2', JSON.stringify([
      null, { id: 'invalid' }, PRELOADED_BOOKS[0], customBook, customBook,
    ]));
    expect(loadInitialBooks()).toHaveLength(PRELOADED_BOOKS.length + 1);
  });

  it('respeita os livros ocultos sem aceitar IDs de tipos incorretos', () => {
    localStorage.setItem('estante_hidden_preloaded_v1', JSON.stringify([PRELOADED_BOOKS[0].id, null, {}]));
    expect(loadInitialBooks()).toHaveLength(PRELOADED_BOOKS.length - 1);
    expect(loadInitialBooks().some(book => book.id === PRELOADED_BOOKS[0].id)).toBe(false);
  });

  it('remove entradas inválidas e repetidas do histórico e limita seu tamanho', () => {
    localStorage.setItem('estante_recent_v1', JSON.stringify([null, 'a', 'a', ...Array.from({ length: 20 }, (_, i) => String(i))]));
    expect(loadRecentIds()).toHaveLength(MAX_RECENT);
    expect(loadRecentIds().slice(0, 2)).toEqual(['a', '0']);
  });

  it('funciona quando o armazenamento está bloqueado ou cheio', () => {
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('bloqueado'); });
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('cheio'); });
    try {
      expect(loadInitialBooks()).toEqual(PRELOADED_BOOKS);
      expect(loadRecentIds()).toEqual([]);
      expect(() => saveRecentIds(['a'])).not.toThrow();
    } finally {
      get.mockRestore();
      set.mockRestore();
    }
  });
});

describe('favoritos, progresso e preferências', () => {
  it('salva e relê favoritos, ignorando lixo e repetidos', () => {
    saveFavoriteIds(['a', 'b']);
    expect(loadFavoriteIds()).toEqual(['a', 'b']);
    localStorage.setItem('estante_favorites_v1', JSON.stringify(['a', 'a', null, 3, 'b']));
    expect(loadFavoriteIds()).toEqual(['a', 'b']);
    localStorage.setItem('estante_favorites_v1', '{quebrado');
    expect(loadFavoriteIds()).toEqual([]);
  });

  it('guarda o progresso de cada livro e calcula a porcentagem', () => {
    saveBookProgress('01', { page: 11, total: 21 });
    saveBookProgress('02', { cfi: 'epubcfi(/6/4)' });
    const all = loadProgress();
    expect(all['01'].page).toBe(11);
    expect(all['02'].cfi).toBe('epubcfi(/6/4)');
    expect(progressPercent(all['01'])).toBe(50);
    expect(progressPercent(all['02'])).toBeNull();
    expect(progressPercent({ page: 1, total: 10, updatedAt: 1 })).toBe(0);
    expect(progressPercent({ page: 10, total: 10, updatedAt: 1 })).toBe(100);
  });

  it('descarta progresso inválido e limita a quantidade guardada', () => {
    localStorage.setItem('estante_progress_v1', JSON.stringify({ ok: { page: 2, updatedAt: 1 }, ruim: { page: -3 }, pior: 'x' }));
    expect(Object.keys(loadProgress())).toEqual(['ok']);
    localStorage.removeItem('estante_progress_v1');
    for (let i = 0; i < 230; i++) saveBookProgress(`b${i}`, { page: 2, total: 5 });
    expect(Object.keys(loadProgress()).length).toBeLessThanOrEqual(200);
  });

  it('preferências voltam ao padrão quando inválidas', () => {
    expect(loadPrefs()).toEqual({ viewMode: 'grid', sortMode: 'default' });
    savePrefs({ viewMode: 'list', sortMode: 'title' });
    expect(loadPrefs()).toEqual({ viewMode: 'list', sortMode: 'title' });
    localStorage.setItem('estante_prefs_v1', JSON.stringify({ viewMode: 'x', sortMode: 7 }));
    expect(loadPrefs()).toEqual({ viewMode: 'grid', sortMode: 'default' });
  });
});
