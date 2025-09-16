"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, Minus, Plus } from "lucide-react"

export interface CartItem {
  id: string
  name: string
  barcode: string
  quantity: number
  unitPrice: number
  totalPrice: number
}

interface ProductTableProps {
  items: CartItem[]
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemoveItem: (id: string) => void
}

export function ProductTable({ items, onUpdateQuantity, onRemoveItem }: ProductTableProps) {
  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity > 0) {
      onUpdateQuantity(id, newQuantity)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-foreground">Shopping Cart</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No items in cart</p>
            <p className="text-sm mt-1">Scan a barcode to add products</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-foreground">Product Name</TableHead>
                  <TableHead className="text-foreground">Barcode</TableHead>
                  <TableHead className="text-foreground w-32">Quantity</TableHead>
                  <TableHead className="text-foreground text-right">Unit Price</TableHead>
                  <TableHead className="text-foreground text-right">Total</TableHead>
                  <TableHead className="text-foreground w-16">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium text-foreground">{item.name}</TableCell>
                    <TableCell className="text-muted-foreground font-mono text-sm">{item.barcode}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 bg-transparent"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleQuantityChange(item.id, Number.parseInt(e.target.value) || 1)}
                          className="w-16 h-8 text-center"
                          min="1"
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 bg-transparent"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-foreground">${item.unitPrice.toFixed(2)}</TableCell>
                    <TableCell className="text-right font-medium text-foreground">
                      ${item.totalPrice.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive-foreground hover:bg-destructive"
                        onClick={() => onRemoveItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
