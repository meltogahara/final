import { NextResponse } from "next/server"
import { mysqlPool } from "@/utils/db"

export async function GET(_request, { params }) {
  const { id } = await params

  try {
    const [rows] = await mysqlPool.promise().query(
      "SELECT * FROM games WHERE id = ?",
      [id]
    )

    if (rows.length === 0) {
      return NextResponse.json({ message: "Game not found" }, { status: 404 })
    }

    return NextResponse.json(rows[0])
  } catch (e) {
    return NextResponse.json({ error: e.message, code: e.code }, { status: 500 })
  }
}

export async function PUT(request, { params }) {
  const { id } = await params

  try {
    const body = await request.json()
    const { title, genre, rating, image, review } = body

    await mysqlPool.promise().query(
      "UPDATE games SET title = ?, genre = ?, rating = ?, image = ?, review = ? WHERE id = ?",
      [title, genre, rating, image, review, id]
    )

    const [rows] = await mysqlPool.promise().query(
      "SELECT * FROM games WHERE id = ?",
      [id]
    )

    return NextResponse.json(rows[0])
  } catch (e) {
    return NextResponse.json({ error: e.message, code: e.code }, { status: 500 })
  }
}

export async function DELETE(_request, { params }) {
  const { id } = await params

  try {
    await mysqlPool.promise().query(
      "DELETE FROM games WHERE id = ?",
      [id]
    )

    return NextResponse.json({ message: "Game deleted" })
  } catch (e) {
    return NextResponse.json({ error: e.message, code: e.code }, { status: 500 })
  }
}