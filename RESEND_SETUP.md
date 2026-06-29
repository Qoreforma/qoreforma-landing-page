# Resend Email Integration Setup Guide

## Overview

Your contact form is now integrated with **Resend**, a modern email service perfect for transactional emails. This guide walks you through the setup process.

---

## 🚀 Quick Start

### 1. Create Resend Account
- Go to https://resend.com
- Sign up with your email
- Verify your email address

### 2. Get API Key
1. Log in to Resend dashboard
2. Go to **API Keys** (left sidebar)
3. Click **Create API Key**
4. Name it: "Qoreforma Contact Form"
5. Select **Full Access**
6. Copy the key (starts with `re_`)

### 3. Add to Environment Variables

#### For Development:
```bash
# 1. Create .env.local (if not exists)
cp .env.sample .env.local

# 2. Add your Resend API key
RESEND_API_KEY=re_your_key_here_12345...
CONTACT_EMAIL_TO=hello@qoreforma.com
```

#### For Production (Vercel):
1. Go to your Vercel project dashboard
2. Settings → Environment Variables
3. Add new variable:
   - **Name**: `RESEND_API_KEY`
   - **Value**: `re_your_key_here...`
   - **Environments**: Production

4. Add recipient email:
   - **Name**: `CONTACT_EMAIL_TO`
   - **Value**: `hello@qoreforma.com`

---

## 📧 Email Flows

### Submission Flow:

```
User fills form
    ↓
POST /api/contact
    ↓
Validation (server-side)
    ↓
Send email to: hello@qoreforma.com (notification)
Send email to: user@example.com (confirmation)
    ↓
Response: 200 OK with success message
    ↓
Show success state on frontend
```

### Emails Sent:

#### 1. **Team Notification Email**
- **To**: `CONTACT_EMAIL_TO` (your inbox)
- **From**: Contact Form <onboarding@resend.dev>
- **Contains**: All form data, user message, reply-to address
- **Purpose**: Alert team about new inquiry

#### 2. **User Confirmation Email**
- **To**: Submitted email address
- **From**: Qoreforma <onboarding@resend.dev>
- **Contains**: Thank you message, confirmation of receipt, summary of message
- **Purpose**: Confirm submission, set expectations

---

## 🔒 Security Features

### Implemented:
✅ **Server-side validation**
- Email format validation
- Required field checking
- XSS protection (HTML sanitization)

✅ **Data handling**
- No data stored in database (stateless)
- Direct transmission to Resend
- PII handled securely

✅ **CORS & HTTPS**
- Only POST requests accepted
- HTTPS enforced in production
- API endpoint protected

---

## 🧪 Testing

### Local Testing:

1. **Start dev server**:
   ```bash
   pnpm dev
   ```

2. **Navigate to contact form**:
   ```
   http://localhost:5173/contact
   ```

3. **Fill and submit form**
   - You should see a loading state
   - Check email for confirmation (check spam folder)
   - Check your inbox for the notification

### Email Debugging:

If emails aren't arriving:

1. **Check Resend Dashboard**:
   - Go to https://resend.com/emails
   - Look for failed deliveries
   - Check bounce/rejection reasons

2. **Verify Configuration**:
   ```bash
   # Check API key is set
   echo $RESEND_API_KEY
   
   # Should output: re_xxxxx...
   ```

3. **Check DKIM/SPF** (for production):
   - Resend provides DNS records to add
   - Go to Resend Settings → Domains
   - Follow instructions for your domain

---

## 📊 Monitoring

### Check Email Status:

1. **In Resend Dashboard**:
   - View all sent emails
   - See delivery status
   - Monitor bounce rates
   - Track opens and clicks (Pro plan)

2. **In Your Code** (development):
   - Check server logs for errors
   - Look for console messages `[v0] Contact form error:`

### Email Limits:

- **Free Plan**: 100 emails/day
- **Pro Plan**: Unlimited emails
- **Rate Limit**: 1 email per 100ms

---

## 🛠️ Troubleshooting

### Problem: "Resend API key is not set"
**Solution**:
1. Check `.env.local` has `RESEND_API_KEY=re_...`
2. Restart dev server: `pnpm dev`
3. Verify the key starts with `re_`

### Problem: Emails not arriving
**Solution**:
1. Check CONTACT_EMAIL_TO is correct
2. Check spam/junk folder
3. Verify API key in Resend dashboard is active
4. Check Resend dashboard for delivery errors

### Problem: "Invalid email format"
**Solution**:
- Ensure email field contains valid email (user@domain.com)
- Server validates all emails

### Problem: Form submission hangs/times out
**Solution**:
1. Check network connection
2. Verify Resend API status: https://status.resend.com
3. Check API key permissions

---

## 🚀 Production Deployment

### Pre-deployment Checklist:

- [ ] Added `RESEND_API_KEY` to Vercel environment variables
- [ ] Added `CONTACT_EMAIL_TO` to Vercel environment variables
- [ ] Tested contact form in staging
- [ ] Verified emails send and arrive correctly
- [ ] Set up email forwarding (optional)
- [ ] Monitored Resend dashboard for any issues

### Deploy:

```bash
# Push to GitHub
git add .
git commit -m "Add Resend email integration"
git push

# Vercel will automatically deploy
# Check deployment logs for any issues
```

---

## 📝 Advanced Configuration

### Custom Email Templates:

To modify email templates, edit `/api/contact.js`:

```javascript
// Notification email HTML
html: `<div>Your custom template here</div>`

// Confirmation email HTML
html: `<div>Your confirmation template here</div>`
```

### Custom Sender Name:

Change the `from` field in `/api/contact.js`:
```javascript
from: "Contact Form <onboarding@resend.dev>",
// to:
from: "Your Company <hello@yourcompany.com>",
```

### Add Database Storage:

Currently emails are only sent, not stored. To add database:
1. Connect Neon/Supabase
2. Add storage logic in `/api/contact.js`
3. Save form submissions before sending emails

---

## 📞 Support & Resources

### Resend Documentation:
- API Docs: https://resend.com/docs
- Email Validation: https://resend.com/docs/api-reference/emails/send
- Troubleshooting: https://resend.com/docs/help

### Vercel Documentation:
- Serverless Functions: https://vercel.com/docs/functions/serverless-functions
- Environment Variables: https://vercel.com/docs/projects/environment-variables
- Deployment: https://vercel.com/docs/deployments/overview

### Testing Email Services:
- Test emails locally: Use `Mailtrap` or similar
- Email headers: Check via Resend dashboard
- Deliverability: Use MXToolbox or similar

---

## ✅ Checklist

- [ ] Resend account created
- [ ] API key generated
- [ ] `.env.local` configured with API key
- [ ] Contact form tested locally
- [ ] Emails received successfully
- [ ] Resend variables added to Vercel
- [ ] Production deployment tested
- [ ] Email forwarding set up (if needed)
- [ ] Team notified of new setup
- [ ] Monitoring plan established
