import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import ReviewForm from './ReviewForm'

const accounts = [
  { id: 'manager', name: 'Maya Shah', role: 'Manager' },
  ...['Alex Chen', 'Asha Rao', 'Ben Lee', 'Cara Wells', 'Dev Patel',
    'Ella Park', 'Finn Stone', 'Gia Roy', 'Hana Kim', 'Ira Shah',
    'Jia Lin', 'Kai Wong', 'Lena Cole', 'Mira Das', 'Noah Reed',
    'Omar Ali', 'Priya Sen', 'Ravi Kumar', 'Sara Bell', 'Theo Hart',
  ].map((name, index) => ({ id: index === 0 ? 'employee' : 'employee-' + (index + 1), name, role: 'Employee' })),
]

function App() {
  const [user, setUser] = useState(null)
  const [reviews, setReviews] = useState([])

  function signIn(event) {
    event.preventDefault()
    const id = new FormData(event.currentTarget).get('account')
    setUser(accounts.find(account => account.id === id))
  }

  return (
    <main>
      <h1>Crystal People (Lite)</h1>
      {user ? (
        <section>
          <h2>{user.role} dashboard</h2>
          <p>Signed in as {user.name}</p>
          <button onClick={() => setUser(null)}>Sign out</button>
          {user.role === 'Manager' && (
            <ReviewForm employees={accounts.filter(account => account.role === 'Employee')}
              reviews={reviews} onSubmit={review => setReviews(previous => [...previous, review])} />
          )}
        </section>
      ) : (
        <form onSubmit={signIn}>
          <h2>Sign in</h2>
          <label htmlFor="account">Demo account </label>
          <select id="account" name="account" defaultValue="" required>
            <option value="" disabled>Select an account</option>
            {accounts.map(account => (
              <option key={account.id} value={account.id}>
                {account.name} ({account.role})
              </option>
            ))}
          </select>
          <button type="submit">Sign in</button>
        </form>
      )}
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
