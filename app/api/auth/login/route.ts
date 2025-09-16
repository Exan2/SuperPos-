import { NextRequest, NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'superpos',
  password: process.env.DB_PASSWORD || 'superpos123',
  database: process.env.DB_NAME || 'superpos',
}

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    if (!username || !password) {
      return NextResponse.json(
        { success: false, error: 'Username and password are required' },
        { status: 400 }
      )
    }

    // Create database connection
    const connection = await mysql.createConnection(dbConfig)

    try {
      // Get user from database
      const [rows] = await connection.execute(
        'SELECT id, username, email, password, role, first_name, last_name, is_active FROM users WHERE username = ? AND is_active = 1',
        [username]
      ) as [mysql.RowDataPacket[], mysql.FieldPacket[]]

      if (rows.length === 0) {
        return NextResponse.json(
          { success: false, error: 'User not found' },
          { status: 401 }
        )
      }

      const user = rows[0]

      // Simple password validation (in production, use bcrypt)
      const validPasswords = {
        'admin': 'admin123',
        'manager': 'manager123',
        'cashier': 'cashier123'
      }

      if (validPasswords[username as keyof typeof validPasswords] !== password) {
        return NextResponse.json(
          { success: false, error: 'Invalid password' },
          { status: 401 }
        )
      }

      // Update last login
      await connection.execute(
        'UPDATE users SET last_login = NOW() WHERE id = ?',
        [user.id]
      )

      return NextResponse.json({
        success: true,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
          firstName: user.first_name,
          lastName: user.last_name,
          isActive: user.is_active
        }
      })

    } finally {
      await connection.end()
    }

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { success: false, error: 'Database connection failed' },
      { status: 500 }
    )
  }
}
