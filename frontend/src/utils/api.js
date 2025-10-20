// API utilities for KopiPay
// Handles communication with backend APIs

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

/**
 * Generic API request function
 */
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  };

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API request failed: ${endpoint}`, error);
    throw error;
  }
};

/**
 * Products API
 */
export const productsAPI = {
  /**
   * Get all products with optional filters
   */
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();

    if (filters.search) params.append('search', filters.search);
    if (filters.category) params.append('category', filters.category);
    if (filters.maxPrice) params.append('max_price', filters.maxPrice);
    if (filters.sort) params.append('sort', filters.sort);
    if (filters.page) params.append('page', filters.page);
    if (filters.limit) params.append('limit', filters.limit);

    const queryString = params.toString();
    const endpoint = `/products${queryString ? `?${queryString}` : ''}`;

    return apiRequest(endpoint);
  },

  /**
   * Get product by ID
   */
  getById: async (id) => {
    return apiRequest(`/products/${id}`);
  },

  /**
   * Create new product (admin only)
   */
  create: async (productData, token) => {
    return apiRequest('/products', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(productData),
    });
  },

  /**
   * Update product (admin only)
   */
  update: async (id, productData, token) => {
    return apiRequest(`/products/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(productData),
    });
  },

  /**
   * Delete product (admin only)
   */
  delete: async (id, token) => {
    return apiRequest(`/products/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  /**
   * Get product categories
   */
  getCategories: async () => {
    return apiRequest('/products/categories');
  },
};

/**
 * Transactions API
 */
export const transactionsAPI = {
  /**
   * Get user transactions
   */
  getUserTransactions: async (walletAddress, page = 1, limit = 10) => {
    const params = new URLSearchParams({
      wallet_address: walletAddress,
      page: page.toString(),
      limit: limit.toString(),
    });

    return apiRequest(`/transactions?${params}`);
  },

  /**
   * Create new transaction
   */
  create: async (transactionData) => {
    return apiRequest('/transactions', {
      method: 'POST',
      body: JSON.stringify(transactionData),
    });
  },

  /**
   * Get transaction by ID
   */
  getById: async (id) => {
    return apiRequest(`/transactions/${id}`);
  },

  /**
   * Update transaction status
   */
  updateStatus: async (id, status, token) => {
    return apiRequest(`/transactions/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
  },

  /**
   * Get transaction statistics
   */
  getStats: async (walletAddress) => {
    return apiRequest(`/transactions/stats?wallet_address=${walletAddress}`);
  },
};

/**
 * User/Auth API
 */
export const authAPI = {
  /**
   * Register new user
   */
  register: async (userData) => {
    return apiRequest('/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  /**
   * Login user
   */
  login: async (credentials) => {
    return apiRequest('/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  /**
   * Get current user profile
   */
  getProfile: async (token) => {
    return apiRequest('/user/profile', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  /**
   * Update user profile
   */
  updateProfile: async (userData, token) => {
    return apiRequest('/user/profile', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(userData),
    });
  },
};

/**
 * Analytics API
 */
export const analyticsAPI = {
  /**
   * Get dashboard statistics
   */
  getDashboardStats: async (token) => {
    return apiRequest('/analytics/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },

  /**
   * Get sales analytics
   */
  getSalesAnalytics: async (startDate, endDate, token) => {
    const params = new URLSearchParams();
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);

    return apiRequest(`/analytics/sales?${params}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  },
};

/**
 * Utility functions
 */

/**
 * Handle API errors consistently
 */
export const handleApiError = (error) => {
  if (error.message.includes('NetworkError') || error.message.includes('Failed to fetch')) {
    return 'Koneksi internet bermasalah. Silakan coba lagi.';
  }

  if (error.message.includes('401')) {
    return 'Sesi login telah berakhir. Silakan login kembali.';
  }

  if (error.message.includes('403')) {
    return 'Anda tidak memiliki akses untuk melakukan tindakan ini.';
  }

  if (error.message.includes('404')) {
    return 'Data yang dicari tidak ditemukan.';
  }

  if (error.message.includes('500')) {
    return 'Terjadi kesalahan pada server. Silakan coba lagi nanti.';
  }

  return error.message || 'Terjadi kesalahan yang tidak diketahui.';
};

/**
 * Retry API call with exponential backoff
 */
export const retryApiCall = async (apiCall, maxRetries = 3, delay = 1000) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await apiCall();
    } catch (error) {
      if (i === maxRetries - 1) throw error;

      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
    }
  }
};

/**
 * Cache API responses
 */
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const cachedApiRequest = async (endpoint, options = {}) => {
  const cacheKey = `${endpoint}-${JSON.stringify(options)}`;
  const cached = cache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  const data = await apiRequest(endpoint, options);
  cache.set(cacheKey, { data, timestamp: Date.now() });

  return data;
};

/**
 * Clear API cache
 */
export const clearApiCache = () => {
  cache.clear();
};

// Export default object
export default {
  productsAPI,
  transactionsAPI,
  authAPI,
  analyticsAPI,
  handleApiError,
  retryApiCall,
  cachedApiRequest,
  clearApiCache,
};
