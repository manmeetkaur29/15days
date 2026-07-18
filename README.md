# KD MAAN - 15 Days Weight Loss Challenge 2.0

A modern registration platform for the KD MAAN weight loss challenge with integrated Razorpay payments and Supabase database.

## Features

✨ **Key Features:**
- User registration with personal information
- Secure Razorpay payment integration
- Supabase database for storing registrations
- Payment verification with signature validation
- Success/failure tracking
- Responsive design for mobile and desktop

## Tech Stack

- **Frontend:** Next.js 16, React, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** Supabase PostgreSQL
- **Payments:** Razorpay
- **Deployment:** Vercel

## Quick Start

### 1. Clone and Install

```bash
git clone <your-repo>
cd kd-maan-challenge
pnpm install
```

### 2. Setup Environment Variables

```bash
cp .env.example .env.local
```

Add your Razorpay and Supabase credentials to `.env.local`

### 3. Setup Database

See [SETUP.md](./SETUP.md) for detailed instructions on creating the database schema.

### 4. Run Development Server

```bash
pnpm dev
```

Visit `http://localhost:3000` to see the app.

## Registration Flow

1. **User fills registration form** with personal details and email
2. **Frontend sends request** to `/api/razorpay/create-order`
3. **Backend:**
   - Creates a Razorpay order for ₹599
   - Saves registration to Supabase with `payment_status: 'pending'`
   - Returns order ID and amount to frontend
4. **Razorpay checkout opens** with prefilled user details
5. **User completes payment**
6. **Frontend sends verification request** to `/api/razorpay/verify-payment`
7. **Backend:**
   - Verifies payment signature
   - Updates registration with payment details
   - Sets `payment_status: 'completed'`
8. **User redirected** to success page

## API Endpoints

### POST `/api/razorpay/create-order`

Creates a Razorpay order and saves registration.

**Request:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "mobile": "9876543210"
}
```

**Response:**
```json
{
  "orderId": "order_xxxxx",
  "amount": 59900,
  "currency": "INR",
  "keyId": "razorpay_key_id"
}
```

### POST `/api/razorpay/verify-payment`

Verifies payment signature and updates registration.

**Request:**
```json
{
  "paymentId": "pay_xxxxx",
  "orderId": "order_xxxxx",
  "signature": "xxxxx"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment verified successfully",
  "paymentId": "pay_xxxxx",
  "orderId": "order_xxxxx",
  "signature": "xxxxx"
}
```

## Database Schema

The `registrations` table stores:
- User information (name, email, phone)
- Payment details (order ID, payment ID, signature)
- Payment status (pending, completed, failed)
- Timestamps

See [SETUP.md](./SETUP.md) for full schema details.

## Payment Testing

Use Razorpay test cards:
- **Success:** 4111 1111 1111 1111
- **Expiry:** Any future date
- **CVV:** Any 3 digits

## Project Structure

```
.
├── app/
│   ├── api/
│   │   └── razorpay/
│   │       ├── create-order/route.ts
│   │       └── verify-payment/route.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── sections/
│   │   └── registration.tsx
│   └── ui/
│       └── button.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── schema.sql
│   └── utils.ts
├── public/
├── .env.example
├── SETUP.md
├── package.json
├── tsconfig.json
└── tailwind.config.js
```

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Set Environment Variables in Vercel

- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `NEXT_PUBLIC_RAZORPAY_KEY_ID`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_KEY`

## Support & Documentation

- [Razorpay Docs](https://razorpay.com/docs/)
- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)

## License

MIT

## Contact

For questions or support, contact the KD MAAN team.
