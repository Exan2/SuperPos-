"use client"

import { useState, useMemo } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth-provider"
import { LayoutDashboard, ShoppingCart, Package, Warehouse, Users, BarChart3, Settings, Menu, X, LogOut } from "lucide-react"

interface SidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "checkout", label: "Checkout", icon: ShoppingCart },
  { id: "products", label: "Products", icon: Package },
  { id: "inventory", label: "Inventory", icon: Warehouse },
  { id: "customers", label: "Customers", icon: Users },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
]

export function POSSidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const { user, logout } = useAuth()

  const allowedByRole = useMemo(() => {
    const role = user?.role || 'cashier'
    const map: Record<string, string[]> = {
      admin: ["dashboard","checkout","products","inventory","customers","reports","settings"],
      manager: ["dashboard","customers","reports"],
      cashier: ["dashboard","checkout","products"],
    }
    return new Set(map[role])
  }, [user?.role])

  return (
    <div
      className={cn(
        "bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col h-full",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border">
        {!isCollapsed && <h1 className="text-xl font-bold text-sidebar-foreground">SuperPOS</h1>}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="p-4 space-y-2 flex-1">
        {navigation.filter((i)=>allowedByRole.has(i.id)).map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id

          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-12",
                isActive
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                isCollapsed && "px-3",
              )}
              onClick={() => onSectionChange(item.id)}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
            </Button>
          )
        })}
      </nav>

      {/* User info and logout section */}
      <div className="mt-auto p-4 border-t border-sidebar-border">
        {user && !isCollapsed && (
          <div className="mb-3 p-3 bg-sidebar-accent/50 rounded-lg">
            <div className="flex items-center space-x-2 mb-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-sidebar-foreground">
                {user.firstName} {user.lastName}
              </span>
            </div>
            <p className="text-xs text-muted-foreground capitalize">
              {user.role}
            </p>
          </div>
        )}
        
        <Button
          variant="ghost"
          size="sm"
          onClick={logout}
          className={cn(
            "w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors",
            isCollapsed ? "px-3" : "px-3"
          )}
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium">Logout</span>}
        </Button>
        
        {!isCollapsed && (
          <div className="mt-3 text-xs text-muted-foreground text-center">
            <p>SuperPOS v1.0</p>
            <p className="mt-1">Press F1-F7 for shortcuts</p>
          </div>
        )}
      </div>
    </div>
  )
}
