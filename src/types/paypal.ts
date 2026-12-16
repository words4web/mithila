export interface PayPalCreateOrderResponse {
  orderId: string;
  totalJpy: number;
}

export interface PayPalCaptureResponse {
  success: boolean;
  orderId: string;
  status: string;
}
