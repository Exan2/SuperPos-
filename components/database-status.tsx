"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle, XCircle, Loader2, Database } from 'lucide-react'

export function DatabaseStatus() {
  const [isConnected, setIsConnected] = useState<boolean | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const testConnection = async () => {
    setIsLoading(true)
    setError(null)
    
    try {
      const response = await fetch('/api/database/test')
      const result = await response.json()
      
      setIsConnected(result.success)
      
      if (!result.success) {
        setError(result.error || 'Failed to connect to MySQL database. Please check your database setup.')
      }
    } catch (err) {
      setIsConnected(false)
      setError(err instanceof Error ? err.message : 'Database connection failed')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    testConnection()
  }, [])

  if (isLoading) {
    return (
      <Alert>
        <Loader2 className="h-4 w-4 animate-spin" />
        <AlertDescription>
          Testing database connection...
        </AlertDescription>
      </Alert>
    )
  }

  if (isConnected === false) {
    return (
      <div className="space-y-4">
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>
            {error || 'Database connection failed'}
          </AlertDescription>
        </Alert>
        
        <div className="space-y-2">
          <h4 className="font-semibold">To fix this issue:</h4>
          <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
            <li>Make sure MySQL is running</li>
            <li>Verify the database 'superpos' exists</li>
            <li>Check that user 'superpos' has access</li>
            <li>Run the setup script in MySQL Workbench</li>
          </ol>
        </div>
        
        <Button onClick={testConnection} variant="outline" size="sm">
          <Database className="h-4 w-4 mr-2" />
          Retry Connection
        </Button>
      </div>
    )
  }

  if (isConnected === true) {
    return (
      <Alert>
        <CheckCircle className="h-4 w-4 text-green-600" />
        <AlertDescription>
          Database connected successfully! You can now use SuperPOS.
        </AlertDescription>
      </Alert>
    )
  }

  return null
}
