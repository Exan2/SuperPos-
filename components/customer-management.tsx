"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, Edit, Star, Phone, Mail, ShoppingBag } from "lucide-react"

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  loyaltyPoints: number
  totalSpent: number
  lastPurchase: string
  joinDate: string
  tier: "Bronze" | "Silver" | "Gold" | "Platinum"
  purchases: number
}

const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    loyaltyPoints: 2450,
    totalSpent: 1245.67,
    lastPurchase: "2024-01-15",
    joinDate: "2023-06-15",
    tier: "Gold",
    purchases: 87,
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "michael.chen@email.com",
    phone: "+1 (555) 234-5678",
    loyaltyPoints: 890,
    totalSpent: 567.89,
    lastPurchase: "2024-01-14",
    joinDate: "2023-09-22",
    tier: "Silver",
    purchases: 34,
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily.rodriguez@email.com",
    phone: "+1 (555) 345-6789",
    loyaltyPoints: 3200,
    totalSpent: 2156.43,
    lastPurchase: "2024-01-16",
    joinDate: "2023-03-10",
    tier: "Platinum",
    purchases: 156,
  },
  {
    id: "4",
    name: "David Wilson",
    email: "david.wilson@email.com",
    phone: "+1 (555) 456-7890",
    loyaltyPoints: 450,
    totalSpent: 234.56,
    lastPurchase: "2024-01-12",
    joinDate: "2023-11-05",
    tier: "Bronze",
    purchases: 18,
  },
  {
    id: "5",
    name: "Lisa Thompson",
    email: "lisa.thompson@email.com",
    phone: "+1 (555) 567-8901",
    loyaltyPoints: 1680,
    totalSpent: 892.34,
    lastPurchase: "2024-01-13",
    joinDate: "2023-07-28",
    tier: "Silver",
    purchases: 52,
  },
]

interface CustomerManagementProps {
  onAddCustomer: () => void
  onEditCustomer: (customer: Customer) => void
  onViewCustomer: (customer: Customer) => void
}

export function CustomerManagement({ onAddCustomer, onEditCustomer, onViewCustomer }: CustomerManagementProps) {
  const [customers] = useState<Customer[]>(mockCustomers)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTier, setSelectedTier] = useState("all")

  const tiers = ["all", "Bronze", "Silver", "Gold", "Platinum"]

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm)

    const matchesTier = selectedTier === "all" || customer.tier === selectedTier

    return matchesSearch && matchesTier
  })

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Bronze":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "Silver":
        return "bg-gray-100 text-gray-800 border-gray-200"
      case "Gold":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Platinum":
        return "bg-purple-100 text-purple-800 border-purple-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const totalCustomers = customers.length
  const totalLoyaltyPoints = customers.reduce((sum, customer) => sum + customer.loyaltyPoints, 0)
  const totalRevenue = customers.reduce((sum, customer) => sum + customer.totalSpent, 0)
  const averageSpent = totalRevenue / totalCustomers

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Customer Management</h1>
          <p className="text-muted-foreground">Manage customer relationships and loyalty programs</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={onAddCustomer}>
          <Plus className="h-4 w-4 mr-2" />
          Add Customer
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalCustomers}</div>
            <p className="text-xs text-muted-foreground mt-1">Registered members</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">From all customers</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Loyalty Points</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary">{totalLoyaltyPoints.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Total points issued</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">${averageSpent.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">Per customer</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="customers" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="customers">All Customers</TabsTrigger>
          <TabsTrigger value="loyalty">Loyalty Program</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="customers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Customer Directory</CardTitle>
              <div className="flex gap-4 mt-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search customers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  className="px-3 py-2 border border-input bg-background text-foreground rounded-md"
                >
                  {tiers.map((tier) => (
                    <option key={tier} value={tier}>
                      {tier === "all" ? "All Tiers" : tier}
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
                      <TableHead className="text-foreground">Customer</TableHead>
                      <TableHead className="text-foreground">Contact</TableHead>
                      <TableHead className="text-foreground">Tier</TableHead>
                      <TableHead className="text-foreground text-right">Loyalty Points</TableHead>
                      <TableHead className="text-foreground text-right">Total Spent</TableHead>
                      <TableHead className="text-foreground">Last Purchase</TableHead>
                      <TableHead className="text-foreground text-center">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCustomers.map((customer) => (
                      <TableRow key={customer.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={`/generic-placeholder-graphic.png?height=40&width=40`} />
                              <AvatarFallback className="bg-primary text-primary-foreground">
                                {getInitials(customer.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-foreground">{customer.name}</div>
                              <div className="text-sm text-muted-foreground">{customer.purchases} purchases</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm">
                              <Mail className="h-3 w-3 text-muted-foreground" />
                              <span className="text-muted-foreground">{customer.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Phone className="h-3 w-3 text-muted-foreground" />
                              <span className="text-muted-foreground">{customer.phone}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={`text-xs ${getTierColor(customer.tier)}`}>{customer.tier}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Star className="h-4 w-4 text-secondary" />
                            <span className="font-medium text-foreground">{customer.loyaltyPoints}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-medium text-foreground">
                          ${customer.totalSpent.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-muted-foreground">{customer.lastPurchase}</TableCell>
                        <TableCell className="text-center">
                          <div className="flex justify-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-foreground"
                              onClick={() => onViewCustomer(customer)}
                            >
                              <ShoppingBag className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-foreground"
                              onClick={() => onEditCustomer(customer)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {filteredCustomers.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No customers found matching your criteria</p>
                  <p className="text-sm mt-1">Try adjusting your search or filters</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="loyalty" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Loyalty Tiers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {["Bronze", "Silver", "Gold", "Platinum"].map((tier) => {
                  const tierCustomers = customers.filter((c) => c.tier === tier)
                  const percentage = (tierCustomers.length / totalCustomers) * 100

                  return (
                    <div key={tier} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Badge className={`${getTierColor(tier)}`}>{tier}</Badge>
                        <span className="text-sm text-muted-foreground">
                          {tierCustomers.length} customers ({percentage.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Top Customers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {customers
                  .sort((a, b) => b.totalSpent - a.totalSpent)
                  .slice(0, 5)
                  .map((customer, index) => (
                    <div key={customer.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{customer.name}</p>
                          <p className="text-sm text-muted-foreground">{customer.purchases} purchases</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">${customer.totalSpent.toFixed(2)}</p>
                        <p className="text-sm text-secondary">{customer.loyaltyPoints} pts</p>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Customer Growth</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">New This Month:</span>
                  <span className="font-medium text-foreground">23</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Active Customers:</span>
                  <span className="font-medium text-foreground">{customers.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Retention Rate:</span>
                  <span className="font-medium text-secondary">87.5%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Purchase Patterns</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Avg. Purchase Value:</span>
                  <span className="font-medium text-foreground">
                    ${(totalRevenue / customers.reduce((sum, c) => sum + c.purchases, 0)).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Repeat Customers:</span>
                  <span className="font-medium text-foreground">{customers.filter((c) => c.purchases > 1).length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Points Redeemed:</span>
                  <span className="font-medium text-secondary">12,450</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
