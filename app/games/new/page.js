"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function NewGamePage() {
  const router = useRouter()

  const [form, setForm] = useState({
    title: "",
    genre: "",
    rating: "",
    image: "",
    review: ""
  })

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError("")

    try {
      const res = await fetch("/api/games", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          rating: Number(form.rating)
        })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Create failed")
      }

      router.push(`/games/${data.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="container">
      <h1>Create Game Review</h1>

      <form onSubmit={handleSubmit} className="form">
        <input name="title" placeholder="Game Title" value={form.title} onChange={handleChange} required />
        <input name="genre" placeholder="Genre" value={form.genre} onChange={handleChange} required />
        <input name="rating" type="number" step="0.1" min="0" max="10" placeholder="Rating / 10" value={form.rating} onChange={handleChange} required />
        <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} required />
        <textarea name="review" placeholder="Review" rows="5" value={form.review} onChange={handleChange} required />

        <button disabled={saving}>
          {saving ? "Saving..." : "Create Review"}
        </button>

        {error && <p className="error">{error}</p>}
      </form>

      <Link href="/games">Back to Games</Link>
    </div>
  )
}