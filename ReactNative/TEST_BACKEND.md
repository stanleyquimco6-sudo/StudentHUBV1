# 🔍 Backend Connectivity Test

## Problem: "Unmatched Route" Error

The app can't reach the backend. Let's diagnose why.

## Test 1: Backend is Responding

### On Your Computer:

Open a NEW terminal and run:

```bash
cd c:\Users\Gaming\Desktop\StudentHUBV1-main\LaravelBackend

# Test if backend responds
curl http://localhost:8000/api/auth/register -X OPTIONS

# Or in PowerShell:
Invoke-WebRequest -Uri http://localhost:8000/api/auth/register -Method OPTIONS
```

**What you should see**:
- Response headers (no error)
- Status 204 or 200

**If you get connection refused**:
- Backend is NOT running
- Make sure `php artisan serve` is running in another terminal
- Check it says "[OK] Server running!"

---

## Test 2: Backend is Accessible from Emulator

### From Android Emulator Terminal:

```bash
# Check if emulator can reach backend
adb shell curl http://10.0.2.2:8000/api/auth/register -X OPTIONS

# Or ping
adb shell ping 10.0.2.2
```

**What you should see**:
- Response (no "connection refused")
- Ping replies

**If you get "connection refused"**:
- Port 8000 is blocked
- Firewall is blocking it
- Try Windows Firewall exception

---

## Test 3: Firewall Issue?

### Add Windows Firewall Exception:

1. **Search for**: "Windows Defender Firewall"
2. **Click**: "Allow an app through firewall"
3. **Look for**: PHP or Laravel
4. **If not there**:
   - Click "Allow another app"
   - Browse to: `C:\php\php.exe` (or wherever PHP is)
   - Check "Private" and "Public"
   - Click "Add"

**Then restart backend**:
```bash
php artisan serve
```

---

## Test 4: Try Different Port

If port 8000 is blocked, try:

```bash
php artisan serve --port=8001
```

Then update app URL to:
```typescript
export const API_BASE_URL = 'http://10.0.2.2:8001/api';
```

---

## Test 5: Use Your Computer's IP

### Find Your IP:

```bash
ipconfig
```

Look for "IPv4 Address" (something like 192.168.x.x)

### Update App URL:

**File**: `ReactNative/utils/api.ts`

```typescript
export const API_BASE_URL = 'http://192.168.1.100:8000/api';  // Use YOUR IP
```

### Test from Emulator:

```bash
adb shell curl http://192.168.1.100:8000/api/auth/register -X OPTIONS
```

---

## Test 6: Check Laravel Config

Make sure CORS is enabled:

**File**: `LaravelBackend/config/cors.php`

Should have:
```php
'allowed_origins' => ['*'],
'supports_credentials' => true,
```

If not, restart backend:
```bash
php artisan optimize:clear
php artisan serve
```

---

## Test 7: Check App Console Logs

In Expo CLI, look for the EXACT error:

Should show:
```
📝 Registering new user: test@example.com
❌ API Error: [Error message]
```

Send me the exact error message!

---

## Troubleshooting Tree

```
Getting "Unmatched Route"?
│
├─ Is backend running?
│  ├─ NO → Start: php artisan serve
│  └─ YES → Continue
│
├─ Can you reach http://localhost:8000 in browser?
│  ├─ NO → Backend not running/accessible
│  └─ YES → Continue
│
├─ Are routes showing?
│  ├─ Run: php artisan route:list
│  └─ Look for: POST api/auth/register
│
├─ Can emulator reach backend?
│  ├─ Run: adb shell curl http://10.0.2.2:8000/api/auth/register
│  ├─ NO → Firewall blocking → Add exception
│  └─ YES → Continue
│
└─ Is app URL correct?
   ├─ Check: ReactNative/utils/api.ts
   ├─ Should be: http://10.0.2.2:8000/api
   └─ Clear cache: npm start -- --clear
```

---

## 🎯 Most Common Issues

### 1. Firewall Blocking (Most Likely!)

**Solution**:
1. Open Windows Defender Firewall
2. Allow PHP through firewall
3. Restart backend
4. Try app again

### 2. Wrong URL

**Check**:
```typescript
export const API_BASE_URL = 'http://10.0.2.2:8000/api';
// NOT: http://localhost:8000/api
// NOT: http://127.0.0.1:8000/api
```

### 3. Backend Not Running

**Check**:
```bash
# Should show: Starting Laravel development server
php artisan serve
```

### 4. Database Not Set Up

**Check**:
```bash
# Should show: Migrated successfully
php artisan migrate --force
```

---

## Run These Tests

1. **Backend running?**
   ```bash
   curl http://localhost:8000/api/auth/register -X OPTIONS
   ```

2. **Routes exist?**
   ```bash
   php artisan route:list | findstr "auth/register"
   ```

3. **Emulator can reach?**
   ```bash
   adb shell curl http://10.0.2.2:8000/api/auth/register -X OPTIONS
   ```

4. **App URL correct?**
   - Check: `ReactNative/utils/api.ts`
   - Should show: `http://10.0.2.2:8000/api`

---

**Run these tests and tell me:**
1. Which test fails?
2. What's the exact error?
3. Can you reach `http://localhost:8000` in your browser?

Then I can fix it! 🔧

