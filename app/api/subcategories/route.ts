import { NextRequest, NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'superpos',
  password: process.env.DB_PASSWORD || 'superpos123',
  database: process.env.DB_NAME || 'superpos',
  port: Number(process.env.DB_PORT || 3306)
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const categoryId = searchParams.get('category_id')

    const connection = await mysql.createConnection(dbConfig)
    const [rows] = await connection.execute(
      categoryId
        ? 'SELECT * FROM subcategories WHERE category_id = ? ORDER BY name'
        : 'SELECT * FROM subcategories ORDER BY category_id, name',
      categoryId ? [categoryId] : []
    )
    await connection.end()

    return NextResponse.json({ success: true, subcategories: rows })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch subcategories' }, { status: 500 })
  }
}


