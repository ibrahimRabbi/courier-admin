# MyCourier — Admin / Moderator Panel
Next.js (Pages Router) panel with dummy data. Role-based routes: Admin (full access) and Moderator (parcels + merchant approval), matching the merchant panel's purple theme (#7c3aed / #faf5ff).

## Run
```bash
npm install
npm run dev
```

## Login (dummy)
| Role | Email | Password |
|---|---|---|
| Admin | admin@mycourier.com | admin123 |
| Moderator | moderator@mycourier.com | mod123 |

## Routes
- Admin: `/dashboard` `/merchants` `/parcels` `/riders` `/hubs` `/payouts` `/staff` `/settings`
- Moderator: `/dashboard` `/merchants` `/parcels` (riders/hubs/payouts/staff/settings are Admin-only — restricted page with explanation)

## Structure
- `pages/` — routes (role-guarded in `_app.tsx` via zustand auth store)
- `src/data/` — dummy data: merchants, parcels, riders, hubs, payouts, staff
- `src/store/` — zustand store for auth + dashboard state
- `src/components/` — Layout, Sidebar, widgets
