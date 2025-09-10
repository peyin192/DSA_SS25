import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import HomePage from './pages/HomePage.tsx'
import Login from './pages/Login.tsx'


createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
    <Login />

  </BrowserRouter>
)
