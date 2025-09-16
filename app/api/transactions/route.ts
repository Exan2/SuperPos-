import { NextRequest, NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'superpos',
  password: process.env.DB_PASSWORD || 'superpos123',
  database: process.env.DB_NAME || 'superpos',
  port: Number(process.env.DB_PORT || 3306)
}

// GET all transactions
export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig)
    
    const [rows] = await connection.execute(`
      SELECT t.*, 
             COALESCE(c.first_name, 'Walk-in') as first_name, 
             COALESCE(c.last_name, 'Customer') as last_name, 
             c.phone as customer_phone
      FROM transactions t 
      LEFT JOIN customers c ON t.customer_id = c.id
      ORDER BY t.created_at DESC
      LIMIT 100
    `)
    
    await connection.end()
    
    return NextResponse.json({ success: true, transactions: rows || [] })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch transactions' }, { status: 500 })
  }
}

// POST create new transaction (checkout)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { items, customer_id, payment_method, total_amount, tax_amount, discount_amount, cashier_id } = body
    
    const connection = await mysql.createConnection(dbConfig)
    
    // Start transaction
    await connection.beginTransaction()
    
    try {
      // Create transaction record
      const [transactionResult] = await connection.execute(`
        INSERT INTO transactions (customer_id, cashier_id, total_amount, tax_amount, discount_amount, payment_method, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, 'completed', NOW())
      `, [customer_id, cashier_id, total_amount, tax_amount, discount_amount, payment_method])
      
      const transactionId = (transactionResult as any).insertId
      
      // Create transaction items and update inventory
      for (const item of items) {
        // Insert transaction item
        await connection.execute(`
          INSERT INTO transaction_items (transaction_id, product_id, quantity, unit_price, total_price)
          VALUES (?, ?, ?, ?, ?)
        `, [transactionId, item.product_id, item.quantity, item.unit_price, item.total_price])
        
        // Update product stock
        await connection.execute(`
          UPDATE products 
          SET stock = stock - ?, updated_at = NOW()
          WHERE id = ?
        `, [item.quantity, item.product_id])
        
        // Record inventory movement
        await connection.execute(`
          INSERT INTO inventory_movements (product_id, movement_type, quantity, reason, reference_id, created_at)
          VALUES (?, 'sale', ?, 'Transaction #${transactionId}', ?, NOW())
        `, [item.product_id, -item.quantity, transactionId])
      }
      
      await connection.commit()
      
      return NextResponse.json({ 
        success: true, 
        message: 'Transaction completed successfully',
        transactionId: transactionId 
      })
    } catch (error) {
      await connection.rollback()
      throw error
    } finally {
      await connection.end()
    }
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to process transaction' }, { status: 500 })
  }
}

// GET transaction by ID
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id } = body
    
    const connection = await mysql.createConnection(dbConfig)
    
    const [rows] = await connection.execute(`
      SELECT t.*, c.first_name, c.last_name, c.phone as customer_phone,
             GROUP_CONCAT(
               CONCAT(p.name, ' x', ti.quantity, ' @ $', ti.unit_price, ' = $', ti.total_price)
               SEPARATOR '; '
             ) as items_summary
      FROM transactions t 
      LEFT JOIN customers c ON t.customer_id = c.id
      LEFT JOIN transaction_items ti ON t.id = ti.transaction_id
      LEFT JOIN products p ON ti.product_id = p.id
      WHERE t.id = ?
      GROUP BY t.id
    `, [id])
    
    await connection.end()
    
    return NextResponse.json({ success: true, transaction: rows[0] })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch transaction' }, { status: 500 })
  }
}
