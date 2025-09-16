import { NextRequest, NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'superpos',
  password: process.env.DB_PASSWORD || 'superpos123',
  database: process.env.DB_NAME || 'superpos',
  port: Number(process.env.DB_PORT || 3306)
}

// GET all products
export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig)
    
    const [rows] = await connection.execute(`
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      ORDER BY p.name
    `)
    
    await connection.end()
    
    return NextResponse.json({ success: true, products: rows })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch products' }, { status: 500 })
  }
}

// POST create new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, barcode, price, cost, stock, min_stock, category_id, subcategory_id, description, manufacture_date, expiry_date } = body
    
    const connection = await mysql.createConnection(dbConfig)
    
    // Generate a unique ID for the product
    const productId = `prod-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    
    const [result] = await connection.execute(`
      INSERT INTO products (id, name, barcode, price, cost, stock, min_stock, category_id, subcategory_id, description, manufacture_date, expiry_date, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
    `, [productId, name, barcode, price, cost || 0, stock, min_stock, category_id, subcategory_id || null, description, manufacture_date || null, expiry_date || null])
    
    await connection.end()
    
    return NextResponse.json({ 
      success: true, 
      message: 'Product created successfully',
      productId: productId 
    })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to create product: ' + error.message }, { status: 500 })
  }
}

// PUT update product
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, name, barcode, price, stock, min_stock, category_id, subcategory_id, description, manufacture_date, expiry_date } = body
    
    const connection = await mysql.createConnection(dbConfig)
    
    await connection.execute(`
      UPDATE products 
      SET name = ?, barcode = ?, price = ?, stock = ?, min_stock = ?, category_id = ?, subcategory_id = ?, description = ?, manufacture_date = ?, expiry_date = ?, updated_at = NOW()
      WHERE id = ?
    `, [name, barcode, price, stock, min_stock, category_id, subcategory_id || null, description, manufacture_date || null, expiry_date || null, id])
    
    await connection.end()
    
    return NextResponse.json({ success: true, message: 'Product updated successfully' })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to update product' }, { status: 500 })
  }
}

// DELETE product
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ success: false, error: 'Product ID is required' }, { status: 400 })
    }
    
    const connection = await mysql.createConnection(dbConfig)
    
    await connection.execute('DELETE FROM products WHERE id = ?', [id])
    
    await connection.end()
    
    return NextResponse.json({ success: true, message: 'Product deleted successfully' })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to delete product' }, { status: 500 })
  }
}