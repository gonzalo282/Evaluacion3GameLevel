import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

// Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css'

// Estilos globales de Level-Up Gamer
import './styles/globals.css'

// (Opcional) tu CSS global
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)



