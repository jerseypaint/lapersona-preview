import Stripe from 'stripe';

// Determine which Stripe keys to use based on environment
const isDevelopment = process.env.NODE_ENV !== 'production';
const stripeSecretKey = isDevelopment 
  ? process.env.TESTING_STRIPE_SECRET_KEY 
  : process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  console.error('❌ Stripe secret key not found. Please set TESTING_STRIPE_SECRET_KEY for development or STRIPE_SECRET_KEY for production.');
  throw new Error('Missing Stripe secret key');
}

// Initialize Stripe with the appropriate key
const stripe = new Stripe(stripeSecretKey, {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
});

console.log(`✅ Stripe initialized with ${isDevelopment ? 'TESTING' : 'PRODUCTION'} keys`);

export class StripeService {
  private static instance: StripeService;
  
  static getInstance(): StripeService {
    if (!StripeService.instance) {
      StripeService.instance = new StripeService();
    }
    return StripeService.instance;
  }

  // Create a subscription with payment intent
  async createSubscription(
    tier: string,
    price: number,
    userEmail: string,
    userId: string,
    metadata?: Record<string, string>
  ) {
    try {
      // Create or retrieve a customer
      const customer = await this.findOrCreateCustomer(userEmail, userId);

      // Create a payment intent for the subscription
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(price * 100), // Convert to cents
        currency: 'usd',
        customer: customer.id,
        metadata: {
          tier,
          userId,
          ...metadata
        },
        automatic_payment_methods: {
          enabled: true,
        },
      });

      return {
        id: paymentIntent.id,
        clientSecret: paymentIntent.client_secret,
        status: paymentIntent.status,
        tier,
        price,
        userId,
        userEmail,
        customerId: customer.id
      };
    } catch (error) {
      console.error('Stripe subscription creation error:', error);
      throw error;
    }
  }

  // Create a payment intent
  async createPaymentIntent(
    amount: number,
    currency: string = 'usd',
    metadata?: Record<string, string>
  ) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency,
        metadata,
        automatic_payment_methods: {
          enabled: true,
        },
      });

      return {
        id: paymentIntent.id,
        clientSecret: paymentIntent.client_secret,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        status: paymentIntent.status,
        metadata: paymentIntent.metadata
      };
    } catch (error) {
      console.error('Stripe payment intent creation error:', error);
      throw error;
    }
  }

  // Find or create a customer
  private async findOrCreateCustomer(email: string, userId: string) {
    try {
      // First, try to find existing customer by email
      const existingCustomers = await stripe.customers.list({
        email,
        limit: 1
      });

      if (existingCustomers.data.length > 0) {
        return existingCustomers.data[0];
      }

      // Create new customer if not found
      const customer = await stripe.customers.create({
        email,
        metadata: {
          userId
        }
      });

      return customer;
    } catch (error) {
      console.error('Stripe customer creation error:', error);
      throw error;
    }
  }

  // Create a checkout session for subscription
  async createCheckoutSession(
    tier: string,
    price: number,
    successUrl: string,
    cancelUrl: string,
    userEmail: string,
    userId: string
  ) {
    try {
      const customer = await this.findOrCreateCustomer(userEmail, userId);

      const session = await stripe.checkout.sessions.create({
        customer: customer.id,
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: tier,
                description: `FashionSense ${tier} Subscription`,
              },
              unit_amount: Math.round(price * 100),
              recurring: {
                interval: 'month',
              },
            },
            quantity: 1,
          },
        ],
        mode: 'subscription',
        success_url: successUrl,
        cancel_url: cancelUrl,
        metadata: {
          tier,
          userId
        }
      });

      return session;
    } catch (error) {
      console.error('Stripe checkout session creation error:', error);
      throw error;
    }
  }

  // Retrieve a payment intent
  async retrievePaymentIntent(paymentIntentId: string) {
    try {
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      return paymentIntent;
    } catch (error) {
      console.error('Stripe payment intent retrieval error:', error);
      throw error;
    }
  }

  // Cancel a payment intent
  async cancelPaymentIntent(paymentIntentId: string) {
    try {
      const paymentIntent = await stripe.paymentIntents.cancel(paymentIntentId);
      return paymentIntent;
    } catch (error) {
      console.error('Stripe payment intent cancellation error:', error);
      throw error;
    }
  }

  // List all subscriptions for a customer
  async listCustomerSubscriptions(customerId: string) {
    try {
      const subscriptions = await stripe.subscriptions.list({
        customer: customerId,
        status: 'all',
      });
      return subscriptions.data;
    } catch (error) {
      console.error('Stripe subscription listing error:', error);
      throw error;
    }
  }

  // Cancel a subscription
  async cancelSubscription(subscriptionId: string) {
    try {
      const subscription = await stripe.subscriptions.cancel(subscriptionId);
      return subscription;
    } catch (error) {
      console.error('Stripe subscription cancellation error:', error);
      throw error;
    }
  }

  // Handle webhook events
  async handleWebhook(payload: Buffer, signature: string, webhookSecret: string) {
    try {
      const event = stripe.webhooks.constructEvent(
        payload,
        signature,
        webhookSecret
      );

      // Handle different event types
      switch (event.type) {
        case 'payment_intent.succeeded':
          const paymentIntent = event.data.object as Stripe.PaymentIntent;
          console.log(`✅ Payment succeeded: ${paymentIntent.id}`);
          // Handle successful payment
          break;

        case 'payment_intent.payment_failed':
          const failedPayment = event.data.object as Stripe.PaymentIntent;
          console.log(`❌ Payment failed: ${failedPayment.id}`);
          // Handle failed payment
          break;

        case 'customer.subscription.created':
          const subscription = event.data.object as Stripe.Subscription;
          console.log(`✅ Subscription created: ${subscription.id}`);
          // Handle new subscription
          break;

        case 'customer.subscription.deleted':
          const canceledSubscription = event.data.object as Stripe.Subscription;
          console.log(`❌ Subscription canceled: ${canceledSubscription.id}`);
          // Handle subscription cancellation
          break;

        default:
          console.log(`Unhandled event type: ${event.type}`);
      }

      return { received: true };
    } catch (error) {
      console.error('Stripe webhook error:', error);
      throw error;
    }
  }

  // Get Stripe instance (for advanced operations)
  getStripeInstance() {
    return stripe;
  }
}

export const stripeService = StripeService.getInstance();