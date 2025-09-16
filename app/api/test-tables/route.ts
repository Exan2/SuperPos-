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
    
    // Check what tables exist
    const [tables] = await connection.execute('SHOW TABLES')
    
    // Check if categories table exists
    const [categories] = await connection.execute('SELECT COUNT(*) as count FROM information_schema.tables WHERE table_schema = "superpos" AND table_name = "categories"')
    
    // Check if transactions table exists
    const [transactions] = await connection.execute('SELECT COUNT(*) as count FROM information_schema.tables WHERE table_schema = "superpos" AND table_name = "transactions"')
    
    await connection.end()
    
    return NextResponse.json({ 
      success: true, 
      tables: tables,
      hasCategories: (categories as any)[0].count > 0,
      hasTransactions: (transactions as any)[0].count > 0
    })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
