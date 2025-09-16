# SuperPOS Setup Guide

## 🏪 Database Setup for Data Storage

### Option 1: SQLite (Recommended for Single User)
**Best for**: Small to medium businesses, single computer setup

**Setup**:
1. **No installation required** - SQLite is built into SuperPOS
2. **Automatic setup** - Database file created automatically
3. **Location**: `C:\Users\[YourName]\AppData\Roaming\superpos\superpos.db`

**Advantages**:
- ✅ No server setup needed
- ✅ Works offline
- ✅ Fast and reliable
- ✅ Automatic backups
- ✅ No additional software required

### Option 2: JSON File Storage (Simplest)
**Best for**: Very small businesses, simple setup

**Setup**:
1. **No installation required**
2. **Automatic setup** - JSON file created automatically
3. **Location**: `C:\Users\[YourName]\AppData\Roaming\superpos\superpos-data.json`

**Advantages**:
- ✅ Easiest to understand
- ✅ Human-readable data
- ✅ Easy to backup/restore
- ✅ No SQL knowledge needed

### Option 3: MySQL (For Multiple Users)
**Best for**: Multiple computers, network setup

**Setup**:
1. **Install MySQL Server**:
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Install with default settings
   - Remember root password

2. **Create Database**:
   ```sql
   CREATE DATABASE superpos;
   CREATE USER 'superpos'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON superpos.* TO 'superpos'@'localhost';
   FLUSH PRIVILEGES;
   ```

3. **Configure in SuperPOS**:
   - Go to Settings → Database
   - Select MySQL
   - Enter connection details

### Option 4: PostgreSQL (Enterprise)
**Best for**: Large businesses, advanced features

**Setup**:
1. **Install PostgreSQL**:
   - Download from: https://www.postgresql.org/download/
   - Install with default settings
   - Remember postgres password

2. **Create Database**:
   ```sql
   CREATE DATABASE superpos;
   CREATE USER superpos WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE superpos TO superpos;
   ```

## 📱 Barcode Scanner Setup

### Option 1: USB Barcode Scanner (Recommended)
**Best for**: Checkout counter, most businesses

**What you need**:
- USB barcode scanner (cost: $50-150)
- Examples: Symbol LS2208, Honeywell Voyager, Datalogic QuickScan

**Setup**:
1. **Connect scanner** to USB port
2. **Install drivers** (usually automatic)
3. **Test scanner** - it should act like a keyboard
4. **Configure in SuperPOS**:
   - Go to Settings → Barcode Scanner
   - Select "USB Scanner"
   - Test with a product barcode

**How it works**:
- Scanner reads barcode
- Sends data as keyboard input
- SuperPOS receives the barcode number
- Looks up product in database
- Adds to cart automatically

### Option 2: Bluetooth Scanner (Wireless)
**Best for**: Mobile scanning, inventory management

**What you need**:
- Bluetooth barcode scanner (cost: $100-200)
- Computer with Bluetooth capability

**Setup**:
1. **Pair scanner** with computer via Bluetooth
2. **Configure scanner** as keyboard wedge
3. **Test connection**
4. **Configure in SuperPOS**:
   - Go to Settings → Barcode Scanner
   - Select "Bluetooth Scanner"
   - Select your paired device

### Option 3: Camera/Webcam Scanner
**Best for**: No budget for hardware, occasional use

**What you need**:
- Webcam or built-in camera
- Good lighting

**Setup**:
1. **Grant camera permissions** to SuperPOS
2. **Ensure good lighting**
3. **Configure in SuperPOS**:
   - Go to Settings → Barcode Scanner
   - Select "Camera Scanner"
   - Test with a product barcode

**How it works**:
- Hold barcode in front of camera
- SuperPOS analyzes the image
- Extracts barcode number
- Looks up product

### Option 4: Mobile Phone Scanner
**Best for**: Price checking, inventory, backup option

**What you need**:
- Smartphone with camera
- Barcode scanning app (free)

**Setup**:
1. **Install barcode app** on phone:
   - Android: "Barcode Scanner" by ZXing
   - iPhone: "QR Reader" or built-in camera
2. **Scan barcode** with phone
3. **Share/type code** into SuperPOS
4. **Or use phone as wireless scanner** (advanced setup)

## 🛒 Product Management Workflow

### Adding Products to Database

1. **Manual Entry**:
   - Go to Products section
   - Click "Add Product"
   - Enter product details:
     - Name
     - Barcode (scan or type)
     - Price
     - Cost
     - Category
     - Stock quantity
     - Minimum stock level

2. **Bulk Import**:
   - Prepare CSV file with product data
   - Go to Products → Import
   - Upload CSV file
   - Map columns to fields
   - Import products

3. **Barcode Scanning**:
   - Use scanner to read product barcode
   - SuperPOS looks up product in database
   - If not found, prompts to add new product
   - Fill in product details
   - Save to database

### Stock Management

1. **Receiving Stock**:
   - Go to Inventory section
   - Click "Receive Stock"
   - Scan or select product
   - Enter quantity received
   - Update stock levels

2. **Stock Adjustments**:
   - Go to Inventory section
   - Click "Adjust Stock"
   - Select product
   - Enter new quantity
   - Add reason for adjustment

3. **Low Stock Alerts**:
   - SuperPOS automatically monitors stock levels
   - Shows alerts when stock is below minimum
   - Generates reorder reports

## 💰 Pricing and Cost Management

### Setting Prices

1. **Individual Products**:
   - Go to Products section
   - Select product
   - Edit price
   - Save changes

2. **Bulk Price Updates**:
   - Go to Products section
   - Select multiple products
   - Click "Bulk Edit"
   - Apply price changes
   - Save changes

3. **Price Categories**:
   - Set different prices for different customer types
   - Apply discounts automatically
   - Manage promotions

### Cost Tracking

1. **Product Costs**:
   - Enter cost price for each product
   - Track profit margins
   - Generate cost reports

2. **Inventory Valuation**:
   - Calculate total inventory value
   - Track cost of goods sold
   - Monitor profitability

## 📊 Recommended Setup for Different Business Sizes

### Small Business (1-2 employees)
- **Database**: SQLite
- **Scanner**: 1 USB barcode scanner
- **Cost**: $50-150
- **Setup time**: 30 minutes

### Medium Business (3-10 employees)
- **Database**: SQLite or MySQL
- **Scanner**: 1-2 USB scanners + 1 Bluetooth scanner
- **Cost**: $150-300
- **Setup time**: 1-2 hours

### Large Business (10+ employees)
- **Database**: MySQL or PostgreSQL
- **Scanner**: Multiple USB scanners + Bluetooth scanners
- **Cost**: $300-800
- **Setup time**: 2-4 hours

## 🔧 Quick Start Checklist

### Initial Setup
- [ ] Install SuperPOS
- [ ] Choose database type (SQLite recommended)
- [ ] Add your first products
- [ ] Set up barcode scanner
- [ ] Configure store settings
- [ ] Test a transaction

### Daily Operations
- [ ] Open SuperPOS
- [ ] Check low stock alerts
- [ ] Process sales transactions
- [ ] Update inventory as needed
- [ ] Backup data (automatic)

### Weekly Tasks
- [ ] Review sales reports
- [ ] Check inventory levels
- [ ] Update product prices if needed
- [ ] Clean and test barcode scanner

## 🆘 Troubleshooting

### Scanner Not Working
1. Check USB connection
2. Test scanner with notepad (should type barcode)
3. Restart SuperPOS
4. Check scanner settings in SuperPOS

### Database Issues
1. Check if database file exists
2. Restore from backup
3. Recreate database if needed
4. Contact support if persistent

### Performance Issues
1. Close other applications
2. Restart SuperPOS
3. Check available disk space
4. Consider upgrading hardware

## 📞 Support

For additional help:
- Check the README.md file
- Review error messages in the console
- Test with sample data first
- Start with simple setup and expand gradually
