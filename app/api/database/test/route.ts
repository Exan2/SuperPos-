import { NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

// Database configuration
const dbConfig = {
  host: 'localhost',
  port: 3306,
  user: 'superpos',
  password: 'superpos123',
  database: 'superpos',
}

export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig)
    
    try {
      await connection.execute('SELECT 1')
      return NextResponse.json({ success: true, message: 'Database connected successfully' })
    } finally {
      await connection.end()
    }

  } catch (error) {
    console.error('Database connection test failed:', error)
    return NextResponse.json(
      { success: false, error: 'Database connection failed' },
      { status: 500 }
    )
  }
}
