"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"

export default function GamesPage() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchGames() {
      const res = await fetch("/api/games")
      const data = await res.json()
      setGames(data)
      setLoading(false)
    }

    fetchGames()
  }, [])

  if (loading) return <div className="container">Loading...</div>

  return (
    <div className="container">
      <h1>Game Review Hub</h1>
      <p className="subtitle">A full-stack website for reviewing games.</p>

      <Link href="/games/new" className="create-link">
        + Create New Game Review
      </Link>

      <div className="grid">
        {games.map((game) => (
          <div className="card" key={game.id}>
            <img src={game.image} alt={game.title} />
            <h2>{game.title}</h2>
            <p>{game.genre}</p>
            <p className="rating">⭐ {game.rating}/10</p>

            <Link href={`/games/${game.id}`}>
              Read Review
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}