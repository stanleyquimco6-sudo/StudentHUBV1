import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import * as SecureStore from 'expo-secure-store';
// For localhost testing: http://127.0.0.1:8000/api
// For physical device testing: http://192.168.0.170:8000/api
// For Android emulator (BlueStacks, Android Studio): http://10.0.2.2:8000/api  <-- USE THIS
export const API_BASE_URL = 'https://studenthubv1.onrender.com/api'; // <-- Change this to your backend URL

// Token storage key
const TOKEN_KEY = 'studenthub_auth_token';

// In-memory fallback for when SecureStore is unavailable
let inMemoryToken: string | null = null;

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

  apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 20000,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor - Add token to every request
  apiClient.interceptors.request.use((config) => {
    // Ensure Content-Type is set to application/json
    if (!config.headers['Content-Type']) {
      config.headers['Content-Type'] = 'application/json';
    }
    
    if (currentToken) {
      config.headers.Authorization = `Bearer ${currentToken}`;
    }
    return config;
  });

  // Response interceptor - Handle errors
  apiClient.interceptors.response.use(
    (response) => {
      return response;
    },
    (error: AxiosError) => {
      // Log only essential error info for debugging
      if (error.response) {
        console.error('API Error:', error.response.status, error.config?.url);
        
        // Handle 502/503 (Render waking up)
        if (error.response.status === 502 || error.response.status === 503) {
          console.warn('Server may be waking up (Render cold start)');
        }
      } else if (error.request) {
        console.error('Network Error:', error.message);
      } else {
        console.error('Error:', error.message);
      }
      return Promise.reject(error);
    }
  );

  // Set longer timeout for Render free tier
  apiClient.defaults.timeout = 30000;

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
 * Falls back to in-memory storage if SecureStore unavailable
 */
export async function saveToken(token: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    currentToken = token;
    console.log('💾 Token saved to SecureStore');
  } catch (error) {
    console.warn('⚠️ SecureStore unavailable, using in-memory storage:', error);
    inMemoryToken = token;
    currentToken = token;
    console.log('💾 Token saved to in-memory storage (fallback)');
  }
}

/**
 * Retrieve authentication token from SecureStore
 * Falls back to in-memory storage
 */
export async function getToken(): Promise<string | null> {
  try {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    if (token) {
      currentToken = token;
      return token;
    }
  } catch (error) {
    console.warn('⚠️ Error reading from SecureStore:', error);
  }
  
  // Try in-memory fallback
  if (inMemoryToken) {
    currentToken = inMemoryToken;
    return inMemoryToken;
  }
  
  return null;
}

/**
 * Clear authentication token from SecureStore
 * Also clears in-memory storage
 */
export async function clearToken(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch (error) {
    console.warn('⚠️ Error clearing SecureStore:', error);
  }
  // Also clear from memory
  inMemoryToken = null;
  currentToken = null;
  // Reset API client to force re-initialization
  apiClient = null;
}

/**
 * Check if token exists and is valid
 */
export async function hasValidToken(): Promise<boolean> {
  try {
    const token = await getToken();
    if (token) {
      currentToken = token;
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error checking token:', error);
    return false;
  }
}
