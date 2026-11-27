import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

import './styles/fonts.css'
import './styles/base.css'
import './styles/chrome.css'
import './styles/hero.css'
import './styles/invitation.css'
import './styles/story.css'
import './styles/itinerary.css'
import './styles/rsvp.css'
import './styles/closing.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
