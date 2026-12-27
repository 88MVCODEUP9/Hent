import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  // O app Android fica com o WebView aberto por dias e o navegador só revalida
  // o sw.js de quando em quando: sem isso, o catálogo novo só aparecia depois
  // de limpar os dados do app. `updateViaCache:'none'` + update() checam a cada
  // abertura, e o sw.js novo (rede primeiro) entrega o bundle atualizado.
  void navigator.serviceWorker
    .register(`${import.meta.env.BASE_URL}sw.js`, { updateViaCache: 'none' })
    .then(registration => { void registration.update().catch(() => {}); })
    .catch(() => { /* sem service worker o site funciona normalmente */ });
}
