# MiniERP — Small Business ERP Dashboard

A complete, fully responsive, frontend-only ERP web app (React + TypeScript + Tailwind CSS + Recharts + Lucide icons, shadcn/ui-style components). No backend: all data is seeded in `src/data/seed.ts` (your exact JSON: 30 products, 20 customers, 8 suppliers, 50 orders, 50 invoices, 10 employees) and persisted in `localStorage`, so edits survive refresh. Reset anytime from **Settings**.

## Run it
```bash
npm install
npm run dev      # development server
npm run build    # production build (dist/)
npm run preview  # preview the production build
```

## Demo login
- **Username:** `project`
- **Password:** `project123`
(Shown on the login page; wrong credentials show a red error. Every other page is protected and redirects to login when logged out.)

## Modules (fully integrated)
- **Dashboard** — 6 KPI cards with tooltips & % change, sales-over-time line chart (7d/30d/12m), top-5 products bar chart, sales-by-category donut, revenue-vs-expenses area chart, recent orders & activity, quick actions, and the tip banner.
- **Inventory** — search / category filter / sort, add-edit-delete (with confirmation), In stock/Low/Out badges, low-stock alert banner, mobile card view.
- **Sales** — create multi-line orders with auto tax/total; creating an order **deducts stock and auto-creates an invoice**. Order detail page with status changes.
- **Customers** — CRUD, profile pages with order history & total spent.
- **Purchasing** — suppliers + purchase orders; **Mark Received increases stock and records an expense**.
- **Finance** — Paid/Unpaid/Overdue invoices, mark paid, printable invoice view, revenue/expense/profit summary + chart, expenses list.
- **HR** — employees by department/status with CRUD.
- **Reports** — sales & inventory reports, date-range filter, **Export CSV**.
- **Settings** — company name, currency (EGP/USD/EUR/SAR/AED), tax rate, reset demo data, logout.

## Responsive design
Desktop fixed sidebar (collapsible) · tablet collapsible sidebar · mobile hamburger drawer, single-column KPI cards, full-width charts, full-screen dialogs, card-view tables, 44px touch targets, no horizontal page scroll. Light/dark mode toggle, global search, and a notification bell (low-stock + unpaid/overdue alerts) in the top bar.

## Publish
`npm run build` produces a static `dist/` folder that can be dropped on any static host (Vercel, Netlify, GitHub Pages with SPA fallback to `index.html`).
