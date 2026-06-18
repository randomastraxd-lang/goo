# DS GOO – Car & Bike Rental

Premium car & bike rental marketplace for Dhemaji, Assam. Built with Next.js 16, React 19, and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm run start
```

## Deploy to Hostinger

See **[DEPLOY-HOSTINGER.md](./DEPLOY-HOSTINGER.md)** for full instructions.

Quick steps:

```bash
npm run zip:hostinger
```

Upload `dsgoo-hostinger.zip` in hPanel → **Websites** → **Add Website** → **Node.js Web App**.

Set `NEXT_PUBLIC_APP_URL=https://yourdomain.com` in Hostinger environment variables before deploying.

## Demo accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@dsgoo.in | admin123 |
| Owner | rajen@example.com | owner123 |
| Customer | ankur@example.com | customer123 |
