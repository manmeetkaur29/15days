# KD MAAN Challenge - Setup Guide

This guide will help you set up the registration system with Razorpay payment integration and Supabase database.

## Prerequisites

- Node.js 18+ and pnpm
- Razorpay account with API keys
- Supabase account

## 1. Environment Variables

Copy `.env.example` to `.env.local` and fill in the required values:

```bash
cp .env.example .env.local
```

### Razorpay Setup

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Navigate to Settings → API Keys
3. Copy your Key ID and Key Secret
4. Add them to `.env.local`:
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID`

### Supabase Setup

1. Go to [Supabase](https://supabase.com)
2. Create a new project or select an existing one
3. Get your credentials from Settings → API:
   - `NEXT_PUBLIC_SUPABASE_URL` - Your project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Anon public key
   - `SUPABASE_SERVICE_KEY` - Service role key (keep this secret!)

4. Add these to `.env.local`

## 2. Database Setup

1. In your Supabase project, go to SQL Editor
2. Create a new query
3. Copy and paste the contents of `lib/supabase/schema.sql`
4. Click "Run"

This will create the `registrations` table with:
- `id` - UUID primary key
- `name` - User's full name
- `email` - User's email (unique)
- `phone` - User's phone number
- `amount` - Amount paid (₹599)
- `payment_status` - pending/completed/failed
- `razorpay_order_id` - Razorpay order ID
- `razorpay_payment_id` - Razorpay payment ID
- `razorpay_signature` - Payment signature for verification
- `created_at` - Registration timestamp
- `updated_at` - Last update timestamp

## 3. Install Dependencies

```bash
pnpm install
```

## 4. Run Development Server

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## 5. Testing

### Test Registration Flow

1. Fill in the registration form with:
   - Full Name
   - Email
   - Gender
   - Age
   - Weight
   - Mobile Number

2. Click "Proceed to Payment"
3. You'll be redirected to Razorpay checkout
4. Use test card numbers from [Razorpay Test Cards](https://razorpay.com/docs/payments/payments/test-cards/)

### Test Card for Success
- Card Number: 4111 1111 1111 1111
- Expiry: Any future date (e.g., 12/25)
- CVV: Any 3 digits (e.g., 123)

## 6. Monitoring

### Check Registration Data

In Supabase:
1. Go to Table Editor
2. Select the `registrations` table
3. You'll see all successful registrations with their payment status

### Payment Success Pages

- Success: `/payment-success?payment_id=xxx&order_id=xxx`
- Failure: `/payment-failure?reason=xxx`

## 7. Production Deployment

1. Set all environment variables in your hosting platform (Vercel, etc.)
2. Update Supabase CORS settings to allow your domain
3. Switch Razorpay from test to live keys

## Support

For issues:
- Check Razorpay status at https://razorpay.com/status
- Check Supabase status at https://status.supabase.com
- Review console logs for error messages

## File Structure

```
├── app/
│   ├── api/razorpay/
│   │   ├── create-order/route.ts      # Creates Razorpay order & saves registration
│   │   └── verify-payment/route.ts    # Verifies payment & updates registration
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── sections/
│       └── registration.tsx           # Registration form
├── lib/
│   └── supabase/
│       ├── client.ts                  # Client-side Supabase client
│       ├── server.ts                  # Server-side Supabase client
│       └── schema.sql                 # Database schema
└── .env.local                          # Environment variables (gitignored)
```
