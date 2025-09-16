"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Percent, CreditCard } from "lucide-react"
import type { CartItem } from "./product-table"

interface CartSummaryProps {
  items: CartItem[]
  discount: number
  taxRate: number
  onApplyDiscount: () => void
  onProceedToPayment: () => void
}

export function CartSummary({ items, discount, taxRate, onApplyDiscount, onProceedToPayment }: CartSummaryProps) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0)
  const discountAmount = subtotal * (discount / 100)
  const taxableAmount = subtotal - discountAmount
  const taxAmount = taxableAmount * (taxRate / 100)
  const grandTotal = taxableAmount + taxAmount

  return (
    <Card className="sticky top-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <ShoppingCart className="h-5 w-5 text-primary" />
          Cart Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Total Items:</span>
            <Badge variant="secondary" className="text-sm">
              {totalItems}
            </Badge>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Subtotal:</span>
            <span className="font-medium text-foreground">{new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(subtotal)}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between items-center text-secondary">
              <span>Discount ({discount}%):</span>
              <span>-${discountAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Tax ({(taxRate * 100).toFixed(1)}%):</span>
            <span className="text-foreground">{new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(taxAmount)}</span>
          </div>

          <Separator />

          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-foreground">Grand Total:</span>
            <span className="text-2xl font-bold text-primary">{new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(grandTotal)}</span>
          </div>
        </div>

        <div className="space-y-3 pt-4">
          <Button
            variant="outline"
            className="w-full h-12 bg-transparent"
            onClick={onApplyDiscount}
            disabled={items.length === 0}
          >
            <Percent className="h-4 w-4 mr-2" />
            Apply Discount
          </Button>

          <Button
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={onProceedToPayment}
            disabled={items.length === 0}
          >
            <CreditCard className="h-4 w-4 mr-2" />
            Proceed to Payment
          </Button>
        </div>

        <div className="pt-4 border-t">
          <p className="text-xs text-muted-foreground text-center">
            Quick Keys: F1=Checkout | F2=Discount | F3=Clear Cart
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
