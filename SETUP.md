# Learnify - Setup & Testing Guide

## Prerequisites
- XAMPP installed (Apache + MySQL)
- Files placed in `htdocs/Learnify/` folder

## Step 1: Database Setup
1. Start XAMPP Control Panel
2. Click "Admin" for MySQL (opens phpMyAdmin)
3. Click "Import" tab
4. Choose `database.sql` file
5. Click "Go" button
6. Verify `my_app_db` database is created with `users` and `accounts` tables

## Step 2: Configure Files
1. Copy entire `Learnify` folder to `C:\xampp\htdocs\`
2. URL will be: `http://localhost/Learnify/`

## Step 3: Test Flow
### Test Registration:
1. Go to: `http://localhost/Learnify/register.html`
2. Fill form:
   - Name: Test User
   - Email: test@example.com
   - Phone: 1234567890
   - Password: password123
   - Confirm: password123
3. Click "Create Account"
4. Should redirect to dashboard

### Test Login:
1. Go to: `http://localhost/Learnify/login.html`
2. Enter credentials
3. Should redirect to dashboard

### Test Account Creation:
1. In dashboard, add account:
   - Name: My Savings
   - Type: Savings
   - Balance: 1000
2. Click "Add Account"
3. Account should appear in list

### Test Logout:
1. Click "Logout" button
2. Should redirect to login page

## Troubleshooting

### "Database connection failed" error:
- Check MySQL is running in XAMPP
- Verify database was imported correctly

### "Invalid email or password" after registration:
- Check email exists in users table (via phpMyAdmin)
- Verify password is hashed

### Redirects not working:
- Check .htaccess if exists
- Clear browser cache

## File Structure
```
Learnify/
├── database.sql
├── index.html
├── register.html
├── login.html
├── dashboard.php
├── profile.php
├── php/
│   ├── db.php
│   ├── auth.php
│   ├── register_handler.php
│   ├── login_handler.php
│   ├── add_account.php
│   └── logout.php
├── css/
│   ├── style.css
│   └── auth.css
└── js/
    └── auth.js
