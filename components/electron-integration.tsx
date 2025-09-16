"use client"

import { useEffect } from 'react'
import { useToast } from '@/hooks/use-toast'

// Extend the Window interface to include electronAPI
declare global {
  interface Window {
    electronAPI?: {
      getAppVersion: () => Promise<string>
      showMessageBox: (options: any) => Promise<any>
      showSaveDialog: (options: any) => Promise<any>
      showOpenDialog: (options: any) => Promise<any>
      onMenuNewTransaction: (callback: () => void) => void
      onMenuClearCart: (callback: () => void) => void
      onMenuPrintReceipt: (callback: () => void) => void
      onMenuNavigate: (callback: (event: any, section: string) => void) => void
      onMenuBackupData: (callback: (event: any, filePath: string) => void) => void
      onMenuRestoreData: (callback: (event: any, filePath: string) => void) => void
      onMenuShowShortcuts: (callback: () => void) => void
      removeAllListeners: (channel: string) => void
      platform: string
      utils: {
        formatCurrency: (amount: number) => string
        formatDate: (date: string | Date) => string
        generateReceiptNumber: () => string
        calculateTax: (subtotal: number, taxRate: number) => number
        calculateTotal: (subtotal: number, tax: number, discount: number) => number
      }
    }
  }
}

interface ElectronIntegrationProps {
  onNewTransaction: () => void
  onClearCart: () => void
  onPrintReceipt: () => void
  onNavigate: (section: string) => void
  onBackupData: (filePath: string) => void
  onRestoreData: (filePath: string) => void
  onShowShortcuts: () => void
}

export function ElectronIntegration({
  onNewTransaction,
  onClearCart,
  onPrintReceipt,
  onNavigate,
  onBackupData,
  onRestoreData,
  onShowShortcuts
}: ElectronIntegrationProps) {
  const { toast } = useToast()

  useEffect(() => {
    // Check if we're running in Electron
    if (typeof window !== 'undefined' && window.electronAPI) {
      // Set up menu event listeners
      window.electronAPI.onMenuNewTransaction(() => {
        onNewTransaction()
        toast({
          title: "New Transaction",
          description: "Started a new transaction",
        })
      })

      window.electronAPI.onMenuClearCart(() => {
        onClearCart()
        toast({
          title: "Cart Cleared",
          description: "All items removed from cart",
        })
      })

      window.electronAPI.onMenuPrintReceipt(() => {
        onPrintReceipt()
        toast({
          title: "Print Receipt",
          description: "Receipt sent to printer",
        })
      })

      window.electronAPI.onMenuNavigate((event, section) => {
        onNavigate(section)
        toast({
          title: "Navigation",
          description: `Switched to ${section} section`,
        })
      })

      window.electronAPI.onMenuBackupData((event, filePath) => {
        onBackupData(filePath)
        toast({
          title: "Data Backup",
          description: `Data backed up to ${filePath}`,
        })
      })

      window.electronAPI.onMenuRestoreData((event, filePath) => {
        onRestoreData(filePath)
        toast({
          title: "Data Restore",
          description: `Data restored from ${filePath}`,
        })
      })

      window.electronAPI.onMenuShowShortcuts(() => {
        onShowShortcuts()
      })

      // Cleanup listeners on unmount
      return () => {
        if (window.electronAPI) {
          window.electronAPI.removeAllListeners('menu-new-transaction')
          window.electronAPI.removeAllListeners('menu-clear-cart')
          window.electronAPI.removeAllListeners('menu-print-receipt')
          window.electronAPI.removeAllListeners('menu-navigate')
          window.electronAPI.removeAllListeners('menu-backup-data')
          window.electronAPI.removeAllListeners('menu-restore-data')
          window.electronAPI.removeAllListeners('menu-show-shortcuts')
        }
      }
    }
  }, [onNewTransaction, onClearCart, onPrintReceipt, onNavigate, onBackupData, onRestoreData, onShowShortcuts, toast])

  // This component doesn't render anything visible
  return null
}

// Utility functions for Electron integration
export const electronUtils = {
  isElectron: () => typeof window !== 'undefined' && !!window.electronAPI,
  
  formatCurrency: (amount: number) => {
    if (window.electronAPI?.utils?.formatCurrency) {
      return window.electronAPI.utils.formatCurrency(amount)
    }
    return new Intl.NumberFormat('fr-DZ', {
      style: 'currency',
      currency: 'DZD'
    }).format(amount)
  },
  
  formatDate: (date: string | Date) => {
    if (window.electronAPI?.utils?.formatDate) {
      return window.electronAPI.utils.formatDate(date)
    }
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date))
  },
  
  generateReceiptNumber: () => {
    if (window.electronAPI?.utils?.generateReceiptNumber) {
      return window.electronAPI.utils.generateReceiptNumber()
    }
    const timestamp = Date.now()
    const random = Math.floor(Math.random() * 1000)
    return `RCP-${timestamp}-${random}`
  },
  
  calculateTax: (subtotal: number, taxRate: number) => {
    if (window.electronAPI?.utils?.calculateTax) {
      return window.electronAPI.utils.calculateTax(subtotal, taxRate)
    }
    return Math.round(subtotal * taxRate * 100) / 100
  },
  
  calculateTotal: (subtotal: number, tax: number, discount: number) => {
    if (window.electronAPI?.utils?.calculateTotal) {
      return window.electronAPI.utils.calculateTotal(subtotal, tax, discount)
    }
    return Math.round((subtotal + tax - discount) * 100) / 100
  }
}
