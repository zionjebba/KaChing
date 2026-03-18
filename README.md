# Kaching — Inventory Management System

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwindcss)
![Recharts](https://img.shields.io/badge/Recharts-2-ff6b6b?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

A full-featured inventory management web application built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Manage products, track stock levels, record sales, and generate reports — all in one clean, fast interface.


## Features

- **Dashboard** — Live stats, revenue charts, stock level overview, and recent sales
- **Products** — Add, edit, and delete products with category filtering and search
- **Inventory** — Adjust stock levels, track incoming/outgoing movements, low-stock alerts
- **Sales** — Cart-style order builder, discount + tax calculator, invoice preview
- **Users** — Manage team members, assign roles (Admin, Manager, Sales, Viewer)
- **Reports** — Date-range filtering, top-selling products, export to CSV/PDF
- **Settings** — Company profile, tax rates, notification preferences, password change

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Next.js 14](https://nextjs.org) | React framework — App Router, file-based routing, layouts |
| [TypeScript](https://www.typescriptlang.org) | Type safety across all data and components |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first styling |
| [Recharts](https://recharts.org) | Charts and data visualisation |
| [Lucide React](https://lucide.dev) | Icon library |

---

## Project Structure

```
kaching/
├── app/
│   ├── layout.tsx               # Root layout — fonts, global providers
│   ├── page.tsx                 # Redirects / → /login
│   ├── globals.css              # Tailwind imports + global styles
│   ├── login/
│   │   └── page.tsx             # Login page (no sidebar)
│   └── (app)/                   # Route group — authenticated pages
│       ├── layout.tsx           # Adds Sidebar + Topbar to all pages
│       ├── dashboard/page.tsx
│       ├── products/page.tsx
│       ├── inventory/page.tsx
│       ├── sales/page.tsx
│       ├── users/page.tsx
│       ├── reports/page.tsx
│       └── settings/page.tsx
├── components/
│   ├── ui/
│   │   └── index.tsx            # Reusable primitives: Button, Card, Modal, Table...
│   ├── layout/
│   │   ├── Sidebar.tsx          # Fixed left navigation
│   │   ├── Topbar.tsx           # Sticky top bar
│   │   └── ToastContainer.tsx   # Floating notifications
│   └── modules/
│       ├── DashboardPage.tsx
│       ├── ProductsPage.tsx
│       ├── InventoryPage.tsx
│       ├── SalesPage.tsx
│       ├── UsersPage.tsx
│       ├── ReportsPage.tsx
│       └── SettingsPage.tsx
└── lib/
    ├── data.ts                  # Types, seed data, helper functions
    └── context.tsx              # Global state (React Context)
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- npm (comes with Node)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/kaching.git
cd kaching

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo credentials

```
Email:    admin@store.com
Password: password123
```

---

## Available Scripts

```bash
npm run dev      # Start development server (with hot reload)
npm run build    # Build for production
npm run start    # Run the production build
npm run lint     # Run ESLint
```

---

## How It Works

### Data flow

All shared state lives in `lib/context.tsx` using React Context. Any page can read or update products, sales, and users without prop drilling:

```tsx
const { products, setProducts, toast } = useApp()
```

### Routing

Next.js App Router maps folders to URLs automatically:

```
app/(app)/products/page.tsx  →  /products
app/(app)/sales/page.tsx     →  /sales
```

The `(app)` route group wraps all authenticated pages in the Sidebar + Topbar layout without affecting the URL.

### Layouts

Two nested layouts handle the structure:

1. `app/layout.tsx` — loads fonts, wraps everything in `<AppProvider>`
2. `app/(app)/layout.tsx` — adds the sidebar and topbar to authenticated pages

---

## Customisation

### Adding a new page

1. Create `app/(app)/your-page/page.tsx`
2. Create `components/modules/YourPage.tsx` with the page content
3. Add a nav item to `components/layout/Sidebar.tsx`

### Connecting a real database

Replace the seed data in `lib/data.ts` and the state initialisation in `lib/context.tsx` with API calls to your backend. The rest of the app does not need to change.

---

## Roadmap

- [ ] Authentication with NextAuth.js
- [ ] Database integration (PostgreSQL + Prisma)
- [ ] Real PDF invoice generation
- [ ] CSV export for reports
- [ ] Dark mode toggle
- [ ] Mobile responsive improvements

---

## License

MIT — free to use, modify, and distribute.

---

## Acknowledgements

Built with [Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com), [Recharts](https://recharts.org), and [Lucide](https://lucide.dev).