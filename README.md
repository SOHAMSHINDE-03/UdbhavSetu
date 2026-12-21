# UdbhavSetu (GovPilot)

**An AI-assisted government innovation procurement platform prototype.** UdbhavSetu is designed to help public-sector departments move from identifying operational problems to discovering startups, evaluating proposals, structuring pilots, tracking evidence, validating outcomes, and considering successful solutions for scale-up.

> **Project status:** This repository currently contains the frontend prototype. The included screens use demonstration/sample data and simulated AI interactions. MongoDB persistence and live Gemini API calls are not implemented in this source snapshot yet.

## Features and functionality

- **Procurement lifecycle overview:** A guided lifecycle spanning Problem, Challenge, Startup, Evaluation, Pilot, KPI, Evidence, Validation, and Scale.
- **Dashboard:** Summary cards and activity views for challenges, startup evaluations, pilots, and scale opportunities (sample data).
- **Challenge creation:** A guided interface for defining government problems and reviewing structured challenge suggestions (currently simulated).
- **Startup discovery:** Startup profiles, capability tags, credentials, eligibility states, and explainable match descriptions (sample data).
- **Proposal evaluation:** Review-oriented screens that emphasize human evaluator decisions rather than automated winner selection.
- **Pilot management:** Pilot scope, milestone, and KPI-oriented views, including illustrative KPI suggestions.
- **Evidence and validation:** Evidence library and validation/report views to represent traceability across the procurement lifecycle.
- **Role-oriented portals:** Separate portal experiences for different participant roles.
- **Responsive interface:** React components styled with Tailwind CSS and reusable UI primitives.

## Technologies used

- **React 19** – component-based user interface
- **TypeScript** – type-safe application code
- **TanStack Start** – application framework and routing foundation
- **TanStack Router** – file-based/routed navigation
- **Tailwind CSS 4** – styling
- **Radix UI** – accessible UI primitives
- **Recharts** – charts and data visualizations
- **React Hook Form and Zod** – form handling and schema validation
- **Vite** – development server and build tooling
- **Lovable** – the project configuration includes Lovable's TanStack/Vite tooling

## Application architecture

The current repository is primarily a frontend prototype:

```text
User
  |
  v
React UI (src/components/govpilot)
  |
  +--> TanStack Start / TanStack Router
  |
  +--> Sample application data (src/lib/govpilot-data.ts)
  |
  +--> Simulated AI suggestion and workflow states
```

### Planned backend architecture

The following is a proposed next step, not part of the current implementation:

```text
React + TanStack Start frontend
          |
          v
TanStack Start server functions / API layer
          |
          +------> MongoDB Atlas
          |        users, challenges, startups, applications,
          |        evaluations, pilots, KPIs, evidence metadata,
          |        audit records
          |
          +------> Google Gemini API
                   challenge drafting, proposal summaries,
                   startup-match explanations, KPI suggestions
```

API credentials and database connection strings should be stored as server-side environment variables and must never be committed to the public repository or exposed in browser code. AI-generated content should remain advisory and subject to authorized human review.

## Prerequisites

- Node.js (use a current LTS release)
- npm
- Git

## Setup and installation

1. Clone the repository:

   ```bash
   git clone https://github.com/<your-username>/UdbhavSetu.git
   ```

2. Move into the project directory:

   ```bash
   cd UdbhavSetu
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

## Run the application

Start the local development server:

```bash
npm run dev
```

Open the local URL printed in your terminal (Vite commonly uses `http://localhost:5173`).

Build the application:

```bash
npm run build
```

Preview a production build:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## Screenshots and demonstration

Add screenshots of the running application to a `screenshots/` directory and embed them here. Suggested captures:

1. `screenshots/dashboard.png` – main dashboard and procurement lifecycle.
2. `screenshots/challenge-creation.png` – challenge creation flow.
3. `screenshots/startup-discovery.png` – startup discovery and match explanations.
4. `screenshots/pilot-management.png` – pilot and KPI management.

You can also add a short walkthrough video or GIF and link it here once uploaded (for example, to a GitHub Release or a project demo page).

## AI development experience – Code0

Code0 was used as an AI-assisted development tool during the development process. It helped accelerate implementation and iteration while the project structure, feature requirements, and final code were reviewed as part of development.

Examples of development tasks supported with Code0 (edit this list to reflect the exact prompts and work you personally completed):

1. **UI scaffolding:** Creating and refining the dashboard layout, navigation, cards, tables, and reusable interface components.
2. **Workflow implementation:** Building the challenge creation and review flow, including form states and progression through the procurement lifecycle.
3. **Startup discovery interface:** Developing startup profile cards, capability tags, eligibility indicators, and match-explanation sections.
4. **Pilot and KPI screens:** Implementing pilot overview components, KPI visualizations, milestone-oriented views, and evidence sections.
5. **Debugging and refinement:** Assisting with TypeScript/React implementation issues, responsive styling, and iterative UI improvements.

> Keep only the tasks that accurately describe how you used Code0. The checked-in project also contains Lovable-specific configuration, so mention Lovable separately if that was the AI development environment you actually used.

## Current limitations and roadmap

- Replace demonstration data with persistent MongoDB collections.
- Connect challenge generation and other AI-assisted workflows to the Google Gemini API through server-side functions.
- Add authentication, role-based authorization, and secure access controls.
- Implement real startup applications, evaluator workflows, pilot milestone updates, and evidence uploads.
- Add audit logging, input validation, error handling, and automated tests.
- Configure and verify a production deployment target compatible with the selected backend runtime.

## Security

- Do not commit `.env` files, API keys, database credentials, or private deployment configuration.
- Keep secrets on the server and use environment variables in the deployment environment.
- If a secret is accidentally pushed to a public repository, revoke/rotate it immediately; deleting it from the latest commit alone is not sufficient.

## Contributing

Contributions, suggestions, and issue reports are welcome. For substantial changes, open an issue first to discuss the proposed improvement.

## License

No license has been added yet. Add a `LICENSE` file before granting others explicit permission to reuse, modify, or distribute this code.
