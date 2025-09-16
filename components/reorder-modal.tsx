"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Package, Calculator } from "lucide-react"
import type { InventoryItem } from "./inventory-management"

interface ReorderModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (orderData: any) => void
  item: InventoryItem | null
}

export function ReorderModal({ isOpen, onClose, onSubmit, item }: ReorderModalProps) {
  const [quantity, setQuantity] = useState("")
  const [notes, setNotes] = useState("")

  if (!item) return null

  const suggestedQuantity = item.maxCapacity - item.currentStock
  const totalCost = (Number.parseFloat(quantity) || 0) * item.unitCost

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const orderData = {
      itemId: item.id,
      itemName: item.name,
      supplier: item.supplier,
      quantity: Number.parseInt(quantity),
      unitCost: item.unitCost,
      totalCost,
      notes,
      orderDate: new Date().toISOString().split("T")[0],
    }

    onSubmit(orderData)
    onClose()
    setQuantity("")
    setNotes("")
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <Package className="h-5 w-5 text-primary" />
            Reorder Stock
          </DialogTitle>
          <DialogDescription>Create a reorder request for {item.name}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardContent className="p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Stock:</span>
                <span className="font-medium text-foreground">{item.currentStock}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Max Capacity:</span>
                <span className="font-medium text-foreground">{item.maxCapacity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Suggested Order:</span>
                <span className="font-medium text-secondary">{suggestedQuantity} units</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Unit Cost:</span>
                <span className="font-medium text-foreground">${item.unitCost.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <div>
              <Label htmlFor="quantity" className="text-foreground">
                Order Quantity *
              </Label>
              <div className="flex gap-2 mt-1">
                <Input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Enter quantity"
                  required
                  min="1"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setQuantity(suggestedQuantity.toString())}
                  className="bg-transparent whitespace-nowrap"
                >
                  Use Suggested
                </Button>
              </div>
            </div>

            {quantity && (
              <Card>
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calculator className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Total Cost:</span>
                    </div>
                    <span className="text-lg font-bold text-primary">${totalCost.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            <div>
              <Label htmlFor="notes" className="text-foreground">
                Notes (Optional)
              </Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any special instructions or notes..."
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} className="bg-transparent">
              Cancel
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Create Order
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
