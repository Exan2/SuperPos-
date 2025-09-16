"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, AlertTriangle, Package, ShoppingCart, FileText, Calendar } from "lucide-react"

export interface InventoryItem {
  id: string
  name: string
  barcode: string
  currentStock: number
  minThreshold: number
  maxCapacity: number
  supplier: string
  lastRestocked: string
  expiryDate?: string
  category: string
  unitCost: number
  sellPrice: number
}

const mockInventory: InventoryItem[] = [
  {
    id: "1",
    name: "Organic Bananas",
    barcode: "1234567890123",
    currentStock: 45,
    minThreshold: 20,
    maxCapacity: 100,
    supplier: "Fresh Farm Co.",
    lastRestocked: "2024-01-15",
    expiryDate: "2024-01-25",
    category: "Fruits",
    unitCost: 1.5,
    sellPrice: 2.99,
  },
  {
    id: "2",
    name: "Whole Milk 1L",
    barcode: "2345678901234",
    currentStock: 8,
    minThreshold: 15,
    maxCapacity: 50,
    supplier: "Dairy Best Ltd.",
    lastRestocked: "2024-01-10",
    expiryDate: "2024-01-20",
    category: "Dairy",
    unitCost: 2.2,
    sellPrice: 3.49,
  },
  {
    id: "3",
    name: "Whole Wheat Bread",
    barcode: "3456789012345",
    currentStock: 5,
    minThreshold: 10,
    maxCapacity: 30,
    supplier: "Golden Bakery",
    lastRestocked: "2024-01-12",
    expiryDate: "2024-01-18",
    category: "Bakery",
    unitCost: 1.8,
    sellPrice: 2.79,
  },
  {
    id: "4",
    name: "Free Range Eggs",
    barcode: "4567890123456",
    currentStock: 3,
    minThreshold: 8,
    maxCapacity: 25,
    supplier: "Happy Hens Farm",
    lastRestocked: "2024-01-08",
    expiryDate: "2024-01-22",
    category: "Dairy",
    unitCost: 3.5,
    sellPrice: 4.99,
  },
  {
    id: "5",
    name: "Greek Yogurt",
    barcode: "5678901234567",
    currentStock: 15,
    minThreshold: 12,
    maxCapacity: 40,
    supplier: "Dairy Best Ltd.",
    lastRestocked: "2024-01-14",
    expiryDate: "2024-01-28",
    category: "Dairy",
    unitCost: 3.8,
    sellPrice: 5.49,
  },
]

interface InventoryManagementProps {
  onReorderStock: (item: InventoryItem) => void
  onGeneratePurchaseList: () => void
}

export function InventoryManagement({ onReorderStock, onGeneratePurchaseList }: InventoryManagementProps) {
  const [inventory] = useState<InventoryItem[]>(mockInventory)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = ["all", ...Array.from(new Set(inventory.map((item) => item.category)))]

  const filteredInventory = inventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.barcode.includes(searchTerm) ||
      item.supplier.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const getStockStatus = (item: InventoryItem) => {
    const percentage = (item.currentStock / item.maxCapacity) * 100
    if (item.currentStock <= item.minThreshold) {
      return { status: "critical", color: "destructive", label: "Critical" }
    }
    if (percentage <= 30) {
      return { status: "low", color: "secondary", label: "Low Stock" }
    }
    if (percentage <= 70) {
      return { status: "medium", color: "default", label: "Medium" }
    }
    return { status: "good", color: "default", label: "Good" }
  }

  const getExpiryStatus = (expiryDate?: string) => {
    if (!expiryDate) return null

    const today = new Date()
    const expiry = new Date(expiryDate)
    const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    if (daysUntilExpiry <= 0) {
      return { status: "expired", color: "destructive", label: "Expired" }
    }
    if (daysUntilExpiry <= 3) {
      return { status: "expiring", color: "destructive", label: `${daysUntilExpiry}d left` }
    }
    if (daysUntilExpiry <= 7) {
      return { status: "soon", color: "secondary", label: `${daysUntilExpiry}d left` }
    }
    return null
  }

  const lowStockItems = inventory.filter((item) => item.currentStock <= item.minThreshold)
  const expiringItems = inventory.filter((item) => {
    const expiry = getExpiryStatus(item.expiryDate)
    return expiry && (expiry.status === "expired" || expiry.status === "expiring")
  })

  const totalValue = inventory.reduce((sum, item) => sum + item.currentStock * item.unitCost, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Inventory Management</h1>
          <p className="text-muted-foreground">Monitor stock levels and manage inventory</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-transparent" onClick={onGeneratePurchaseList}>
            <FileText className="h-4 w-4 mr-2" />
            Purchase List
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Package className="h-4 w-4 mr-2" />
            Receive Stock
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{inventory.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Products in inventory</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{lowStockItems.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Items need restocking</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Expiring Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary">{expiringItems.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Items expiring in 3 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">${totalValue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">Current inventory value</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Stock Overview</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Inventory Overview</CardTitle>
              <div className="flex gap-4 mt-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search inventory..."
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
                      <TableHead className="text-foreground">Product</TableHead>
                      <TableHead className="text-foreground">Stock Level</TableHead>
                      <TableHead className="text-foreground">Status</TableHead>
                      <TableHead className="text-foreground">Expiry</TableHead>
                      <TableHead className="text-foreground">Supplier</TableHead>
                      <TableHead className="text-foreground">Last Restocked</TableHead>
                      <TableHead className="text-foreground text-center">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInventory.map((item) => {
                      const stockStatus = getStockStatus(item)
                      const expiryStatus = getExpiryStatus(item.expiryDate)
                      const stockPercentage = (item.currentStock / item.maxCapacity) * 100

                      return (
                        <TableRow key={item.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium text-foreground">{item.name}</div>
                              <div className="text-sm text-muted-foreground">{item.barcode}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-foreground">
                                  {item.currentStock}/{item.maxCapacity}
                                </span>
                                <span className="text-muted-foreground">{stockPercentage.toFixed(0)}%</span>
                              </div>
                              <Progress value={stockPercentage} className="h-2" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={stockStatus.color as any} className="text-xs">
                              {stockStatus.label}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {expiryStatus ? (
                              <Badge variant={expiryStatus.color as any} className="text-xs">
                                {expiryStatus.label}
                              </Badge>
                            ) : (
                              <span className="text-muted-foreground text-sm">No expiry</span>
                            )}
                          </TableCell>
                          <TableCell className="text-muted-foreground">{item.supplier}</TableCell>
                          <TableCell className="text-muted-foreground">{item.lastRestocked}</TableCell>
                          <TableCell className="text-center">
                            <Button
                              variant="outline"
                              size="sm"
                              className="bg-transparent"
                              onClick={() => onReorderStock(item)}
                            >
                              <ShoppingCart className="h-4 w-4 mr-1" />
                              Reorder
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  Low Stock Alerts
                  <Badge variant="destructive" className="text-xs">
                    {lowStockItems.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {lowStockItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.currentStock} left (min: {item.minThreshold})
                      </p>
                    </div>
                    <Button variant="outline" size="sm" className="bg-transparent" onClick={() => onReorderStock(item)}>
                      Reorder
                    </Button>
                  </div>
                ))}
                {lowStockItems.length === 0 && (
                  <p className="text-center text-muted-foreground py-4">No low stock alerts</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Calendar className="h-5 w-5 text-secondary" />
                  Expiry Alerts
                  <Badge variant="secondary" className="text-xs">
                    {expiringItems.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {expiringItems.map((item) => {
                  const expiryStatus = getExpiryStatus(item.expiryDate)
                  return (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Expires: {item.expiryDate} ({expiryStatus?.label})
                        </p>
                      </div>
                      <Badge variant={expiryStatus?.color as any} className="text-xs">
                        {expiryStatus?.status === "expired" ? "Expired" : "Expiring"}
                      </Badge>
                    </div>
                  )
                })}
                {expiringItems.length === 0 && (
                  <p className="text-center text-muted-foreground py-4">No expiry alerts</p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Stock Movement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Items Sold Today:</span>
                  <span className="font-medium text-foreground">127</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Items Restocked:</span>
                  <span className="font-medium text-foreground">45</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Items Expired:</span>
                  <span className="font-medium text-destructive">3</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Top Suppliers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {Array.from(new Set(inventory.map((item) => item.supplier))).map((supplier) => {
                  const supplierItems = inventory.filter((item) => item.supplier === supplier)
                  return (
                    <div key={supplier} className="flex justify-between items-center">
                      <span className="text-muted-foreground">{supplier}</span>
                      <Badge variant="secondary" className="text-xs">
                        {supplierItems.length} items
                      </Badge>
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
