"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ScanLine, Package, Loader2, CheckCircle, XCircle } from "lucide-react"

interface Product {
  id: string
  name: string
  barcode: string
  price: number
  cost: number
  category: string
  stock: number
  min_stock: number
  description: string
}

interface CheckoutScannerProps {
  onProductScanned: (barcode: string) => void
}

export function RealCheckoutScanner({ onProductScanned }: CheckoutScannerProps) {
  const [barcode, setBarcode] = useState("")
  const [loading, setLoading] = useState(false)
  const [lastScannedProduct, setLastScannedProduct] = useState<Product | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleBarcodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!barcode.trim()) return

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/products/${barcode.trim()}`)
      const product = await response.json()
      
      if (product) {
        setLastScannedProduct(product as Product)
        onProductScanned(barcode.trim())
        setBarcode("") // Clear input after successful scan
      } else {
        setError(`Product not found for barcode: ${barcode}`)
        setLastScannedProduct(null)
      }
    } catch (err) {
      setError('Failed to lookup product. Please check database connection.')
      console.error('Error looking up product:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleManualBarcode = (manualBarcode: string) => {
    setBarcode(manualBarcode)
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ScanLine className="h-5 w-5" />
            Barcode Scanner
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleBarcodeSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="barcode">Barcode</Label>
              <div className="flex gap-2">
                <Input
                  id="barcode"
                  type="text"
                  placeholder="Scan or enter barcode..."
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  className="flex-1"
                  disabled={loading}
                />
                <Button type="submit" disabled={loading || !barcode.trim()}>
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ScanLine className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </form>

          {error && (
            <Alert variant="destructive">
              <XCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {lastScannedProduct && (
            <Alert>
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription>
                <div className="flex items-center justify-between">
                  <div>
                    <strong>{lastScannedProduct.name}</strong>
                    <p className="text-sm text-gray-600">
                      ${Number(lastScannedProduct.price).toFixed(2)} • Stock: {lastScannedProduct.stock}
                    </p>
                  </div>
                  <Badge variant="secondary">{lastScannedProduct.category}</Badge>
                </div>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Quick Test Barcodes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Test Barcodes (from database)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleManualBarcode("1234567890123")}
              className="text-xs"
            >
              <Package className="h-3 w-3 mr-1" />
              1234567890123
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleManualBarcode("2345678901234")}
              className="text-xs"
            >
              <Package className="h-3 w-3 mr-1" />
              2345678901234
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleManualBarcode("3456789012345")}
              className="text-xs"
            >
              <Package className="h-3 w-3 mr-1" />
              3456789012345
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleManualBarcode("4567890123456")}
              className="text-xs"
            >
              <Package className="h-3 w-3 mr-1" />
              4567890123456
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Click to test with sample barcodes from your database
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
