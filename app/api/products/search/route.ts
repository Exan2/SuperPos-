import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/database'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const queryParam = searchParams.get('q')

    if (!queryParam || queryParam.length < 2) {
      return NextResponse.json([])
    }

    const searchQuery = `%${queryParam}%`
    
    const products = await query(
      `SELECT * FROM products 
       WHERE name LIKE ? OR barcode LIKE ? 
       ORDER BY name ASC 
       LIMIT 10`,
      [searchQuery, searchQuery]
    )

    return NextResponse.json(products)
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json([], { status: 500 })
  }
}
