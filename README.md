# Supermarket POS System

A modern point-of-sale system for supermarkets built with Electron and Next.js. This desktop application provides a comprehensive POS solution with inventory management, customer management, reporting, and more.

## Features

- 🛒 **Point of Sale**: Barcode scanning, cart management, and checkout
- 📦 **Inventory Management**: Product management, stock tracking, and reorder alerts
- 👥 **Customer Management**: Customer database and transaction history
- 📊 **Reports & Analytics**: Sales reports, charts, and business insights
- ⚙️ **Settings**: System configuration and preferences
- 🖥️ **Desktop App**: Native desktop experience with Electron
- ⌨️ **Keyboard Shortcuts**: Quick access to common functions
- 💾 **Data Backup/Restore**: Local data management

## Prerequisites

- Node.js (v18 or higher)
- npm or pnpm package manager

## Installation

1. **Clone or download the project**
   ```bash
   cd supermarket-pos-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

## Development

### Run in Development Mode

To run the app in development mode with hot reload:

```bash
npm run electron-dev
```

This will:
- Start the Next.js development server on `http://localhost:3000`
- Launch the Electron app
- Enable hot reload for both frontend and Electron

### Run Next.js Only (Web Development)

To run just the web version for development:

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Building for Production

### Build the App

1. **Build the Next.js app for Electron**
   ```bash
   npm run build
   ```

2. **Run the built Electron app**
   ```bash
   npm run electron
   ```

### Create Distribution Packages

#### For Windows
```bash
npm run dist-win
```

#### For macOS
```bash
npm run dist-mac
```

#### For Linux
```bash
npm run dist-linux
```

#### For All Platforms
```bash
npm run dist
```

The built packages will be available in the `dist/` directory.

## Project Structure

```
supermarket-pos-system/
├── main.js                 # Electron main process
├── preload.js             # Electron preload script
├── package.json           # Dependencies and scripts
├── next.config.mjs        # Next.js configuration
├── app/                   # Next.js app directory
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main POS interface
├── components/            # React components
│   ├── electron-integration.tsx  # Electron-specific features
│   ├── keyboard-shortcuts.tsx    # Keyboard shortcuts UI
│   ├── pos-sidebar.tsx    # Navigation sidebar
│   ├── checkout-*.tsx     # Checkout components
│   ├── product-*.tsx      # Product management
│   ├── inventory-*.tsx    # Inventory management
│   ├── customer-*.tsx     # Customer management
│   ├── reports-*.tsx      # Reports and analytics
│   ├── settings-*.tsx     # Settings management
│   └── ui/                # Reusable UI components
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
├── public/                # Static assets
└── styles/                # Global styles
```

## Keyboard Shortcuts

### General
- `Ctrl + N` - New Transaction
- `Ctrl + Shift + C` - Clear Cart
- `Ctrl + P` - Print Receipt
- `Ctrl + ,` - Open Settings
- `F11` - Toggle Fullscreen
- `Ctrl + Shift + I` - Toggle Developer Tools

### Navigation
- `Ctrl + 1` - Dashboard
- `Ctrl + 2` - Checkout
- `Ctrl + 3` - Products
- `Ctrl + 4` - Inventory
- `Ctrl + 5` - Customers
- `Ctrl + 6` - Reports

### Checkout
- `F1` - Proceed to Payment
- `F2` - Apply Discount
- `F3` - Clear Cart
- `Enter` - Confirm/Add Item
- `Escape` - Cancel/Close Modal

## Desktop Features

### Menu Bar
The app includes a native menu bar with:
- **File**: New transaction, clear cart, print receipt, exit
- **View**: Navigate between sections, toggle fullscreen, dev tools
- **Tools**: Settings, backup/restore data
- **Help**: Keyboard shortcuts, about dialog

### Data Management
- **Backup**: Export POS data to JSON file
- **Restore**: Import data from JSON file
- **Local Storage**: All data stored locally on the device

### Security
- Context isolation enabled
- Node integration disabled in renderer
- Secure preload script for IPC communication

## Customization

### Adding New Features
1. Create components in the `components/` directory
2. Add menu items in `main.js`
3. Handle IPC communication in `preload.js`
4. Integrate with the main app in `app/page.tsx`

### Styling
The app uses Tailwind CSS for styling. Modify `styles/globals.css` for global styles or component-specific styles.

### Configuration
Update `next.config.mjs` for Next.js configuration and `package.json` for Electron builder settings.

## Troubleshooting

### Common Issues

1. **App won't start**
   - Ensure all dependencies are installed: `npm install`
   - Check Node.js version (requires v18+)

2. **Build fails**
   - Clear Next.js cache: `rm -rf .next`
   - Clear node_modules: `rm -rf node_modules && npm install`

3. **Electron app shows blank screen**
   - Check if Next.js dev server is running on port 3000
   - Verify `next.config.mjs` has correct output configuration

4. **Menu shortcuts not working**
   - Ensure the app is focused (not minimized)
   - Check if keyboard shortcuts are enabled in system preferences

### Development Tips

- Use `Ctrl + Shift + I` to open developer tools
- Check the console for error messages
- Use the keyboard shortcuts button (top-right) to see available shortcuts
- The app supports both development and production modes

## License

This project is for educational and commercial use. Please ensure you comply with all applicable licenses for the dependencies used.

## Support

For issues and questions:
1. Check the troubleshooting section above
2. Review the console for error messages
3. Ensure all dependencies are properly installed
4. Verify your Node.js version compatibility
