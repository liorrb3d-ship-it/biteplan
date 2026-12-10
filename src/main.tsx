import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Service worker (production builds only): offline app + meal reminders on Android.
// Failures (e.g. sandboxed preview, plain http) are harmless; the app just runs online-only.
if (import.meta.env.PROD) navigator.serviceWorker?.register('./sw.js').catch(() => {})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
