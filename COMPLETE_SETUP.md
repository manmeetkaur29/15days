# Complete Setup Checklist - KD MAAN Challenge Registration

This is your complete step-by-step guide to get everything working. Follow these steps in order.

## Phase 1: Local Development Setup

### Step 1.1: Supabase Database Setup
- [ ] Create a Supabase account at https://supabase.com
- [ ] Create a new project
- [ ] Go to SQL Editor
- [ ] Open the file `lib/supabase/schema.sql` in this project
- [ ] Copy ALL the SQL code
- [ ] Paste it in Supabase SQL Editor
- [ ] Click **Run** to create the table
- [ ] Get your credentials from Settings → API:
  - [ ] Copy **Project URL** (e.g., `https://xxxxx.supabase.co`)
  - [ ] Copy **Service Role secret** (the LONGER key)

### Step 1.2: Environment Variables (Local)
- [ ] Open `.env.local` in this project
- [ ] Fill in Supabase credentials:
  ```
  NEXT_PUBLIC_SUPABASE_URL=https://imjiiomwybkhzmzhubes.supabase.co
  SUPABASE_SERVICE_KEY=<paste your service role secret>
  ```
- [ ] Add Razorpay credentials (from your Razorpay dashboard):
  ```
  NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxx
  RAZORPAY_KEY_SECRET=xxxxxx
  ```
- [ ] Add Resend email config:
  ```
  RESEND_API_KEY=re_xxxxx (from Resend after signup)
  RESEND_FROM_EMAIL=noreply@kdmaan.com
  ```
- [ ] Add WhatsApp link:
  ```
  NEXT_PUBLIC_WHATSAPP_COMMUNITY_LINK=https://chat.whatsapp.com/yourlink
  ```

### Step 1.3: Resend Email Setup
- [ ] Create Resend account at https://resend.com
- [ ] Go to API Keys
- [ ] Create new API key and copy it
- [ ] Add to `.env.local` as `RESEND_API_KEY`

### Step 1.4: Test Locally
- [ ] Run `pnpm dev` in your terminal
- [ ] Open http://localhost:3000
- [ ] Fill registration form completely (name, email, phone, etc.)
- [ ] Try to pay (use Razorpay test keys)
- [ ] Check if:
  - [ ] Data saved in Supabase
  - [ ] Email received in your inbox
  - [ ] Payment verified successfully

## Phase 2: Deploy to Vercel

### Step 2.1: Push to GitHub
- [ ] Create GitHub repository
- [ ] Push this code to GitHub
- [ ] (Skip .env.local - it's in .gitignore)

### Step 2.2: Connect to Vercel
- [ ] Go to https://vercel.com
- [ ] Create account if needed
- [ ] Click **Add New Project**
- [ ] Import your GitHub repository
- [ ] Click **Deploy**

### Step 2.3: Add Environment Variables
- [ ] In Vercel dashboard, go to your project
- [ ] Click **Settings** → **Environment Variables**
- [ ] Add all these variables:

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://imjiiomwybkhzmzhubes.supabase.co` |
| `SUPABASE_SERVICE_KEY` | Your service role secret |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Your Razorpay key ID |
| `RAZORPAY_KEY_SECRET` | Your Razorpay secret |
| `RESEND_API_KEY` | Your Resend API key |
| `RESEND_FROM_EMAIL` | noreply@kdmaan.com |
| `NEXT_PUBLIC_WHATSAPP_COMMUNITY_LINK` | Your WhatsApp link |

### Step 2.4: Redeploy
- [ ] After adding env vars, Vercel will auto-redeploy
- [ ] Wait for deployment to complete
- [ ] Visit your Vercel project URL

## Phase 3: Testing in Production

### Step 3.1: Full Test Flow
- [ ] Use Razorpay **TEST** keys first (don't use live keys yet)
- [ ] Fill registration form on your live site
- [ ] Complete test payment
- [ ] Check Supabase for new registration record
- [ ] Check email inbox for confirmation email
- [ ] Verify WhatsApp link works

### Step 3.2: Check Email (Resend)
- [ ] Go to Resend dashboard
- [ ] Click **Emails** to see all sent emails
- [ ] Verify delivery status
- [ ] Check email content looks good

## Phase 4: Go Live (When Ready)

### Step 4.1: Switch to Razorpay Live Keys
- [ ] Get **LIVE** Razorpay keys from your account
- [ ] **⚠️ IMPORTANT:** Generate a NEW Razorpay secret (don't reuse test secret)
- [ ] Update in Vercel:
  - [ ] `NEXT_PUBLIC_RAZORPAY_KEY_ID` = live key ID
  - [ ] `RAZORPAY_KEY_SECRET` = live key secret
- [ ] Vercel will redeploy automatically

### Step 4.2: Final Verification
- [ ] Test with small amount (₹1) first
- [ ] Verify payment goes through
- [ ] Check email is sent
- [ ] Verify data in Supabase

### Step 4.3: Monitor
- [ ] Check Resend dashboard regularly for delivery issues
- [ ] Check Supabase for data accuracy
- [ ] Check Razorpay dashboard for payment status

## What Each Component Does

| Component | Purpose |
|-----------|---------|
| **Razorpay** | Handles payment collection |
| **Supabase** | Stores registration data in database |
| **Resend** | Sends payment confirmation emails |
| **WhatsApp** | Community link for participants |

## File Reference

| File | Purpose |
|------|---------|
| `.env.local` | Your local environment variables |
| `lib/supabase/schema.sql` | Database table creation SQL |
| `lib/supabase/server.ts` | Supabase server client |
| `lib/email-service.ts` | Email sending utility |
| `lib/email-templates/payment-confirmation.tsx` | Email template design |
| `app/api/razorpay/create-order/route.ts` | Creates payment order & saves to DB |
| `app/api/razorpay/verify-payment/route.ts` | Verifies payment & sends email |

## Troubleshooting Quick Links

- **Email not sending?** → See `EMAIL_SETUP.md`
- **Database issues?** → See `SUPABASE_INTEGRATION.md`
- **Payment problems?** → Check Razorpay dashboard
- **General setup?** → See `SETUP.md`

## Need Help?

1. Check the relevant documentation file
2. Look at console logs in Vercel
3. Check Resend, Supabase, and Razorpay dashboards for errors

---

**You're all set! Just follow these steps and your system will be live. 🚀**

Created: 2024
Last Updated: 2024
