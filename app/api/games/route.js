import { NextResponse } from "next/server"
import { mysqlPool } from "@/utils/db"

export async function GET() {
  try {
    const [rows] = await mysqlPool.promise().query("SELECT * FROM games")
    return NextResponse.json(rows)
  } catch (e) {
    return NextResponse.json({ error: e.message, code: e.code }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const { title, genre, rating, image, review } = body

    const [result] = await mysqlPool.promise().query(
      "INSERT INTO games (title, genre, rating, image, review) VALUES (?, ?, ?, ?, ?)",
      [title, genre, rating, image, review]
    )

    const [rows] = await mysqlPool.promise().query(
      "SELECT * FROM games WHERE id = ?",
      [result.insertId]
    )

    return NextResponse.json(rows[0], { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: e.message, code: e.code }, { status: 500 })
  }
}