// Mobile Phone Barcode Scanner Integration for SuperPOS

export interface MobileScannerConfig {
  type: 'qr-code' | 'websocket' | 'api' | 'file-sync';
  serverUrl?: string;
  apiKey?: string;
  syncInterval?: number; // in milliseconds
}

export interface ScannedBarcode {
  barcode: string;
  timestamp: Date;
  source: 'mobile' | 'usb' | 'camera' | 'manual';
  deviceId?: string;
  productInfo?: {
    name: string;
    price: number;
    category: string;
  };
}

export interface MobileDevice {
  id: string;
  name: string;
  type: 'android' | 'ios';
  lastSeen: Date;
  isActive: boolean;
  config: MobileScannerConfig;
}

// Mobile scanner setup options
export const mobileScannerOptions = {
  'qr-code': {
    name: 'QR Code Method',
    description: 'Scan QR code on phone to connect to SuperPOS',
    setup: [
      'Open SuperPOS on computer',
      'Go to Settings → Mobile Scanner',
      'Generate QR code',
      'Scan QR code with phone camera',
      'Phone connects to SuperPOS automatically'
    ],
    pros: ['Easy setup', 'No app installation needed', 'Works with any phone'],
    cons: ['Manual connection each time', 'Requires both devices nearby']
  },
  
  'websocket': {
    name: 'WebSocket Connection',
    description: 'Real-time connection between phone and SuperPOS',
    setup: [
      'Install SuperPOS mobile app (if available)',
      'Connect phone and computer to same WiFi',
      'Open mobile app',
      'Enter SuperPOS server address',
      'Establish connection'
    ],
    pros: ['Real-time sync', 'Automatic connection', 'Multiple devices'],
    cons: ['Requires mobile app', 'Same network needed']
  },
  
  'api': {
    name: 'API Integration',
    description: 'Use third-party barcode scanning apps with API',
    setup: [
      'Install barcode scanner app on phone',
      'Configure app to send data to SuperPOS API',
      'Set up API endpoint in SuperPOS',
      'Test connection'
    ],
    pros: ['Use existing apps', 'Flexible integration', 'Offline capability'],
    cons: ['Complex setup', 'API configuration needed']
  },
  
  'file-sync': {
    name: 'File Sync Method',
    description: 'Sync scanned barcodes via shared folder or cloud',
    setup: [
      'Set up shared folder (Google Drive, Dropbox, etc.)',
      'Configure barcode app to save scans to folder',
      'SuperPOS monitors folder for new files',
      'Process scanned barcodes automatically'
    ],
    pros: ['Works offline', 'Simple setup', 'No network dependency'],
    cons: ['Delayed sync', 'File management needed']
  }
};

// Recommended mobile barcode scanning apps
export const recommendedApps = {
  android: [
    {
      name: 'Barcode Scanner',
      developer: 'ZXing Team',
      features: ['Free', 'Open source', 'Multiple formats', 'History'],
      download: 'Google Play Store',
      rating: '4.5/5'
    },
    {
      name: 'QR & Barcode Scanner',
      developer: 'Gamma Play',
      features: ['Free', 'Fast scanning', 'History', 'Export'],
      download: 'Google Play Store',
      rating: '4.3/5'
    },
    {
      name: 'Barcode Generator & Scanner',
      developer: 'Webtoweb',
      features: ['Free', 'Generate barcodes', 'Scan history', 'Share'],
      download: 'Google Play Store',
      rating: '4.2/5'
    }
  ],
  ios: [
    {
      name: 'QR Reader',
      developer: 'TapMedia Ltd',
      features: ['Free', 'Fast scanning', 'History', 'Export'],
      download: 'App Store',
      rating: '4.6/5'
    },
    {
      name: 'Barcode Scanner',
      developer: 'Gamma Play',
      features: ['Free', 'Multiple formats', 'History', 'Share'],
      download: 'App Store',
      rating: '4.4/5'
    },
    {
      name: 'Quick Scan',
      developer: 'Stick Software',
      features: ['Free', 'Fast', 'Simple interface', 'History'],
      download: 'App Store',
      rating: '4.5/5'
    }
  ]
};

// QR Code generation for mobile connection
export function generateConnectionQR(serverUrl: string, sessionId: string): string {
  const connectionData = {
    type: 'superpos-connection',
    serverUrl: serverUrl,
    sessionId: sessionId,
    timestamp: new Date().toISOString()
  };
  
  return JSON.stringify(connectionData);
}

// Parse scanned QR code
export function parseConnectionQR(qrData: string): { serverUrl: string; sessionId: string } | null {
  try {
    const data = JSON.parse(qrData);
    if (data.type === 'superpos-connection') {
      return {
        serverUrl: data.serverUrl,
        sessionId: data.sessionId
      };
    }
  } catch (error) {
    // Not a valid JSON or not a SuperPOS connection QR
  }
  return null;
}

// Mobile scanner setup instructions
export function getMobileScannerInstructions(method: keyof typeof mobileScannerOptions) {
  const option = mobileScannerOptions[method];
  if (!option) {
    throw new Error(`Unknown mobile scanner method: ${method}`);
  }
  
  return {
    ...option,
    stepByStep: [
      `Method: ${option.name}`,
      `Description: ${option.description}`,
      '',
      'Setup Steps:',
      ...option.setup.map((step, index) => `${index + 1}. ${step}`),
      '',
      'Advantages:',
      ...option.pros.map(pro => `• ${pro}`),
      '',
      'Disadvantages:',
      ...option.cons.map(con => `• ${con}`)
    ].join('\n')
  };
}

// Simple file-based sync for mobile scanning
export class MobileScannerSync {
  private syncFolder: string;
  private processedFiles: Set<string> = new Set();
  
  constructor(syncFolder: string) {
    this.syncFolder = syncFolder;
  }
  
  // Monitor folder for new barcode files
  startMonitoring(callback: (barcode: ScannedBarcode) => void) {
    // This would be implemented with file system watching
    console.log(`Monitoring folder: ${this.syncFolder}`);
    // In a real implementation, you'd use fs.watch() or similar
  }
  
  // Process scanned barcode file
  processBarcodeFile(filePath: string): ScannedBarcode | null {
    if (this.processedFiles.has(filePath)) {
      return null; // Already processed
    }
    
    try {
      // Read file content (assuming it contains barcode data)
      const content = ''; // Would read from file
      const barcodeData = JSON.parse(content);
      
      this.processedFiles.add(filePath);
      
      return {
        barcode: barcodeData.barcode,
        timestamp: new Date(barcodeData.timestamp),
        source: 'mobile',
        deviceId: barcodeData.deviceId,
        productInfo: barcodeData.productInfo
      };
    } catch (error) {
      console.error('Error processing barcode file:', error);
      return null;
    }
  }
}

// WebSocket server for real-time mobile scanning
export class MobileScannerWebSocket {
  private connections: Map<string, any> = new Map();
  
  // Handle new mobile device connection
  handleConnection(deviceId: string, connection: any) {
    this.connections.set(deviceId, connection);
    console.log(`Mobile device connected: ${deviceId}`);
  }
  
  // Handle barcode scan from mobile device
  handleBarcodeScan(deviceId: string, barcodeData: any) {
    const connection = this.connections.get(deviceId);
    if (connection) {
      const scannedBarcode: ScannedBarcode = {
        barcode: barcodeData.barcode,
        timestamp: new Date(),
        source: 'mobile',
        deviceId: deviceId,
        productInfo: barcodeData.productInfo
      };
      
      // Send to SuperPOS for processing
      this.processBarcode(scannedBarcode);
    }
  }
  
  // Process scanned barcode
  private processBarcode(barcode: ScannedBarcode) {
    console.log('Processing barcode from mobile:', barcode);
    // This would integrate with the main POS system
  }
  
  // Disconnect mobile device
  handleDisconnection(deviceId: string) {
    this.connections.delete(deviceId);
    console.log(`Mobile device disconnected: ${deviceId}`);
  }
}

// Simple mobile scanner setup for immediate use
export const quickMobileSetup = {
  step1: 'Install a barcode scanner app on your phone',
  step2: 'Open SuperPOS on your computer',
  step3: 'Go to Checkout section',
  step4: 'Click "Manual Barcode Entry"',
  step5: 'Scan barcode with phone app',
  step6: 'Type or paste the barcode number',
  step7: 'Press Enter to add product to cart',
  
  recommendedApps: [
    'Android: "Barcode Scanner" by ZXing Team',
    'iPhone: "QR Reader" by TapMedia Ltd'
  ],
  
  tips: [
    'Make sure barcode is well-lit when scanning',
    'Hold phone steady for 2-3 seconds',
    'If scan fails, try typing the number manually',
    'Keep phone charged for long scanning sessions'
  ]
};
