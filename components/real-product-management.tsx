"use client"

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Plus, Search, Package, Loader2, Edit, Trash2, Save, X } from 'lucide-react'

interface Product {
  id: number
  name: string
  barcode: string
  price: number
  cost: number
  category_id: number
  category_name: string
  stock: number
  min_stock: number
  description: string
}

interface Category {
  id: number
  name: string
  description: string
}

interface ProductManagementProps {
  onEditProduct?: (product: Product) => void
}

export function RealProductManagement({ onEditProduct }: ProductManagementProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [subcategories, setSubcategories] = useState<{ id: number; name: string; category_id: number }[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [scannerOn, setScannerOn] = useState(false)
  const [barcodeBuffer, setBarcodeBuffer] = useState('')
  const [lastKeyTime, setLastKeyTime] = useState<number | null>(null)
  const barcodeInputRef = useRef<HTMLInputElement | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    barcode: '',
    price: '',
    cost: '',
    category_id: '',
    stock: '',
    min_stock: '',
    description: '',
    manufacture_date: '',
    expiry_date: ''
  })

  const loadProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/products')
      if (response.ok) {
        const data = await response.json()
        setProducts(data.products || [])
        setError(null)
      } else {
        setError('Failed to load products')
      }
    } catch (err) {
      setError('Failed to load products from database')
      console.error('Error loading products:', err)
    } finally {
      setLoading(false)
    }
  }

  const loadCategories = async () => {
    try {
      const response = await fetch('/api/categories')
      if (response.ok) {
        const data = await response.json()
        setCategories(data.categories || [])
      }
    } catch (err) {
      console.error('Error loading categories:', err)
    }
  }

  const loadSubcategories = async (categoryId?: string) => {
    try {
      const url = categoryId ? `/api/subcategories?category_id=${categoryId}` : '/api/subcategories'
      const response = await fetch(url)
      if (response.ok) {
        const data = await response.json()
        setSubcategories(data.subcategories || [])
      }
    } catch (err) {
      console.error('Error loading subcategories:', err)
    }
  }

  useEffect(() => {
    loadProducts()
    loadCategories()
    loadSubcategories()
  }, [])

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          cost: parseFloat(formData.cost),
          stock: parseInt(formData.stock),
          min_stock: parseInt(formData.min_stock),
          category_id: parseInt(formData.category_id)
        })
      })

      if (response.ok) {
        setSuccess('Product added successfully!')
        setIsAddDialogOpen(false)
        resetForm()
        loadProducts()
      } else {
        const error = await response.json()
        setError(error.error || 'Failed to add product')
      }
    } catch (err) {
      setError('Failed to add product')
      console.error('Error adding product:', err)
    }
  }

  const handleEditProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProduct) return

    try {
      const response = await fetch('/api/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingProduct.id,
          ...formData,
          price: parseFloat(formData.price),
          cost: parseFloat(formData.cost),
          stock: parseInt(formData.stock),
          min_stock: parseInt(formData.min_stock),
          category_id: parseInt(formData.category_id)
        })
      })

      if (response.ok) {
        setSuccess('Product updated successfully!')
        setIsEditDialogOpen(false)
        setEditingProduct(null)
        resetForm()
        loadProducts()
      } else {
        const error = await response.json()
        setError(error.error || 'Failed to update product')
      }
    } catch (err) {
      setError('Failed to update product')
      console.error('Error updating product:', err)
    }
  }

  const handleDeleteProduct = async (id: number) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    try {
      const response = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setSuccess('Product deleted successfully!')
        loadProducts()
      } else {
        const error = await response.json()
        setError(error.error || 'Failed to delete product')
      }
    } catch (err) {
      setError('Failed to delete product')
      console.error('Error deleting product:', err)
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      barcode: '',
      price: '',
      cost: '',
      category_id: '',
      stock: '',
      min_stock: '',
      description: '',
      manufacture_date: '',
      expiry_date: ''
    })
  }

  // When add dialog opens, auto-focus barcode for instant scanning
  useEffect(() => {
    if (isAddDialogOpen && scannerOn && barcodeInputRef.current) {
      // small delay to ensure dialog is mounted
      setTimeout(() => {
        barcodeInputRef.current?.focus()
      }, 50)
    }
  }, [isAddDialogOpen, scannerOn])

  // Support scanners with or without Enter by buffering fast keystrokes
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isAddDialogOpen || !scannerOn) return

      // If Enter, accept current value
      if (e.key === 'Enter' && (formData.barcode || barcodeBuffer).length >= 6) {
        e.preventDefault()
        const finalVal = barcodeBuffer || formData.barcode
        setFormData(prev => ({ ...prev, barcode: finalVal }))
        setBarcodeBuffer('')
        setLastKeyTime(null)
        const nameEl = document.getElementById('name') as HTMLInputElement | null
        nameEl?.focus()
        return
      }

      // Build buffer for fast keystrokes (no Enter case)
      if (e.key.length === 1) {
        const now = Date.now()
        const isFast = lastKeyTime ? (now - lastKeyTime) < 60 : true
        const next = isFast ? (barcodeBuffer + e.key) : e.key
        setBarcodeBuffer(next)
        setLastKeyTime(now)

        // Idle timeout to commit buffer
        window.clearTimeout((window as any).__b2pc_to)
        ;(window as any).__b2pc_to = window.setTimeout(() => {
          if (next.length >= 6) {
            setFormData(prev => ({ ...prev, barcode: next }))
            const nameEl = document.getElementById('name') as HTMLInputElement | null
            nameEl?.focus()
          }
          setBarcodeBuffer('')
          setLastKeyTime(null)
        }, 180)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isAddDialogOpen, scannerOn, formData.barcode, barcodeBuffer, lastKeyTime])

  const openEditDialog = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      barcode: product.barcode,
      price: product.price.toString(),
      cost: product.cost.toString(),
      category_id: product.category_id.toString(),
      stock: product.stock.toString(),
      min_stock: product.min_stock.toString(),
      description: product.description || '',
      manufacture_date: (product as any).manufacture_date || '',
      expiry_date: (product as any).expiry_date || ''
    })
    setIsEditDialogOpen(true)
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.barcode.includes(searchTerm) ||
    product.category_name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading products...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      {success && (
        <Alert>
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Product Management
            </CardTitle>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => resetForm()}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Product</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddProduct} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Product Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="barcode">Barcode</Label>
                      <Button
                        type="button"
                        variant={scannerOn ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setScannerOn(!scannerOn)}
                        className={scannerOn ? 'bg-green-600 hover:bg-green-700' : ''}
                      >
                        {scannerOn ? '📱 Scanner ON' : '📱 Scanner OFF'}
                      </Button>
                    </div>
                    <Input
                      id="barcode"
                      ref={barcodeInputRef}
                      value={formData.barcode}
                      onChange={(e) => setFormData({...formData, barcode: e.target.value})}
                      placeholder={scannerOn ? "Scan with 'Barcode to PC'..." : undefined}
                      required
                      autoFocus={scannerOn}
                    />
                    {scannerOn && (
                      <p className="text-xs text-green-600 mt-1">
                        Use the "Barcode to PC" app – make sure "Send ENTER" is enabled.
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Price</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="cost">Cost</Label>
                      <Input
                        id="cost"
                        type="number"
                        step="0.01"
                        value={formData.cost}
                        onChange={(e) => setFormData({...formData, cost: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="mfg">Manufacture Date</Label>
                      <Input
                        id="mfg"
                        type="date"
                        value={formData.manufacture_date}
                        onChange={(e) => setFormData({...formData, manufacture_date: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="exp">Expiry Date</Label>
                      <Input
                        id="exp"
                        type="date"
                        value={formData.expiry_date}
                        onChange={(e) => setFormData({...formData, expiry_date: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={formData.category_id} onValueChange={(value) => { setFormData({...formData, category_id: value, subcategory_id: '' as any }); loadSubcategories(value) }}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id.toString()}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="subcategory">Subcategory</Label>
                    <Select value={(formData as any).subcategory_id || ''} onValueChange={(value) => setFormData({...formData, subcategory_id: value as any})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subcategory" />
                      </SelectTrigger>
                      <SelectContent>
                        {subcategories
                          .filter(s => !formData.category_id || s.category_id === Number(formData.category_id))
                          .map((s) => (
                            <SelectItem key={s.id} value={s.id.toString()}>
                              {s.name}
                            </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="stock">Stock</Label>
                      <Input
                        id="stock"
                        type="number"
                        value={formData.stock}
                        onChange={(e) => setFormData({...formData, stock: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="min_stock">Min Stock</Label>
                      <Input
                        id="min_stock"
                        type="number"
                        value={formData.min_stock}
                        onChange={(e) => setFormData({...formData, min_stock: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">
                      <Save className="h-4 w-4 mr-2" />
                      Add Product
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Barcode</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell className="font-mono text-sm">{product.barcode}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{product.category_name}</Badge>
                  </TableCell>
                  <TableCell>${Number(product.price).toFixed(2)}</TableCell>
                  <TableCell>
                    <span className={product.stock <= product.min_stock ? 'text-orange-600 font-semibold' : ''}>
                      {product.stock}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditDialog(product)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditProduct} className="space-y-4">
            <div>
              <Label htmlFor="edit-name">Product Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div>
              <Label htmlFor="edit-barcode">Barcode</Label>
              <Input
                id="edit-barcode"
                value={formData.barcode}
                onChange={(e) => setFormData({...formData, barcode: e.target.value})}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-price">Price</Label>
                <Input
                  id="edit-price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="edit-cost">Cost</Label>
                <Input
                  id="edit-cost"
                  type="number"
                  step="0.01"
                  value={formData.cost}
                  onChange={(e) => setFormData({...formData, cost: e.target.value})}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-mfg">Manufacture Date</Label>
                <Input
                  id="edit-mfg"
                  type="date"
                  value={formData.manufacture_date}
                  onChange={(e) => setFormData({...formData, manufacture_date: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="edit-exp">Expiry Date</Label>
                <Input
                  id="edit-exp"
                  type="date"
                  value={formData.expiry_date}
                  onChange={(e) => setFormData({...formData, expiry_date: e.target.value})}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="edit-category">Category</Label>
              <Select value={formData.category_id} onValueChange={(value) => { setFormData({...formData, category_id: value, subcategory_id: '' as any }); loadSubcategories(value) }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id.toString()}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="edit-subcategory">Subcategory</Label>
              <Select value={(formData as any).subcategory_id || ''} onValueChange={(value) => setFormData({...formData, subcategory_id: value as any})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select subcategory" />
                </SelectTrigger>
                <SelectContent>
                  {subcategories
                    .filter(s => !formData.category_id || s.category_id === Number(formData.category_id))
                    .map((s) => (
                      <SelectItem key={s.id} value={s.id.toString()}>
                        {s.name}
                      </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-stock">Stock</Label>
                <Input
                  id="edit-stock"
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({...formData, stock: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="edit-min_stock">Min Stock</Label>
                <Input
                  id="edit-min_stock"
                  type="number"
                  value={formData.min_stock}
                  onChange={(e) => setFormData({...formData, min_stock: e.target.value})}
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                <Save className="h-4 w-4 mr-2" />
                Update Product
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}