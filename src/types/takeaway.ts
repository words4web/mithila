import type { MenuItem } from './menu';

export type PaymentMethod = 'paypal' | 'counter';
export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED';
export type OrderType = 'pickup' | 'delivery';
export type OrderStatus =
  | 'RECEIVED'
  | 'PREPARING'
  | 'OUT_FOR_DELIVERY'
  | 'COMPLETED';

export interface CartItem {
  id: string;
  name: string;
  priceYen: number;
  priceFormatted: string;
  src: string;
  quantity: number;
}

export interface TakeawayOrderItemInput {
  id: string;
  quantity: number;
}

export interface TakeawayOrderData {
  name: string;
  phone: string;
  email: string;
  pickupTime: string;
  orderType: OrderType;
  deliveryAddress?: string;
  items: TakeawayOrderItemInput[];
  paymentMethod: PaymentMethod;
  specialInstructions?: string;
}

export interface TakeawayOrderRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  pickup_time: string;
  order_type: OrderType;
  delivery_address?: string | null;
  order_status: OrderStatus;
  items: CartItem[];
  total_jpy: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  paypal_order_id?: string | null;
  special_instructions?: string | null;
  created_at: string;
}

export interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalJpy: number;
  addItem: (item: MenuItem) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}
