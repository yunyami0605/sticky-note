import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/globals.css'
import { MainPanel } from '../components/MainPanel'

// Prevent Electron from navigating the window when a file is dropped outside the editor
document.addEventListener('dragover', (e) => e.preventDefault())
document.addEventListener('drop', (e) => e.preventDefault())

const root = document.getElementById('root')!
createRoot(root).render(
  <StrictMode>
    <MainPanel />
  </StrictMode>
)
