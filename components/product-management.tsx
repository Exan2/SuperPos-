"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Edit, Trash2, Upload, Download } from "lucide-react"

export interface Product {
  id: string
  name: string
  barcode: string
  price: number
  category: string
  stock: number
  supplier: string
  image?: string
}

interface ProductManagementProps {
  onAddProduct: () => void
  onEditProduct: (product: Product) => void
  onDeleteProduct: (id: string) => void
}

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Organic Bananas",
    barcode: "1234567890123",
    price: 2.99,
    category: "Fruits",
    stock: 45,
    supplier: "Fresh Farm Co.",
  },
  {
    id: "2",
    name: "Whole Milk 1L",
    barcode: "2345678901234",
    price: 3.49,
    category: "Dairy",
    stock: 23,
    supplier: "Dairy Best Ltd.",
  },
  {
    id: "3",
    name: "Whole Wheat Bread",
    barcode: "3456789012345",
    price: 2.79,
    category: "Bakery",
    stock: 12,
    supplier: "Golden Bakery",
  },
  {
    id: "4",
    name: "Free Range Eggs",
    barcode: "4567890123456",
    price: 4.99,
    category: "Dairy",
    stock: 8,
    supplier: "Happy Hens Farm",
  },
  {
    id: "5",
    name: "Greek Yogurt",
    barcode: "5678901234567",
    price: 5.49,
    category: "Dairy",
    stock: 15,
    supplier: "Dairy Best Ltd.",
  },
]

export function ProductManagement({ onAddProduct, onEditProduct, onDeleteProduct }: ProductManagementProps) {
  const [products] = useState<Product[]>(mockProducts)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = ["all", ...Array.from(new Set(products.map((p) => p.category)))]

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.barcode.includes(searchTerm) ||
      product.supplier.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const getStockStatus = (stock: number) => {
    if (stock <= 5) return { variant: "destructive" as const, label: "Low Stock" }
    if (stock <= 15) return { variant: "secondary" as const, label: "Medium" }
    return { variant: "default" as const, label: "In Stock" }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Product Management</h1>
          <p className="text-muted-foreground">Manage your store inventory and product catalog</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-transparent">
            <Upload className="h-4 w-4 mr-2" />
            Import CSV
          </Button>
          <Button variant="outline" className="bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={onAddProduct}>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-foreground">Product Catalog</CardTitle>
          <div className="flex gap-4 mt-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products, barcodes, or suppliers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-input bg-background text-foreground rounded-md"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "all" ? "All Categories" : category}
                </option>
              ))}
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-foreground">Product Name</TableHead>
                  <TableHead className="text-foreground">Barcode</TableHead>
                  <TableHead className="text-foreground">Category</TableHead>
                  <TableHead className="text-foreground text-right">Price</TableHead>
                  <TableHead className="text-foreground text-center">Stock</TableHead>
                  <TableHead className="text-foreground">Supplier</TableHead>
                  <TableHead className="text-foreground text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => {
                  const stockStatus = getStockStatus(product.stock)
                  return (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium text-foreground">{product.name}</TableCell>
                      <TableCell className="font-mono text-sm text-muted-foreground">{product.barcode}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">
                          {product.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium text-foreground">
                        ${Number(product.price).toFixed(2)}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant={stockStatus.variant} className="text-xs">
                          {product.stock} {stockStatus.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{product.supplier}</TableCell>
                      <TableCell className="text-center">
                        <div className="flex justify-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                            onClick={() => onEditProduct(product)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive-foreground hover:bg-destructive"
                            onClick={() => onDeleteProduct(product.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p>No products found matching your criteria</p>
              <p className="text-sm mt-1">Try adjusting your search or filters</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Products:</span>
              <span className="font-medium text-foreground">{products.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Categories:</span>
              <span className="font-medium text-foreground">{categories.length - 1}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Low Stock Items:</span>
              <span className="font-medium text-destructive">{products.filter((p) => p.stock <= 5).length}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Top Categories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {categories
              .filter((cat) => cat !== "all")
              .map((category) => {
                const count = products.filter((p) => p.category === category).length
                return (
                  <div key={category} className="flex justify-between items-center">
                    <span className="text-muted-foreground">{category}</span>
                    <Badge variant="secondary" className="text-xs">
                      {count}
                    </Badge>
                  </div>
                )
              })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Recent Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Last Import:</span>
              <span className="text-foreground">2 hours ago</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Products Added:</span>
              <span className="text-foreground">3 today</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Stock Updates:</span>
              <span className="text-foreground">12 today</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
