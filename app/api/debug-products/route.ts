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
    
    // Check products table structure
    const [columns] = await connection.execute('DESCRIBE products')
    
    // Check if we can insert a simple product
    try {
      const [result] = await connection.execute(`
        INSERT INTO products (name, barcode, price, cost, category_id, stock, min_stock, description, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
      `, ['Test Product', '123456789', 1.99, 1.00, 1, 10, 2, 'Test description'])
      
      return NextResponse.json({ 
        success: true, 
        message: 'Product insert successful',
        columns: columns,
        insertId: (result as any).insertId
      })
    } catch (insertError) {
      return NextResponse.json({ 
        success: false, 
        error: 'Insert failed',
        insertError: insertError.message,
        columns: columns
      })
    }
    
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 })
  }
}
