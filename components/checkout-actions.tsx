"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, Percent, ShoppingCart, Keyboard } from "lucide-react"

interface CheckoutActionsProps {
  onClearCart: () => void
  onApplyDiscount: () => void
  onProceedToCheckout: () => void
  hasItems: boolean
}

export function CheckoutActions({ onClearCart, onApplyDiscount, onProceedToCheckout, hasItems }: CheckoutActionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Keyboard className="h-5 w-5 text-primary" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Button variant="destructive" className="h-12" onClick={onClearCart} disabled={!hasItems}>
            <Trash2 className="h-4 w-4 mr-2" />
            Clear Cart
          </Button>

          <Button variant="outline" className="h-12 bg-transparent" onClick={onApplyDiscount} disabled={!hasItems}>
            <Percent className="h-4 w-4 mr-2" />
            Apply Discount
          </Button>

          <Button
            className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={onProceedToCheckout}
            disabled={!hasItems}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Checkout
          </Button>
        </div>

        <div className="mt-4 p-3 bg-muted rounded-lg">
          <h4 className="text-sm font-medium text-foreground mb-2">Keyboard Shortcuts</h4>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div>F1 - Checkout</div>
            <div>F2 - Discount</div>
            <div>F3 - Clear Cart</div>
            <div>F4 - Focus Scanner</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
