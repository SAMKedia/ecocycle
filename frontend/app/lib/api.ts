/**
 * API Client for EcoCycle Backend
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Token management
export const TokenManager = {
  getToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth_token');
  },

  setToken: (token: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('auth_token', token);
  },

  removeToken: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('auth_token');
  },

  getHeaders: (): HeadersInit => {
    const token = TokenManager.getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    return headers;
  },
};

// API Error handling
export class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: any
  ) {
    super(message);
    this.name = 'APIError';
  }
}

// Generic API request handler
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    ...options,
    headers: {
      ...TokenManager.getHeaders(),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    // Handle non-JSON responses
    const contentType = response.headers.get('content-type');
    const isJson = contentType?.includes('application/json');
    
    if (!response.ok) {
      const errorData = isJson ? await response.json() : { detail: response.statusText };
      throw new APIError(
        errorData.detail || errorData.message || 'Request failed',
        response.status,
        errorData
      );
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return {} as T;
    }

    return isJson ? await response.json() : ({} as T);
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new APIError('Network error', 0, error);
  }
}

// Authentication API
export const AuthAPI = {
  login: async (email: string, password: string) => {
    const formData = new URLSearchParams();
    formData.append('username', email); // FastAPI OAuth2 uses 'username'
    formData.append('password', password);

    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new APIError(error.detail || 'Login failed', response.status);
    }

    const data = await response.json();
    TokenManager.setToken(data.access_token);
    return data;
  },

  register: async (userData: {
    email: string;
    password: string;
    full_name?: string;
    phone?: string;
    role?: string;
  }) => {
    return apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  getCurrentUser: async () => {
    return apiRequest('/api/auth/me', {
      method: 'GET',
    });
  },

  logout: async () => {
    TokenManager.removeToken();
    return apiRequest('/api/auth/logout', {
      method: 'POST',
    });
  },
};

// Pickup API
export const PickupAPI = {
  getMyPickups: async (status?: string) => {
    const params = status ? `?status_filter=${status}` : '';
    return apiRequest(`/api/pickups/my-pickups${params}`, {
      method: 'GET',
    });
  },

  getPickup: async (id: number) => {
    return apiRequest(`/api/pickups/${id}`, {
      method: 'GET',
    });
  },

  createPickup: async (pickupData: any) => {
    return apiRequest('/api/pickups', {
      method: 'POST',
      body: JSON.stringify(pickupData),
    });
  },

  updatePickup: async (id: number, updateData: any) => {
    return apiRequest(`/api/pickups/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
  },

  cancelPickup: async (id: number) => {
    return apiRequest(`/api/pickups/${id}`, {
      method: 'DELETE',
    });
  },
};

// Rewards API
export const RewardsAPI = {
  getVouchers: async () => {
    return apiRequest('/api/rewards/vouchers', {
      method: 'GET',
    });
  },

  getVoucher: async (id: number) => {
    return apiRequest(`/api/rewards/vouchers/${id}`, {
      method: 'GET',
    });
  },

  redeemVoucher: async (voucherId: number) => {
    return apiRequest(`/api/rewards/vouchers/${voucherId}/redeem`, {
      method: 'POST',
    });
  },

  getMyVouchers: async () => {
    return apiRequest('/api/rewards/my-vouchers', {
      method: 'GET',
    });
  },

  getTransactions: async () => {
    return apiRequest('/api/rewards/transactions', {
      method: 'GET',
    });
  },

  getPointsSummary: async () => {
    return apiRequest('/api/rewards/points-summary', {
      method: 'GET',
    });
  },

  getMyPoints: async () => {
    return apiRequest('/api/rewards/my-points', {
      method: 'GET',
    });
  },
};

// Admin API
export const AdminAPI = {
  getDashboardStats: async () => {
    return apiRequest('/api/admin/dashboard-stats', {
      method: 'GET',
    });
  },

  getUsers: async () => {
    return apiRequest('/api/admin/users', {
      method: 'GET',
    });
  },

  getPickupAnalytics: async () => {
    return apiRequest('/api/admin/pickup-analytics', {
      method: 'GET',
    });
  },

  getEWasteTrends: async () => {
    return apiRequest('/api/admin/ewaste-trends', {
      method: 'GET',
    });
  },
};

export default {
  Auth: AuthAPI,
  Pickup: PickupAPI,
  Rewards: RewardsAPI,
  Admin: AdminAPI,
};

