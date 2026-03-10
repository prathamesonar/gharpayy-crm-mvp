# Gharpayy CRM - Lead Management System MVP

This repository contains the Minimum Viable Product (MVP) for the internal Gharpayy Lead Management System (CRM). 
The goal of this CRM is to resolve manual lead tracking issues by centrally capturing, assigning, and processing prospective PG tenants.

## Setup & Execution (Local)

This project is built using React 18, TypeScript, and Vite.

1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Run Development Server:**
   ```bash
   npm run dev
   ```
3. **View Application:** Open your browser to `http://localhost:5173/`

*Note: For the scope of this MVP, the database backend (Supabase) is fully mocked/simulated using an asynchronous LocalStorage service wrapper (`src/services/db.ts`). This ensures the app is fully interactive locally without needing external database provisioning or API keys, while the data-fetching layer (`@tanstack/react-query`) operates exactly as it would within a production environment.*

## Key Features

1. **Lead Capture Portal (`/capture`)**: A public-facing form simulating inbound leads (Website, WhatsApp, Social Media).
2. **Automated Lead Assignment**: Leads are automatically assigned to predefined agents (Alice, Bob, Charlie) using a mock round-robin system.
3. **Interactive Sales Pipeline (`/pipeline`)**: An aesthetic Drag-and-Drop Kanban board to intuitively move leads through the sales journey.
4. **Visits Management (`/visits`)**: Schedule property visits attached to specific leads and record visit outcomes.
5. **Dashboard Analytics (`/dashboard`)**: A high-level view showing total leads, visits scheduled, conversions, and a visual distribution chart.

##  System Architecture & Database Design

When moving this MVP to production using a real backend layer like **Supabase (PostgreSQL)**, the database schemas should be structured as follows:

### Core Tables:

**1. `agents`**
- `id` (UUID, Primary Key)
- `name` (String)
- `email` (String)
- `role` (Enum: 'agent', 'manager')

**2. `leads`**
- `id` (UUID, Primary Key)
- `name` (String)
- `phone` (String)
- `source` (Enum: 'Website', 'WhatsApp', 'Social Media')
- `status` (Enum: 'New Lead', 'Contacted', 'Requirement Collected', 'Property Suggested', 'Visit Scheduled', 'Visit Completed', 'Booked', 'Lost')
- `assigned_agent_id` (UUID, Foreign Key -> `agents.id`)
- `created_at` (Timestamp)
- `last_activity_at` (Timestamp)

**3. `properties`**
- `id` (UUID, Primary Key)
- `name` (String)
- `location` (String)

**4. `visits`**
- `id` (UUID, Primary Key)
- `lead_id` (UUID, Foreign Key -> `leads.id`)
- `property_id` (UUID, Foreign Key -> `properties.id`)
- `scheduled_at` (Timestamp)
- `outcome` (Enum: 'Pending', 'Booked', 'Considering', 'Not Interested')

##  Scalability Considerations

To scale this platform to support 30+ internal users, 100+ owners, and 10k+ daily visitors:

1. **Database & Security (Supabase):**
   - **Row Level Security (RLS)**: Enforce strict PostgreSQL RLS policies. Agents must only be able to SELECT/UPDATE rows in the `leads` table where `assigned_agent_id` matches their authenticated `auth.uid()`, preventing cross-access of sensitive tenant data.
   - **Connection Pooling**: Utilize PgBouncer (native to Supabase) to manage connections securely during high-traffic spikes from the public intake portals.
2. **Edge Computing & Integration:**
   - **Supabase Edge Functions**: Process incoming webhooks (e.g., from WhatsApp Business API or Typeform) in lightweight, globally distributed Edge Functions to normalize payload data and insert rows instantly into the database, rather than passing through a heavy monolithic server.
3. **Frontend Performance Strategy:**
   - **Code Splitting**: Utilize `React.lazy()` or a meta-framework (Next.js) to split JavaScript bundles by route (e.g., loading the heavy DND libraries only when navigating to `/pipeline`).
   - **Pagination**: Implement cursor-based pagination for the `/leads` data grid to prevent memory leaks when the DB holds thousands of historical records.
4. **Resilience & Fault Tolerance:**
   - Add Queueing logic (like Redis) in front of the database if inbound lead velocity exceeds DB insert limits during massive marketing campaigns to prevent dropped leads.

---
*Built with React, TailwindCSS, shadcn/ui, TanStack Query, and Recharts.*
