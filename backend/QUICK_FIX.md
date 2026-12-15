# Quick Fix - Registration Route Not Found

## Problem
Getting "Unmatched Route" error when trying to register.

## Solution

### Step 1: Stop Laravel Server
In your terminal where `php artisan serve` is running, press **Ctrl+C** to stop it.

### Step 2: Clear All Caches
```bash
cd LaravelBackend

# Clear route cache
php artisan route:clear

# Clear config cache
php artisan config:clear

# Clear view cache
php artisan view:clear

# Or clear everything at once
php artisan optimize:clear
```

### Step 3: Restart Laravel Server
```bash
php artisan serve
# Should see: Server running at http://127.0.0.1:8000
```

### Step 4: Test Routes
Open in browser or Postman:
```
GET http://localhost:8000/api/auth/register
# Should return 405 Method Not Allowed (because it's POST)
# This means route exists!

POST http://localhost:8000/api/auth/register
# With body:
{
  "name": "Test",
  "email": "test@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
# Should work now!
```

### Step 5: Clear App Cache & Restart
```bash
cd ReactNative
npm start -- --clear
# Scan QR code again
```

### Step 6: Try Register Again
Should work now! ✅

---

## If Still Not Working

### Check Backend is Running
```bash
# Terminal should show:
Starting Laravel development server: http://127.0.0.1:8000
# NOT just exited or error messages
```

### Check Network Connection
From your Android device/emulator:
```bash
# Try to reach backend
http://10.0.2.2:8000/api/auth/register  # emulator
http://192.168.0.170:8000/api/auth/register  # physical device (use your IP)
```

### Check API URL in App
File: `ReactNative/utils/api.ts`
```typescript
export const API_BASE_URL = 'http://10.0.2.2:8000/api';  // For emulator
// Make sure this URL is EXACTLY right
```

### Check Console Logs
In Expo CLI, look for:
```
📝 Registering new user: test@example.com
```

If you don't see this, the app isn't even making the request (network issue).

---

## Complete Troubleshooting Checklist

- [ ] Backend is running (see "Server running at..." message)
- [ ] All caches cleared (`php artisan optimize:clear`)
- [ ] Routes show auth prefix (checked in `routes/api.php`)
- [ ] API URL is correct in `utils/api.ts`
- [ ] App cache cleared (`npm start -- --clear`)
- [ ] Network connectivity works (can reach `http://10.0.2.2:8000` from emulator)
- [ ] No firewall blocking port 8000

---

## Working Test Cases

### Test 1: Backend Routes Working
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }'

# Should return user data with access_token
# If not, backend has issue
```

### Test 2: App Can Reach Backend
From emulator terminal:
```bash
# Check if backend is reachable
adb shell ping 10.0.2.2:8000
# Or
curl http://10.0.2.2:8000/api/auth/register -X OPTIONS
```

### Test 3: Check Network
```bash
# From your computer
ipconfig
# Find your IP address (not 127.0.0.1)
# Replace 192.168.0.170 with this IP in utils/api.ts
```

---

## Still Stuck?

Send me:
1. Output of `php artisan optimize:clear`
2. Output of `php artisan serve` (what it says when running)
3. Console logs from app when clicking register
4. Your API_BASE_URL from `utils/api.ts`

Then I can pinpoint the exact issue!

