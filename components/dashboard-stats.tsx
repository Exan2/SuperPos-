import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, ShoppingBag, TrendingUp, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "Today's Sales",
    value: "$12,847.50",
    change: "+12.5%",
    icon: DollarSign,
    color: "text-primary",
  },
  {
    title: "Transactions",
    value: "247",
    change: "+8.2%",
    icon: ShoppingBag,
    color: "text-secondary",
  },
  {
    title: "Best Seller",
    value: "Organic Bananas",
    change: "156 sold",
    icon: TrendingUp,
    color: "text-primary",
  },
  {
    title: "Low Stock Alerts",
    value: "12",
    change: "Needs attention",
    icon: AlertTriangle,
    color: "text-destructive",
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <Icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
