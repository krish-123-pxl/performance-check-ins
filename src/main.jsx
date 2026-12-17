import React from 'react'
import { createRoot } from 'react-dom/client'

function App() {
  return (
    <main>
      <h1>Crystal People (Lite)</h1>
      <p>Monthly performance check-ins</p>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
