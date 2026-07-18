# Quick Reference - KD MAAN Registration System

## 🚀 Get Started (30 seconds)

1. Open `DELIVERY_SUMMARY.md` for overview
2. Follow `COMPLETE_SETUP.md` for step-by-step guide
3. Add your credentials to `.env.local`
4. Run: `pnpm dev`
5. Test at: http://localhost:3000

---

## 🔗 Quick Links

### External Services
- **Supabase:** https://supabase.com
- **Razorpay:** https://razorpay.com
- **Resend:** https://resend.com
- **Vercel:** https://vercel.com

### Documentation
| Read This | For |
|-----------|-----|
| START_HERE.md | Overview |
| DELIVERY_SUMMARY.md | What you got |
| COMPLETE_SETUP.md | Step-by-step guide |
| EMAIL_SETUP.md | Email configuration |
| SUPABASE_INTEGRATION.md | Database setup |
| API_REFERENCE.md | API details |
| PROJECT_OVERVIEW.md | System architecture |
| WHATS_NEW.md | What changed |
| FILES_GUIDE.md | File descriptions |

---

## 💻 Common Commands

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production build
pnpm start

# Type check
pnpm tsc

# Open in browser
open http://localhost:3000
```

---

## 🔐 Environment Variables

```bash
# Add to .env.local

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://imjiiomwybkhzmzhubes.supabase.co
SUPABASE_SERVICE_KEY=your_key_here

# Razorpay
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret

# Resend
RESEND_API_KEY=your_key
RESEND_FROM_EMAIL=noreply@kdmaan.com

# WhatsApp
NEXT_PUBLIC_WHATSAPP_COMMUNITY_LINK=your_link
```

---

## 📊 Database Setup

```sql
-- Copy all code from: lib/supabase/schema.sql
-- Paste in: Supabase → SQL Editor
-- Click: Run

-- This creates: registrations table
```

---

## 🧪 Test Locally

```bash
# 1. Start server
pnpm dev

# 2. Go to http://localhost:3000

# 3. Fill form:
#    - Name: Test User
#    - Email: test@example.com
#    - Phone: 9876543210
#    - Gender: Male
#    - Age: 25
#    - Weight: 70

# 4. Click "Register & Pay"

# 5. Use Razorpay test keys:
#    Card: 4111 1111 1111 1111
#    Expiry: Any future date
#    CVV: Any 3 digits

# 6. Check:
#    - Success page appears
#    - Data in Supabase
#    - Email received
```

---

## 🚢 Deploy to Vercel

```bash
# 1. Push to GitHub
git add .
git commit -m "Add email notifications"
git push

# 2. Go to https://vercel.com

# 3. Import GitHub repo

# 4. Add environment variables:
#    NEXT_PUBLIC_SUPABASE_URL
#    SUPABASE_SERVICE_KEY
#    NEXT_PUBLIC_RAZORPAY_KEY_ID
#    RAZORPAY_KEY_SECRET
#    RESEND_API_KEY
#    RESEND_FROM_EMAIL
#    NEXT_PUBLIC_WHATSAPP_COMMUNITY_LINK

# 5. Click Deploy

# 6. Test at your Vercel URL
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `app/page.tsx` | Registration form |
| `app/api/razorpay/create-order/route.ts` | Create payment |
| `app/api/razorpay/verify-payment/route.ts` | Verify & email |
| `lib/email-service.ts` | Send email |
| `lib/email-templates/payment-confirmation.tsx` | Email design |
| `lib/supabase/schema.sql` | Database schema |
| `.env.local` | Your secrets (don't commit!) |

---

## 🐛 Debugging

### Check Logs
```bash
# Terminal (local server)
pnpm dev

# Vercel
Vercel Dashboard → Project → Deployments → View Logs
```

### Check Services
- **Supabase:** Dashboard → Browser → registrations
- **Resend:** Dashboard → Emails
- **Razorpay:** Dashboard → Payments

### Check Email
Look in:
- Inbox
- Spam/Junk
- Promotions
- Updates

---

## ❌ Common Issues

| Issue | Fix |
|-------|-----|
| "RESEND_API_KEY is missing" | Add to `.env.local`, restart dev server |
| Email not sending | Check Resend API key, check logs |
| Payment not verified | Check Razorpay LIVE vs TEST keys |
| Data not in DB | Run SQL schema in Supabase |
| Form not submitting | Check browser console for errors |
| Can't deploy | Check environment variables in Vercel |

---

## 📈 What's Monitored

After launch, check:
- **Resend Dashboard:** Email delivery status
- **Supabase Console:** New registrations, data
- **Razorpay Dashboard:** Payment status
- **Vercel Logs:** Errors, performance
- **Google Analytics:** Traffic (if added)

---

## 🎯 Success Indicators

✅ Form submits without error
✅ Razorpay modal appears
✅ Payment completes
✅ Data saves to Supabase
✅ Email received
✅ Success page loads
✅ No console errors
✅ All env vars set

---

## 📞 Get Help

1. **Documentation:** Check relevant `.md` file
2. **Errors:** Read console output
3. **Services:** Check service dashboards
4. **Examples:** See API_REFERENCE.md

---

## 🔄 Data Flow (Quick)

```
User Registration Form
        ↓
POST /api/razorpay/create-order
        ↓
Razorpay Payment Modal
        ↓
User Completes Payment
        ↓
POST /api/razorpay/verify-payment
        ├─ Verify signature
        ├─ Update database
        ├─ Send email
        └─ Show success
```

---

## 📋 Checklist

### Before Testing
- [ ] `.env.local` filled
- [ ] Supabase database created
- [ ] Resend account created
- [ ] `pnpm install` run

### Before Deploying
- [ ] Local testing passed
- [ ] Email received
- [ ] Data in Supabase
- [ ] No console errors
- [ ] Code pushed to GitHub

### Before Going Live
- [ ] Deployed to Vercel
- [ ] Env vars added to Vercel
- [ ] Live URL tested
- [ ] Razorpay LIVE keys ready
- [ ] Test payment successful

---

## 🎓 Learning Resources

- **Next.js:** https://nextjs.org/docs
- **Supabase:** https://supabase.com/docs
- **Razorpay:** https://razorpay.com/docs
- **Resend:** https://resend.com/docs
- **Tailwind:** https://tailwindcss.com/docs

---

## 📞 Support Contacts

| Service | Support |
|---------|---------|
| Vercel | https://vercel.com/help |
| Supabase | https://supabase.com/support |
| Razorpay | https://razorpay.com/support |
| Resend | https://resend.com/support |

---

## ✨ You're Ready!

Everything is set up and documented. 

**Next step:** Read `COMPLETE_SETUP.md`

**Time to live:** ~2 hours

**Difficulty:** Easy ✅

---

**Good luck! 🚀**
