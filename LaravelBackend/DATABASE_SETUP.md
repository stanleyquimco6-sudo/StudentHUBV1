# ✅ Database Setup - Complete Guide

## Problem
Backend wasn't working because:
- No `.env` file (only `.env.example`)
- Database not migrated
- SQLite database not created

## Solution - Complete Setup

### Option 1: Automated Setup (Recommended)

**Double-click** `SETUP.bat` in the LaravelBackend folder

This will automatically:
1. ✅ Install dependencies
2. ✅ Generate app key
3. ✅ Create SQLite database
4. ✅ Run all migrations
5. ✅ Clear caches

---

### Option 2: Manual Setup (Step by Step)

#### Step 1: Create .env File
I've already created `.env` for you in `LaravelBackend/.env`

Verify it exists and contains:
```
DB_CONNECTION=sqlite
DB_DATABASE=database.sqlite
```

#### Step 2: Install Dependencies
```bash
cd c:\Users\Gaming\Desktop\StudentHUBV1-main\LaravelBackend
composer install
```

#### Step 3: Generate App Key
```bash
php artisan key:generate
```

You should see:
```
Application key set successfully.
```

#### Step 4: Create SQLite Database
```bash
# Create empty database file
type nul > database\database.sqlite
```

Or on Mac/Linux:
```bash
touch database/database.sqlite
```

#### Step 5: Run Migrations
```bash
php artisan migrate --force
```

You should see:
```
Migration table created successfully.
Migrating: 0001_01_01_000000_create_users_table
...
Migrated:  2026_12_15_025717_create_study_sessions_table (...)
```

#### Step 6: Clear Caches
```bash
php artisan optimize:clear
```

---

## ✅ Verify Setup

### Check Database Exists
```bash
# Windows
dir database\database.sqlite

# Mac/Linux
ls -la database/database.sqlite
```

Should show the database file exists (may be small, that's OK).

### Check Tables Created
```bash
# See all tables
php artisan tinker
# Then type:
DB::select('SELECT name FROM sqlite_master WHERE type="table"');
# Press Ctrl+D to exit
```

Should show tables:
- users
- migrations
- tasks
- notes
- grades
- study_plans
- study_sessions
- etc.

### Check Routes
```bash
php artisan route:list | findstr "auth"
```

Should show:
```
POST    /api/auth/register
POST    /api/auth/login
GET     /api/auth/me
POST    /api/auth/logout
```

---

## 🚀 Start Backend

```bash
cd c:\Users\Gaming\Desktop\StudentHUBV1-main\LaravelBackend
php artisan serve
```

You should see:
```
Starting Laravel development server: http://127.0.0.1:8000
 [OK] Server running!
```

---

## 🧪 Test Registration Endpoint

### In Postman or Browser:

```
POST http://localhost:8000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

Should return:
```json
{
  "data": {
    "access_token": "1|xyz...",
    "user": {
      "id": 1,
      "name": "Test User",
      "email": "test@example.com",
      "created_at": "2024-01-01T00:00:00.000000Z",
      "updated_at": "2024-01-01T00:00:00.000000Z"
    }
  }
}
```

---

## 🔧 Troubleshooting

### "SQLSTATE[HY000]: General error: 1 no such table: users"

**Problem**: Migrations didn't run

**Solution**:
```bash
php artisan migrate --force
```

### "Class 'App\Http\Controllers\AuthController' not found"

**Problem**: Autoloader cache outdated

**Solution**:
```bash
composer dump-autoload
php artisan optimize:clear
```

### "Unmatched Route" in app

**Problem**: Routes not refreshed

**Solution**:
```bash
php artisan route:clear
php artisan serve
```

Then restart app: `npm start -- --clear`

### Database file is 0 bytes

**Problem**: Database created but not initialized

**Solution**:
```bash
php artisan migrate --force
```

### "ERROR Could not open database"

**Problem**: Database path wrong or permissions

**Solution**: 
Verify `.env` has:
```
DB_DATABASE=database.sqlite
```

And database file is in `LaravelBackend/database/database.sqlite`

---

## 📋 Setup Checklist

After running setup, verify:

- [ ] `.env` file exists
- [ ] `database/database.sqlite` file exists
- [ ] `php artisan key:generate` completed
- [ ] `php artisan migrate` shows all migrations
- [ ] `php artisan serve` shows "Server running"
- [ ] Postman test of `/api/auth/register` works
- [ ] Response includes `access_token`
- [ ] Can create test user

---

## 🎯 Next Steps

1. Run `SETUP.bat` or manual steps above
2. Verify database is set up
3. Start Laravel: `php artisan serve`
4. Update app API URL: `ReactNative/utils/api.ts`
5. Clear app cache: `npm start -- --clear`
6. Try registering in app

---

## ✨ You're Ready!

Once setup is complete, your backend will:
- ✅ Accept registrations
- ✅ Accept logins
- ✅ Manage tasks
- ✅ Manage notes
- ✅ Track grades
- ✅ Manage study plans

**All fully functional with SQLite!**

