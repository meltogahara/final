"use client"

import React, { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"

export default function GameDetailsPage() {
  const { id } = useParams()
  const router = useRouter()

  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchGame() {
      const res = await fetch(`/api/games/${id}`)
      const data = await res.json()

      if (res.ok) {
        setGame(data)
      }

      setLoading(false)
    }

    fetchGame()
  }, [id])

  async function handleDelete() {
    if (!confirm("Delete this game review?")) return

    await fetch(`/api/games/${id}`, {
      method: "DELETE"
    })

    router.push("/games")
  }

  if (loading) return <div className="container">Loading...</div>
  if (!game) return <div className="container">Game not found.</div>

  return (
    <div className="container detail">
      <img src={game.image} alt={game.title} />

      <h1>{game.title}</h1>
      <p><strong>Genre:</strong> {game.genre}</p>
      <p><strong>Rating:</strong> ⭐ {game.rating}/10</p>
      <p>{game.review}</p>

      <div className="button-row">
        <Link href={`/games/${id}/edit`} className="button">
          Edit
        </Link>

        <button onClick={handleDelete} className="delete-button">
          Delete
        </button>

        <Link href="/games" className="button">
          Back
        </Link>
      </div>
    </div>
  )
}