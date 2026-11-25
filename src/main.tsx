import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './globals.css'
import { AppRouter } from './router'
import { Toaster } from 'sonner'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <>
      <Toaster position="top-right" closeButton style={{
        fontFamily: '"Inter", sans-serif',
      }} />
      <AppRouter />
    </>
  </StrictMode>,
)
