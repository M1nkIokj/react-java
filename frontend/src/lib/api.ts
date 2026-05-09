import axios from 'axios';
import { tokenStorage } from './auth';
import type {
  StockRequest,
  StockAdjustmentRequest,
  CategoryRequest,
  SupplierRequest,
  ZoneRequest,
  PurchaseOrderRequest,
} from '@/types';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = tokenStorage.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let isRefreshing = false;
let failedQueue: Array<{ resolve: (v: string) => void; reject: (e: unknown) => void }> = [];

function processQueue(error: unknown, token: string | null) {
  failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token!)));
  failedQueue = [];
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url?.includes('/auth/')) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = tokenStorage.getRefreshToken();
      if (!refreshToken) {
        tokenStorage.clearTokens();
        globalThis.location.href = '/';
        throw error;
      }

      try {
        const { data } = await axios.post('/api/auth/refresh', { refreshToken });
        tokenStorage.setTokens(data.accessToken, data.refreshToken);
        tokenStorage.setUser({ username: data.username, email: data.email, role: data.role });
        processQueue(null, data.accessToken);
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        tokenStorage.clearTokens();
        globalThis.location.href = '/';
        throw refreshError;
      } finally {
        isRefreshing = false;
      }
    }

    throw error;
  }
);

export default api;

export const authApi = {
  login: (username: string, password: string) =>
    api.post('/auth/login', { username, password }),
  register: (username: string, email: string, password: string) =>
    api.post('/auth/register', { username, email, password }),
  logout: () => api.post('/auth/logout'),
};

export const stockApi = {
  getAll: (search?: string) =>
    api.get('/stocks', { params: search ? { search } : undefined }),
  getById: (id: string) => api.get(`/stocks/${id}`),
  getLowStock: () => api.get('/stocks/low-stock'),
  create: (data: StockRequest) => api.post('/stocks', data),
  update: (id: string, data: StockRequest) => api.put(`/stocks/${id}`, data),
  delete: (id: string) => api.delete(`/stocks/${id}`),
  adjust: (id: string, data: StockAdjustmentRequest) => api.post(`/stocks/${id}/adjust`, data),
};

export const categoryApi = {
  getAll: () => api.get('/categories'),
  getById: (id: string) => api.get(`/categories/${id}`),
  create: (data: CategoryRequest) => api.post('/categories', data),
  update: (id: string, data: CategoryRequest) => api.put(`/categories/${id}`, data),
  delete: (id: string) => api.delete(`/categories/${id}`),
};

export const supplierApi = {
  getAll: () => api.get('/suppliers'),
  getById: (id: string) => api.get(`/suppliers/${id}`),
  create: (data: SupplierRequest) => api.post('/suppliers', data),
  update: (id: string, data: SupplierRequest) => api.put(`/suppliers/${id}`, data),
  delete: (id: string) => api.delete(`/suppliers/${id}`),
};

export const zoneApi = {
  getAll: () => api.get('/zones'),
  getById: (id: string) => api.get(`/zones/${id}`),
  create: (data: ZoneRequest) => api.post('/zones', data),
  update: (id: string, data: ZoneRequest) => api.put(`/zones/${id}`, data),
  delete: (id: string) => api.delete(`/zones/${id}`),
};

export const movementApi = {
  getByStock: (stockId: string) => api.get(`/stocks/${stockId}/movements`),
};

export const purchaseOrderApi = {
  getAll: () => api.get('/purchase-orders'),
  getById: (id: string) => api.get(`/purchase-orders/${id}`),
  create: (data: PurchaseOrderRequest) => api.post('/purchase-orders', data),
  update: (id: string, data: PurchaseOrderRequest) => api.put(`/purchase-orders/${id}`, data),
  send: (id: string) => api.post(`/purchase-orders/${id}/send`),
  receive: (id: string) => api.post(`/purchase-orders/${id}/receive`),
  cancel: (id: string) => api.post(`/purchase-orders/${id}/cancel`),
  delete: (id: string) => api.delete(`/purchase-orders/${id}`),
};

export const reportApi = {
  getSummary: () => api.get('/reports/summary'),
};
