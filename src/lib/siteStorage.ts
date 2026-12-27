// Os dois sites publicados (repo Hent e repo MV-Biblioteca) compartilham o
// mesmo origin no GitHub Pages (88mvcodeup9.github.io). Sem namespace, o app
// WebView que abre os dois mistura o estado de um no outro:
//   - ids de livro colidem (os dois usam "10", "15", "216"…), então um download
//     feito num site aparecia como "baixado" no outro e o leitor abria o arquivo
//     errado;
//   - histórico, página salva e zoom de um site apareciam no outro;
//   - o service worker de um site apagava o cache do outro.
// O namespace vem do `base` do build, então cada site fica isolado sozinho.

const slug = (import.meta.env.BASE_URL || '/')
  .replace(/[^a-z0-9]+/gi, '-')
  .replace(/^-+|-+$/g, '')
  .toLowerCase();

/** Identificador curto do site atual (ex.: "hent"). */
export const SITE = slug || 'site';

/** Chave de localStorage isolada por site. */
export const siteKey = (key: string): string => `${key}:${SITE}`;

/** Nome de banco IndexedDB isolado por site. */
export const siteDbName = (name: string): string => `${name}:${SITE}`;
