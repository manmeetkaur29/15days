# Project Files Guide

Complete guide to all files in the KD MAAN registration system.

## 📋 Documentation Files

### **README.md**
- Main project overview
- Features and tech stack
- API endpoint documentation
- Quick start instructions
- **When to read:** First thing when getting started

### **SETUP.md**
- Detailed setup instructions
- Razorpay configuration
- Supabase configuration
- Database setup
- Deployment to Vercel
- **When to read:** When setting up the project for the first time

### **QUICK_START.md**
- Checklist-based quick reference
- Step-by-step verification
- Testing procedures
- Deployment checklist
- **When to read:** When you need a quick reference while setting up

### **SUPABASE_INTEGRATION.md**
- Detailed Supabase documentation
- Database schema explanation
- Data flow architecture
- SQL query examples
- Security best practices
- Troubleshooting guide
- **When to read:** When working with the database

### **CHANGES_SUMMARY.md**
- Overview of all modifications
- Before/after comparisons
- New features added
- Files changed
- **When to read:** When understanding what was changed from original

### **.env.example**
- Template for environment variables
- Lists all required keys
- Copy this to .env.local and fill in values
- **When to use:** During setup, as a template

### **FILES_GUIDE.md** (this file)
- Guide to all project files
- Purpose and usage of each file
- Directory structure
- **When to read:** When navigating the project

---

## 🔧 Configuration Files

### **package.json**
- Project dependencies
- NPM scripts (dev, build, start, lint)
- Project metadata
- **Dependencies added:** @supabase/supabase-js, @supabase/auth-helpers-nextjs

### **tsconfig.json**
- TypeScript configuration
- Compiler options
- Path aliases (@/lib, @/components)

### **next.config.mjs**
- Next.js 16 configuration
- Build settings
- Experimental features

### **tailwind.config.js**
- Tailwind CSS configuration
- Theme customization
- Design tokens (colors, spacing, fonts)

### **postcss.config.mjs**
- PostCSS configuration
- Tailwind CSS processing

### **components.json**
- Shadcn component library configuration
- UI component registry
- Component aliases

---

## 📁 Source Code Structure

### **app/ - Next.js App Directory**

#### **layout.tsx**
- Root layout component
- Global styles
- HTML structure
- Metadata (title, description, theme)

#### **globals.css**
- Global CSS styles
- Tailwind CSS imports
- Design tokens (colors, fonts, spacing)

#### **page.tsx**
- Home page
- Landing page content
- Sections: Hero, Features, Registration
- Imports Registration component

#### **api/ - API Routes**

##### **api/razorpay/create-order/route.ts** ⭐ MODIFIED
- Creates Razorpay payment order
- **NEW:** Saves registration to Supabase
- **NEW:** Accepts email parameter
- Returns order ID and Razorpay key
- Request body: `{ fullName, email, mobile }`
- Response: `{ orderId, amount, currency, keyId }`

##### **api/razorpay/verify-payment/route.ts** ⭐ MODIFIED
- Verifies Razorpay payment signature
- **NEW:** Updates registration status in Supabase
- Validates signature using HMAC-SHA256
- Request body: `{ paymentId, orderId, signature }`
- Response: `{ success, message, paymentId, orderId, signature }`

#### **payment-success/ - Success Page**

##### **app/payment-success/page.tsx** ⭐ MODIFIED
- Displays after successful payment
- Shows payment details (payment ID, order ID)
- Redirect countdown to WhatsApp community
- **FIXED:** Wrapped useSearchParams in Suspense boundary
- Uses query params: ?payment_id=...&order_id=...

#### **payment-failure/ - Failure Page**

##### **app/payment-failure/page.tsx** ⭐ MODIFIED
- Displays if payment fails
- Shows error reason
- Option to retry or go back
- **FIXED:** Wrapped useSearchParams in Suspense boundary
- Uses query params: ?reason=...&error_code=...

---

### **components/ - React Components**

#### **sections/registration.tsx** ⭐ MODIFIED
- Registration form component
- Form fields: fullName, **email**, gender, age, weight, mobile
- **NEW:** Email field added
- **NEW:** Sends email to API
- Payment initiation logic
- Razorpay checkout integration
- Error handling and loading states
- Responsive design with Tailwind CSS

#### **ui/ - Shadcn UI Components**

##### **ui/button.tsx**
- Reusable button component
- Multiple variants (primary, secondary, outline)
- Size options
- Disabled states

---

### **lib/ - Utility Libraries**

#### **utils.ts**
- Helper functions
- `cn()` - Tailwind CSS class merging
- Utility functions for the project

#### **supabase/ - Supabase Integration** ⭐ NEW

##### **supabase/client.ts** ⭐ NEW
- Client-side Supabase SDK
- Uses anonymous public key
- Available for browser operations
- Can be used for read operations in components

##### **supabase/server.ts** ⭐ NEW
- Server-side Supabase SDK
- Uses service role key (secret)
- Lazy-loaded via `getSupabaseServer()` function
- Used in API routes for secure operations
- Never expose service key to client

##### **supabase/schema.sql** ⭐ NEW
- PostgreSQL database schema
- Creates `registrations` table
- Columns: id, name, email, phone, amount, payment_status, razorpay_order_id, razorpay_payment_id, razorpay_signature, created_at, updated_at
- Indexes on email and razorpay_order_id
- Row Level Security policies
- Import this into Supabase SQL Editor to create schema

---

### **public/ - Static Assets**

Place images, icons, and other static files here.

---

## 🗂️ Directory Structure

```
kd-maan-challenge/
├── app/
│   ├── api/
│   │   └── razorpay/
│   │       ├── create-order/route.ts ⭐
│   │       └── verify-payment/route.ts ⭐
│   ├── payment-success/
│   │   └── page.tsx ⭐
│   ├── payment-failure/
│   │   └── page.tsx ⭐
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── sections/
│   │   └── registration.tsx ⭐
│   └── ui/
│       └── button.tsx
├── lib/
│   ├── supabase/ ⭐ NEW
│   │   ├── client.ts ⭐
│   │   ├── server.ts ⭐
│   │   └── schema.sql ⭐
│   └── utils.ts
├── public/
├── .env.local (not in git)
├── .env.example
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.mjs
├── components.json
├── README.md
├── SETUP.md
├── QUICK_START.md
├── SUPABASE_INTEGRATION.md
├── CHANGES_SUMMARY.md
└── FILES_GUIDE.md (this file)
```

---

## 🚀 File Modification Priority

If modifying the system, consider modifying files in this order:

### High Priority (Core Logic)
1. `lib/supabase/schema.sql` - Database structure
2. `app/api/razorpay/create-order/route.ts` - Registration creation
3. `app/api/razorpay/verify-payment/route.ts` - Payment verification
4. `components/sections/registration.tsx` - User input form

### Medium Priority (Integration)
5. `app/layout.tsx` - Global settings
6. `app/globals.css` - Styling
7. `lib/supabase/server.ts` - Database client

### Low Priority (UI/UX)
8. `app/page.tsx` - Homepage layout
9. `app/payment-success/page.tsx` - Success page
10. `app/payment-failure/page.tsx` - Failure page

---

## 📝 File Checklist

- [ ] Read README.md first
- [ ] Follow QUICK_START.md checklist
- [ ] Copy .env.example to .env.local
- [ ] Read SETUP.md for detailed instructions
- [ ] Create database schema from supabase/schema.sql
- [ ] Add environment variables
- [ ] Run pnpm install
- [ ] Run pnpm dev
- [ ] Test registration form
- [ ] Check Supabase registrations table
- [ ] Review SUPABASE_INTEGRATION.md for advanced topics
- [ ] Refer to FILES_GUIDE.md (this file) as needed

---

## 🔑 Key Files for Different Tasks

### "I want to understand the project"
- START: README.md
- THEN: CHANGES_SUMMARY.md
- THEN: FILES_GUIDE.md (this file)

### "I want to set up the project"
- START: QUICK_START.md
- THEN: SETUP.md
- REFER: .env.example

### "I want to work with the database"
- START: SUPABASE_INTEGRATION.md
- REFER: lib/supabase/schema.sql
- REFER: lib/supabase/server.ts

### "I want to modify the payment flow"
- START: app/api/razorpay/create-order/route.ts
- THEN: app/api/razorpay/verify-payment/route.ts
- REFER: CHANGES_SUMMARY.md

### "I want to modify the registration form"
- START: components/sections/registration.tsx
- REFER: app/page.tsx
- REFER: CHANGES_SUMMARY.md

### "I want to deploy to production"
- START: SETUP.md (Deployment section)
- THEN: QUICK_START.md (Deployment checklist)
- THEN: SUPABASE_INTEGRATION.md (Production section)

---

## ⭐ Modified/New Files

Files with ⭐ symbol have been created or significantly modified for Supabase integration:

**New Files:**
- `lib/supabase/client.ts`
- `lib/supabase/server.ts`
- `lib/supabase/schema.sql`
- `SUPABASE_INTEGRATION.md`
- `QUICK_START.md`
- `CHANGES_SUMMARY.md`
- `FILES_GUIDE.md`

**Modified Files:**
- `app/api/razorpay/create-order/route.ts`
- `app/api/razorpay/verify-payment/route.ts`
- `components/sections/registration.tsx`
- `app/payment-success/page.tsx`
- `app/payment-failure/page.tsx`
- `.env.example` (updated with Supabase variables)
- `README.md` (updated with new content)

---

## 🆘 Quick Reference

### "Where is X?"

| Looking for... | File Location |
|---|---|
| Payment API endpoint | `app/api/razorpay/` |
| Registration form | `components/sections/registration.tsx` |
| Database schema | `lib/supabase/schema.sql` |
| Environment variables | `.env.local` or `.env.example` |
| Setup instructions | `SETUP.md` |
| Supabase configuration | `lib/supabase/server.ts` |
| Success page | `app/payment-success/page.tsx` |
| Failure page | `app/payment-failure/page.tsx` |
| Global styles | `app/globals.css` |
| Next.js config | `next.config.mjs` |
| Tailwind config | `tailwind.config.js` |

---

## 📞 File-Based Support

Before reaching out for support, check these files:

1. **Build errors?** → Check `SETUP.md` → Build section
2. **Payment not working?** → Check `SUPABASE_INTEGRATION.md` → Troubleshooting
3. **Can't find something?** → Check this file (FILES_GUIDE.md)
4. **Want to know what changed?** → Check `CHANGES_SUMMARY.md`
5. **Need quick setup?** → Check `QUICK_START.md`

---

**Last Updated:** July 18, 2026  
**Project Version:** 1.0 (Supabase Integration)  
**Next.js Version:** 16.2.6
