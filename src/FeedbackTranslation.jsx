import React, { useState } from 'react'

export default function FeedbackTranslation({ comment }) {
  const [translation, setTranslation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function translate() {
    setLoading(true)
    setError('')
    try {
      // MyMemory accepts 500 UTF-8 bytes per request. Prefer word boundaries.
      const chunks = []
      const encoder = new TextEncoder()
      let chunk = ''
      for (const word of comment.match(/\S+\s*|\s+/gu) || []) {
        if (chunk && encoder.encode(chunk + word).length > 500) {
          chunks.push(chunk)
          chunk = ''
        }
        for (const char of word) {
          if (encoder.encode(chunk + char).length > 500) {
            chunks.push(chunk)
            chunk = ''
          }
          chunk += char
        }
      }
      if (chunk) chunks.push(chunk)
      const parts = []
      for (const text of chunks.filter(part => part.trim())) {
        const query = new URLSearchParams({ q: text.trim(), langpair: 'en|hi', mt: '1' })
        const response = await fetch('https://api.mymemory.translated.net/get?' + query, { signal: AbortSignal.timeout(15000) })
        const data = await response.json()
        if (!response.ok || Number(data.responseStatus) !== 200 || !data.responseData?.translatedText) {
          throw new Error('Translation unavailable')
        }
        parts.push(data.responseData.translatedText)
      }
      setTranslation(parts.join(' '))
    } catch {
      setError('Translation is unavailable. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return translation ? <p lang="hi">{translation}</p> : (
    <div>
      <button type="button" disabled={loading} onClick={translate}>
        {loading ? 'Translating…' : 'Translate feedback to Hindi'}
      </button>
      <small> Sends this comment to MyMemory.</small>
      {error && <p role="alert">{error}</p>}
    </div>
  )
}
