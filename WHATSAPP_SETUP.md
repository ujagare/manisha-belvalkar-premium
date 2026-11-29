# 💬 WhatsApp + Email Notifications Setup

Ab website **har important event** par customer aur studio (aap) dono ko
**WhatsApp + email** bhejti hai:

| Event | Customer | Studio (aap) |
|---|---|---|
| Product / cart order request | WhatsApp + email | WhatsApp + email |
| Payment confirmed / failed / refund | WhatsApp + email | WhatsApp + email |
| Course enquiry / enrollment | WhatsApp + email | WhatsApp + email |
| Session (healing / service / mentoring) request | WhatsApp + email | WhatsApp + email |
| Session confirmed / rescheduled / cancelled | WhatsApp | WhatsApp |
| Session reminder (T-24h / T-1h) | WhatsApp + email | WhatsApp + email |
| Order dispatched / out for delivery / delivered | WhatsApp + email | WhatsApp + email |
| Distance healing request / status update | WhatsApp | WhatsApp |
| Waitlist / event registration | WhatsApp | WhatsApp |
| Support ticket / refund request | WhatsApp | WhatsApp |

**Email (Resend) pehle se setup hai — abhi se kaam kar rahi hai.**
WhatsApp tab chalega jab aap Meta Cloud API credentials `.env.local` mein
daalenge. Credentials na hone par website bilkul normally chalegi, sirf
WhatsApp messages nahi jayenge (kuch tootega nahi).

---

## 1. Meta WhatsApp Cloud API access lena (free tier available)

1. [developers.facebook.com](https://developers.facebook.com/) → login →
   **My Apps → Create App → Business** type chunen.
2. App me **WhatsApp** product add karein.
3. **WhatsApp → API Setup** me ye 2 cheezein dikhti hain:
   - **Temporary access token** (`EAAG...` se shuru)
   - **Phone number ID** (numeric)
4. Test ke liye Meta aapke own number ko "recipient" whitelist karta hai —
   apna mobile wahan add karein.

## 2. `.env.local` mein ye lines add karein

```
WHATSAPP_ACCESS_TOKEN=EAAG_YEH_TOKEN_PASTE_KAREIN
WHATSAPP_PHONE_NUMBER_ID=123456789012345
WHATSAPP_ADMIN_PHONE=919922246111
# optional (admin email alag chahiye to):
ADMIN_EMAIL=manishabelvalkar@gmail.com
# optional: multiple recipients (comma separated)
NOTIFICATION_ADMIN_EMAILS=manishabelvalkar@gmail.com,team@example.com
NOTIFICATION_ADMIN_WHATSAPPS=919922246111,919876543210
```

- `WHATSAPP_ADMIN_PHONE` = aapka WhatsApp number, E.164 format me (country
  code ke saath, bina `+`). Default `919922246111` hai.
- Customer ka phone order/booking/profile se automatically mil jata hai.

## 3. Production (Vercel) me bhi same vars add karein

Vercel dashboard → project → **Settings → Environment Variables** → upar wale
3 vars add karein → **Redeploy**.

## 4. Test karein

1. Dev server restart karein.
2. `/contact` se enquiry bhejein ya test order/user banayein.
3. Customer aur admin dono WhatsApp par message aana chahiye. Console me
   `whatsapp not configured` warning band ho jani chahiye.

---

## ⚠️ Important: 24-hour window rule

Meta free-form text sirf **customer ke last message ke 24 ghante andar** bhejne
deti hai. Uske baad **approved template** chahiye.

Is setup me pehle se hi template support hai:

```
WHATSAPP_TEMPLATE_NAME=order_update
```

Aapke Meta dashboard me ek template approve karayein jisme ek text variable ho
(`{{1}}`). Poori message usi variable me bheji jati hai. Isse 24-hour window se
bahar bhi messages deliver hote hain.

Agar template set nahi hai to system free-form text bhejta hai — jo 24 ghante
ke andar delivery ke liye theek hai.

---

## 🛡️ Enterprise delivery (already built in)

- Har message pehle `notification_outbox` table me persist hota hai, phir bheja
  jata hai — provider down hone par bhi message nahi kho deta.
- Failed deliveries **exponential backoff** (5m → 10m → 20m → 40m → 1h) se
  automatically retry hoti hain (`/api/cron/notifications` + cleanup cron;
  additional retries by admin desk se bhi trigger ho sakte hain).
- 5 failed attempts ke baad row `dead` ho jata hai aur admin dashboard me dikhta hai.
- Admin desk: **`/admin/notifications`** — status, attempts, error aur manual retry.
- Webhook retries duplicate messages nahi banate (`dedupe_key` unique constraint).

## Need help?

- Meta Cloud API docs: [developers.facebook.com/docs/whatsapp/cloud-api](https://developers.facebook.com/docs/whatsapp/cloud-api/)
- Email setup: `RESEND_SETUP.md`
