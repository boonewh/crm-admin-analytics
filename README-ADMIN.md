# PathSix CRM - Admin Analytics Dashboard

A **completely separate** admin-only dashboard for monitoring your PathSix CRM SaaS platform. This application is for **platform owners only** to track customers, revenue, and analytics.

## ⚠️ Important

- **NOT for tenant customers** - This is your private analytics dashboard
- **Admin access only** - Requires `admin` role in JWT token
- **Separate from CRM** - Completely isolated frontend application

## Features

### 📊 Dashboard (Analytics Overview)
- Total customers, active customers, MRR, signups
- Platform health alerts (failed payments, suspended accounts)
- Upsell opportunities (customers ready to upgrade)
- Customer distribution by tier (pie chart)

### 👥 Customers Page
- Searchable, filterable, paginated customer list
- Filter by tier (free, starter, business, enterprise)
- Filter by status (active, suspended, read_only, cancelled)
- Sort by created date, usage, or revenue
- View customer details (records, storage, MRR, join date)

### 💰 Revenue Page
- Monthly Recurring Revenue (MRR) and Annual Recurring Revenue (ARR)
- 6-month revenue trend chart
- Churn rate and Customer Lifetime Value (LTV)
- Revenue breakdown by tier with progress bars

## Tech Stack

- **Frontend**: Vite + React + TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Routing**: React Router v6
- **API**: Connects to PathSix backend at `http://localhost:8000/api`

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PathSix backend running at `http://localhost:8000`
- Admin user account with `admin` role

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will run at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Configuration

### Environment Variables

Update `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

For production, update to your production backend URL.

## Login

Use your admin account credentials:
- Email: Your admin email (e.g., `admin@pathsix.local`)
- Password: Your admin password

**Note**: Only users with the `admin` role in their JWT token can access this dashboard.

## API Endpoints Used

All endpoints are in the backend at `/api/admin/analytics/*`:

- `GET /admin/analytics/overview` - Platform overview metrics
- `GET /admin/analytics/health` - Health alerts & upsell opportunities
- `GET /admin/analytics/customers` - Paginated customer list
- `GET /admin/analytics/revenue` - Revenue metrics & trends

## Security

- JWT authentication required
- Admin role verification
- Separate localStorage keys (`admin_token`, `admin_user`)
- Auto-logout on token expiration
- Completely isolated from customer-facing CRM
