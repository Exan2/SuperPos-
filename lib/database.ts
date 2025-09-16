import { app } from 'electron';
import path from 'path';
import fs from 'fs';

// Database configuration for SuperPOS
export interface DatabaseConfig {
  type: 'sqlite' | 'json' | 'mysql' | 'postgresql';
  path?: string;
  host?: string;
  port?: number;
  username?: string;
  password?: string;
  database?: string;
}

export interface Product {
  id: string;
  name: string;
  barcode: string;
  price: number;
  cost: number;
  category: string;
  stock: number;
  minStock: number;
  description?: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  username: string;
  email: string;
  password: string; // Hashed
  role: 'admin' | 'manager' | 'cashier';
  firstName: string;
  lastName: string;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  loyaltyPoints: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  id: string;
  receiptNumber: string;
  customerId?: string;
  items: TransactionItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'mobile';
  cashierId: string;
  createdAt: Date;
}

export interface TransactionItem {
  productId: string;
  productName: string;
  barcode: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface InventoryMovement {
  id: string;
  productId: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reason: string;
  reference?: string; // Transaction ID or Purchase Order ID
  createdAt: Date;
  createdBy: string;
}

// Default database configuration for multi-user system
export const defaultDatabaseConfig: DatabaseConfig = {
  type: 'mysql', // Recommended for multi-user systems
  host: 'localhost',
  port: 3306,
  username: 'superpos',
  password: 'superpos123', // Change this in production!
  database: 'superpos'
};

// Alternative configurations for different database types
export const databaseConfigs = {
  sqlite: {
    type: 'sqlite' as const,
    path: path.join(app.getPath('userData'), 'superpos.db'),
    description: 'Local SQLite database (recommended for single-user)'
  },
  json: {
    type: 'json' as const,
    path: path.join(app.getPath('userData'), 'superpos-data.json'),
    description: 'JSON file storage (simple, no SQL knowledge required)'
  },
  mysql: {
    type: 'mysql' as const,
    host: 'localhost',
    port: 3306,
    username: 'superpos',
    password: 'your_password',
    database: 'superpos',
    description: 'MySQL database (for multi-user environments)'
  },
  postgresql: {
    type: 'postgresql' as const,
    host: 'localhost',
    port: 5432,
    username: 'superpos',
    password: 'your_password',
    database: 'superpos',
    description: 'PostgreSQL database (for enterprise environments)'
  }
};

// Database initialization
export function initializeDatabase(config: DatabaseConfig = defaultDatabaseConfig) {
  const dataDir = path.dirname(config.path || app.getPath('userData'));
  
  // Ensure data directory exists
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  switch (config.type) {
    case 'sqlite':
      return initializeSQLite(config.path!);
    case 'json':
      return initializeJSON(config.path!);
    case 'mysql':
    case 'postgresql':
      return initializeRemoteDatabase(config);
    default:
      throw new Error(`Unsupported database type: ${config.type}`);
  }
}

function initializeSQLite(dbPath: string) {
  // SQLite setup would go here
  console.log(`Initializing SQLite database at: ${dbPath}`);
  return {
    type: 'sqlite',
    path: dbPath,
    connection: null // Would be actual SQLite connection
  };
}

function initializeJSON(jsonPath: string) {
  // JSON file setup
  console.log(`Initializing JSON database at: ${jsonPath}`);
  
  const defaultData = {
    products: [],
    customers: [],
    transactions: [],
    inventoryMovements: [],
    settings: {
      taxRate: 0.08,
      currency: 'USD',
      storeName: 'SuperPOS Store',
      storeAddress: '',
      storePhone: '',
      receiptFooter: 'Thank you for your business!'
    }
  };

  if (!fs.existsSync(jsonPath)) {
    fs.writeFileSync(jsonPath, JSON.stringify(defaultData, null, 2));
  }

  return {
    type: 'json',
    path: jsonPath,
    data: JSON.parse(fs.readFileSync(jsonPath, 'utf8'))
  };
}

function initializeRemoteDatabase(config: DatabaseConfig) {
  console.log(`Initializing remote database: ${config.type}`);
  // Remote database setup would go here
  return {
    type: config.type,
    config: config,
    connection: null // Would be actual database connection
  };
}

// Utility functions for data management
export function backupDatabase(config: DatabaseConfig, backupPath: string) {
  switch (config.type) {
    case 'sqlite':
      if (fs.existsSync(config.path!)) {
        fs.copyFileSync(config.path!, backupPath);
      }
      break;
    case 'json':
      if (fs.existsSync(config.path!)) {
        fs.copyFileSync(config.path!, backupPath);
      }
      break;
    default:
      throw new Error(`Backup not implemented for ${config.type}`);
  }
}

export function restoreDatabase(config: DatabaseConfig, backupPath: string) {
  if (!fs.existsSync(backupPath)) {
    throw new Error('Backup file not found');
  }

  switch (config.type) {
    case 'sqlite':
      fs.copyFileSync(backupPath, config.path!);
      break;
    case 'json':
      fs.copyFileSync(backupPath, config.path!);
      break;
    default:
      throw new Error(`Restore not implemented for ${config.type}`);
  }
}
