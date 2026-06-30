# Deploy Rent Go on Hostinger

This app is a **Next.js 16** project. Hostinger runs it as a **Node.js Web App** (Business or Cloud plan required).

## Quick deploy (ZIP upload)

### 1. Create the upload package

```bash
npm run zip:hostinger
```

This creates **`rentgo-hostinger.zip`** in the project root (excludes `node_modules`, `.next`, `.git`, and `.env` files).

### 2. Upload in Hostinger hPanel

1. Log in to [hPanel](https://hpanel.hostinger.com)
2. Go to **Websites** → **Add Website** → **Node.js Web App**
3. Choose **ZIP file upload** and select `rentgo-hostinger.zip`
4. Use these build settings when prompted:

| Setting | Value |
|---------|--------|
| **Node.js version** | `20.x` (or `22.x`) |
| **Install command** | `npm ci` or `npm install` |
| **Build command** | `npm run build` |
| **Start command** | `npm run start` |
| **Framework** | Next.js (auto-detected) |

5. Add environment variable:

| Variable | Example |
|----------|---------|
| `NEXT_PUBLIC_APP_URL` | `https://yourdomain.com` |

6. Click **Deploy** and wait for the build to finish.

### 3. Connect your domain

After deployment, point your domain to the new Node.js site in hPanel (**Domains** → manage DNS / assign domain).

---

## Deploy via GitHub (recommended for updates)

1. Push this repo to GitHub
2. In hPanel: **Add Website** → **Node.js Web App** → **GitHub**
3. Connect the repository and branch (`main`)
4. Use the same build/start commands as above
5. Set `NEXT_PUBLIC_APP_URL` in environment variables
6. Every push to `main` will auto-redeploy

---

## Environment variables

Copy `.env.example` to configure production:

```env
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

Optional — enable if vehicle images fail to load on your plan:

```env
NEXT_PUBLIC_UNOPTIMIZED_IMAGES=true
```

> **Important:** Set `NEXT_PUBLIC_APP_URL` to your real domain **before** the first production build so sitemap, Open Graph, and SEO URLs are correct.

---

## Hostinger plan requirements

- **Business Web Hosting** or **Cloud** plan (Startup / Professional / Enterprise)
- Node.js Web Apps feature enabled
- Shared PHP-only plans **cannot** run Next.js — upgrade or use VPS

---

## Verify after deploy

- [ ] Homepage loads at your domain
- [ ] `/marketplace` shows vehicles
- [ ] `/about` loads
- [ ] `/sitemap.xml` and `/robots.txt` work
- [ ] WhatsApp button opens correctly
- [ ] Login/register works (data stored in browser localStorage)

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Build fails on Hostinger | Ensure Node.js **20+** is selected |
| Blank page / 502 | Check **Start command** is `npm run start` |
| Images not loading | Set `NEXT_PUBLIC_UNOPTIMIZED_IMAGES=true` and redeploy |
| Wrong URLs in sitemap | Set `NEXT_PUBLIC_APP_URL` and **redeploy** |
| Port errors | Hostinger sets `PORT` automatically — do not hardcode port 3000 |

---

## Local production test

Test the production build locally before uploading:

```bash
npm run build
npm run start
```

Open http://localhost:3000

---

## VPS alternative (advanced)

If you use a Hostinger VPS instead of Node.js Web Apps:

```bash
npm ci
npm run build
pm2 start npm --name "rentgo" -- start
pm2 save
```

Configure Nginx as a reverse proxy to port 3000 and enable SSL via Certbot or hPanel.
