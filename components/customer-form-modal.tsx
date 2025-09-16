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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { User, Star } from "lucide-react"
import type { Customer } from "./customer-management"

interface CustomerFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (customer: Omit<Customer, "id"> & { id?: string }) => void
  customer?: Customer | null
}

export function CustomerFormModal({ isOpen, onClose, onSave, customer }: CustomerFormModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    loyaltyPoints: "",
    notes: "",
  })

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        loyaltyPoints: customer.loyaltyPoints.toString(),
        notes: "",
      })
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
        loyaltyPoints: "0",
        notes: "",
      })
    }
  }, [customer, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const customerData = {
      ...(customer && { id: customer.id }),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      loyaltyPoints: Number.parseInt(formData.loyaltyPoints) || 0,
      totalSpent: customer?.totalSpent || 0,
      lastPurchase: customer?.lastPurchase || new Date().toISOString().split("T")[0],
      joinDate: customer?.joinDate || new Date().toISOString().split("T")[0],
      tier: customer?.tier || "Bronze",
      purchases: customer?.purchases || 0,
    }

    onSave(customerData)
    onClose()
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <User className="h-5 w-5 text-primary" />
            {customer ? "Edit Customer" : "Add New Customer"}
          </DialogTitle>
          <DialogDescription>
            {customer ? "Update the customer information below." : "Enter the details for the new customer."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-foreground">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter customer name"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-foreground">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="customer@email.com"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-foreground">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>

              <div>
                <Label htmlFor="loyaltyPoints" className="text-foreground">
                  Loyalty Points
                </Label>
                <Input
                  id="loyaltyPoints"
                  type="number"
                  value={formData.loyaltyPoints}
                  onChange={(e) => setFormData({ ...formData, loyaltyPoints: e.target.value })}
                  placeholder="0"
                  min="0"
                />
              </div>

              <div>
                <Label htmlFor="notes" className="text-foreground">
                  Notes
                </Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Add any notes about the customer..."
                  rows={3}
                />
              </div>
            </div>

            <div className="space-y-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Avatar className="h-20 w-20 mx-auto mb-4">
                    <AvatarImage src={`/ceholder-svg-height-80.jpg?height=80&width=80`} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                      {formData.name ? getInitials(formData.name) : "?"}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="font-medium text-foreground">{formData.name || "New Customer"}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{formData.email}</p>
                </CardContent>
              </Card>

              {customer && (
                <Card>
                  <CardContent className="p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Tier:</span>
                      <Badge className={`text-xs ${getTierColor(customer.tier)}`}>{customer.tier}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total Spent:</span>
                      <span className="font-medium text-foreground">${customer.totalSpent.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Purchases:</span>
                      <span className="font-medium text-foreground">{customer.purchases}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Member Since:</span>
                      <span className="text-foreground">{customer.joinDate}</span>
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-secondary" />
                      <span className="text-sm text-muted-foreground">Loyalty Points:</span>
                    </div>
                    <span className="text-lg font-bold text-secondary">
                      {Number.parseInt(formData.loyaltyPoints) || 0}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} className="bg-transparent">
              Cancel
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              {customer ? "Update Customer" : "Add Customer"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
