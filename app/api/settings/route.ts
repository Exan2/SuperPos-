import { NextRequest, NextResponse } from 'next/server'
import mysql from 'mysql2/promise'

const dbConfig = {
  host: 'localhost',
  user: 'superpos',
  password: 'superpos123',
  database: 'superpos',
  port: 3306,
}

type SettingsMap = Record<string, string>

async function loadSettings(): Promise<SettingsMap> {
  const connection = await mysql.createConnection(dbConfig)
  try {
    const [rows] = await connection.execute('SELECT `key`, `value` FROM settings') as [any[], any]
    const map: SettingsMap = {}
    for (const row of rows) {
      map[row.key] = row.value
    }
    return map
  } finally {
    await connection.end()
  }
}

export async function GET() {
  try {
    const settings = await loadSettings()
    // Provide sensible defaults
    const response = {
      currency: settings.currency || 'DZD',
      currency_locale: settings.currency_locale || 'fr-DZ',
      tax_rate: parseFloat(settings.tax_rate || '0'),
    }
    return NextResponse.json({ success: true, settings: response })
  } catch (error) {
    console.error('Settings GET error:', error)
    return NextResponse.json({ success: false, error: 'Failed to load settings' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const entries: [string, string][] = []
    if (body.currency) entries.push(['currency', String(body.currency)])
    if (body.currency_locale) entries.push(['currency_locale', String(body.currency_locale)])
    if (typeof body.tax_rate !== 'undefined') entries.push(['tax_rate', String(body.tax_rate)])

    const connection = await mysql.createConnection(dbConfig)
    try {
      for (const [key, value] of entries) {
        await connection.execute(
          'INSERT INTO settings(`key`,`value`) VALUES(?,?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)',
          [key, value]
        )
      }
    } finally {
      await connection.end()
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Settings PUT error:', error)
    return NextResponse.json({ success: false, error: 'Failed to save settings' }, { status: 500 })
  }
}


