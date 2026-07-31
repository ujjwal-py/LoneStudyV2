import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './utils/Context.jsx'
import './index.css'
import App from './App.jsx'
import { RecoilRoot } from 'recoil'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <RecoilRoot>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </RecoilRoot>
  </BrowserRouter>,
)
