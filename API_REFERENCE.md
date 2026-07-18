# API Reference - KD MAAN Registration System

This document details all the API endpoints and their behavior.

## API Endpoints

### 1. Create Payment Order

**Endpoint:** `POST /api/razorpay/create-order`

**Purpose:** Creates a Razorpay payment order and saves registration data to Supabase

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "mobile": "9876543210",
  "gender": "Male",
  "age": 25,
  "weight": 70
}
```

**Response Success (200):**
```json
{
  "orderId": "order_12345678901234",
  "amount": 59900,
  "currency": "INR",
  "keyId": "rzp_test_XXXXXXXX"
}
```

**Response Error (400/500):**
```json
{
  "error": "Name and mobile number are required"
}
```

**What It Does:**
1. Validates all required fields
2. Creates Razorpay order (₹599)
3. Saves registration to Supabase with status "pending"
4. Returns order details for payment gateway

**Supabase Data Saved:**
```sql
INSERT INTO registrations (
  name, email, phone, amount, 
  payment_status, razorpay_order_id
) VALUES (
  'John Doe', 'john@example.com', '9876543210',
  599, 'pending', 'order_12345678901234'
)
```

---

### 2. Verify Payment

**Endpoint:** `POST /api/razorpay/verify-payment`

**Purpose:** Verifies Razorpay payment signature and sends confirmation email

**Request Body:**
```json
{
  "paymentId": "pay_12345678901234",
  "orderId": "order_12345678901234",
  "signature": "9a9c6bc8d44e6d5ba22dd89d0a4a4d0ebde3c11b49a1e8f2e7c2d1a0b3e4d5c6"
}
```

**Response Success (200):**
```json
{
  "success": true,
  "message": "Payment verified successfully",
  "paymentId": "pay_12345678901234",
  "orderId": "order_12345678901234",
  "signature": "9a9c6bc8d44e6d5ba22dd89d0a4a4d0ebde3c11b49a1e8f2e7c2d1a0b3e4d5c6"
}
```

**Response Error (400/500):**
```json
{
  "error": "Payment verification failed. Invalid signature."
}
```

**What It Does:**
1. Validates all required fields
2. Verifies Razorpay signature with HMAC-SHA256
3. Updates Supabase registration with payment details
4. Sends confirmation email to user
5. Returns success response

**Supabase Data Updated:**
```sql
UPDATE registrations SET
  payment_status = 'completed',
  razorpay_payment_id = 'pay_12345678901234',
  razorpay_signature = 'signature_hash'
WHERE razorpay_order_id = 'order_12345678901234'
```

**Email Sent:**
- To: User's email address
- Subject: "Payment Confirmed - KD MAAN Challenge Registration"
- Content: Receipt with Order ID, Payment ID, amount, and WhatsApp link

---

## Email Service

### Send Payment Confirmation Email

**Function:** `sendPaymentConfirmationEmail()`

**Location:** `lib/email-service.ts`

**Parameters:**
```typescript
{
  name: string,              // User's full name
  email: string,             // User's email address
  orderId: string,           // Razorpay order ID
  paymentId: string,         // Razorpay payment ID
  amount: number,            // Amount in paise (e.g., 59900 = ₹599)
  whatsappLink: string       // WhatsApp community invite link
}
```

**Example Usage:**
```typescript
await sendPaymentConfirmationEmail({
  name: 'John Doe',
  email: 'john@example.com',
  orderId: 'order_12345678901234',
  paymentId: 'pay_12345678901234',
  amount: 59900,
  whatsappLink: 'https://chat.whatsapp.com/xxxxx'
})
```

**Response:**
```typescript
{
  id: 'email_12345678901234',
  from: 'noreply@kdmaan.com',
  to: 'john@example.com',
  created_at: '2024-01-15T10:30:00Z'
}
```

**What It Does:**
1. Validates email address
2. Generates HTML email from React template
3. Sends via Resend API
4. Returns delivery confirmation
5. Logs to console if successful/failed

---

## Database Schema

### registrations Table

**Columns:**

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Unique identifier (primary key) |
| `name` | TEXT | User's full name |
| `email` | TEXT | User's email address |
| `phone` | TEXT | User's phone number |
| `amount` | INTEGER | Registration fee in rupees (599) |
| `payment_status` | TEXT | 'pending' or 'completed' |
| `razorpay_order_id` | TEXT | Razorpay order ID |
| `razorpay_payment_id` | TEXT | Razorpay payment ID (nullable) |
| `razorpay_signature` | TEXT | Payment signature (nullable) |
| `created_at` | TIMESTAMP | When registered (auto) |
| `updated_at` | TIMESTAMP | Last update (auto) |

**Example Record:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "amount": 599,
  "payment_status": "completed",
  "razorpay_order_id": "order_12345678901234",
  "razorpay_payment_id": "pay_12345678901234",
  "razorpay_signature": "9a9c6bc8d44e6d5ba22dd89d0a4a4d0ebde3c11b49a1e8f2e7c2d1a0b3e4d5c6",
  "created_at": "2024-01-15T10:20:00Z",
  "updated_at": "2024-01-15T10:25:00Z"
}
```

---

## Error Codes

### Create Order Endpoint

| Code | Error | Cause | Solution |
|------|-------|-------|----------|
| 400 | "Name and mobile number are required" | Missing fields | Fill all form fields |
| 400 | "Missing Supabase environment variables" | Env vars not set | Check `.env.local` |
| 500 | "Failed to create order" | Razorpay API error | Check Razorpay dashboard |
| 500 | "Failed to save registration" | Supabase error | Check Supabase status |

### Verify Payment Endpoint

| Code | Error | Cause | Solution |
|------|-------|-------|----------|
| 400 | "Missing payment details" | Missing fields | Send all 3 fields |
| 400 | "Payment verification failed. Invalid signature." | Wrong signature | Check Razorpay keys |
| 500 | "Failed to update registration" | Supabase error | Check Supabase |
| 500 | "Payment verification failed" | Unexpected error | Check logs |

---

## Flow Diagrams

### Registration & Payment Flow

```
┌─────────────────────────────────────────────────────────┐
│              User Registration Form                      │
│  (Name, Email, Phone, Gender, Age, Weight)              │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
        ┌──────────────────────────────┐
        │  POST /api/razorpay/create-order
        │  - Validate form fields      │
        │  - Create Razorpay order     │
        │  - Save to Supabase (pending)│
        └──────────────────┬───────────┘
                           │
                           ▼
            ┌──────────────────────────────┐
            │  Razorpay Payment Gateway    │
            │  (User completes payment)    │
            └──────────────────┬───────────┘
                               │
                               ▼
                ┌──────────────────────────────┐
                │ POST /api/razorpay/verify-payment
                │ - Verify signature           │
                │ - Update to Supabase (completed)
                │ - Send confirmation email    │
                └──────────────────┬───────────┘
                                   │
                    ┌──────────────┼──────────────┐
                    │              │              │
                    ▼              ▼              ▼
            ┌──────────────┐ ┌──────────┐ ┌──────────────┐
            │ Success Page │ │Send Email│ │Supabase DB   │
            │(Order+Pay ID)│ │(Receipt) │ │(Update Status)
            └──────────────┘ └──────────┘ └──────────────┘
```

---

## Testing with curl

### Create Order
```bash
curl -X POST http://localhost:3000/api/razorpay/create-order \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "mobile": "9876543210"
  }'
```

### Verify Payment
```bash
curl -X POST http://localhost:3000/api/razorpay/verify-payment \
  -H "Content-Type: application/json" \
  -d '{
    "paymentId": "pay_12345678901234",
    "orderId": "order_12345678901234",
    "signature": "signature_hash_here"
  }'
```

---

## Rate Limiting

Currently: No rate limiting (add if needed)

**Recommended for Production:**
- Create Order: 10 requests per minute per IP
- Verify Payment: 5 requests per minute per IP

---

## Security Notes

1. **HMAC Verification:** All payments verified with HMAC-SHA256
2. **Key Exposure:** Never expose RAZORPAY_KEY_SECRET or SUPABASE_SERVICE_KEY in client code
3. **Email Validation:** Always validate email format before sending
4. **CORS:** Currently allows all origins (configure in production)
5. **Rate Limiting:** Not implemented (add for production)

---

## Monitoring

### What to Monitor

1. **Razorpay Dashboard:**
   - Payment success rate
   - Failed payments
   - Revenue

2. **Resend Dashboard:**
   - Email delivery status
   - Bounce rate
   - Opens/clicks

3. **Supabase Console:**
   - New registrations
   - Data accuracy
   - Query performance

4. **Vercel Logs:**
   - Error messages
   - API response times
   - Cold start times

---

## Future Enhancements

1. Add rate limiting
2. Add CORS configuration
3. Add payment refund API
4. Add webhook for Razorpay events
5. Add SMS notifications
6. Add registration status API
7. Add bulk export endpoint

---

**Last Updated:** 2024
**Version:** 1.0
