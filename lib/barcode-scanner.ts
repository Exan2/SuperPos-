// Barcode Scanner Configuration for SuperPOS

export interface BarcodeScannerConfig {
  type: 'usb' | 'bluetooth' | 'camera' | 'keyboard' | 'mobile';
  deviceId?: string;
  settings?: {
    [key: string]: any;
  };
}

export interface BarcodeScanner {
  id: string;
  name: string;
  type: BarcodeScannerConfig['type'];
  isConnected: boolean;
  config: BarcodeScannerConfig;
}

// Available barcode scanner types and their requirements
export const scannerTypes = {
  usb: {
    name: 'USB Barcode Scanner',
    description: 'Physical USB barcode scanner (most common)',
    requirements: [
      'USB barcode scanner device',
      'Device drivers (usually auto-installed)',
      'Scanner configured as keyboard wedge'
    ],
    setup: [
      'Connect USB scanner to computer',
      'Scanner acts as keyboard input',
      'No additional software needed',
      'Scan barcode and it types the code'
    ],
    pros: ['Fast', 'Reliable', 'No battery needed', 'Works offline'],
    cons: ['Requires physical device', 'Wired connection']
  },
  
  bluetooth: {
    name: 'Bluetooth Barcode Scanner',
    description: 'Wireless Bluetooth barcode scanner',
    requirements: [
      'Bluetooth barcode scanner device',
      'Computer with Bluetooth capability',
      'Scanner paired with computer'
    ],
    setup: [
      'Pair scanner with computer via Bluetooth',
      'Scanner acts as keyboard input',
      'Ensure scanner is charged',
      'Test connection before use'
    ],
    pros: ['Wireless', 'Portable', 'Fast scanning'],
    cons: ['Requires charging', 'Bluetooth connection issues possible']
  },
  
  camera: {
    name: 'Camera/Webcam Scanner',
    description: 'Use computer camera to scan barcodes',
    requirements: [
      'Webcam or built-in camera',
      'Good lighting conditions',
      'Camera permissions granted'
    ],
    setup: [
      'Grant camera permissions to SuperPOS',
      'Ensure good lighting',
      'Hold barcode steady in front of camera',
      'Wait for scan confirmation'
    ],
    pros: ['No additional hardware', 'Works with any camera', 'Free'],
    cons: ['Slower than dedicated scanners', 'Requires good lighting', 'Less reliable']
  },
  
  keyboard: {
    name: 'Keyboard Input',
    description: 'Manual barcode entry via keyboard',
    requirements: [
      'Keyboard for manual entry',
      'Knowledge of barcode numbers'
    ],
    setup: [
      'Click in barcode input field',
      'Type barcode number manually',
      'Press Enter to confirm'
    ],
    pros: ['Always available', 'No hardware needed', 'Works offline'],
    cons: ['Slow', 'Error-prone', 'Not practical for high volume']
  },
  
  mobile: {
    name: 'Mobile Phone Scanner',
    description: 'Use smartphone as barcode scanner',
    requirements: [
      'Smartphone with camera',
      'Barcode scanning app',
      'Network connection (optional)'
    ],
    setup: [
      'Install barcode scanner app on phone',
      'Scan barcode with phone',
      'Share/transfer code to SuperPOS',
      'Or use phone as wireless scanner'
    ],
    pros: ['Portable', 'High-quality camera', 'Multiple apps available'],
    cons: ['Requires separate device', 'Manual transfer needed', 'Battery dependent']
  }
};

// Recommended scanner configurations
export const recommendedScanners = {
  small_business: {
    name: 'Small Business Setup',
    scanners: [
      {
        type: 'usb' as const,
        name: 'Primary USB Scanner',
        priority: 1,
        description: 'Main scanner for checkout counter'
      },
      {
        type: 'keyboard' as const,
        name: 'Backup Manual Entry',
        priority: 2,
        description: 'Fallback for manual entry'
      }
    ],
    estimated_cost: '$50-150',
    setup_time: '15-30 minutes'
  },
  
  medium_business: {
    name: 'Medium Business Setup',
    scanners: [
      {
        type: 'usb' as const,
        name: 'Counter Scanner',
        priority: 1,
        description: 'Main checkout scanner'
      },
      {
        type: 'bluetooth' as const,
        name: 'Mobile Scanner',
        priority: 2,
        description: 'For inventory and floor scanning'
      },
      {
        type: 'camera' as const,
        name: 'Backup Camera Scanner',
        priority: 3,
        description: 'Emergency backup option'
      }
    ],
    estimated_cost: '$150-300',
    setup_time: '30-60 minutes'
  },
  
  large_business: {
    name: 'Large Business Setup',
    scanners: [
      {
        type: 'usb' as const,
        name: 'Multiple USB Scanners',
        priority: 1,
        description: 'One per checkout station'
      },
      {
        type: 'bluetooth' as const,
        name: 'Inventory Scanners',
        priority: 2,
        description: 'For stock management'
      },
      {
        type: 'mobile' as const,
        name: 'Staff Mobile Scanners',
        priority: 3,
        description: 'For price checking and inventory'
      }
    ],
    estimated_cost: '$300-800',
    setup_time: '1-2 hours'
  }
};

// Barcode types supported
export const supportedBarcodeTypes = [
  'EAN-13',      // Most common for products
  'EAN-8',       // Smaller products
  'UPC-A',       // US/Canada products
  'UPC-E',       // Compressed UPC
  'Code-128',    // Alphanumeric
  'Code-39',     // Alphanumeric
  'ITF-14',      // Shipping containers
  'Data Matrix', // 2D barcode
  'QR Code'      // 2D barcode
];

// Scanner setup instructions
export function getScannerSetupInstructions(scannerType: BarcodeScannerConfig['type']) {
  const scanner = scannerTypes[scannerType];
  if (!scanner) {
    throw new Error(`Unknown scanner type: ${scannerType}`);
  }
  
  return {
    ...scanner,
    stepByStep: [
      `1. ${scanner.requirements.join('\n2. ')}`,
      `\nSetup Steps:\n${scanner.setup.map((step, index) => `${index + 1}. ${step}`).join('\n')}`,
      `\nAdvantages: ${scanner.pros.join(', ')}`,
      `\nDisadvantages: ${scanner.cons.join(', ')}`
    ].join('\n')
  };
}

// Product barcode validation
export function validateBarcode(barcode: string): { valid: boolean; type?: string; error?: string } {
  if (!barcode || barcode.length < 8) {
    return { valid: false, error: 'Barcode too short' };
  }
  
  // Basic EAN-13 validation
  if (barcode.length === 13 && /^\d+$/.test(barcode)) {
    return { valid: true, type: 'EAN-13' };
  }
  
  // Basic UPC-A validation
  if (barcode.length === 12 && /^\d+$/.test(barcode)) {
    return { valid: true, type: 'UPC-A' };
  }
  
  // Basic EAN-8 validation
  if (barcode.length === 8 && /^\d+$/.test(barcode)) {
    return { valid: true, type: 'EAN-8' };
  }
  
  return { valid: true, type: 'Unknown' };
}

// Mock barcode data for testing
export const mockBarcodes = {
  '1234567890123': { name: 'Organic Bananas', price: 2.99, category: 'Produce' },
  '2345678901234': { name: 'Whole Milk 1L', price: 3.49, category: 'Dairy' },
  '3456789012345': { name: 'Whole Wheat Bread', price: 2.79, category: 'Bakery' },
  '4567890123456': { name: 'Free Range Eggs', price: 4.99, category: 'Dairy' },
  '5678901234567': { name: 'Greek Yogurt', price: 5.49, category: 'Dairy' },
  '6789012345678': { name: 'Chicken Breast', price: 8.99, category: 'Meat' },
  '7890123456789': { name: 'Rice 1kg', price: 3.99, category: 'Pantry' },
  '8901234567890': { name: 'Olive Oil 500ml', price: 6.99, category: 'Pantry' }
};
