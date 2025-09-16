"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Keyboard, X } from "lucide-react"

export function KeyboardShortcuts() {
  const [isOpen, setIsOpen] = useState(false)

  const shortcuts = [
    {
      category: "General",
      items: [
        { keys: ["Ctrl", "N"], description: "New Transaction" },
        { keys: ["Ctrl", "Shift", "C"], description: "Clear Cart" },
        { keys: ["Ctrl", "P"], description: "Print Receipt" },
        { keys: ["Ctrl", ","], description: "Open Settings" },
        { keys: ["F11"], description: "Toggle Fullscreen" },
        { keys: ["Ctrl", "Shift", "I"], description: "Toggle Developer Tools" },
      ]
    },
    {
      category: "Navigation",
      items: [
        { keys: ["Ctrl", "1"], description: "Dashboard" },
        { keys: ["Ctrl", "2"], description: "Checkout" },
        { keys: ["Ctrl", "3"], description: "Products" },
        { keys: ["Ctrl", "4"], description: "Inventory" },
        { keys: ["Ctrl", "5"], description: "Customers" },
        { keys: ["Ctrl", "6"], description: "Reports" },
      ]
    },
    {
      category: "Checkout",
      items: [
        { keys: ["F1"], description: "Proceed to Payment" },
        { keys: ["F2"], description: "Apply Discount" },
        { keys: ["F3"], description: "Clear Cart" },
        { keys: ["Enter"], description: "Confirm/Add Item" },
        { keys: ["Escape"], description: "Cancel/Close Modal" },
      ]
    }
  ]

  const getKeyDisplay = (key: string) => {
    const keyMap: { [key: string]: string } = {
      "Ctrl": "⌃",
      "Shift": "⇧",
      "Alt": "⌥",
      "Cmd": "⌘",
      "Enter": "↵",
      "Escape": "⎋",
      "Space": "␣"
    }
    return keyMap[key] || key
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" type="button">
          <Keyboard className="h-4 w-4 mr-2" />
          Keyboard Shortcuts
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Keyboard className="h-5 w-5" />
            Keyboard Shortcuts
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {shortcuts.map((category, categoryIndex) => (
            <Card key={categoryIndex}>
              <CardHeader>
                <CardTitle className="text-lg">{category.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {category.items.map((shortcut, itemIndex) => (
                    <div key={itemIndex} className="flex items-center justify-between py-2 px-3 bg-muted rounded-lg">
                      <span className="text-sm font-medium">{shortcut.description}</span>
                      <div className="flex items-center gap-1">
                        {shortcut.keys.map((key, keyIndex) => (
                          <div key={keyIndex} className="flex items-center gap-1">
                            <Badge variant="secondary" className="font-mono text-xs">
                              {getKeyDisplay(key)}
                            </Badge>
                            {keyIndex < shortcut.keys.length - 1 && (
                              <span className="text-muted-foreground text-xs">+</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-end pt-4 border-t">
          <Button onClick={() => setIsOpen(false)}>
            <X className="h-4 w-4 mr-2" />
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
