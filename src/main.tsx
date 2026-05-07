// TEMP — remove before backend integration
localStorage.setItem('token', 'fake-token')
localStorage.setItem('user', JSON.stringify({
  id: '2',
  name: 'Sarah Johnson',
  email: 'sarah@eneo.cm',
  role: 'OPERATEUR',  // or 'ABONNE' in order to see the client view . 
  createdAt: new Date().toISOString(),
}))

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)