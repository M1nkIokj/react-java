export interface User {
  username: string;
  email: string;
  role: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse extends User, AuthTokens {}

export interface Stock {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  category: string | null;
  location: string | null;
  supplierId: string | null;
  supplierName: string | null;
  price: number | null;
  unitCost: number | null;
  minStock: number;
  maxStock: number | null;
  lowStock: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StockRequest {
  name: string;
  sku: string;
  quantity: number;
  category?: string;
  location?: string;
  supplierId?: string;
  price?: number;
  unitCost?: number;
  minStock?: number;
  maxStock?: number;
}

export interface StockAdjustmentRequest {
  delta: number;
  reason: string;
}

export interface Category {
  id: string;
  name: string;
  createdAt: string;
}

export interface CategoryRequest {
  name: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactName: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  createdAt: string;
}

export interface SupplierRequest {
  name: string;
  contactName?: string;
  phone?: string;
  email?: string;
  address?: string;
}

export interface Zone {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
}

export interface ZoneRequest {
  name: string;
  description?: string;
}

export interface StockMovement {
  id: string;
  stockId: string;
  stockName: string;
  stockSku: string;
  movementType: 'IN' | 'OUT' | 'ADJUSTMENT';
  quantity: number;
  reason: string | null;
  reference: string | null;
  createdBy: string | null;
  createdAt: string;
}

export interface PurchaseOrderItem {
  id: string;
  stockId: string;
  stockName: string;
  stockSku: string;
  orderedQuantity: number;
  unitCost: number | null;
  receivedQuantity: number;
  totalCost: number | null;
}

export interface PurchaseOrderItemRequest {
  stockId: string;
  quantity: number;
  unitCost?: number;
}

export interface PurchaseOrder {
  id: string;
  supplierId: string | null;
  supplierName: string | null;
  status: 'DRAFT' | 'SENT' | 'RECEIVED' | 'CANCELLED';
  notes: string | null;
  items: PurchaseOrderItem[];
  totalCost: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseOrderRequest {
  supplierId?: string;
  notes?: string;
  items: PurchaseOrderItemRequest[];
}

export interface ReportSummary {
  totalSkus: number;
  totalInventoryValue: number;
  lowStockCount: number;
  movementsLast30Days: number;
}

export interface ApiError {
  message: string;
  status: number;
}
