export async function saveReview(review) {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) throw new Error('The review database has not been configured yet.')

  const response = await fetch(new URL('/rest/v1/reviews', url), {
    method: 'POST',
    headers: { apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(review),
  })
  if (response.ok) return
  const error = await response.json().catch(() => ({}))
  if (error.code === '23505') throw new Error('This employee already has a review for that month.')
  throw new Error('Could not save the review. Please try again.')
}
