import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { SneakerProvider } from './context/SneakerContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SneakerProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </SneakerProvider>
  </StrictMode>,
)
