import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Bootstrap instalado com "npm install bootstrap" e importado aqui, antes dos
// nossos estilos, para que index.css e App.css possam complementá-lo.
import 'bootstrap/dist/css/bootstrap.min.css'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
