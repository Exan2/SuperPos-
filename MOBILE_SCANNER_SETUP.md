# SuperPOS Mobile Scanner & MySQL Setup Guide

## 📱 Mobile Phone Barcode Scanner Setup

### **Recommended Method: Manual Entry (Easiest)**

**What you need:**
- Your mobile phone
- A free barcode scanning app
- 5 minutes setup time

**Step-by-step setup:**

1. **Install a barcode scanner app on your phone:**
   - **Android**: Download "Barcode Scanner" by ZXing Team (Free)
   - **iPhone**: Download "QR Reader" by TapMedia Ltd (Free)

2. **Test the app:**
   - Open the app
   - Point camera at any barcode
   - App should display the barcode number
   - Copy the number (usually by tapping it)

3. **Use with SuperPOS:**
   - Open SuperPOS on your computer
   - Go to Checkout section
   - Click "Manual Barcode Entry" or type in the barcode field
   - Scan barcode with your phone
   - Copy and paste the barcode number
   - Press Enter to add product to cart

### **Alternative: QR Code Connection (Advanced)**

1. **In SuperPOS:**
   - Go to Settings → Mobile Scanner
   - Click "Generate QR Code"
   - QR code appears on screen

2. **On your phone:**
   - Open your barcode scanner app
   - Scan the QR code on computer screen
   - Phone connects to SuperPOS automatically

3. **Start scanning:**
   - Scan product barcodes with phone
   - Products automatically appear in SuperPOS

## 🗄️ MySQL Database Setup

### **Why MySQL instead of SQLite?**
- ✅ **Multiple users** (admin, manager, cashier)
- ✅ **User authentication** and login system
- ✅ **Role-based permissions**
- ✅ **Better for business environments**
- ✅ **Scalable for growth**

### **MySQL Installation & Setup**

#### **Step 1: Install MySQL**

**Windows:**
1. Download MySQL from: https://dev.mysql.com/downloads/mysql/
2. Run the installer
3. Choose "Developer Default" setup
4. Set root password (remember this!)
5. Complete installation

**Mac:**
```bash
# Using Homebrew
brew install mysql
brew services start mysql
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install mysql-server
sudo mysql_secure_installation
```

#### **Step 2: Create SuperPOS Database**

1. **Open MySQL Command Line:**
   - Windows: MySQL Command Line Client
   - Mac/Linux: `mysql -u root -p`

2. **Run the setup script:**
   ```sql
   source /path/to/scripts/setup-mysql.sql
   ```

3. **Or run manually:**
   ```sql
   CREATE DATABASE superpos;
   USE superpos;
   
   -- Create user for SuperPOS
   CREATE USER 'superpos'@'localhost' IDENTIFIED BY 'superpos123';
   GRANT ALL PRIVILEGES ON superpos.* TO 'superpos'@'localhost';
   FLUSH PRIVILEGES;
   ```

#### **Step 3: Configure SuperPOS**

1. **Open SuperPOS**
2. **Go to Settings → Database**
3. **Select MySQL**
4. **Enter connection details:**
   - Host: `localhost`
   - Port: `3306`
   - Username: `superpos`
   - Password: `superpos123`
   - Database: `superpos`

## 👥 User Roles & Permissions

### **Default Users Created:**

| Username | Password | Role | Permissions |
|----------|----------|------|-------------|
| `admin` | `admin123` | Admin | Full access to everything |
| `manager` | `manager123` | Manager | Manage products, inventory, reports |
| `cashier` | `cashier123` | Cashier | Process transactions only |

### **Role Permissions:**

**Admin:**
- ✅ Manage all users
- ✅ Manage products and inventory
- ✅ View all reports
- ✅ Manage system settings
- ✅ Process transactions
- ✅ Backup/restore data

**Manager:**
- ✅ Manage products and inventory
- ✅ View reports
- ✅ Process transactions
- ❌ Manage users
- ❌ System settings

**Cashier:**
- ✅ Process transactions
- ✅ View basic dashboard
- ❌ Manage products
- ❌ View reports
- ❌ Manage users

## 🚀 Quick Start Guide

### **1. Install Dependencies**
```bash
npm install
```

### **2. Set Up MySQL**
- Install MySQL
- Run the setup script
- Create database and users

### **3. Start SuperPOS**
```bash
npm run electron-dev
```

### **4. First Login**
- Use demo credentials:
  - Username: `admin`
  - Password: `admin123`

### **5. Set Up Mobile Scanner**
- Install barcode app on phone
- Test scanning a product
- Use manual entry method

### **6. Add Your Products**
- Go to Products section
- Add your first product
- Set barcode, price, stock levels

### **7. Test Transaction**
- Go to Checkout
- Scan/enter product barcode
- Process a test sale

## 📱 Mobile Scanner Apps Comparison

### **Android Apps:**

| App | Price | Features | Rating |
|-----|-------|----------|--------|
| Barcode Scanner (ZXing) | Free | Multiple formats, History | 4.5/5 |
| QR & Barcode Scanner | Free | Fast, Export | 4.3/5 |
| Barcode Generator & Scanner | Free | Generate + Scan | 4.2/5 |

### **iPhone Apps:**

| App | Price | Features | Rating |
|-----|-------|----------|--------|
| QR Reader | Free | Fast, History | 4.6/5 |
| Barcode Scanner | Free | Multiple formats | 4.4/5 |
| Quick Scan | Free | Simple, Fast | 4.5/5 |

## 🔧 Troubleshooting

### **Mobile Scanner Issues:**

**Problem**: App won't scan barcode
**Solution**: 
- Ensure good lighting
- Hold phone steady for 2-3 seconds
- Clean camera lens
- Try different barcode app

**Problem**: Barcode number not copying
**Solution**:
- Tap the scanned result
- Use "Copy" option
- Or manually type the number

### **MySQL Connection Issues:**

**Problem**: Can't connect to MySQL
**Solution**:
- Check MySQL is running
- Verify username/password
- Check firewall settings
- Ensure MySQL service is started

**Problem**: Database not found
**Solution**:
- Run the setup script again
- Check database name is correct
- Verify user has permissions

### **Login Issues:**

**Problem**: Can't login with demo credentials
**Solution**:
- Check username/password spelling
- Ensure MySQL is running
- Try different user role
- Check database connection

## 💡 Tips for Success

### **Mobile Scanning:**
- Keep phone charged
- Use good lighting
- Hold barcode steady
- Have backup manual entry ready

### **Database Management:**
- Regular backups
- Change default passwords
- Monitor user access
- Keep MySQL updated

### **User Management:**
- Create individual accounts for each employee
- Use strong passwords
- Regular password changes
- Monitor user activity

## 📞 Support

If you encounter issues:
1. Check this guide first
2. Verify MySQL is running
3. Test mobile scanner app
4. Check SuperPOS console for errors
5. Restart SuperPOS and MySQL

## 🎯 Next Steps

After setup:
1. **Add your products** to the database
2. **Create user accounts** for your staff
3. **Test transactions** with real products
4. **Set up regular backups**
5. **Train your staff** on the system

Your SuperPOS system is now ready for multi-user operation with mobile barcode scanning!
