# COLIS-19

Parcel delivery web app for Tunisia: send a parcel with an instant price, track it step by step, collect loyalty points, and manage every delivery from a back office.

**Live demo:** https://colis-19.netlify.app

## Features
- **Send a parcel** in three steps (route and service, parcel, sender and recipient) with a live quote: service, size, weight, distance between regions, fragile option and cash on delivery.
- **Tracking** by code (`/suivi/C19-2048-7731`): route progress, status timeline, expected date, courier, shareable link, and a star rating once delivered.
- **Customer space**: shipments filtered by status, loyalty points with progress to a free shipment, totals.
- **Back office**: KPIs (parcels, in transit, delivered, revenue, average rating), search and status filters, move a parcel to its next step, shipments by origin city.
- **French and English**, mobile first, accessible forms and keyboard focus.

This version is a front-end demo: data is kept in the visitor's browser (`localStorage`), nothing is sent to a server. "Try the customer space" and "Try the back office" on the sign-in page (or the links `/connexion?demo=client` and `/connexion?demo=staff`) open both roles without an account; `?lang=en` on any link opens the English version; "Reset the demo" in the back office restores the sample data.

## Stack
React 18, React Router 6, Tailwind CSS 3, Vite, lucide icons. Hosted on Netlify.

```bash
cd frontend
npm install
npm run dev      # http://localhost:5190
npm run build    # output in frontend/dist
```

The first version (2021, React 17 and Material UI) is in the Git history.

Designed and built by [Fourat Abdellatif](https://fourat-abdellatif.netlify.app/).
