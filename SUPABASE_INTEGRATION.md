# Supabase Integration Guide

This document explains how the KD MAAN registration system integrates with Supabase for data persistence.

## Overview

The application now stores all registrations in a Supabase PostgreSQL database instead of just in memory. This ensures data persistence across server restarts and provides a queryable audit trail of all payments.

## Architecture

### Data Flow

```
User Registration Form
    ↓
Creates Razorpay Order + Saves to Supabase (status: pending)
    ↓
User Completes Razorpay Payment
    ↓
Payment Verification + Updates Supabase (status: completed)
    ↓
User Redirected to Success Page
    ↓
Registration Data Persisted in Supabase Database
```

### Files Modified

1. **`app/api/razorpay/create-order/route.ts`**
   - Now saves registration to Supabase before creating Razorpay order
   - Stores: name, email, phone, amount, payment_status, razorpay_order_id

2. **`app/api/razorpay/verify-payment/route.ts`**
   - Updates registration after payment verification
   - Updates: payment_status, razorpay_payment_id, razorpay_signature

3. **`components/sections/registration.tsx`**
   - Added email field (required for Supabase)
   - Passes email to create-order API

4. **`lib/supabase/server.ts`**
   - Server-side Supabase client using service key
   - Used in API routes for secure database operations

5. **`lib/supabase/client.ts`**
   - Client-side Supabase client using anon key
   - Available for future features (read registrations, analytics)

## Database Schema

### Table: `registrations`

```sql
Column Name              | Type        | Constraints
------------------------|-------------|------------------
id                       | UUID        | PRIMARY KEY
name                     | TEXT        | NOT NULL
email                    | TEXT        | NOT NULL, UNIQUE
phone                    | TEXT        | NOT NULL
amount                   | DECIMAL     | NOT NULL
payment_status          | TEXT        | DEFAULT 'pending'
razorpay_order_id       | TEXT        | Nullable
razorpay_payment_id     | TEXT        | Nullable
razorpay_signature      | TEXT        | Nullable
created_at              | TIMESTAMP   | DEFAULT NOW()
updated_at              | TIMESTAMP   | DEFAULT NOW()
```

### Indexes

- `idx_registrations_email` - Fast lookups by email
- `idx_registrations_razorpay_order_id` - Fast lookups by order ID

### Row Level Security (RLS)

- **INSERT**: Public (allows registrations from anyone)
- **SELECT**: Public (allows reading any registration)
- **UPDATE**: Public (allows updating registrations)

## Setup Instructions

### Step 1: Create Supabase Account

1. Go to [supabase.com](https://supabase.com)
2. Sign up with your email
3. Create a new project

### Step 2: Get Your Credentials

In your Supabase project dashboard:

1. Go to **Settings → API**
2. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role secret** key → `SUPABASE_SERVICE_KEY`

### Step 3: Add Environment Variables

In `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...your_anon_key
SUPABASE_SERVICE_KEY=eyJhbGc...your_service_key
```

### Step 4: Create Database Schema

In your Supabase project:

1. Go to **SQL Editor**
2. Click **New Query**
3. Paste the contents of `lib/supabase/schema.sql`
4. Click **Run**

The table and policies will be created automatically.

## Usage

### Creating a Registration

When a user submits the registration form:

```typescript
// In app/api/razorpay/create-order/route.ts
const supabase = getSupabaseServer()
const { data, error } = await supabase
  .from('registrations')
  .insert([
    {
      name: fullName,
      email: email,
      phone: mobile,
      amount: 599,
      payment_status: 'pending',
      razorpay_order_id: order.id,
    },
  ])
  .select()
```

### Updating a Registration

After successful payment verification:

```typescript
// In app/api/razorpay/verify-payment/route.ts
const supabase = getSupabaseServer()
const { data, error } = await supabase
  .from('registrations')
  .update({
    payment_status: 'completed',
    razorpay_payment_id: paymentId,
    razorpay_signature: signature,
  })
  .eq('razorpay_order_id', orderId)
  .select()
```

## Monitoring & Analytics

### View All Registrations

In Supabase Table Editor:

1. Navigate to your project
2. Click **Table Editor**
3. Select **registrations** table
4. Browse all registrations with their payment status

### Query Examples

#### Get All Completed Payments

```sql
SELECT * FROM registrations 
WHERE payment_status = 'completed'
ORDER BY created_at DESC;
```

#### Get Pending Registrations

```sql
SELECT * FROM registrations 
WHERE payment_status = 'pending'
ORDER BY created_at DESC;
```

#### Get Failed Payments

```sql
SELECT * FROM registrations 
WHERE payment_status = 'failed'
ORDER BY created_at DESC;
```

#### Count Registrations by Status

```sql
SELECT 
  payment_status,
  COUNT(*) as count
FROM registrations
GROUP BY payment_status;
```

#### Get Total Revenue

```sql
SELECT 
  SUM(amount) as total_revenue,
  COUNT(*) as total_registrations
FROM registrations
WHERE payment_status = 'completed';
```

## Error Handling

### Common Issues

#### Missing Environment Variables

**Error**: `Missing Supabase environment variables`

**Solution**: Check that all three variables are set in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_KEY`

#### Duplicate Email

**Error**: `duplicate key value violates unique constraint`

**Solution**: The email must be unique. If a user registers with the same email twice, it will fail. You may want to:
- Check for existing registrations before inserting
- Allow duplicate registrations but update existing ones
- Modify the schema to remove the UNIQUE constraint

#### RLS Policy Violation

**Error**: `row level security policy`

**Solution**: This shouldn't happen with the current policies. If it does:
1. Go to Supabase → SQL Editor
2. Check the policies on the registrations table
3. Ensure the policies match `lib/supabase/schema.sql`

## Security Considerations

### Best Practices

1. **Service Key**: Only use `SUPABASE_SERVICE_KEY` in backend/API routes
2. **Anon Key**: Can be exposed in client-side code (it's public)
3. **RLS Policies**: Currently allowing public access; modify if needed
4. **CORS**: Update Supabase CORS settings if hosting on different domain

### Production Recommendations

1. **Restrict RLS Policies**: 
   - Only allow admins to read all registrations
   - Only allow users to create their own registrations

2. **Add Authentication**:
   - Require user login before registration
   - Track registrations by user ID

3. **Audit Logging**:
   - Create an audit table for payment changes
   - Track who approved/rejected payments

4. **Backup**:
   - Enable automated backups in Supabase
   - Regular database exports

## Future Enhancements

### Potential Features

1. **Email Notifications**
   - Trigger function to send confirmation emails
   - Integration with SendGrid/Mailgun

2. **Payment Receipts**
   - Generate PDF receipts after payment
   - Store file URLs in registrations table

3. **Admin Dashboard**
   - View all registrations
   - Filter by payment status
   - Export to CSV

4. **User Portal**
   - Users can view their registration status
   - Update profile information
   - Download certificates

5. **Refund Processing**
   - Track refunds in database
   - Update payment_status to 'refunded'
   - Notify users of refund status

## Troubleshooting

### Check Supabase Status

Visit [status.supabase.com](https://status.supabase.com) to check for any service outages.

### Enable Debug Logging

Add console logs to see database operations:

```typescript
console.log('[v0] Supabase Response:', { data, error })
```

### Test Database Connection

```bash
# From the project directory
curl -X GET "https://your-project.supabase.co/rest/v1/registrations?limit=1" \
  -H "apikey: your_anon_key" \
  -H "Authorization: Bearer your_anon_key"
```

## Support

- [Supabase Docs](https://supabase.com/docs)
- [Supabase Discord Community](https://discord.supabase.com)
- [Supabase Status](https://status.supabase.com)
