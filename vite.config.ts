import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from 'vite'

// O repositório no GitHub se chama Hent — o `base` precisa bater com o nome do
// repo, senão todos os assets dão 404 e a página fica branca.
const SITE_BASE = '/Hent/';
// Slug do site. Os dois sites (repo Hent e repo MV-Biblioteca) publicam no
// MESMO origin (88mvcodeup9.github.io), então caches e chaves de estado precisam
// de namespace: sem isso, um apaga o cache do outro e o app WebView mostra
// arquivo/página de um site dentro do outro.
const SITE = 'hent';

// https://vitejs.dev/config/
// Service worker: guarda a estrutura do site (nunca os .epub) e as capas já vistas.
const offlineShell = (): Plugin => ({
  name: 'offline-shell', apply: 'build',
  generateBundle(_, bundle) {
    const base = SITE_BASE, files = [base, ...Object.keys(bundle).map(f => base + f)]
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: `
const C='mv-shell-${SITE}-${Date.now()}',B=${JSON.stringify(base)},OWN='mv-shell-${SITE}-',F=${JSON.stringify(files)};
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(OWN)&&n!==C).map(n=>caches.delete(n))))));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||/\\.(epub|pdf)($|\\?)/i.test(r.url))return;
// Navegação e assets: rede primeiro, cache só como plano B. O cache-first antigo
// servia bundle velho dentro do app Android (que fica dias aberto) e o catálogo
// novo só aparecia depois de limpar os dados do WebView.
const fresh=async()=>{try{const n=await fetch(r);if(n.ok&&n.type==='basic'){const x=n.clone();caches.open(C).then(c=>c.put(r,x));}return n;}catch(t){const h=await caches.match(r);if(h)return h;if(r.mode==='navigate')return (await caches.match(B))||Response.error();throw t;}};
if(r.mode==='navigate'||/\\.(js|mjs|css)($|\\?)/i.test(r.url))e.respondWith(fresh());
else if(r.destination==='image')e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{const x=n.clone();caches.open('mv-img-${SITE}').then(c=>c.put(r,x));return n})));
else e.respondWith(caches.match(r).then(h=>h||fetch(r)))});` })
  },
})

export default defineConfig({
  plugins: [react(), offlineShell()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  base: SITE_BASE,
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    // Sem manualChunks: a chunking manual jogava clsx/jszip para os chunks dos
    // leitores, e o Rollup aí puxava pdf (425kB) + epub (359kB) no carregamento
    // inicial via <link rel="modulepreload">. Com a chunking padrão do Vite,
    // pdf/epub só são baixados quando o livro é aberto.
  },
  server: {
    port: 5173,
    host: true,
  },
  preview: {
    port: 4173,
    host: true,
  }
});
