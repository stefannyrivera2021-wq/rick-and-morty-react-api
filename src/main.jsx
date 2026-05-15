import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AOS from 'aos'
import 'aos/dist/aos.css'
import App from './App.jsx'
import './App.css'

AOS.init({
  duration: 950,
  easing: 'ease-out-cubic',
  once: false,
  mirror: true,
  offset: 80,
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
