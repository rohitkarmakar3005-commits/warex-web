# WareX - Industrial Parts Marketplace Platform

## 📋 Overview

**WareX** is a modern, full-featured industrial parts marketplace platform designed to connect buyers and sellers of industrial equipment, machinery parts, and assets. Built with a professional React frontend and powered by a scalable backend infrastructure, WareX enables seamless trading of industrial goods with advanced matching algorithms, quote management, and subscription-based seller tiers.

### Project Status

- **Frontend**: ✅ Production-ready (React 19.2.5 with Vite)
- **Backend**: 🚀 Under development (12-week implementation plan)
- **Demo**: ✅ Live and functional
- **Version**: 0.0.0 (pre-release)

---

## 🎯 Core Features

### For Buyers
- **Advanced Search & Filters**: Fuzzy search with category, condition, price range, and ETA filters
- **Buyer Requests**: Create detailed requests and receive matched inventory from sellers
- **Quote Management**: Request quotes, view pricing, negotiate terms
- **Transaction History**: Track all purchases and communications
- **Member Dashboard**: View active requests, received quotes, and transaction analytics

### For Sellers
- **Inventory Management**: Add, edit, and manage product listings with images
- **Listing Approval Workflow**: Submit items for admin review and approval
- **Quote System**: Respond to buyer requests with competitive pricing
- **Seller Analytics**: Track sales, popular items, and revenue metrics
- **Subscription Plans**: Choose tier (Basic, Professional, Enterprise) for enhanced visibility

### For Admins
- **Dashboard**: Real-time analytics and platform metrics
- **Approval Queue**: Review pending listings for compliance and quality
- **User Management**: Manage buyer and seller accounts
- **Analytics**: Revenue tracking, commission management, deal pipeline
- **Reporting**: Commission analytics, category trends, seller performance

---

## 🛠️ Technology Stack

### Frontend
- **React** 19.2.5 - Modern UI framework
- **Vite** 8.0.9 - Lightning-fast build tool
- **Tailwind CSS** 3.4.19 - Utility-first CSS framework
- **React Router** 6.30.3 - Client-side routing
- **Zustand** 5.0.12 - Lightweight state management
- **Recharts** 3.8.1 - Data visualization
- **Fuse.js** 7.3.0 - Fuzzy search library
- **React Hook Form** 7.73.1 - Form validation

### Backend (In Development)
- **Node.js** 18+ with NestJS
- **PostgreSQL** 14+ - Database
- **Redis** - Caching
- **Stripe** - Payments
- **SendGrid** - Email

---

## 🚀 Quick Start

### Install & Run
```bash
npm install
npm run dev          # Start dev server at http://localhost:5173
npm run build        # Build for production
npm run lint         # Check code quality
```

### Demo Accounts
- **Buyer**: buyer@example.com | password: 123456
- **Seller**: himal@example.com | password: 123456
- **Admin**: admin@example.com | password: warex@admin

---

## 📚 Documentation

All internal documentation is in the `_internal/` folder (gitignored):

- **`_internal/INDEX.md`** - Navigation guide for all internal docs
- **`_internal/BACKEND-DEVELOPMENT/`** - Backend specifications & roadmap
- **`_internal/ARCHITECTURE-DOCS/`** - Architecture & current implementation
- **`_internal/QA-TESTING/`** - Testing reports & checklists
- **`_internal/AUDIT-REPORTS/`** - Project audits & analysis

Start with `_internal/COMPLETE-AUDIT-SUMMARY.txt` for overview.

---

## 📊 Project Structure

```
src/
├── pages/
│   ├── auth/           # Login, Register
│   ├── member/         # Member dashboards
│   ├── admin/          # Admin dashboards
│   └── public/         # Public pages
├── components/         # Reusable UI components
├── store/             # Zustand state (authStore, appStore)
├── layouts/           # Layout templates
└── data/              # Mock data (to be replaced by APIs)
```

---

## 🔐 Security Notes

- Demo credentials are for testing only (password='123456')
- No real secrets committed to Git
- Use `.env.local` for environment variables (not committed)
- `_internal/` folder is gitignored (won't be public)

---

## 📈 Next Steps

**For Backend Team**: Start with `_internal/BACKEND-DEVELOPMENT/backend-dev-prompt.txt`

**For Frontend Modifications**: Refer to `_internal/ARCHITECTURE-DOCS/code-flow.txt`

**For Project Timeline**: See `_internal/BACKEND-DEVELOPMENT/production-transition-roadmap.txt`

---

**Last Updated**: April 24, 2026 | **Status**: Release-Ready
