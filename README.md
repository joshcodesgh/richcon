# Mont Richcon Block Factory Website

A complete website solution for Mont Richcon Block Factory with customer-facing pages and HTML/JavaScript-based admin management system.

## Features

### Customer Website
- Responsive homepage with company information
- Product catalog with pricing
- Order forms with WhatsApp integration
- Contact information and location
- FAQ section
- Services, About, Gallery pages

### Admin Control Panel (HTML/JavaScript)
- Secure login system
- Dashboard with business statistics
- Complete order management (add, view, update status, delete)
- Product management (add, edit, delete, stock control)
- Data export/import functionality
- Activity logging
- Responsive design

## Setup Instructions

### Running the Website
1. **Start the web server:**
   ```bash
   cd "C:\Users\Joshua\Desktop\Monut Richcon"
   python -m http.server 8000
   ```

2. **Access the website:**
   - Main Website: `http://localhost:8000/index.html`
   - Admin Panel: `http://localhost:8000/admin.html`

### Admin Login
- **Username:** `admin`
- **Password:** `admin123`

## File Structure
```
/
├── index.html              # Homepage
├── products.html           # Product catalog
├── services.html           # Services page
├── about.html              # About us
├── contact.html            # Contact information
├── faq.html               # FAQ section
├── gallery.html           # Photo gallery
├── admin.html             # Complete admin control panel
├── data_management.html   # Data export/import utility
├── order.html             # Order form
├── pricing.html           # Pricing page
├── term.html              # Terms page
├── style.css              # Main stylesheet
├── script.js              # JavaScript functionality
└── README.md              # This file
```

## Admin Features

### Dashboard Overview
- Total orders count
- Pending orders count
- Total revenue
- Stock level percentage
- Recent activity log

### Order Management
- View all orders with customer details
- Filter orders by status
- Update order status (Pending → Confirmed → In Production → Delivered)
- Add new orders manually
- Delete orders
- Automatic price calculation

### Product Management
- View all products with pricing and stock
- Add new products
- Edit existing products (name, price, stock, min order quantity)
- Delete products
- Stock level management

### Data Management
- Export all data to JSON file for backup
- Import data from backup file
- Clear all data (with confirmation)
- Data summary statistics

## Data Storage
- Uses browser localStorage for data persistence
- Data survives browser sessions
- Export/import functionality for backup and migration
- No server-side database required

## Contact Information
- **Location:** Cape Coast - Jukwa road, Directly opposite Hans Cottage Botel
- **Phone:** 0209210019 / 0243256913
- **WhatsApp:** +233243256913
- **Email:** montrichcon@gmail.com
- **Working Hours:** 7:00 - 18:00

## Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- localStorage support required

## Security Notes
- Change the default admin password (edit in admin_control.html)
- Export data regularly for backup
- Data is stored locally in browser
- No server-side security required

## Future Enhancements
- Add more detailed reporting
- Implement user roles and permissions
- Add order search and filtering
- Include product images
- Add email notifications (requires server)

## Support
For technical support or customization requests, contact the development team.

### File Structure
```
/
├── index.html          # Homepage
├── products.html       # Product catalog
├── services.html       # Services page
├── about.html          # About us
├── contact.html        # Contact information
├── faq.html           # FAQ section
├── gallery.html       # Photo gallery
├── login.php          # Admin login
├── dashboard.php      # Admin dashboard
├── logout.php         # Admin logout
├── print_invoice.php  # Invoice printing
├── pay.php           # Payment processing
├── style.css          # Main stylesheet
├── script.js          # JavaScript functionality
├── setup.php          # Database setup script
└── database_setup.sql # SQL database schema
```

## Usage

### For Customers
1. Visit the homepage to learn about the company
2. Browse products and pricing
3. Place orders through the order forms
4. Contact via phone, WhatsApp, or email

### For Admins
1. Access admin panel at `admin.html`
2. Login with admin credentials
3. Manage orders and products from the dashboard
4. Print invoices for completed orders

## Contact Information
- **Location:** Cape Coast - Jukwa road, Directly opposite Hans Cottage Botel
- **Phone:** 0209210019 / 0243256913
- **WhatsApp:** +233243256913
- **Email:** montrichcon@gmail.com
- **Working Hours:** 7:00 - 18:00

## Security Notes
- Change the default admin password after first login
- Ensure proper file permissions on the server
- Keep PHP and MySQL updated
- Use HTTPS in production

## Support
For technical support or customization requests, contact the development team.