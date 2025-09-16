import { NextRequest, NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'superpos',
  password: process.env.DB_PASSWORD || 'superpos123',
  database: process.env.DB_NAME || 'superpos',
  port: Number(process.env.DB_PORT || 3306)
}

// GET all categories
export async function GET() {
  try {
    const connection = await mysql.createConnection(dbConfig)
    
    const [rows] = await connection.execute(`
      SELECT c.*, COUNT(p.id) as product_count
      FROM categories c 
      LEFT JOIN products p ON c.id = p.category_id
      GROUP BY c.id
      ORDER BY c.name
    `)
    
    await connection.end()
    
    return NextResponse.json({ success: true, categories: rows })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch categories' }, { status: 500 })
  }
}

// POST create new category
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description } = body
    
    const connection = await mysql.createConnection(dbConfig)
    
    const [result] = await connection.execute(`
      INSERT INTO categories (name, description, created_at, updated_at)
      VALUES (?, ?, NOW(), NOW())
    `, [name, description])
    
    await connection.end()
    
    return NextResponse.json({ 
      success: true, 
      message: 'Category created successfully',
      categoryId: (result as any).insertId 
    })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to create category' }, { status: 500 })
  }
}

// PUT update category
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, name, description } = body
    
    const connection = await mysql.createConnection(dbConfig)
    
    await connection.execute(`
      UPDATE categories 
      SET name = ?, description = ?, updated_at = NOW()
      WHERE id = ?
    `, [name, description, id])
    
    await connection.end()
    
    return NextResponse.json({ success: true, message: 'Category updated successfully' })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to update category' }, { status: 500 })
  }
}

// DELETE category
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ success: false, error: 'Category ID is required' }, { status: 400 })
    }
    
    const connection = await mysql.createConnection(dbConfig)
    
    // Check if category has products
    const [products] = await connection.execute('SELECT COUNT(*) as count FROM products WHERE category_id = ?', [id])
    const productCount = (products as any)[0].count
    
    if (productCount > 0) {
      return NextResponse.json({ 
        success: false, 
        error: `Cannot delete category. It has ${productCount} products. Please move or delete the products first.` 
      }, { status: 400 })
    }
    
    await connection.execute('DELETE FROM categories WHERE id = ?', [id])
    
    await connection.end()
    
    return NextResponse.json({ success: true, message: 'Category deleted successfully' })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ success: false, error: 'Failed to delete category' }, { status: 500 })
  }
}
