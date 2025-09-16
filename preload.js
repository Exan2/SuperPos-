const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // App info
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  
  // Dialog methods
  showMessageBox: (options) => ipcRenderer.invoke('show-message-box', options),
  showSaveDialog: (options) => ipcRenderer.invoke('show-save-dialog', options),
  showOpenDialog: (options) => ipcRenderer.invoke('show-open-dialog', options),
  
  // Menu event listeners
  onMenuNewTransaction: (callback) => ipcRenderer.on('menu-new-transaction', callback),
  onMenuClearCart: (callback) => ipcRenderer.on('menu-clear-cart', callback),
  onMenuPrintReceipt: (callback) => ipcRenderer.on('menu-print-receipt', callback),
  onMenuNavigate: (callback) => ipcRenderer.on('menu-navigate', callback),
  onMenuBackupData: (callback) => ipcRenderer.on('menu-backup-data', callback),
  onMenuRestoreData: (callback) => ipcRenderer.on('menu-restore-data', callback),
  onMenuShowShortcuts: (callback) => ipcRenderer.on('menu-show-shortcuts', callback),
  
  // Remove listeners
  removeAllListeners: (channel) => ipcRenderer.removeAllListeners(channel),
  // Window controls
  windowAction: (action) => ipcRenderer.send('window-action', action),
  
  // Platform info
  platform: process.platform,
  
  // POS-specific utilities
  utils: {
    formatCurrency: (amount) => {
      return new Intl.NumberFormat('fr-DZ', {
        style: 'currency',
        currency: 'DZD',
        currencyDisplay: 'symbol',
        maximumFractionDigits: 2,
      }).format(amount);
    },
    
    formatDate: (date) => {
      return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date(date));
    },
    
    generateReceiptNumber: () => {
      const timestamp = Date.now();
      const random = Math.floor(Math.random() * 1000);
      return `RCP-${timestamp}-${random}`;
    },
    
    calculateTax: (subtotal, taxRate) => {
      return Math.round(subtotal * taxRate * 100) / 100;
    },
    
    calculateTotal: (subtotal, tax, discount) => {
      return Math.round((subtotal + tax - discount) * 100) / 100;
    }
  }
});

// Security: Remove node integration
delete window.require;
delete window.exports;
delete window.module;
