"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Scan, Search, CheckCircle } from "lucide-react"

interface CheckoutScannerProps {
  onProductScanned: (barcode: string) => void
}

export function CheckoutScanner({ onProductScanned }: CheckoutScannerProps) {
  const [barcode, setBarcode] = useState("")
  const [lastScanned, setLastScanned] = useState("")
  const [scanCount, setScanCount] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // Auto-focus the scanner input
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault()
    if (barcode.trim()) {
      onProductScanned(barcode.trim())
      setLastScanned(barcode.trim())
      setScanCount((prev) => prev + 1)
      setBarcode("")

      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus()
        }
      }, 100)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleScan(e)
    }
  }

  return (
    <Card className="mb-6 border-primary/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Scan className="h-5 w-5 text-primary" />
            Barcode Scanner
          </CardTitle>
          {scanCount > 0 && (
            <Badge variant="secondary" className="flex items-center gap-1">
              <CheckCircle className="h-3 w-3" />
              {scanCount} items scanned
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleScan} className="space-y-4">
          <div>
            <Label htmlFor="barcode" className="text-sm font-medium text-foreground">
              Scan or Enter Barcode
            </Label>
            <div className="relative mt-1">
              <Input
                ref={inputRef}
                id="barcode"
                type="text"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Scan barcode or type product code..."
                className="pr-10 h-12 text-lg focus:border-primary"
                autoComplete="off"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">
              📱 Scan with phone/scanner OR type barcode manually → Press Enter
            </p>
            {lastScanned && <p className="text-xs text-primary font-medium">✅ Last scanned: {lastScanned}</p>}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
