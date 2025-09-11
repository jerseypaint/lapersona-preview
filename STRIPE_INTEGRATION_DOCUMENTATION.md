# Stripe Integration Documentation

## Overview
The application now has full Stripe payment integration using testing API keys in development mode. The integration automatically switches between testing and production keys based on the environment.

## Environment Variables

### Testing Keys (Development)
- `TESTING_STRIPE_SECRET_KEY` - Stripe secret key for testing ✅ Available
- `TESTING_VITE_STRIPE_PUBLIC_KEY` - Stripe publishable key for frontend testing ✅ Available

### Production Keys
- `STRIPE_SECRET_KEY` - Production Stripe secret key ✅ Available
- `VITE_STRIPE_PUBLIC_KEY` - Production Stripe publishable key ✅ Available

## Implementation Details

### Backend Service (`server/stripeService.ts`)
- Automatically uses testing keys in development mode
- Full TypeScript support with proper typing
- Handles customer creation, payment intents, subscriptions, and webhooks
- Implements error handling and logging

### API Endpoints

#### 1. Create Payment Intent
**Endpoint:** `POST /api/create-payment-intent`
**Purpose:** Creates a Stripe payment intent for one-time payments
**Request Body:**
```json
{
  "amount": 50,
  "currency": "usd",
  "metadata": {
    "orderId": "12345",
    "productName": "Product Name"
  }
}
```
**Response:**
```json
{
  "id": "pi_xxx",
  "clientSecret": "pi_xxx_secret_xxx",
  "amount": 5000,
  "currency": "usd",
  "status": "requires_payment_method",
  "metadata": {...}
}
```
**Status:** ✅ Tested and Working

#### 2. Create Subscription
**Endpoint:** `POST /api/create-subscription` (Requires Authentication)
**Purpose:** Creates a payment intent for subscription payments
**Request Body:**
```json
{
  "tier": "FashionSense Pro",
  "price": 19
}
```
**Response:**
```json
{
  "id": "pi_xxx",
  "clientSecret": "pi_xxx_secret_xxx",
  "status": "requires_payment_method",
  "tier": "FashionSense Pro",
  "price": 19,
  "userId": "user_id",
  "userEmail": "user@email.com",
  "customerId": "cus_xxx"
}
```

#### 3. Create Checkout Session
**Endpoint:** `POST /api/create-checkout-session` (Requires Authentication)
**Purpose:** Creates a Stripe Checkout session for subscription
**Request Body:**
```json
{
  "tier": "Style Expert",
  "price": 39
}
```
**Response:**
```json
{
  "sessionId": "cs_xxx",
  "url": "https://checkout.stripe.com/xxx"
}
```

#### 4. Get Subscription Status
**Endpoint:** `GET /api/subscription-status` (Requires Authentication)
**Purpose:** Retrieves current user's subscription status
**Response:**
```json
{
  "hasSubscription": true,
  "subscriptions": [
    {
      "id": "sub_xxx",
      "status": "active",
      "currentPeriodEnd": "2025-10-11T00:00:00.000Z",
      "cancelAtPeriodEnd": false,
      "items": [...]
    }
  ]
}
```

#### 5. Cancel Subscription
**Endpoint:** `POST /api/cancel-subscription` (Requires Authentication)
**Purpose:** Cancels an active subscription
**Request Body:**
```json
{
  "subscriptionId": "sub_xxx"
}
```
**Response:**
```json
{
  "success": true,
  "subscription": {
    "id": "sub_xxx",
    "status": "canceled",
    "canceledAt": "2025-09-11T00:00:00.000Z"
  }
}
```

#### 6. Stripe Webhook
**Endpoint:** `POST /api/stripe/webhook`
**Purpose:** Handles Stripe webhook events
**Headers Required:** `stripe-signature`
**Handled Events:**
- `payment_intent.succeeded`
- `payment_intent.payment_failed`
- `customer.subscription.created`
- `customer.subscription.deleted`

## Frontend Integration

### Subscription Checkout Page (`client/src/pages/subscription-checkout.tsx`)
- Uses `@stripe/react-stripe-js` and `@stripe/stripe-js`
- Accesses public key via `import.meta.env.VITE_STRIPE_PUBLIC_KEY`
- Supports three subscription tiers:
  - **FashionSense Pro** - $19/month
  - **Style Expert** - $39/month
  - **VIP Access** - $99/month

### Key Features
- Payment Element integration for secure card input
- Real-time validation and error handling
- Responsive design with loading states
- Automatic customer creation/retrieval

## Testing

### Test Payment Intent
```bash
curl -X POST http://localhost:5000/api/create-payment-intent \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 50,
    "currency": "usd",
    "metadata": {"test": "true"}
  }'
```

### Test Cards for Development
- **Success:** 4242 4242 4242 4242
- **Decline:** 4000 0000 0000 0002
- **Requires Authentication:** 4000 0025 0000 3155

## Security Considerations

1. **Key Management**
   - Testing keys used in development only
   - Production keys stored securely in environment variables
   - Keys never exposed to frontend except publishable key

2. **Authentication**
   - All subscription endpoints require user authentication
   - User email and ID automatically captured from session

3. **Webhook Security**
   - Signature validation for webhook endpoints
   - Prevents unauthorized webhook calls

## Migration from Mock to Real Integration
The previous mock implementation has been replaced with real Stripe integration:
- Mock payment intents → Real Stripe payment intents
- Mock subscriptions → Real Stripe subscription management
- Static responses → Dynamic Stripe API responses

## Future Enhancements
1. Add invoice management endpoints
2. Implement payment method management
3. Add subscription upgrade/downgrade functionality
4. Implement usage-based billing for premium features
5. Add detailed payment history endpoint

## Troubleshooting

### Common Issues and Solutions

1. **"Missing Stripe secret key" Error**
   - Ensure `TESTING_STRIPE_SECRET_KEY` is set in development
   - Verify environment variables are loaded correctly

2. **Frontend Not Loading Stripe**
   - Check `TESTING_VITE_STRIPE_PUBLIC_KEY` is set
   - Ensure the key starts with `pk_test_`

3. **Webhook Signature Verification Failed**
   - Set up `STRIPE_WEBHOOK_SECRET` from Stripe Dashboard
   - Ensure raw body is passed to webhook handler

## Support
For additional support or questions about the Stripe integration, refer to:
- [Stripe API Documentation](https://stripe.com/docs/api)
- [Stripe Testing Documentation](https://stripe.com/docs/testing)
- Application logs in `/tmp/logs/` for debugging