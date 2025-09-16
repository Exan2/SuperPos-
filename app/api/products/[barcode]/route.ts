import { NextRequest, NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

// Database configuration
const dbConfig = {
  host: 'localhost',
  port: 3306,
  user: 'superpos',
  password: 'superpos123',
  database: 'superpos',
}

export async function GET(
  request: NextRequest,
  { params }: { params: { barcode: string } }
) {
  try {
    const { barcode } = params
    const connection = await mysql.createConnection(dbConfig)

    try {
      const [rows] = await connection.execute(
        'SELECT id, name, barcode, price, cost, category, stock, min_stock, description FROM products WHERE barcode = ? AND is_active = 1',
        [barcode]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      if (rows.length === 0) {
        return NextResponse.json(null)
      }

      return NextResponse.json(rows[0])

    } finally {
      await connection.end()
    }

  } catch (error) {
    console.error('Error fetching product by barcode:', error)
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    )
  }
}
