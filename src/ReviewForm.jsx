import React, { useState } from 'react'
import { saveReview } from './saveReview'

const dimensions = ['Output Quality', 'Attendance', 'Teamwork']

export default function ReviewForm({ employees }) {
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const today = new Date()
  const month = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0')

  async function submit(event) {
    event.preventDefault()
    if (saving) return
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
    setSaving(true)
    setMessage('')
    try {
      await saveReview({
        employee_id: employee.id, review_month: reviewMonth + '-01',
        output_quality: Number(data.get('Output Quality')),
        attendance: Number(data.get('Attendance')), teamwork: Number(data.get('Teamwork')), comment,
      })
      form.reset()
      setMessage('Review submitted for ' + employee.name + ' (' + reviewMonth + ').')
    } catch (error) {
      setMessage(error instanceof TypeError ? 'Could not reach the review database. Please try again.' : error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="review" onSubmit={submit} onChange={() => setMessage('')}>
      <h3>Monthly review</h3>
      <fieldset disabled={saving}>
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
      <button type="submit">{saving ? 'Saving…' : 'Submit review'}</button>
      </fieldset>
      <div role="status">{message}</div>
    </form>
  )
}
