# StudentHub Mobile App - API Configuration Update

After deploying your Laravel backend to Render, follow these steps to update your React Native Expo mobile app.

## Step 1: Locate Your API Configuration File

Find where you have your Axios client configured. It's typically in:
- `mobile/src/api/client.ts` or similar
- `mobile/src/services/api.js`
- Or any centralized API configuration file

## Step 2: Update the API Base URL

Replace your local IP address with your Render API URL:

**Before (Local Development):**
```javascript
const API_URL = 'http://192.168.x.x:8000/api';
// or
const API_URL = 'http://10.0.2.2:8000/api'; // Android emulator
```

**After (Render Production):**
```javascript
const API_URL = 'https://your-service-name.onrender.com/api';
```

Replace `your-service-name` with your actual Render service name from the deployment.

## Step 3: Update Your Axios Instance

Your Axios client configuration should look something like this:

```javascript
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_URL = 'https://your-service-name.onrender.com/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
});

// Add request interceptor to include auth token
api.interceptors.request.use(async (config) => {
  try {
    const token = await SecureStore.getItemAsync('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    console.error('Error retrieving auth token:', error);
  }
  return config;
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      // Redirect to login
      SecureStore.deleteItemAsync('auth_token');
    }
    return Promise.reject(error);
  }
);

export default api;
```

## Step 4: Update Authentication Endpoints

If you have hardcoded auth endpoints, update them:

**Before:**
```javascript
const registerUrl = 'http://192.168.x.x:8000/api/auth/register';
const loginUrl = 'http://192.168.x.x:8000/api/auth/login';
```

**After:**
```javascript
// Use your api client instead
await api.post('/auth/register', userData);
await api.post('/auth/login', credentials);
```

## Step 5: Update Environment Variables (if applicable)

If you're using an `.env` file in your React Native app:

**.env.example:**
```
REACT_NATIVE_API_URL=https://your-service-name.onrender.com/api
```

Then use it in your code:
```javascript
const API_URL = process.env.REACT_NATIVE_API_URL || 'http://localhost:8000/api';
```

## Step 6: Handle HTTPS in Development (if needed)

If you get SSL certificate warnings in development, you can add this (Android only):

```javascript
// Not recommended for production
if (__DEV__) {
  const jscForcedGracefulShutdownCount = 0;
  require('react-native-reanimated');
  
  // Allow self-signed certificates in dev (not production!)
  // But Render uses valid certificates, so you don't need this
}
```

## Step 7: Rebuild and Deploy Your Mobile App

After updating the API URL:

1. **Local Testing:**
   ```bash
   cd mobile
   npx expo start
   ```

2. **Build APK:**
   ```bash
   npx expo build:android --release
   ```
   Or use Expo's cloud build feature.

3. **Install APK:**
   - Transfer the APK to your Android device
   - Install it
   - Test all API endpoints

## Step 8: Test All Endpoints

Test the following operations:

1. **Registration:**
   - Open the app
   - Register a new account
   - Verify the token is stored in SecureStore

2. **Login:**
   - Login with your credentials
   - Check that the authorization header includes the token

3. **API Calls:**
   - Create a task
   - Create a note
   - Fetch tasks
   - Update profile

4. **Network Issues:**
   - Turn off WiFi to test mobile data
   - Turn off internet and verify error handling

## Common Issues & Solutions

### Issue: "Network Error" or "Connection Refused"
- Verify the Render service is running (check dashboard)
- Ensure you're using `https://` not `http://`
- Check that the service name is correct

### Issue: "Certificate Error" (usually on Android)
- Render uses valid SSL certificates, so this shouldn't happen
- If it does, verify you're connecting to the correct URL
- Do NOT disable SSL verification in production

### Issue: "CORS Error" or "Unexpected token <html>"
- The backend might not be running
- Check Render deployment logs
- Verify all environment variables are set correctly
- Run migrations on Render

### Issue: "401 Unauthorized"
- Token might have expired
- Token wasn't stored properly in SecureStore
- Bearer token header might not be set correctly
- Try logging in again

### Issue: "502 Bad Gateway"
- Render service is restarting (normal on free tier)
- Wait a few seconds and retry
- Check Render logs for errors

## Example: Complete Login Flow

```javascript
import api from './api/client';
import * as SecureStore from 'expo-secure-store';

async function loginUser(email, password) {
  try {
    console.log('Logging in user:', email);
    
    // Call API
    const response = await api.post('/auth/login', {
      email,
      password,
    });

    // Extract token and user data
    const { access_token, user } = response.data.data;

    // Store token securely
    await SecureStore.setItemAsync('auth_token', access_token);

    // Set token for future requests
    api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;

    console.log('Login successful, user:', user);
    return user;
  } catch (error) {
    console.error('Login failed:', error.response?.data || error.message);
    throw error;
  }
}

export default { loginUser };
```

## Verification Checklist

- [ ] API base URL updated to Render URL
- [ ] Using `https://` protocol
- [ ] Auth token stored in Expo SecureStore
- [ ] Authorization header includes `Bearer {token}`
- [ ] Environment variables updated (if applicable)
- [ ] APK rebuilt and installed
- [ ] Registration endpoint works
- [ ] Login endpoint works
- [ ] All protected endpoints require auth token
- [ ] Token refresh/expiration handled
- [ ] Error messages display correctly

## Support

If you encounter issues:
1. Check the Render deployment logs
2. Verify all environment variables are set
3. Test API endpoints with cURL or Postman
4. Check mobile app logs in Expo CLI
5. Ensure database migrations ran successfully

For more help:
- [Render Documentation](https://docs.render.com)
- [Axios Documentation](https://axios-http.com)
- [Expo SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/)
- [React Native Network Guide](https://reactnative.dev/docs/network)
