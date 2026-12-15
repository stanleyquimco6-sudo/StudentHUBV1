# Registration Troubleshooting Guide

## Problem: Cannot Register

### Step 1: Check Backend is Running

```bash
# Your backend should be running on:
http://192.168.0.170:8000  # (or your configured URL)

# Try this in browser or Postman:
GET http://192.168.0.170:8000/api/health
# Or check if any endpoint responds
```

### Step 2: Check What Error You're Getting

When you click register button, what error message appears?

**Common errors:**

| Error | Cause | Fix |
|-------|-------|-----|
| "Network error" | Backend not running | Start backend server |
| "Cannot POST /auth/register" | Endpoint doesn't exist | Create endpoint in backend |
| "Validation failed" | Field name mismatch | Check field names below |
| "CSRF token" | Laravel CSRF protection | Usually auto-handled |

### Step 3: Verify Backend Registration Endpoint

Your backend should have a registration endpoint that:

**Accepts POST request:**
```
POST /api/auth/register
Content-Type: application/json
Accept: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

**Returns:**
```json
{
  "data": {
    "access_token": "eyJ0eXAiOiJKV1Q...",
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2024-01-01T00:00:00.000000Z",
      "updated_at": "2024-01-01T00:00:00.000000Z"
    }
  }
}
```

### Step 4: Test Registration Manually

**Using Postman or curl:**

```bash
# Replace with your actual backend URL
curl -X POST http://192.168.0.170:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }'
```

**If this works in Postman but not in app**, the issue is in the app's API setup.

### Step 5: Check App Configuration

**File:** `utils/api.ts`

```typescript
export const API_BASE_URL = 'http://192.168.0.170:8000/api';
// ☝️ Make sure this matches your backend URL
```

**For different scenarios:**

```typescript
// Local development (emulator sees host as 10.0.2.2):
export const API_BASE_URL = 'http://10.0.2.2:8000/api';

// Physical device on same network:
export const API_BASE_URL = 'http://192.168.0.170:8000/api';
// Replace 192.168.0.170 with your computer's actual IP

// Docker container:
export const API_BASE_URL = 'http://host.docker.internal:8000/api';

// Production server:
export const API_BASE_URL = 'https://yourdomain.com/api';
```

### Step 6: Enable Debug Logging

Check your app console for detailed error messages. Look for:

```
📝 Registering new user: test@example.com
❌ Registration error: [Error message here]
```

**Send me these error messages** and I can help fix them.

### Step 7: Check Laravel Backend

If using Laravel, make sure:

```php
// routes/api.php
Route::post('/auth/register', [AuthController::class, 'register']);

// app/Http/Controllers/AuthController.php
public function register(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:users',
        'password' => 'required|string|min:6|confirmed',
    ]);

    $user = User::create([
        'name' => $validated['name'],
        'email' => $validated['email'],
        'password' => Hash::make($validated['password']),
    ]);

    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'data' => [
            'access_token' => $token,
            'user' => $user,
        ],
    ]);
}
```

---

## What Information I Need

To help you fix this, please provide:

1. **What error message appears?**
   - Screenshot or exact error text

2. **What's your API base URL?**
   - From `utils/api.ts`

3. **What backend are you using?**
   - Laravel, Node.js, Django, other?

4. **Does backend registration work in Postman?**
   - Try the curl command above

5. **Console logs from the app**
   - What do you see when clicking register?

---

## Quick Fixes to Try

### Fix 1: Restart Everything
```bash
# Kill everything
# Kill backend
# Kill Expo CLI (Ctrl+C)

# Then restart:
# 1. Start backend
# 2. npm start
# 3. Clear cache: npm start -- --clear
# 4. Try register again
```

### Fix 2: Check Network
```bash
# From your Android device/emulator, can you reach backend?
# On emulator terminal:
ping 192.168.0.170:8000
# or
adb shell ping 192.168.0.170
```

### Fix 3: Temporarily Disable Validation
In `app/auth/register.tsx`, comment out the terms requirement:

```typescript
// Temporarily for testing
// if (!agreedToTerms) {
//   newErrors.terms = 'You must agree to the terms';
// }
```

### Fix 4: Use Simple Test Data
Make sure you're using valid data:
- **Name**: At least 2 characters, no special chars
- **Email**: Valid email format (test@example.com)
- **Password**: At least 6 characters
- **Confirm**: Must match password exactly

---

## Detailed Debugging

If you want deep debugging, modify `services/authService.ts`:

```typescript
async register(data: RegisterRequest): Promise<{ token: string; user: User }> {
  try {
    console.log('📝 Registering:', data);  // ADD THIS
    console.log('API URL:', API_BASE_URL);  // ADD THIS
    const client = await getApiClient();
    const response = await client.post<AuthResponse>('/auth/register', data);
    console.log('Response:', response.data);  // ADD THIS
    // ...rest of code
  } catch (error) {
    console.log('Full error object:', JSON.stringify(error, null, 2));  // ADD THIS
    // ...rest of code
  }
}
```

This will show:
- Exact data being sent
- API base URL being used
- Full server response
- Complete error details

---

## Status Checklist

- [ ] Backend is running
- [ ] Backend has `/api/auth/register` endpoint
- [ ] API base URL is correct in `utils/api.ts`
- [ ] Can test registration in Postman successfully
- [ ] App can reach backend (ping works)
- [ ] Network connectivity is good
- [ ] Form validation passes
- [ ] No console errors

---

**Still stuck?**

Send me:
1. The exact error message
2. Your API base URL
3. Backend technology
4. Console logs

Then I can provide specific fixes! 🔧

