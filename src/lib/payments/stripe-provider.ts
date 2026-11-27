import Stripe from 'stripe';
import {
  PaymentProvider,
  CheckoutSessionParams,
  CheckoutSessionResult,
  WebhookVerificationResult,
  RefundResult,
} from './types';

export class StripePaymentProvider implements PaymentProvider {
  public name = 'stripe';
  private stripeClient: Stripe | null = null;
  private webhookSecret: string | null = null;

  constructor() {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    this.webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || null;

    if (secretKey) {
      this.stripeClient = new Stripe(secretKey, {
        apiVersion: '2024-06-20' as any,
        typescript: true,
      });
    }
  }

  public isConfigured(): boolean {
    return Boolean(this.stripeClient && process.env.STRIPE_SECRET_KEY);
  }

  public async createCheckoutSession(
    params: CheckoutSessionParams
  ): Promise<CheckoutSessionResult> {
    if (!this.stripeClient) {
      throw new Error(
        'Stripe payment gateway is not configured. Please provide STRIPE_SECRET_KEY in environment variables.'
      );
    }

    const session = await this.stripeClient.checkout.sessions.create({
      mode: 'payment',
      customer_email: params.customerEmail,
      client_reference_id: params.orderId,
      metadata: {
        orderId: params.orderId,
        orderNumber: params.orderNumber,
        serviceName: params.serviceName,
        packageName: params.packageName,
        customerName: params.customerName,
        ...(params.metadata || {}),
      },
      line_items: [
        {
          price_data: {
            currency: params.currency.toLowerCase(),
            product_data: {
              name: `${params.serviceName} (${params.packageName})`,
              description: `Mauli Web Co. Order #${params.orderNumber}`,
            },
            unit_amount: Math.round(params.amount * 100), // Stripe expects cents
          },
          quantity: 1,
        },
      ],
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
    });

    if (!session.url) {
      throw new Error('Failed to create Stripe Checkout URL');
    }

    return {
      sessionId: session.id,
      checkoutUrl: session.url,
      provider: 'stripe',
    };
  }

  public async verifyWebhook(
    payload: string | Buffer,
    signature: string
  ): Promise<WebhookVerificationResult> {
    if (!this.stripeClient || !this.webhookSecret) {
      return {
        isValid: false,
        eventType: 'unknown',
        error: 'Stripe webhook verification secret is not configured',
      };
    }

    try {
      const event = this.stripeClient.webhooks.constructEvent(
        payload,
        signature,
        this.webhookSecret
      );

      let status: 'succeeded' | 'failed' | 'refunded' = 'succeeded';
      let orderId: string | undefined;
      let orderNumber: string | undefined;
      let transactionId: string | undefined;
      let amountPaid: number | undefined;
      let currency: string | undefined;

      switch (event.type) {
        case 'checkout.session.completed': {
          const session = event.data.object as Stripe.Checkout.Session;
          orderId = session.metadata?.orderId || session.client_reference_id || undefined;
          orderNumber = session.metadata?.orderNumber;
          transactionId = (session.payment_intent as string) || session.id;
          amountPaid = session.amount_total ? session.amount_total / 100 : undefined;
          currency = session.currency?.toUpperCase();
          status = 'succeeded';
          break;
        }
        case 'payment_intent.payment_failed': {
          const pi = event.data.object as Stripe.PaymentIntent;
          orderId = pi.metadata?.orderId;
          orderNumber = pi.metadata?.orderNumber;
          transactionId = pi.id;
          status = 'failed';
          break;
        }
        case 'charge.refunded': {
          const charge = event.data.object as Stripe.Charge;
          orderId = charge.metadata?.orderId;
          transactionId = charge.id;
          status = 'refunded';
          break;
        }
      }

      return {
        isValid: true,
        eventType: event.type,
        orderId,
        orderNumber,
        transactionId,
        amountPaid,
        currency,
        status,
        rawEvent: event,
      };
    } catch (err: any) {
      return {
        isValid: false,
        eventType: 'verification_failed',
        error: err.message || 'Signature verification failed',
      };
    }
  }

  public async processRefund(
    transactionId: string,
    amount?: number
  ): Promise<RefundResult> {
    if (!this.stripeClient) {
      return { success: false, error: 'Stripe is not configured' };
    }

    try {
      const refundParams: Stripe.RefundCreateParams = {
        payment_intent: transactionId,
      };
      if (amount) {
        refundParams.amount = Math.round(amount * 100);
      }
      const refund = await this.stripeClient.refunds.create(refundParams);
      return { success: true, refundId: refund.id };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }
}
