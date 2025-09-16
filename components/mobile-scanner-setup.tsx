"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Smartphone, 
  QrCode, 
  Wifi, 
  Cloud, 
  CheckCircle, 
  Download,
  ExternalLink,
  Info
} from "lucide-react"

interface MobileScannerSetupProps {
  onSetupComplete: () => void
}

export function MobileScannerSetup({ onSetupComplete }: MobileScannerSetupProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
  const [setupStep, setSetupStep] = useState(0)

  const methods = [
    {
      id: 'qr-code',
      name: 'QR Code Method',
      description: 'Scan QR code to connect your phone',
      icon: QrCode,
      difficulty: 'Easy',
      time: '2 minutes',
      color: 'bg-green-500'
    },
    {
      id: 'manual',
      name: 'Manual Entry',
      description: 'Type barcode numbers manually',
      icon: Smartphone,
      difficulty: 'Very Easy',
      time: '1 minute',
      color: 'bg-blue-500'
    },
    {
      id: 'file-sync',
      name: 'File Sync',
      description: 'Sync via shared folder',
      icon: Cloud,
      difficulty: 'Medium',
      time: '5 minutes',
      color: 'bg-purple-500'
    }
  ]

  const renderMethodDetails = (methodId: string) => {
    switch (methodId) {
      case 'qr-code':
        return (
          <div className="space-y-4">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                This method creates a QR code that your phone can scan to connect to SuperPOS.
              </AlertDescription>
            </Alert>
            
            <div className="space-y-3">
              <h4 className="font-semibold">Setup Steps:</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>Install a barcode scanner app on your phone</li>
                <li>Click "Generate QR Code" below</li>
                <li>Scan the QR code with your phone</li>
                <li>Your phone will connect to SuperPOS</li>
                <li>Start scanning barcodes!</li>
              </ol>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold">Recommended Apps:</h4>
              <div className="grid grid-cols-1 gap-2">
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm">Android: Barcode Scanner</span>
                  <Badge variant="secondary">Free</Badge>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm">iPhone: QR Reader</span>
                  <Badge variant="secondary">Free</Badge>
                </div>
              </div>
            </div>

            <Button 
              onClick={() => setSetupStep(1)}
              className="w-full"
            >
              Generate QR Code
            </Button>
          </div>
        )

      case 'manual':
        return (
          <div className="space-y-4">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                The simplest method - just scan barcodes with your phone and type the numbers into SuperPOS.
              </AlertDescription>
            </Alert>
            
            <div className="space-y-3">
              <h4 className="font-semibold">How it works:</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>Install a barcode scanner app on your phone</li>
                <li>When you need to scan a product, open the app</li>
                <li>Scan the barcode with your phone</li>
                <li>Copy the barcode number</li>
                <li>Paste it into SuperPOS checkout</li>
              </ol>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold">Tips:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                <li>Keep your phone charged</li>
                <li>Ensure good lighting when scanning</li>
                <li>Hold the phone steady for 2-3 seconds</li>
                <li>If scan fails, try typing manually</li>
              </ul>
            </div>

            <Button 
              onClick={() => setSetupStep(1)}
              className="w-full"
            >
              Start Using Manual Method
            </Button>
          </div>
        )

      case 'file-sync':
        return (
          <div className="space-y-4">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                Set up a shared folder to automatically sync scanned barcodes between your phone and SuperPOS.
              </AlertDescription>
            </Alert>
            
            <div className="space-y-3">
              <h4 className="font-semibold">Setup Steps:</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>Create a shared folder (Google Drive, Dropbox, etc.)</li>
                <li>Install a barcode app that can save to files</li>
                <li>Configure SuperPOS to monitor the folder</li>
                <li>Scan barcodes - they'll sync automatically</li>
              </ol>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold">Requirements:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                <li>Cloud storage account (Google Drive, Dropbox)</li>
                <li>Barcode app that supports file export</li>
                <li>Internet connection for sync</li>
              </ul>
            </div>

            <Button 
              onClick={() => setSetupStep(1)}
              className="w-full"
            >
              Configure File Sync
            </Button>
          </div>
        )

      default:
        return null
    }
  }

  const renderQRCode = () => (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">Scan this QR Code with your phone</h3>
        <div className="w-48 h-48 mx-auto bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-500">QR Code will appear here</p>
            <p className="text-xs text-gray-400 mt-1">superpos://connect/abc123</p>
          </div>
        </div>
      </div>
      
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Make sure your phone and computer are on the same WiFi network.
        </AlertDescription>
      </Alert>

      <div className="flex gap-2">
        <Button 
          variant="outline" 
          onClick={() => setSetupStep(0)}
          className="flex-1"
        >
          Back
        </Button>
        <Button 
          onClick={() => {
            setSetupStep(2)
            setTimeout(() => onSetupComplete(), 2000)
          }}
          className="flex-1"
        >
          I've Scanned the Code
        </Button>
      </div>
    </div>
  )

  const renderSuccess = () => (
    <div className="text-center space-y-4">
      <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
      <h3 className="text-lg font-semibold">Mobile Scanner Setup Complete!</h3>
      <p className="text-gray-600">
        Your phone is now connected to SuperPOS. You can start scanning barcodes!
      </p>
      <Button onClick={onSetupComplete} className="w-full">
        Continue to SuperPOS
      </Button>
    </div>
  )

  if (setupStep === 1 && selectedMethod === 'qr-code') {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-center">Connect Your Phone</CardTitle>
        </CardHeader>
        <CardContent>
          {renderQRCode()}
        </CardContent>
      </Card>
    )
  }

  if (setupStep === 2) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="pt-6">
          {renderSuccess()}
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <Smartphone className="w-16 h-16 text-blue-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Mobile Scanner Setup</h2>
        <p className="text-gray-600">
          Choose how you want to use your phone as a barcode scanner
        </p>
      </div>

      <div className="grid gap-4">
        {methods.map((method) => {
          const Icon = method.icon
          return (
            <Card 
              key={method.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedMethod === method.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setSelectedMethod(method.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 ${method.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{method.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{method.description}</p>
                    <div className="flex gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {method.difficulty}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {method.time}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {selectedMethod && (
        <Card>
          <CardHeader>
            <CardTitle>Setup Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            {renderMethodDetails(selectedMethod)}
          </CardContent>
        </Card>
      )}

      <div className="text-center">
        <Button 
          variant="outline" 
          onClick={onSetupComplete}
          className="text-gray-600"
        >
          Skip Setup (Use Manual Entry)
        </Button>
      </div>
    </div>
  )
}
