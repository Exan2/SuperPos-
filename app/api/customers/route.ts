import { NextRequest, NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'superpos',
  password: process.env.DB_PASSWORD || 'superpos123',
  database: process.env.DB_NAME || 'superpos',
  port: Number(process.env.DB_PORT || 3306)
}

// GET all customers
export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig)
    
    const [rows] = await connection.execute(`
      SELECT c.*, COUNT(t.id) as transaction_count, COALESCE(SUM(t.total_amount), 0) as total_spent
      FROM customers c 
      LEFT JOIN transactions t ON c.id = t.customer_id
      GROUP BY c.id
      ORDER BY c.first_name, c.last_name
    `)
    
    await connection.end()
    
    return NextResponse.json({ success: true, customers: rows })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch customers' }, { status: 500 })
  }
}

// POST create new customer
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { first_name, last_name, email, phone, address, city, state, zip_code, date_of_birth } = body
    
    const connection = await mysql.createConnection(dbConfig)
    
    const [result] = await connection.execute(`
      INSERT INTO customers (first_name, last_name, email, phone, address, city, state, zip_code, date_of_birth, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `, [first_name, last_name, email, phone, address, city, state, zip_code, date_of_birth])
    
    await connection.end()
    
    return NextResponse.json({ 
      success: true, 
      message: 'Customer created successfully',
      customerId: (result as any).insertId 
    })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to create customer' }, { status: 500 })
  }
}

// PUT update customer
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, first_name, last_name, email, phone, address, city, state, zip_code, date_of_birth } = body
    
    const connection = await mysql.createConnection(dbConfig)
    
    await connection.execute(`
      UPDATE customers 
      SET first_name = ?, last_name = ?, email = ?, phone = ?, address = ?, city = ?, state = ?, zip_code = ?, date_of_birth = ?, updated_at = NOW()
      WHERE id = ?
    `, [first_name, last_name, email, phone, address, city, state, zip_code, date_of_birth, id])
    
    await connection.end()
    
    return NextResponse.json({ success: true, message: 'Customer updated successfully' })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to update customer' }, { status: 500 })
  }
}

// DELETE customer
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ success: false, error: 'Customer ID is required' }, { status: 400 })
    }
    
    const connection = await mysql.createConnection(dbConfig)
    
    // Check if customer has transactions
    const [transactions] = await connection.execute('SELECT COUNT(*) as count FROM transactions WHERE customer_id = ?', [id])
    const transactionCount = (transactions as any)[0].count
    
    if (transactionCount > 0) {
      return NextResponse.json({ 
        success: false, 
        error: `Cannot delete customer. They have ${transactionCount} transactions. Please archive instead.` 
      }, { status: 400 })
    }
    
    await connection.execute('DELETE FROM customers WHERE id = ?', [id])
    
    await connection.end()
    
    return NextResponse.json({ success: true, message: 'Customer deleted successfully' })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to delete customer' }, { status: 500 })
  }
}
