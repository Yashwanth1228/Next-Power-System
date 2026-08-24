# Next Power System — Production Deployment & Go-Live Guide

**Company**: Next Power System  
**Proprietor / Founder**: Dhanraj R.N.  
**Tech Stack**: Next.js 16 (App Router), TypeScript, TailwindCSS v4, Framer Motion, Cloudinary Media Engine.

---

## 1. Overview & Pre-Deployment Checklist

Before deploying to Vercel or any Node.js hosting platform, verify the following:

- [x] **TypeScript Audit**: Run `npm run typecheck` (0 errors).
- [x] **ESLint Audit**: Run `npm run lint` (0 errors).
- [x] **Production Build Verification**: Run `npm run build` (Exit code 0 across all static & dynamic routes).
- [x] **Edge Security Middleware**: Enforces authentication on all `/admin/*` pages and `/api/admin/*` API endpoints.
- [x] **SEO & Metadata**: All 8 public routes (`/`, `/about`, `/telecom-services`, `/ev-conversion`, `/ups-solutions`, `/garments`, `/gallery`, `/contact`) export unique titles, descriptions, Open Graph cards, canonical URLs, and valid JSON-LD schemas (`Organization`, `WebSite`, `BreadcrumbList`).

---

## 2. Production Environment Variables Setup

Configure the following environment variables in your deployment platform (e.g. Vercel Project Settings -> Environment Variables).

### A. Public Environment Variables (Browser Accessible)
```env
# Production Domain (Used for Canonical URLs, Sitemaps, Open Graph & Structured Data)
NEXT_PUBLIC_SITE_URL=https://nextpowersystem.com
```

### B. Server-Only Secrets (NEVER Expose via `NEXT_PUBLIC_`)
```env
# Admin Portal Credentials
ADMIN_EMAIL=admin@nextpowersystem.com
ADMIN_PASSWORD=admin123_secure_production_password

# Session Encryption Key (32-byte secret)
SESSION_SECRET=next_power_system_production_secret_key_2026_secure_token

# Cloudinary Integration (Media Management)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
CLOUDINARY_UPLOAD_PRESET=nps_cms_uploads

# Email Notification Gateway (Contact Form Submissions)
EMAIL_FROM=notifications@nextpowersystem.com
ENQUIRY_NOTIFICATION_EMAIL=dhanraj@nextpowersystem.com
SMTP_HOST=smtp.your-email-provider.com
SMTP_PORT=587
SMTP_USER=your_smtp_username
SMTP_PASS=your_smtp_password
```

---

## 3. Vercel Deployment Instructions

1. **Connect GitHub Repository**:
   - Push the repository to GitHub.
   - Import the project into Vercel.

2. **Configure Build Settings**:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

3. **Add Environment Variables**:
   - Paste the environment variables listed in Section 2 into Vercel -> Settings -> Environment Variables.

4. **Custom Domain & DNS Setup**:
   - In Vercel -> Settings -> Domains, add `nextpowersystem.com` and `www.nextpowersystem.com`.
   - Update DNS records with your registrar:
     - `A Record`: `@` -> `76.76.21.21` (Vercel IP)
     - `CNAME Record`: `www` -> `cname.vercel-dns.com`

---

## 4. Post-Deployment Verification Checklist

Once live on the production domain:

1. **Public Site Navigation**:
   - Verify `/`, `/about`, `/telecom-services`, `/ev-conversion`, `/ups-solutions`, `/garments`, `/gallery`, `/contact`.
   - Verify Google Maps embed and **"Get Directions"** button on `/contact`.
2. **SEO & Indexing**:
   - Verify `/robots.txt` disallows `/admin/` and `/api/`.
   - Verify `/sitemap.xml` returns valid XML containing public routes only.
3. **Admin Portal**:
   - Log in at `/admin/login`.
   - Test editing company information, business services, and gallery media.
   - Confirm CMS updates reflect in real time on the public website.
4. **Security Check**:
   - Attempt accessing `/admin/dashboard` or `/api/admin/users` in an incognito window without logging in to confirm 401/redirect protection.

---

## 5. Safe Rollback Procedure

If issues arise after deployment:
1. Go to Vercel -> Deployments.
2. Select the previous stable build deployment.
3. Click **Promote to Production**.
