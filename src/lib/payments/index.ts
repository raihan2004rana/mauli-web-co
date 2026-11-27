import { PaymentProvider } from './types';
import { StripePaymentProvider } from './stripe-provider';

let stripeInstance: StripePaymentProvider | null = null;

export function getPaymentProvider(): PaymentProvider {
  if (!stripeInstance) {
    stripeInstance = new StripePaymentProvider();
  }
  return stripeInstance;
}

export * from './types';
