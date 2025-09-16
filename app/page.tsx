"use client"

import { useState, useEffect } from "react"
import { POSSidebar } from "@/components/pos-sidebar"
import { DashboardStats } from "@/components/dashboard-stats"
import { SalesChart } from "@/components/sales-chart"
import { CheckoutScanner } from "@/components/checkout-scanner"
import { RealCheckoutScanner } from "@/components/real-checkout-scanner"
import { ProductTable, type CartItem } from "@/components/product-table"
import { CartSummary } from "@/components/cart-summary"
import { CheckoutActions } from "@/components/checkout-actions"
import { RealProductManagement } from "@/components/real-product-management"
import { RealDashboard } from "@/components/real-dashboard"
import { SimpleDashboard } from "@/components/simple-dashboard"
import { ProductManagement, type Product } from "@/components/product-management"
import { InventoryManagement, type InventoryItem } from "@/components/inventory-management"
import { ReorderModal } from "@/components/reorder-modal"
import { CustomerManagement, type Customer } from "@/components/customer-management"
import { CustomerFormModal } from "@/components/customer-form-modal"
import { ReportsAnalytics } from "@/components/reports-analytics"
import { SettingsManagement } from "@/components/settings-management"
import { ElectronIntegration } from "@/components/electron-integration"
import { KeyboardShortcuts } from "@/components/keyboard-shortcuts"
import { TimeDisplay } from "@/components/time-display"
import { ThemeToggle } from "@/components/theme-toggle"
import { WindowControls } from "@/components/window-controls"
import { ProtectedRoute } from "@/components/protected-route"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Search, Plus } from "lucide-react"

// Mock product database
const mockProducts = {
  "1234567890123": { name: "Organic Bananas", price: 2.99 },
  "2345678901234": { name: "Whole Milk 1L", price: 3.49 },
  "3456789012345": { name: "Whole Wheat Bread", price: 2.79 },
  "4567890123456": { name: "Free Range Eggs", price: 4.99 },
  "5678901234567": { name: "Greek Yogurt", price: 5.49 },
}

export default function POSSystem() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [discount, setDiscount] = useState(0)
  const [taxRate] = useState(0.08) // 8% tax rate
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [barcodeInput, setBarcodeInput] = useState("")
  const [isBarcodeMode, setIsBarcodeMode] = useState(false)
  const [lastKeyTime, setLastKeyTime] = useState<number | null>(null)
  const scanIdleRef = (typeof window !== 'undefined') ? { current: null as any } : { current: null as any }

  const [isReorderModalOpen, setIsReorderModalOpen] = useState(false)
  const [reorderingItem, setReorderingItem] = useState<InventoryItem | null>(null)

  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)

  // Barcode scanner detection (works with or without Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isBarcodeMode) return

      // If Enter is sent, process immediately
      if (e.key === 'Enter' && barcodeInput.length >= 6) {
        e.preventDefault()
        handleBarcodeScan(barcodeInput)
        setBarcodeInput("")
        setLastKeyTime(null)
        if (scanIdleRef.current) clearTimeout(scanIdleRef.current)
        return
      }

      // Build buffer from fast keystrokes (keyboard emulation without Enter)
      if (e.key.length === 1) {
        const now = Date.now()
        const isFast = lastKeyTime ? (now - lastKeyTime) < 60 : true
        setBarcodeInput(prev => isFast ? (prev + e.key) : e.key)
        setLastKeyTime(now)

        if (scanIdleRef.current) clearTimeout(scanIdleRef.current)
        scanIdleRef.current = setTimeout(() => {
          if (barcodeInput.length >= 6) {
            handleBarcodeScan(barcodeInput)
          }
          setBarcodeInput("")
          setLastKeyTime(null)
        }, 180)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [barcodeInput, isBarcodeMode, activeSection, lastKeyTime])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeSection === "checkout") {
        switch (e.key) {
          case "F1":
            e.preventDefault()
            handleProceedToPayment()
            break
          case "F2":
            e.preventDefault()
            handleApplyDiscount()
            break
          case "F3":
            e.preventDefault()
            handleClearCart()
            break
          case "F4":
            e.preventDefault()
            setIsBarcodeMode(!isBarcodeMode)
            break
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeSection, cartItems, isBarcodeMode])

  // Search products
  const searchProducts = async (query: string) => {
    if (query.length < 2) {
      setSearchResults([])
      return
    }
    
    try {
      const response = await fetch(`/api/products/search?q=${encodeURIComponent(query)}`)
      if (response.ok) {
        const products = await response.json()
        setSearchResults(products)
      }
    } catch (error) {
      console.error('Search error:', error)
      setSearchResults([])
    }
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchProducts(searchQuery)
    }, 300)
    
    return () => clearTimeout(timeoutId)
  }, [searchQuery])

  const handleAddProduct = (product: any) => {
    const existingItem = cartItems.find((item) => item.barcode === product.barcode)

    if (existingItem) {
      // Update quantity if item already exists
      handleUpdateQuantity(existingItem.id, existingItem.quantity + 1)
    } else {
      // Add new item
      const newItem: CartItem = {
        id: product.id || Date.now().toString(),
        name: product.name,
        barcode: product.barcode,
        quantity: 1,
        unitPrice: Number(product.price),
        totalPrice: Number(product.price),
      }
      setCartItems((prev) => [...prev, newItem])
    }
    
    // Clear search
    setSearchQuery("")
    setSearchResults([])
  }

  // Handle barcode scan
  const handleBarcodeScan = async (barcode: string) => {
    if (activeSection === "checkout") {
      // For checkout - add product to cart
      try {
        const response = await fetch(`/api/products/${barcode.trim()}`)
        if (response.ok) {
          const product = await response.json()
          if (product) {
            handleAddProduct(product)
            console.log(`Product added to cart: ${product.name}`)
          } else {
            console.log(`Product not found: ${barcode}`)
          }
        }
      } catch (error) {
        console.error('Barcode scan error:', error)
      }
    } else if (activeSection === "products") {
      // For product management - set barcode in form
      setBarcodeInput(barcode)
    }
  }

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity, totalPrice: item.unitPrice * quantity } : item)),
    )
  }

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleClearCart = () => {
    setCartItems([])
    setDiscount(0)
  }

  const handleApplyDiscount = () => {
    // In a real app, you'd show a discount dialog
    setDiscount(discount === 0 ? 10 : 0) // Toggle 10% discount
  }

  const handleProceedToPayment = () => {
    // In a real app, you'd navigate to payment screen
    console.log("Proceeding to payment...")
  }



  const handleReorderStock = (item: InventoryItem) => {
    setReorderingItem(item)
    setIsReorderModalOpen(true)
  }

  const handleGeneratePurchaseList = () => {
    // In a real app, you'd generate and download a purchase list
    console.log("Generating purchase list...")
  }

  const handleSubmitReorder = (orderData: any) => {
    // In a real app, you'd submit the order to suppliers
    console.log("Submitting reorder:", orderData)
  }

  const handleAddCustomer = () => {
    setEditingCustomer(null)
    setIsCustomerModalOpen(true)
  }

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer)
    setIsCustomerModalOpen(true)
  }

  const handleViewCustomer = (customer: Customer) => {
    // In a real app, you'd navigate to customer details page
    console.log("Viewing customer:", customer)
  }

  const handleSaveCustomer = (customerData: Omit<Customer, "id"> & { id?: string }) => {
    // In a real app, you'd save to database
    console.log("Saving customer:", customerData)
  }

  // Electron-specific handlers
  const handleBackupData = (filePath: string) => {
    // In a real app, you'd backup data to the specified file
    console.log("Backing up data to:", filePath)
  }

  const handleRestoreData = (filePath: string) => {
    // In a real app, you'd restore data from the specified file
    console.log("Restoring data from:", filePath)
  }

  const handleShowShortcuts = () => {
    // This will be handled by the KeyboardShortcuts component
    console.log("Showing keyboard shortcuts") 
  }

  const renderContent = () => {
    switch (activeSection) {
      case "checkout":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
                <p className="text-muted-foreground">Add products and process transactions</p>
                {isBarcodeMode && (
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="default" className="bg-green-600">
                      📱 Barcode Scanner Mode
                    </Badge>
                    <span className="text-sm text-green-600">
                      Press F4 to toggle • Scan barcodes directly!
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4">
                <Button
                  onClick={() => setIsBarcodeMode(!isBarcodeMode)}
                  variant={isBarcodeMode ? "default" : "outline"}
                  className={isBarcodeMode ? "bg-green-600 hover:bg-green-700" : ""}
                >
                  {isBarcodeMode ? "📱 Scanner ON" : "📱 Scanner OFF"}
                </Button>
                <TimeDisplay />
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span>Cashier: John Doe</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Barcode Scanner Integration */}
                <Card className="border-blue-200 bg-blue-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-blue-800">
                      <User className="h-5 w-5" />
                      Barcode Scanner Integration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-sm text-blue-700">
                      <p className="mb-2"><strong>📱 "Barcode to PC" App Ready!</strong></p>
                      <p>• Connect "Barcode to PC" app to this computer</p>
                      <p>• Scan barcodes directly into the system</p>
                      <p>• Automatic product lookup and cart addition</p>
                      <p>• Works for both checkout and product management</p>
                    </div>
                    <div className="text-xs text-blue-600">
                      <p><strong>How to use:</strong></p>
                      <p>1. Install "Barcode to PC" app on your phone</p>
                      <p>2. Connect app to this computer</p>
                      <p>3. Enable scanner mode (F4 or button above)</p>
                      <p>4. Scan barcodes - they appear automatically!</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Product Search */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Search className="h-5 w-5" />
                      Add Products
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search products by name or barcode..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    {/* Search Results */}
                    {searchResults.length > 0 && (
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {searchResults.map((product) => (
                          <div
                            key={product.id}
                            className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                          >
                            <div>
                              <div className="font-medium">{product.name}</div>
                              <div className="text-sm text-gray-500">
                                Barcode: {product.barcode} | Price: ${Number(product.price).toFixed(2)}
                              </div>
                            </div>
                            <Button
                              onClick={() => handleAddProduct(product)}
                              size="sm"
                              className="flex items-center gap-1"
                            >
                              <Plus className="h-4 w-4" />
                              Add
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Quick Add Buttons */}
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        onClick={() => handleAddProduct({ id: '1', name: 'Coca Cola', barcode: '5449000000996', price: 1.50 })}
                        variant="outline"
                        className="h-12"
                      >
                        Coca Cola - $1.50
                      </Button>
                      <Button
                        onClick={() => handleAddProduct({ id: '2', name: 'Pepsi', barcode: '5449000001009', price: 1.50 })}
                        variant="outline"
                        className="h-12"
                      >
                        Pepsi - $1.50
                      </Button>
                      <Button
                        onClick={() => handleAddProduct({ id: '3', name: 'KitKat', barcode: '7622210987654', price: 2.00 })}
                        variant="outline"
                        className="h-12"
                      >
                        KitKat - $2.00
                      </Button>
                      <Button
                        onClick={() => handleAddProduct({ id: '4', name: 'Sprite', barcode: '5449000001016', price: 1.50 })}
                        variant="outline"
                        className="h-12"
                      >
                        Sprite - $1.50
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <ProductTable
                  items={cartItems}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveItem={handleRemoveItem}
                />
                <CheckoutActions
                  onClearCart={handleClearCart}
                  onApplyDiscount={handleApplyDiscount}
                  onProceedToCheckout={handleProceedToPayment}
                  hasItems={cartItems.length > 0}
                />
              </div>

              <div>
                <CartSummary
                  items={cartItems}
                  discount={discount}
                  taxRate={taxRate}
                  onApplyDiscount={handleApplyDiscount}
                  onProceedToPayment={handleProceedToPayment}
                />
              </div>
            </div>
          </div>
        )

      case "products":
        return <RealProductManagement />

      case "inventory":
        return (
          <InventoryManagement
            onReorderStock={handleReorderStock}
            onGeneratePurchaseList={handleGeneratePurchaseList}
          />
        )

      case "customers":
        return (
          <CustomerManagement
            onAddCustomer={handleAddCustomer}
            onEditCustomer={handleEditCustomer}
            onViewCustomer={handleViewCustomer}
          />
        )

      case "reports":
        return <ReportsAnalytics />

      case "settings":
        return <SettingsManagement />

      case "dashboard":
        return <SimpleDashboard />

      default:
        return (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
              </h2>
              <p className="text-muted-foreground">This section is coming soon...</p>
            </div>
          </div>
        )
    }
  }

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        <POSSidebar activeSection={activeSection} onSectionChange={setActiveSection} />

        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {renderContent()}
            
            {/* Keyboard shortcuts button inline positioning can be added per section if desired */}
          </div>
        </main>

        {/* Electron Integration */}
        <ElectronIntegration
          onNewTransaction={() => setActiveSection("checkout")}
          onClearCart={handleClearCart}
          onPrintReceipt={handleProceedToPayment}
          onNavigate={setActiveSection}
          onBackupData={handleBackupData}
          onRestoreData={handleRestoreData}
          onShowShortcuts={handleShowShortcuts}
        />


        <ReorderModal
          isOpen={isReorderModalOpen}
          onClose={() => setIsReorderModalOpen(false)}
          onSubmit={handleSubmitReorder}
          item={reorderingItem}
        />

        <CustomerFormModal
          isOpen={isCustomerModalOpen}
          onClose={() => setIsCustomerModalOpen(false)}
          onSave={handleSaveCustomer}
          customer={editingCustomer}
        />
      </div>
    </ProtectedRoute>
  )
}
