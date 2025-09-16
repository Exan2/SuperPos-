import { NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

const dbConfig = {
  host: 'localhost',
  user: 'superpos',
  password: 'superpos123',
  database: 'superpos',
  port: 3306
}

export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig)
    
    // Simple test query
    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM products')
    
    await connection.end()
    
    return NextResponse.json({ 
      success: true, 
      message: 'Database connection successful',
      productCount: (rows as any)[0].count
    })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 })
  }
}
