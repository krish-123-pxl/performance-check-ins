import React, { useState } from 'react'

const dimensions = ['Output Quality', 'Attendance', 'Teamwork']

export default function ReviewForm({ employees, reviews, onSubmit }) {
  const [message, setMessage] = useState('')
  const today = new Date()
  const month = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0')

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const employee = employees.find(person => person.id === data.get('employee'))
    const reviewMonth = data.get('month')
    const comment = data.get('comment').trim()
    if (!comment) {
      form.elements.comment.focus()
      setMessage('Enter a written comment.')
      return
    }
    if (reviews.some(review => review.employeeId === employee.id && review.month === reviewMonth)) {
      setMessage('This employee already has a review for that month.')
      return
    }
    const scores = Object.fromEntries(dimensions.map(name => [name, Number(data.get(name))]))
    onSubmit({ employeeId: employee.id, month: reviewMonth, scores, comment, timestamp: new Date().toISOString() })
    form.reset()
    setMessage('Review submitted for ' + employee.name + ' (' + reviewMonth + ').')
  }

  return (
    <form className="review" onSubmit={submit} onChange={() => setMessage('')}>
      <h3>Monthly review</h3>
      <label>Employee
        <select name="employee" defaultValue="" required>
          <option value="" disabled>Select an employee</option>
          {employees.map(person => <option key={person.id} value={person.id}>{person.name}</option>)}
        </select>
      </label>
      <label>Review month<input type="month" name="month" defaultValue={month} required /></label>
      {dimensions.map(name => (
        <label key={name}>{name}
          <select name={name} defaultValue="" required>
            <option value="" disabled>Select a score</option>
            {[1, 2, 3, 4, 5].map(score => <option key={score}>{score}</option>)}
          </select>
        </label>
      ))}
      <label>Written comment<textarea name="comment" rows="3" required /></label>
      <button type="submit">Submit review</button>
      <div role="status">{message}</div>
    </form>
  )
}
