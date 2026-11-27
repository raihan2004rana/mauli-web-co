export interface CheckoutSessionParams {
  orderId: string;
  orderNumber: string;
  customerEmail: string;
  customerName: string;
  serviceName: string;
  packageName: string;
  amount: number; // in USD dollars
  currency: 'USD';
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}

export interface CheckoutSessionResult {
  sessionId: string;
  checkoutUrl: string;
  provider: 'stripe' | 'manual';
}

export interface WebhookVerificationResult {
  isValid: boolean;
  eventType: string;
  orderId?: string;
  orderNumber?: string;
  transactionId?: string;
  amountPaid?: number;
  currency?: string;
  status?: 'succeeded' | 'failed' | 'refunded';
  rawEvent?: any;
  error?: string;
}

export interface RefundResult {
  success: boolean;
  refundId?: string;
  error?: string;
}

export interface PaymentProvider {
  name: string;
  isConfigured(): boolean;
  createCheckoutSession(params: CheckoutSessionParams): Promise<CheckoutSessionResult>;
  verifyWebhook(payload: string | Buffer, signature: string): Promise<WebhookVerificationResult>;
  processRefund?(transactionId: string, amount?: number): Promise<RefundResult>;
}
