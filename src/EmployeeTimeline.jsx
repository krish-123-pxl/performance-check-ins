import React, { useEffect, useState } from 'react'
import FeedbackTranslation from './FeedbackTranslation'

const monthLabel = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function EmployeeTimeline({ employee }) {
  const [reviews, setReviews] = useState(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      setFailed(false)
      setReviews(null)
      try {
        const endpoint = new URL('/rest/v1/rpc/employee_timeline', import.meta.env.VITE_SUPABASE_URL)
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({ employee }),
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Review history unavailable')
        const rows = await response.json()
        if (!controller.signal.aborted) setReviews(rows)
      } catch {
        if (!controller.signal.aborted) setFailed(true)
      }
    }
    load()
    return () => controller.abort()
  }, [employee, attempt])

  return (
    <div>
      <h3>Monthly reviews</h3>
      {failed ? <p role="alert">Could not load your reviews. <button onClick={() => setAttempt(attempt + 1)}>Retry</button></p>
        : reviews === null ? <p role="status">Loading reviews…</p>
        : reviews.length === 0 ? <p>No monthly reviews yet.</p>
        : <ol className="timeline">{reviews.map(review => (
          <li key={review.review_month}>
            <h4><time dateTime={review.review_month}>{monthLabel.format(new Date(review.review_month))}</time></h4>
            <dl>
              <dt>Output Quality</dt><dd>{review.output_quality}/5</dd>
              <dt>Attendance</dt><dd>{review.attendance}/5</dd>
              <dt>Teamwork</dt><dd>{review.teamwork}/5</dd>
            </dl>
            <strong>Manager feedback</strong>
            <p>{review.comment}</p>
            <FeedbackTranslation comment={review.comment} />
          </li>
        ))}</ol>}
    </div>
  )
}
