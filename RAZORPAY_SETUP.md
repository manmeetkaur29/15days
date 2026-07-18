# Razorpay Integration Setup Guide

## Overview
Your landing page now has complete Razorpay payment integration. The registration form will redirect users to Razorpay checkout when they click "Proceed to Payment."

## What's Been Implemented

### 1. **API Endpoints**
- `/api/razorpay/create-order` - Creates Razorpay orders on the server
- `/api/razorpay/verify-payment` - Verifies payment signatures using HMAC

### 2. **Payment Pages**
- `/payment-success` - Displays success confirmation and redirects to WhatsApp community
- `/payment-failure` - Shows error message and allows retry

### 3. **Environment Variables**
Create a `.env.local` file in the project root (already created, needs your values):

```
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id_here
RAZORPAY_KEY_ID=your_razorpay_key_id_here
RAZORPAY_KEY_SECRET=your_razorpay_key_secret_here
NEXT_PUBLIC_WHATSAPP_COMMUNITY_LINK=https://chat.whatsapp.com/your_link_here
```

## How to Get Razorpay Credentials

1. Go to https://dashboard.razorpay.com
2. Sign up or log in with your account
3. Go to Settings → API Keys
4. You'll see two keys:
   - **Key ID** - This is your public key (RAZORPAY_KEY_ID)
   - **Key Secret** - This is your secret key (RAZORPAY_KEY_SECRET)
5. Copy both values and add them to `.env.local`

## Payment Flow

```
User fills registration form
         ↓
    Clicks "Proceed to Payment"
         ↓
   Form validation on client
         ↓
   Call /api/razorpay/create-order
         ↓
   Server creates Razorpay order (secure, secret key on server)
         ↓
   Razorpay Checkout opens in modal
         ↓
   User completes payment
         ↓
   Razorpay returns payment details
         ↓
   Call /api/razorpay/verify-payment
         ↓
   Server verifies signature using HMAC-SHA256
         ↓
   If verified ✓ → Redirect to /payment-success
   If failed ✗ → Redirect to /payment-failure
```

## Important Notes

### Security
- Your **secret key is never exposed** to the client
- All server-side operations are protected
- Payment signatures are verified using HMAC-SHA256

### Testing
- Use **Test Mode** keys from Razorpay dashboard initially
- Test card: **4111 1111 1111 1111** (Visa)
- Expiry: Any future date
- CVV: Any 3 digits

### Production
- Switch to **Live Mode** keys when ready
- Update `.env.local` with live credentials
- Deploy to Vercel and it will use the production keys

## Payment Details

- **Amount**: ₹599 (59900 paise)
- **Currency**: INR
- **Challenge**: 15 Days Weight Loss Challenge 2.0
- **Description**: Pre-filled in checkout

## What Gets Logged

The system logs:
- Order creation with Order ID
- Payment details after checkout
- Payment verification results
- All errors for debugging

**Future Supabase Integration:**
When you add Supabase, these logged details (Payment ID, Order ID, Signature) will be stored in the database along with user registration data.

## Troubleshooting

### "Order creation failed"
- Check that RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are correct
- Ensure .env.local is properly configured

### "Payment verification failed"
- Verify that RAZORPAY_KEY_SECRET matches Razorpay dashboard
- Check browser console for detailed error logs

### Sandbox vs Production
- Test mode uses "rzp_test_" prefix keys
- Live mode uses "rzp_live_" prefix keys
- Don't mix test and live keys

## Next Steps

1. Get Razorpay credentials
2. Update `.env.local` with your keys
3. Add your WhatsApp community link
4. Test with Razorpay test card
5. When ready for production, get live keys and update `.env.local`

## Files Added/Modified

**New Files:**
- `/app/api/razorpay/create-order/route.ts` - Order creation endpoint
- `/app/api/razorpay/verify-payment/route.ts` - Payment verification endpoint
- `/app/payment-success/page.tsx` - Success page with WhatsApp redirect
- `/app/payment-failure/page.tsx` - Failure/error page
- `.env.local` - Environment variables template

**Modified Files:**
- `/components/sections/registration.tsx` - Added payment integration logic

All UI/styling remains unchanged - only payment backend was added.
