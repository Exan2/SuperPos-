"use client"

import type React from "react"

import { useState, useEffect } from "react"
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
import { Upload, X } from "lucide-react"
import type { Product } from "./product-management"

interface ProductFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (product: Omit<Product, "id"> & { id?: string }) => void
  product?: Product | null
}

export function ProductFormModal({ isOpen, onClose, onSave, product }: ProductFormModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    barcode: "",
    price: "",
    category: "",
    stock: "",
    supplier: "",
    description: "",
  })
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isBarcodeMode, setIsBarcodeMode] = useState(false)

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        barcode: product.barcode,
        price: product.price.toString(),
        category: product.category,
        stock: product.stock.toString(),
        supplier: product.supplier,
        description: "",
      })
      setImagePreview(product.image || null)
    } else {
      setFormData({
        name: "",
        barcode: "",
        price: "",
        category: "",
        stock: "",
        supplier: "",
        description: "",
      })
      setImagePreview(null)
    }
  }, [product, isOpen])

  // Barcode scanner detection for product form
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOpen && isBarcodeMode) {
        // Detect barcode scanner input (fast typing with Enter at the end)
        if (e.key === 'Enter' && formData.barcode.length >= 8) {
          e.preventDefault()
          // Barcode is already in the field, just focus on next field
          const nameField = document.getElementById('name')
          if (nameField) {
            nameField.focus()
          }
          return
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, isBarcodeMode, formData.barcode])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const productData = {
      ...(product && { id: product.id }),
      name: formData.name,
      barcode: formData.barcode,
      price: Number.parseFloat(formData.price),
      category: formData.category,
      stock: Number.parseInt(formData.stock),
      supplier: formData.supplier,
      image: imagePreview || undefined,
    }

    onSave(productData)
    onClose()
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImagePreview(null)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-foreground">{product ? "Edit Product" : "Add New Product"}</DialogTitle>
          <DialogDescription>
            {product ? "Update the product information below." : "Enter the details for the new product."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-foreground">
                  Product Name *
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter product name"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label htmlFor="barcode" className="text-foreground">
                    Barcode *
                  </Label>
                  <Button
                    type="button"
                    variant={isBarcodeMode ? "default" : "outline"}
                    size="sm"
                    onClick={() => setIsBarcodeMode(!isBarcodeMode)}
                    className={isBarcodeMode ? "bg-green-600 hover:bg-green-700" : ""}
                  >
                    {isBarcodeMode ? "📱 Scanner ON" : "📱 Scanner OFF"}
                  </Button>
                </div>
                <Input
                  id="barcode"
                  value={formData.barcode}
                  onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                  placeholder={isBarcodeMode ? "Scan barcode with 'Barcode to PC' app..." : "Enter or scan barcode"}
                  required
                  autoFocus={isBarcodeMode}
                />
                {isBarcodeMode && (
                  <p className="text-xs text-green-600 mt-1">
                    📱 Use "Barcode to PC" app to scan barcode directly into this field
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="price" className="text-foreground">
                    Price *
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="stock" className="text-foreground">
                    Stock *
                  </Label>
                  <Input
                    id="stock"
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    placeholder="0"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="category" className="text-foreground">
                  Category *
                </Label>
                <Input
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g., Fruits, Dairy, Bakery"
                  required
                />
              </div>

              <div>
                <Label htmlFor="supplier" className="text-foreground">
                  Supplier *
                </Label>
                <Input
                  id="supplier"
                  value={formData.supplier}
                  onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                  placeholder="Enter supplier name"
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-foreground">Product Image</Label>
                <Card className="mt-2">
                  <CardContent className="p-4">
                    {imagePreview ? (
                      <div className="relative">
                        <img
                          src={imagePreview || "/placeholder.svg"}
                          alt="Product preview"
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="absolute top-2 right-2 h-8 w-8"
                          onClick={removeImage}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                        <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground mb-2">Upload product image</p>
                        <Input type="file" accept="image/*" onChange={handleImageUpload} className="max-w-xs mx-auto" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div>
                <Label htmlFor="description" className="text-foreground">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter product description (optional)"
                  rows={4}
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} className="bg-transparent">
              Cancel
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              {product ? "Update Product" : "Add Product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
