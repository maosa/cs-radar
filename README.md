# CS Radar

> **Retired: December 2026.** This repository is kept as a reference. There is no live deployment, and the hosting (Vercel) and database (Supabase) projects have been deleted.

CS Radar was a workspace I designed, built and used every day as a Client Success Manager at Access Infinity, from July 2025 to December 2026. It brought together the parts of customer-success work that usually live in separate spreadsheets and notes: weekly tasks, project status, monthly account-health reviews, and stakeholder maps for each client. A manager could follow along and comment.

## Why it's no longer live

I left Access Infinity on 4 December 2026 for a new role. CS Radar was a personal tool, not a company system, so it was shut down when I left:

- All production data was exported (CSV files and a full database dump) and handed over to Access Infinity.
- The Vercel and Supabase projects were then deleted.
- **This repository contains no client data.** Client names in the docs have been replaced with fictional ones, and the screenshots below have names, people and comments blurred.

## Screenshots

Taken from real use in September 2026, with client names, people and project details blurred.

### My Tasks
A weekly task list, tagged by product and project, with completed and flagged states.

![My Tasks](docs/screenshots/my-tasks.png)

### Project Tracker
A one-line weekly status for each project.

![Project Tracker](docs/screenshots/project-tracker.png)

### Account Health
A monthly risk assessment for each client account, with CS lead and client partner comments.

![Account Health](docs/screenshots/account-health.png)

### Buyer Matrix
The stakeholders at a client account, mapped to buying roles.

![Buyer Matrix](docs/screenshots/buyer-matrix.png)

### Settings
Account details, the project list, optional modules, and client accounts.

![Settings](docs/screenshots/settings.png)

![Settings: Account Health](docs/screenshots/settings-account-health.png)

## What it did

- **My Tasks.** Tasks are organised into weeks, and you can move between past and future weeks. Each task has a product area and a project. Tasks can be marked complete, flagged, or moved to another week, and can be filtered, grouped and reordered by drag and drop. Each task also has private notes and a comment thread.
- **Project Tracker.** A short weekly status line for each project, so you can see how a project developed over the weeks.
- **Account Health.** A monthly checklist of risk questions for each client account, covering engagement, stakeholders, strategic fit, operational and commercial risk, plus a risk matrix. Each answer has a comment from the CS lead and one from the client partner. Renewal date, last engagement and engagement type are tracked too. You can copy the previous month's answers forward.
- **Buyer Matrix.** One row per stakeholder at each client, marking their roles: economic buyer, technical buyer, user buyer, coach/champion, gatekeeper, influencer.
- **Manager view.** A user invites a manager by email. The manager gets read-only access to that user's workspace and can comment, and comments appear in real time.
- **CSV export** for tasks, project tracker and account health.

## Tech stack

- **Next.js 16** (App Router): server components and server actions
- **Supabase**: PostgreSQL with row-level security, Auth, Realtime
- **TanStack Query v5**: client-side caching and optimistic updates
- **Tailwind CSS v4**
- **@dnd-kit**: drag-and-drop reordering
- Hosted on **Vercel** while it was live

The design and implementation notes I wrote while building the app are in [`SPEC.md`](SPEC.md).

## Running it yourself

The code still works if you want to run your own copy.

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project (the free tier is enough)

### Setup

```bash
git clone https://github.com/maosa/cs-radar.git
cd cs-radar
npm install
```

Create a file called `.env.local` in the project root with the variables below, then start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Put these in `.env.local`, one per line (`NAME=value`). The file is gitignored, so your keys stay out of the repo.

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_AUTH_ENFORCED=true
NEXT_PUBLIC_SITE_URL=http://localhost:3000
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `NEXT_PUBLIC_AUTH_ENFORCED` | `true` to require login; `false` disables auth (local dev only) |
| `NEXT_PUBLIC_SITE_URL` | The app's URL, used in auth email links |
| `SUPABASE_SERVICE_ROLE_KEY` | Only used by `scripts/import-tasks.mjs`. Never commit it. |

### Database

Migrations were applied by hand in the Supabase SQL editor while the app was live. To set up a new database:

1. Run `supabase/schema.sql`.
2. Run `supabase/auth_enforcement.sql` and the `add_*` and `fix_*` scripts in `supabase/`. Skip `schema_open_mode.sql`: it disables login and was only for early local development.
3. Run the files in `supabase/migrations/`: the timestamped ones in order, then the rest.

### Importing tasks from CSV (optional)

```bash
TARGET_EMAIL=you@example.com npm run import
```

This reads `tasks_archive.csv` from the project root. The expected columns are described in [`scripts/import-tasks.mjs`](scripts/import-tasks.mjs).

## Author

Built by Andreas Maos.
