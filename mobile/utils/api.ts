import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import * as SecureStore from 'expo-secure-store';
// For localhost testing: http://127.0.0.1:8000/api
// For physical device testing: http://192.168.0.170:8000/api
// For Android emulator (BlueStacks, Android Studio): http://10.0.2.2:8000/api  <-- USE THIS
export const API_BASE_URL = 'https://studenthubv1.onrender.com/api'; // <-- Change this to your backend URL

// Token storage key
const TOKEN_KEY = 'studenthub_auth_token';

// ============================================================================
// API Instance with Interceptors
// ============================================================================
let apiClient: AxiosInstance | null = null;
let currentToken: string | null = null;

/**
 * Initialize API client with token from SecureStore
 * Called once at app startup and after login
 */
export async function initializeApiClient(): Promise<AxiosInstance> {
  if (apiClient) {
    return apiClient;
  }

  console.log('🔌 Initializing API client with URL:', API_BASE_URL);

  apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 20000,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor - Add token to every request and ensure JSON serialization
  apiClient.interceptors.request.use((config) => {
    console.log('📤 REQUEST INTERCEPTOR:');
    console.log('   Full URL:', `${config.baseURL}${config.url}`);
    console.log('   Method:', config.method?.toUpperCase());
    console.log('   Headers BEFORE:', JSON.stringify(config.headers, null, 2));
    console.log('   Data BEFORE serialization:', JSON.stringify(config.data, null, 2));
    
    // Ensure Content-Type is set to application/json
    if (!config.headers['Content-Type']) {
      config.headers['Content-Type'] = 'application/json';
    }
    
    // Force JSON serialization of data if it's an object
    if (config.data && typeof config.data === 'object') {
      config.data = JSON.stringify(config.data);
      console.log('   Data AFTER serialization:', config.data);
    }
    
    console.log('   Headers AFTER:', JSON.stringify(config.headers, null, 2));
    
    if (currentToken) {
      config.headers.Authorization = `Bearer ${currentToken}`;
      console.log('🔑 Token added to request:', config.url, 'Token:', currentToken.substring(0, 20) + '...');
    } else {
      console.warn('⚠️ No token available for request:', config.url);
    }
    return config;
  });

  // Response interceptor - Handle errors with detailed logging
  apiClient.interceptors.response.use(
    (response) => {
      console.log('✅ API Success:', response.config.url, response.status, response.statusText);
      return response;
    },
    (error: AxiosError) => {
      // Log comprehensive error details for debugging
      console.error('❌ API Error Interceptor Triggered');
      console.error('   URL:', error.config?.url);
      console.error('   Method:', error.config?.method?.toUpperCase());
      console.error('   Base URL:', error.config?.baseURL);
      
      if (error.response) {
        // Server responded with error status code
        console.error('   Status Code:', error.response.status);
        console.error('   Status Text:', error.response.statusText);
        console.error('   Response Headers:', error.response.headers);
        console.error('   Response Data:', JSON.stringify(error.response.data, null, 2));
      } else if (error.request) {
        // Request was made but no response received
        console.error('   Error Type: NO RESPONSE FROM SERVER');
        console.error('   Request object exists:', !!error.request);
        console.error('   Network/Connection Error');
      } else {
        // Error occurred during request setup
        console.error('   Error Type: REQUEST SETUP ERROR');
        console.error('   Error Message:', error.message);
      }
      
      console.error('   Timeout Setting:', error.config?.timeout, 'ms');
      console.error('   Error Code:', error.code);
      
      return Promise.reject(error);
    }
  );

  return apiClient;
}

/**
 * Get the API client instance
 */
export async function getApiClient(): Promise<AxiosInstance> {
  if (!apiClient) {
    return await initializeApiClient();
  }
  return apiClient;
}

/**
 * Save authentication token to SecureStore
 */
export async function saveToken(token: string): Promise<void> {
  try {
    console.log('💾 Saving token to SecureStore...');
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    // Also store in memory for interceptor use
    currentToken = token;
    console.log('✅ Token saved successfully. First 20 chars:', token.substring(0, 20) + '...');
  } catch (error) {
    console.error('❌ Error saving token:', error);
    throw error;
  }
}

/**
 * Retrieve authentication token from SecureStore
 */
export async function getToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(TOKEN_KEY);
  } catch (error) {
    console.error('Error retrieving token:', error);
    return null;
  }
}

/**
 * Clear authentication token from SecureStore
 */
export async function clearToken(): Promise<void> {
  try {
    console.log('🗑️ Attempting to clear token from SecureStore...');
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    // Also clear from memory
    currentToken = null;
    console.log('✅ Token cleared successfully');
    // Reset API client to force re-initialization
    apiClient = null;
  } catch (error) {
    console.error('❌ Error clearing token:', error);
    throw error;
  }
}

/**
 * Check if token exists and is valid
 */
export async function hasValidToken(): Promise<boolean> {
  try {
    const token = await getToken();
    if (token) {
      currentToken = token;
      console.log('🔄 Token restored from SecureStore');
    }
    return !!token;
  } catch (error) {
    console.error('Error checking token:', error);
    return false;
  }
}
