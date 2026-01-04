# Quick Start Guide

## ✅ Project Setup Complete!

Your PathSix Admin Analytics Dashboard is ready to use. This is a **completely separate** frontend from your CRM, designed exclusively for you (the platform owner) to monitor your SaaS business.

---

## 🚀 Getting Started

### 1. Start the Development Server

```bash
npm run dev
```

The app will run at [http://localhost:5173](http://localhost:5173)

### 2. Login with Admin Credentials

Use your admin account:
- **Email**: `admin@pathsix.local` (or your admin email)
- **Password**: Your admin password

**Important**: Only users with the `admin` role can access this dashboard.

---

## 📊 What You Can See

### Dashboard (Main Page)
- **Metrics Cards**: Total customers, active customers, MRR, new signups
- **Platform Health**: Failed payments, suspended accounts, revenue at risk
- **Upsell Opportunities**: Customers ready to upgrade (high usage on lower tiers)
- **Tier Distribution**: Pie chart showing customer breakdown by plan

### Customers Page
- Full customer list with filtering and pagination
- Filter by tier (free, starter, business, enterprise)
- Filter by status (active, suspended, cancelled)
- Sort by date, usage, or revenue
- View customer details: records, storage, MRR, join date

### Revenue Page
- MRR (Monthly Recurring Revenue) and ARR (Annual Recurring Revenue)
- 6-month revenue trend chart
- Churn rate and Customer LTV
- Revenue breakdown by tier with progress bars

---

## 🔧 Configuration

The app connects to your backend at the URL specified in `.env`:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

For production deployment, update this to your production backend URL.

---

## 🛡️ Security

- ✅ JWT authentication required
- ✅ Admin role verification
- ✅ Separate localStorage keys (`admin_token`, `admin_user`)
- ✅ Auto-logout on token expiration
- ✅ Completely isolated from customer-facing CRM

---

## 📁 Project Structure

```
src/
├── pages/              # Main pages
│   ├── LoginPage.tsx
│   ├── AnalyticsPage.tsx (Dashboard)
│   ├── CustomersPage.tsx
│   └── RevenuePage.tsx
├── components/
│   ├── analytics/      # Analytics components
│   └── Layout.tsx      # Sidebar & navigation
├── hooks/              # Custom hooks for API calls
└── lib/                # API & auth utilities
```

---

## 🐛 Troubleshooting

### Can't login?
- Make sure your backend is running at `http://localhost:8000`
- Verify your user has the `admin` role
- Check the browser console for errors

### No data showing?
- Ensure the backend analytics endpoints are working
- Check: `http://localhost:8000/api/admin/analytics/overview`
- Verify you have tenants in your database

### API errors?
- Check the `.env` file has the correct `VITE_API_BASE_URL`
- Verify the backend is accessible
- Check browser Network tab for failed requests

---

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized build in the `/dist` folder that you can deploy anywhere (Vercel, Netlify, etc).

---

## 🎉 You're Ready!

Your admin analytics dashboard is fully set up and ready to use. Start the dev server and login to see your platform metrics!

Need help? Check [README-ADMIN.md](README-ADMIN.md) for detailed documentation.
