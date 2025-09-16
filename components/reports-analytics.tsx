"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { CalendarIcon, Download, FileText, TrendingUp, DollarSign, ShoppingBag, Users } from "lucide-react"

const salesData = [
  { date: "2024-01-10", sales: 2400, transactions: 45, customers: 38 },
  { date: "2024-01-11", sales: 1398, transactions: 32, customers: 28 },
  { date: "2024-01-12", sales: 9800, transactions: 89, customers: 76 },
  { date: "2024-01-13", sales: 3908, transactions: 67, customers: 54 },
  { date: "2024-01-14", sales: 4800, transactions: 78, customers: 65 },
  { date: "2024-01-15", sales: 3800, transactions: 56, customers: 48 },
  { date: "2024-01-16", sales: 4300, transactions: 72, customers: 61 },
]

const productSalesData = [
  { name: "Organic Bananas", sales: 156, revenue: 467.44 },
  { name: "Whole Milk 1L", sales: 134, revenue: 467.66 },
  { name: "Whole Wheat Bread", sales: 98, revenue: 273.42 },
  { name: "Free Range Eggs", sales: 87, revenue: 434.13 },
  { name: "Greek Yogurt", sales: 76, revenue: 417.24 },
]

const hourlyData = [
  { hour: "6AM", transactions: 5 },
  { hour: "7AM", transactions: 12 },
  { hour: "8AM", transactions: 28 },
  { hour: "9AM", transactions: 45 },
  { hour: "10AM", transactions: 67 },
  { hour: "11AM", transactions: 89 },
  { hour: "12PM", transactions: 134 },
  { hour: "1PM", transactions: 156 },
  { hour: "2PM", transactions: 98 },
  { hour: "3PM", transactions: 87 },
  { hour: "4PM", transactions: 76 },
  { hour: "5PM", transactions: 123 },
  { hour: "6PM", transactions: 145 },
  { hour: "7PM", transactions: 98 },
  { hour: "8PM", transactions: 67 },
  { hour: "9PM", transactions: 34 },
]

const categoryData = [
  { name: "Fruits", value: 35, color: "#dc2626" },
  { name: "Dairy", value: 28, color: "#f59e0b" },
  { name: "Bakery", value: 20, color: "#374151" },
  { name: "Beverages", value: 17, color: "#fef2f2" },
]

export function ReportsAnalytics() {
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: new Date(2024, 0, 10),
    to: new Date(2024, 0, 16),
  })
  const [reportType, setReportType] = useState("daily")

  const totalSales = salesData.reduce((sum, day) => sum + day.sales, 0)
  const totalTransactions = salesData.reduce((sum, day) => sum + day.transactions, 0)
  const totalCustomers = salesData.reduce((sum, day) => sum + day.customers, 0)
  const averageTransaction = totalSales / totalTransactions

  const handleExportPDF = () => {
    console.log("Exporting PDF report...")
  }

  const handleExportExcel = () => {
    console.log("Exporting Excel report...")
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground">Analyze sales performance and business insights</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-transparent" onClick={handleExportPDF}>
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" className="bg-transparent" onClick={handleExportExcel}>
            <Download className="h-4 w-4 mr-2" />
            Export Excel
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              <div className="text-2xl font-bold text-foreground">${totalSales.toFixed(2)}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">+12.5% from last period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-secondary" />
              <div className="text-2xl font-bold text-foreground">{totalTransactions}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">+8.2% from last period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <div className="text-2xl font-bold text-foreground">{totalCustomers}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">+15.3% from last period</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Transaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-secondary" />
              <div className="text-2xl font-bold text-foreground">${averageTransaction.toFixed(2)}</div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">+3.7% from last period</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="sales" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sales">Sales Trends</TabsTrigger>
          <TabsTrigger value="products">Product Performance</TabsTrigger>
          <TabsTrigger value="hours">Peak Hours</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
        </TabsList>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Label className="text-foreground">Date Range:</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="bg-transparent">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dateRange?.from ? (
                    dateRange.to ? (
                      <>
                        {formatDate(dateRange.from)} - {formatDate(dateRange.to)}
                      </>
                    ) : (
                      formatDate(dateRange.from)
                    )
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={dateRange?.from}
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className="px-3 py-2 border border-input bg-background text-foreground rounded-md"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        <TabsContent value="sales" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Sales Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} className="text-muted-foreground" />
                  <YAxis tick={{ fontSize: 12 }} className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line type="monotone" dataKey="sales" stroke="hsl(var(--primary))" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Best Selling Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {productSalesData.map((product, index) => (
                  <div key={product.name} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center font-medium">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{product.sales} units sold</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">${product.revenue.toFixed(2)}</p>
                      <Badge variant="secondary" className="text-xs">
                        Revenue
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hours" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Peak Shopping Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="hour" tick={{ fontSize: 12 }} className="text-muted-foreground" />
                  <YAxis tick={{ fontSize: 12 }} className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="transactions" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Sales by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Category Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {categoryData.map((category) => (
                  <div key={category.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: category.color }} />
                      <span className="text-foreground">{category.name}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {category.value}%
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
