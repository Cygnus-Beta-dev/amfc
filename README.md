# Three Product Prototypes — FieldSuite Labs

Frontend-only demo application for three branded SaaS concepts:

- **ContractCare** — AMC and maintenance management
- **WorkProof** — field service and proof-of-work
- **TowerOps** — telecom tower site maintenance

## Stack

- Next.js App Router (JavaScript)
- React
- Tailwind CSS 4
- shadcn/ui setup with Lucide icon library
- lucide-react
- Recharts (available for additional charts)
- Sonner notifications

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Routes

- `/` — product selection
- `/contractcare` — AMC dashboard
- `/workproof` — field operations dashboard
- `/towerops` — telecom maintenance dashboard

Each product has its own sidebar and feature routes. All data and actions are illustrative frontend demo behavior. There is no API, database, production authentication, payment flow or live notification service.

## Deploy to Vercel

Import this repository into Vercel and use the default Next.js build settings. The project can be deployed as one app with three product paths. If separate Vercel projects are desired later, connect the same repository and configure a product-specific root redirect for each deployment.

## Demo data

Sample businesses, phone numbers, site IDs, technician records and equipment readings are fictional and are included only to demonstrate the UI. Tower site equipment configurations are editable examples, not a universal site rule.

## Feature routes

### ContractCare
- `/contractcare/customers` and `/contractcare/customers/[id]`
- `/contractcare/equipment`
- `/contractcare/contracts`, `/contractcare/contracts/new`, `/contractcare/contracts/[id]`
- `/contractcare/services`
- `/contractcare/renewals`

### WorkProof
- `/workproof/jobs`, `/workproof/jobs/new`, `/workproof/jobs/[id]`
- `/workproof/technicians`
- `/workproof/technician` and `/workproof/technician/jobs/[id]`
- `/workproof/reports`

### TowerOps
- `/towerops/sites` and `/towerops/sites/[id]`
- `/towerops/equipment`
- `/towerops/work-orders` and `/towerops/work-orders/[id]`
- `/towerops/technicians`
- `/towerops/reports`

## Notes

- The prototype forms use local React state. Refreshing or navigating away can reset newly entered records; the original sample data remains in the source files.
- File selection is a local browser demo only. No files are uploaded to a server.
- Any generated reports, status changes or notifications are mock interactions.
