import { NextRequest, NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

const dbConfig = {
  host: 'localhost',
  user: 'superpos',
  password: 'superpos123',
  database: 'superpos',
  port: 3306
}

// GET sales reports
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const period = searchParams.get('period') || 'today' // today, week, month, year
    
    const connection = await mysql.createConnection(dbConfig)
    
    let dateFilter = ''
    switch (period) {
      case 'today':
        dateFilter = "DATE(created_at) = CURDATE()"
        break
      case 'week':
        dateFilter = "created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)"
        break
      case 'month':
        dateFilter = "created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)"
        break
      case 'year':
        dateFilter = "created_at >= DATE_SUB(NOW(), INTERVAL 1 YEAR)"
        break
      default:
        dateFilter = "DATE(created_at) = CURDATE()"
    }
    
    // Get sales summary - simplified query
    const [salesSummary] = await connection.execute(`
      SELECT 
        COUNT(*) as total_transactions,
        COALESCE(SUM(total_amount), 0) as total_revenue,
        COALESCE(AVG(total_amount), 0) as average_transaction,
        COALESCE(SUM(tax_amount), 0) as total_tax,
        COALESCE(SUM(discount_amount), 0) as total_discounts
      FROM transactions
      WHERE ${dateFilter} AND status = 'completed'
    `)
    
    // Get top selling products - simplified query
    let topProducts = []
    try {
      const [topProductsResult] = await connection.execute(`
        SELECT 
          p.name,
          p.barcode,
          SUM(ti.quantity) as total_sold,
          SUM(ti.total_price) as total_revenue
        FROM transaction_items ti
        JOIN transactions t ON ti.transaction_id = t.id
        JOIN products p ON ti.product_id = p.id
        WHERE ${dateFilter} AND t.status = 'completed'
        GROUP BY p.id, p.name, p.barcode
        ORDER BY total_sold DESC
        LIMIT 10
      `)
      topProducts = topProductsResult as any[]
    } catch (error) {
      console.log('No transaction items found, using empty array')
      topProducts = []
    }
    
    // Get low stock products
    const [lowStock] = await connection.execute(`
      SELECT 
        p.name,
        p.barcode,
        p.stock,
        p.min_stock,
        COALESCE(c.name, 'Uncategorized') as category
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.stock <= p.min_stock
      ORDER BY p.stock ASC
    `)
    
    // Get daily sales for chart (last 7 days) - simplified
    let dailySales = []
    try {
      const [dailySalesResult] = await connection.execute(`
        SELECT 
          DATE(created_at) as date,
          COUNT(*) as transactions,
          COALESCE(SUM(total_amount), 0) as revenue
        FROM transactions
        WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY) AND status = 'completed'
        GROUP BY DATE(created_at)
        ORDER BY date ASC
      `)
      dailySales = dailySalesResult as any[]
    } catch (error) {
      console.log('No daily sales data found, using empty array')
      dailySales = []
    }
    
    // Get payment method breakdown
    let paymentMethods = []
    try {
      const [paymentMethodsResult] = await connection.execute(`
        SELECT 
          payment_method,
          COUNT(*) as count,
          COALESCE(SUM(total_amount), 0) as amount
        FROM transactions
        WHERE ${dateFilter} AND status = 'completed'
        GROUP BY payment_method
      `)
      paymentMethods = paymentMethodsResult as any[]
    } catch (error) {
      console.log('No payment methods data found, using empty array')
      paymentMethods = []
    }
    
    await connection.end()
    
    return NextResponse.json({ 
      success: true, 
      data: {
        summary: salesSummary[0] || {
          total_transactions: 0,
          total_revenue: 0,
          average_transaction: 0,
          total_tax: 0,
          total_discounts: 0
        },
        topProducts: topProducts || [],
        lowStock: lowStock || [],
        dailySales: dailySales || [],
        paymentMethods: paymentMethods || []
      }
    })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to fetch reports',
      details: error.message 
    }, { status: 500 })
  }
}