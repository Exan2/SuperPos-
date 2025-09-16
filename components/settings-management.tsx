"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Settings,
  Users,
  Palette,
  Receipt,
  Database,
  Edit,
  Trash2,
  Plus,
  Moon,
  Sun,
  DollarSign,
  Percent,
} from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  role: "Admin" | "Manager" | "Cashier"
  lastLogin: string
  status: "Active" | "Inactive"
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@superpos.com",
    role: "Admin",
    lastLogin: "2024-01-16 09:30",
    status: "Active",
  },
  {
    id: "2",
    name: "Sarah Manager",
    email: "sarah.manager@superpos.com",
    role: "Manager",
    lastLogin: "2024-01-16 08:15",
    status: "Active",
  },
  {
    id: "3",
    name: "Mike Cashier",
    email: "mike.cashier@superpos.com",
    role: "Cashier",
    lastLogin: "2024-01-15 16:45",
    status: "Active",
  },
]

export function SettingsManagement() {
  const [users] = useState<User[]>(mockUsers)
  const [darkMode, setDarkMode] = useState(false)
  const [taxRate, setTaxRate] = useState("8.0")
  const [currency, setCurrency] = useState("USD")
  const [receiptFooter, setReceiptFooter] = useState("Thank you for shopping with us!")

  const handleSaveSettings = () => {
    console.log("Saving settings...")
  }

  const handleBackupDatabase = () => {
    console.log("Creating database backup...")
  }

  const handleRestoreDatabase = () => {
    console.log("Restoring database...")
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Admin":
        return "bg-red-100 text-red-800 border-red-200"
      case "Manager":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Cashier":
        return "bg-blue-100 text-blue-800 border-blue-200"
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Configure system preferences and user management</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={handleSaveSettings}>
          <Settings className="h-4 w-4 mr-2" />
          Save Settings
        </Button>
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="users">Users & Roles</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="system">System Config</TabsTrigger>
          <TabsTrigger value="receipt">Receipt Format</TabsTrigger>
          <TabsTrigger value="backup">Backup & Restore</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Users className="h-5 w-5 text-primary" />
                  User Management
                </CardTitle>
                <Button variant="outline" className="bg-transparent">
                  <Plus className="h-4 w-4 mr-2" />
                  Add User
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-foreground">User</TableHead>
                      <TableHead className="text-foreground">Role</TableHead>
                      <TableHead className="text-foreground">Last Login</TableHead>
                      <TableHead className="text-foreground">Status</TableHead>
                      <TableHead className="text-foreground text-center">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={`/generic-placeholder-graphic.png?height=40&width=40`} />
                              <AvatarFallback className="bg-primary text-primary-foreground">
                                {getInitials(user.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-foreground">{user.name}</div>
                              <div className="text-sm text-muted-foreground">{user.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={`text-xs ${getRoleColor(user.role)}`}>{user.role}</Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{user.lastLogin}</TableCell>
                        <TableCell>
                          <Badge variant={user.status === "Active" ? "default" : "secondary"} className="text-xs">
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex justify-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-foreground"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive-foreground hover:bg-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Role Permissions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <Badge className={`${getRoleColor("Admin")} block text-center`}>Admin</Badge>
                  <p className="text-xs text-muted-foreground">Full system access, user management, settings</p>
                </div>
                <div className="space-y-2">
                  <Badge className={`${getRoleColor("Manager")} block text-center`}>Manager</Badge>
                  <p className="text-xs text-muted-foreground">Reports, inventory, customer management</p>
                </div>
                <div className="space-y-2">
                  <Badge className={`${getRoleColor("Cashier")} block text-center`}>Cashier</Badge>
                  <p className="text-xs text-muted-foreground">Checkout, basic customer operations</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Security Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Two-Factor Auth</Label>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Session Timeout</Label>
                  <Input className="w-20" value="30" />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Password Policy</Label>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Activity Log</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">User logins today:</span>
                  <span className="text-foreground">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Failed attempts:</span>
                  <span className="text-destructive">2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last backup:</span>
                  <span className="text-foreground">2 hours ago</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Palette className="h-5 w-5 text-primary" />
                  Theme Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {darkMode ? (
                      <Moon className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <Sun className="h-5 w-5 text-muted-foreground" />
                    )}
                    <Label className="text-foreground">Dark Mode</Label>
                  </div>
                  <Switch checked={darkMode} onCheckedChange={setDarkMode} />
                </div>

                <div className="space-y-3">
                  <Label className="text-foreground">Color Scheme</Label>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 border border-primary rounded-lg bg-primary/10">
                      <div className="w-full h-8 bg-primary rounded mb-2"></div>
                      <p className="text-xs text-center text-foreground">Red (Current)</p>
                    </div>
                    <div className="p-3 border rounded-lg cursor-pointer hover:border-muted-foreground">
                      <div className="w-full h-8 bg-blue-500 rounded mb-2"></div>
                      <p className="text-xs text-center text-muted-foreground">Blue</p>
                    </div>
                    <div className="p-3 border rounded-lg cursor-pointer hover:border-muted-foreground">
                      <div className="w-full h-8 bg-green-500 rounded mb-2"></div>
                      <p className="text-xs text-center text-muted-foreground">Green</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-foreground">Font Size</Label>
                  <select className="w-full px-3 py-2 border border-input bg-background text-foreground rounded-md">
                    <option value="small">Small</option>
                    <option value="medium" selected>
                      Medium
                    </option>
                    <option value="large">Large</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Display Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Show Sidebar Labels</Label>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Compact Mode</Label>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Show Tooltips</Label>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Animation Effects</Label>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <DollarSign className="h-5 w-5 text-primary" />
                  Financial Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currency" className="text-foreground">
                    Currency
                  </Label>
                  <select
                    id="currency"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full px-3 py-2 border border-input bg-background text-foreground rounded-md"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="CAD">CAD (C$)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="taxRate" className="text-foreground">
                    Tax Rate (%)
                  </Label>
                  <div className="relative">
                    <Input
                      id="taxRate"
                      type="number"
                      step="0.1"
                      value={taxRate}
                      onChange={(e) => setTaxRate(e.target.value)}
                      className="pr-8"
                    />
                    <Percent className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">Default Discount</Label>
                  <Input type="number" placeholder="0" />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Round to Nearest Cent</Label>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">System Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Date Format</Label>
                  <select className="w-full px-3 py-2 border border-input bg-background text-foreground rounded-md">
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">Time Format</Label>
                  <select className="w-full px-3 py-2 border border-input bg-background text-foreground rounded-md">
                    <option value="12">12 Hour</option>
                    <option value="24">24 Hour</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Auto Backup</Label>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Sound Effects</Label>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="receipt" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Receipt className="h-5 w-5 text-primary" />
                  Receipt Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Store Name</Label>
                  <Input defaultValue="SuperPOS Market" />
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">Store Address</Label>
                  <Textarea defaultValue="123 Main Street&#10;City, State 12345&#10;Phone: (555) 123-4567" rows={3} />
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">Receipt Footer</Label>
                  <Textarea
                    value={receiptFooter}
                    onChange={(e) => setReceiptFooter(e.target.value)}
                    placeholder="Thank you message..."
                    rows={2}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Print Logo</Label>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Show Barcode</Label>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Receipt Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted p-4 rounded-lg font-mono text-sm space-y-2">
                  <div className="text-center font-bold">SUPERPOS MARKET</div>
                  <div className="text-center text-xs">
                    123 Main Street
                    <br />
                    City, State 12345
                    <br />
                    Phone: (555) 123-4567
                  </div>
                  <div className="border-t border-b py-2 my-2">
                    <div className="flex justify-between">
                      <span>Organic Bananas</span>
                      <span>$2.99</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Whole Milk 1L</span>
                      <span>$3.49</span>
                    </div>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>TOTAL</span>
                    <span>$6.48</span>
                  </div>
                  <div className="text-center text-xs mt-4">{receiptFooter}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="backup" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Database className="h-5 w-5 text-primary" />
                  Database Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={handleBackupDatabase}
                  >
                    Create Backup
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" onClick={handleRestoreDatabase}>
                    Restore from Backup
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground">Auto Backup Schedule</Label>
                  <select className="w-full px-3 py-2 border border-input bg-background text-foreground rounded-md">
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Cloud Backup</Label>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-foreground">Backup History</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { date: "2024-01-16 09:00", size: "2.4 MB", type: "Auto" },
                  { date: "2024-01-15 09:00", size: "2.3 MB", type: "Auto" },
                  { date: "2024-01-14 15:30", size: "2.2 MB", type: "Manual" },
                  { date: "2024-01-14 09:00", size: "2.1 MB", type: "Auto" },
                ].map((backup, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{backup.date}</p>
                      <p className="text-sm text-muted-foreground">
                        {backup.size} • {backup.type}
                      </p>
                    </div>
                    <Button variant="outline" size="sm" className="bg-transparent">
                      Restore
                    </Button>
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
