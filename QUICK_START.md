# Quick Start Checklist

Complete this checklist to get your KD MAAN registration system up and running.

## ✅ Pre-Setup

- [ ] Have Node.js 18+ installed locally
- [ ] Have pnpm installed (`npm install -g pnpm`)
- [ ] Have a Razorpay account with test API keys
- [ ] Have a Supabase account

## ✅ Project Setup (Local)

- [ ] Clone the repository
- [ ] Run `pnpm install` to install dependencies
- [ ] Copy `.env.example` to `.env.local`

## ✅ Razorpay Setup

- [ ] Go to [Razorpay Dashboard](https://dashboard.razorpay.com)
- [ ] Navigate to Settings → API Keys
- [ ] Copy your **Key ID** and **Key Secret** (test keys)
- [ ] Add to `.env.local`:
  ```
  RAZORPAY_KEY_ID=your_key_id
  RAZORPAY_KEY_SECRET=your_key_secret
  NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key_id
  ```

## ✅ Supabase Setup

### Create Project
- [ ] Go to [supabase.com](https://supabase.com)
- [ ] Sign in / Sign up
- [ ] Click "New Project"
- [ ] Enter project name, password, and select region
- [ ] Wait for project to initialize (~1-2 minutes)

### Get Credentials
- [ ] Go to Settings → API
- [ ] Copy **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- [ ] Copy **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Copy **service_role secret** → `SUPABASE_SERVICE_KEY`
- [ ] Add all three to `.env.local`

### Create Database Schema
- [ ] In Supabase, go to SQL Editor
- [ ] Click "New Query"
- [ ] Copy entire content from `lib/supabase/schema.sql`
- [ ] Paste into Supabase SQL Editor
- [ ] Click "Run"
- [ ] Wait for schema creation (should see green checkmark)

### Verify Setup
- [ ] Go to Table Editor in Supabase
- [ ] You should see the **registrations** table with all columns

## ✅ Local Testing

- [ ] Run `pnpm dev` in the project directory
- [ ] Open http://localhost:3000 in your browser
- [ ] Scroll to the registration section
- [ ] Fill in the form:
  - Full Name: Test User
  - Email: test@example.com
  - Gender: Any
  - Age: 25
  - Weight: 80
  - Mobile: 9876543210
- [ ] Click "Proceed to Payment"
- [ ] Razorpay checkout should open

### Test Payment (Razorpay)

Use these test card credentials:

**For Success:**
- Card Number: `4111 1111 1111 1111`
- Expiry: Any future date (e.g., `12/25`)
- CVV: Any 3 digits (e.g., `123`)
- OTP: `123456`

**For Failure:**
- Card Number: `4222 2222 2222 2222`
- Expiry: Any future date
- CVV: Any 3 digits
- OTP: `123456`

### Verify in Supabase

- [ ] Complete a successful payment
- [ ] Go to Supabase Table Editor
- [ ] Click on the **registrations** table
- [ ] You should see a new row with:
  - Your test email
  - `payment_status`: "completed"
  - `razorpay_payment_id`: filled
  - `razorpay_signature`: filled

## ✅ Deployment (Vercel)

### Connect GitHub

- [ ] Push your code to GitHub
- [ ] Go to [vercel.com](https://vercel.com)
- [ ] Click "New Project"
- [ ] Select your GitHub repository

### Add Environment Variables

- [ ] In Vercel project settings, click "Environment Variables"
- [ ] Add all 6 variables from `.env.local`:
  - `RAZORPAY_KEY_ID`
  - `RAZORPAY_KEY_SECRET`
  - `NEXT_PUBLIC_RAZORPAY_KEY_ID`
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_KEY`

- [ ] Deploy the project
- [ ] Wait for deployment to complete

### Update Razorpay Webhook (Optional)

For production:
- [ ] Go to Razorpay Dashboard → Settings → Webhooks
- [ ] Add your deployed Vercel URL as webhook endpoint
- [ ] Select payment events to track

## ✅ Post-Deployment

- [ ] Test the deployed app with a test payment
- [ ] Check Supabase for new registration entry
- [ ] Verify success page displays correctly
- [ ] Check failure page works (cancel payment)

## ✅ Going Live (Switch to Live Keys)

**⚠️ IMPORTANT: Only do this when you're ready for real payments**

1. Get Razorpay Live Keys:
   - [ ] Go to Razorpay Dashboard → Settings → API Keys
   - [ ] Switch to "Live" tab
   - [ ] Copy Live **Key ID** and **Key Secret**

2. Update Environment Variables:
   - [ ] In Vercel: Update `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` with live keys
   - [ ] Keep `NEXT_PUBLIC_RAZORPAY_KEY_ID` as the public live key

3. Test with Small Amount:
   - [ ] Make a test registration with ₹1 or small amount (optional)
   - [ ] Verify payment goes through
   - [ ] Check Razorpay Dashboard → Payments

4. Monitor Closely:
   - [ ] Watch Razorpay Dashboard for payments
   - [ ] Check Supabase registrations table for new entries
   - [ ] Monitor Vercel logs for any errors

## 📝 Important Files

- **README.md** - Project overview and features
- **SETUP.md** - Detailed setup instructions
- **SUPABASE_INTEGRATION.md** - Database and Supabase details
- **lib/supabase/schema.sql** - Database schema
- **.env.local** - Your local environment variables (never commit!)

## 🆘 Troubleshooting

### "Missing Supabase environment variables"
- [ ] Check `.env.local` has all three Supabase variables
- [ ] Verify they're not empty or malformed
- [ ] Restart dev server: `pnpm dev`

### Razorpay checkout doesn't open
- [ ] Check browser console for errors
- [ ] Verify Razorpay keys are correct
- [ ] Check that checkout script loaded (should see in Network tab)

### Email already exists error
- [ ] Use a different email address
- [ ] Or check Supabase registrations table for existing entry
- [ ] Delete the registration from Supabase and try again

### Supabase not saving registrations
- [ ] Verify schema was created (Table Editor should show table)
- [ ] Check environment variables are correct
- [ ] Look at Supabase logs for errors
- [ ] Check RLS policies are correct

### Payment verified but status not updated
- [ ] Check API route logs in Vercel
- [ ] Verify order ID matches in Supabase
- [ ] Check if razorpay_order_id exists in registrations table

## 🔗 Useful Links

- [Razorpay Documentation](https://razorpay.com/docs/)
- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)

## 🎉 You're Ready!

Once you've completed this checklist, your KD MAAN registration system is ready to go live!

**Questions?** Check the documentation files or reach out to the support team.
