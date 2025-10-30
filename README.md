# Financial Dashboard

A modern financial tracking application built with React, TypeScript, and Vite. Track your income and expenses with a beautiful, responsive interface.

## Features

- 💰 **Transaction Management**
  - Add, edit, and delete financial transactions
  - Categorize transactions (income/expenses)
  - Track transaction dates and descriptions

- 📊 **Financial Analytics**
  - Real-time summary cards (income, expenses, balance)
  - Monthly chart visualization
  - Transaction filtering by date and category

- 🎨 **Modern UI/UX**
  - Clean, responsive design
  - Dark/light theme support
  - Bilingual support (Thai/English)
  - Toast notifications
  - CSV export functionality

## Tech Stack

- ⚛️ React 18
- 📝 TypeScript
- ⚡ Vite
- 🎨 TailwindCSS
- 🧩 Shadcn/UI (Radix UI)
- 🔄 React Query
- 🛣️ React Router
- 🌐 i18next (Internationalization)

## Getting Started

### Prerequisites

- Node.js (Latest LTS version recommended)
- npm, yarn, or bun package manager

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/KrisB612/Test2-Vibe-BackendWS3.git
   cd Test2-Vibe-BackendWS3
   ```

2. Set up the backend:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npx prisma migrate dev --name init
   npx prisma generate
   ```

3. Start the backend server:
   ```bash
   npm run dev
   ```

4. In a new terminal, install frontend dependencies:
   ```bash
   cd ..
   npm install
   ```

5. Start the frontend development server:
   ```bash
   npm run dev
   ```

6. Open your browser and visit `http://localhost:5173`

The backend will run on port 4000 by default and the frontend will use port 5173.

## Project Structure

```
backend/
├── prisma/        # Prisma schema and migrations
├── src/           # Backend source code
│   ├── routes/    # Express route handlers
│   ├── lib/       # Utilities and database client
│   ├── middleware/ # Express middleware
│   └── schemas/   # Validation schemas
└── .env           # Backend environment variables

src/
├── components/     # Reusable UI components
│   └── ui/        # Shadcn UI components
├── pages/         # Page components
├── lib/           # Utilities and helpers
├── types/         # TypeScript type definitions
└── hooks/         # Custom React hooks
```

## Environment Variables

### Frontend (.env.development)

```env
VITE_USE_BACKEND=true          # Enable/disable backend integration
VITE_API_URL=http://localhost:4000/api  # Backend API URL
```

### Backend (.env)

```env
DATABASE_URL="file:./dev.db"   # SQLite database location
PORT=4000                      # Backend server port
```

### Backend Health Checks

The backend provides health check endpoints to monitor the application status:

1. Basic health check:
   ```
   GET http://localhost:4000/
   Response: { "ok": true }
   ```

2. Detailed health status:
   ```
   GET http://localhost:4000/health
   Response: {
     "status": "ok" | "error",
     "timestamp": "ISO date",
     "uptime": number,
     "database": {
       "status": "ok" | "error",
       "message": "error message if any"
     },
     "memory": {
       "heapUsed": "MB",
       "heapTotal": "MB",
       "external": "MB",
       "rss": "MB"
     }
   }
   ```

### Startup Verification

When the backend starts, it performs several checks:
1. Database connection test
2. Environment configuration validation
3. Port availability check
4. CORS configuration verification

You should see checkmarks (✓) in the console output confirming each step.

### Automated Health Checks

The backend includes automated tests for health monitoring. To run the tests:

```bash
cd backend
npm test           # Run tests once
npm run test:watch # Run tests in watch mode
npm run test:coverage # Run tests with coverage report
```

The tests verify:
1. Basic health endpoint (`/`)
2. Detailed health metrics (`/health`)
3. Database connection status
4. Memory usage metrics
5. Response times and performance
6. Concurrent request handling

The test suite uses:
- Vitest for test running and assertions
- Supertest for HTTP endpoint testing
- Coverage reporting with v8

Test results and coverage reports are generated in the `backend/coverage` directory.

## Available Scripts

- `dev` - Start development server
- `build` - Build for production
- `build:dev` - Build for development
- `preview` - Preview production build
- `lint` - Run ESLint

### Features in Detail

### Storage Modes

The application supports two storage modes:
1. Local Storage (default) - Data is stored in the browser's localStorage
2. Backend Mode - Data is stored in a SQLite database through a REST API

To switch between modes:
- Set `VITE_USE_BACKEND=true` in `.env.development` for backend mode
- Set `VITE_USE_BACKEND=false` or remove it for local storage mode

The backend mode provides:
- Persistent storage across browsers and sessions
- Data filtering on the server
- CSV export directly from the database
- Better scalability for large datasets

### Transaction Management
- Add new transactions with amount, type, category, and description
- Edit existing transactions
- Delete transactions
- Configurable storage (local or backend)

### Analytics
- Real-time financial summary
- Monthly transaction overview chart
- Filterable transaction list
- Export data to CSV

### User Interface
- Responsive design for mobile and desktop
- Dark/light theme toggle
- Thai/English language switch
- Interactive filters and date selection
- Toast notifications for user feedback

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## GitHub Copilot policy and enforcement

This repository includes a lightweight Copilot policy and an automated check that runs on Pull Requests.

- See `.github/COPILOT_POLICY.md` for the human-readable policy and guidance.
- The workflow `.github/workflows/copilot-policy-check.yml` runs on PRs and executes a script that scans changed files for common Copilot fingerprints (for example, comments mentioning Copilot or "Generated by Copilot").
- If such fingerprints are found, the action requires the PR description to include a Copilot sign-off line such as `Copilot: used and reviewed by @your-username` or `Copilot: not used`.

This guardrail helps ensure transparency and that AI-assisted code is properly reviewed before merging.

## Recommended branch protection (optional automated setup)

You can require reviews and code-owner approvals for critical branches (recommended for `main`). There are two ways to apply recommended branch protection:

1. Manual instructions (quick):

  - Go to your repository on GitHub -> Settings -> Branches -> Branch protection rules -> Add rule
  - Enter `main` (or your protected branch name) as the branch pattern
  - Recommended settings:
    - Require pull request reviews before merging (set required approving reviews to `1` or `2`)
    - Require review from Code Owners
    - Require status checks to pass before merging (select the CI checks you use)
    - Include administrators (enforce for admins)

2. Automated (one-time, requires admin token):

  There's a workflow that can apply recommended settings for you. It's a manual workflow (run once) and requires a personal access token with `repo` admin permissions stored in the repository secret `ADMIN_GITHUB_TOKEN`.

  - Create a Personal Access Token (classic) with `repo` scopes and copy it.
  - In GitHub: Settings -> Secrets -> Actions -> New repository secret, name it `ADMIN_GITHUB_TOKEN` and paste the token.
  - Run the workflow "Apply Branch Protection" from the Actions tab and set the branch (default: `main`).

  The workflow to run is: `.github/workflows/set-branch-protection.yml`

Notes
- The automated workflow uses the token you provide to call the GitHub REST API and set protection rules. Only run it if you trust the token and understand it will modify branch protection settings.
- If you want me to automatically enable branch protection through an action without a manual token (not recommended), I can provide an alternate flow but it requires repository admin permissions and configuration changes.
