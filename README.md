# MELORA

**Your day, thoughtfully handled.**

MELORA is a proactive personal AI companion designed to help people remember, organize, and follow through on everyday responsibilities. It brings tasks, reminders, events, notes, goals, and natural voice interaction into one calm, dependable experience.

> Product status: frontend foundation is being built. Features described as planned are not represented as completed backend capabilities.

## Current web preview — verified scope

The current web client is a **local-first frontend preview**, not a connected production account.

| Area | Current behavior | Production integration |
|---|---|---|
| Tasks | Create, search, complete, remove; saved in this browser | Not connected |
| Notes | Create and delete; saved in this browser | Not connected |
| Goals | Create and delete; initial progress is 0% | Not connected |
| Calendar | Honest disconnected state; no invented events | Not connected |
| AI assistant | Shows the entry point and clearly reports that AI is not connected | Not connected |
| Voice input | Visible but disabled until a voice service exists | Not connected |
| Authentication | No account or login flow is claimed | Not connected |
| Reminders and notifications | Not active; no fake delivery status | Not connected |

Local workspace data uses browser localStorage on this device only. Clearing browser data can remove it. It is not synchronized, backed up, encrypted as an account service, or available on another device. Do not enter sensitive information into this preview.

The dashboard uses empty states instead of sample tasks, fake reminders, fabricated calendar events, or invented focus statistics. The companion illustration is an original inline SVG. The application shell is intentionally excluded from search indexing until public marketing pages and authenticated private routes are separated.

## Frontend quality baseline

- Intentional MELORA identity and token-driven styling.
- Responsive workspace navigation and layouts for desktop, tablet, and mobile.
- Keyboard-visible focus, semantic controls, and reduced-motion support.
- Browser-local persistence with explicit local-only status.
- No external font request; system font stacks avoid a blocking third-party font fetch.
- Page metadata and social metadata; private workspace is noindex by design.
- GitHub Actions runs lint, TypeScript checking, and a production build.

## Product principles

- **Dependable, not noisy:** proactive assistance with user-controlled timing, quiet hours, frequency limits, and opt-outs.
- **Human-first:** natural language, clear confirmations, useful defaults, and concise clarification when information is missing.
- **Private by design:** collect the minimum data needed; provide understandable controls for access, export, correction, and deletion.
- **Honest capability boundaries:** never imply a reminder, message, call, or integration ran unless its delivery was confirmed.
- **Accessible everywhere:** responsive web and mobile experiences, keyboard support, readable contrast, and reduced-motion support.

## Applications

| Client | Technology | Responsibility |
|---|---|---|
| Web | Next.js, React, TypeScript | Responsive dashboard and browser experience |
| Mobile | Flutter, Dart | Android and iOS experience |
| Shared contracts | TypeScript/OpenAPI (planned) | Stable API schemas and client integration |

The web and Flutter clients will remain separate applications backed by shared APIs and domain services. Business rules should live in the backend, not be duplicated across clients.

## Experience roadmap

- Daily overview and assistant entry point
- Tasks, priorities, due dates, and completion
- Reminders and recurring schedules
- Calendar and events
- Notes, goals, and habits
- Natural-language text and voice input
- Personal memory with inspection and deletion controls
- Optional outbound calls and messaging through approved providers
- Integrations and automation with explicit user consent

## Visual identity

| Token | Value | Usage |
|---|---|---|
| Midnight Black | `#050606` | Primary surfaces and application shell |
| Frost White | `#F5F3EF` | Text and light surfaces |
| Neon Lime | `#C8FF00` | Primary actions and active states |
| Royal Gold | `#D4AF37` | Restrained premium accent |

The interface should feel premium, confident, and calm. Use the mascot selectively for brand and assistant moments, not as decoration on every data screen.

## Frontend foundation

The initial web client uses the Next.js App Router, React, TypeScript, and a token-based CSS system. Components are organized by responsibility, and interactive prototype data is kept separate from future API integration.

### Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Architecture direction

The intended backend is a modular application with domain services for identity, tasks, reminders, calendar, notes, memory, AI orchestration, and integrations. Durable scheduling must run through persistent jobs/workers; in-memory timers inside serverless functions are not a reliable reminder system.

MCP may provide a controlled tool-integration interface for AI agents. It does not replace the API, authorization, domain services, or database. AI tools must call validated application services; unrestricted database or arbitrary-code tools are out of scope.

## Security and privacy requirements

- No plaintext passwords, secrets, or API keys in source control.
- Enforce authentication and per-user authorization on every private resource.
- Validate all inputs at trust boundaries and use parameterized database access.
- Keep provider credentials server-side; never expose privileged keys to browser clients.
- Obtain consent before calls, messages, or other consequential actions.
- Provide opt-out, quiet hours, bounded retries, and an auditable action history.
- Minimize stored personal data and document retention/deletion behavior.
- Do not claim production security or compliance without evidence and review.

## Engineering standards

- Small, focused modules with descriptive names and explicit types.
- Separation of presentation, application logic, and infrastructure.
- KISS and DRY without premature abstraction; SOLID where useful.
- Accessible semantics, responsive layouts, and reduced-motion support.
- Unit, integration, and end-to-end tests for meaningful user journeys.
- Dependency review, secure defaults, error handling, observability, and documentation.
- Meaningful commits that describe the change.

## Deployment

The intended web workflow is **GitHub → Vercel**: commits to the connected repository trigger deployments. Preview and production deployments must be verified rather than assumed. Flutter builds and mobile store releases follow a separate pipeline.

## Decisions still open

These choices must be evaluated before backend implementation; they are not silently assumed:

- Database and region (PostgreSQL/Supabase versus Oracle)
- Authentication provider and session model
- Backend runtime and durable job/worker infrastructure
- AI model/provider routing and budget controls
- Telephony and messaging providers, India coverage, pricing, and eligibility
- Retention, backup, export, and deletion policies

Open-source code does not make phone numbers, PSTN minutes, hosting, AI inference, or app-store distribution free. Provider capabilities and costs must be verified before selection.

## Repository structure (target)

```text
apps/
  web/                 # Next.js web client (initial frontend)
  mobile/              # Flutter Android/iOS client
services/
  api/                 # Application API
  ai-agent/            # AI orchestration and tool policies
  reminders/           # Durable scheduling and delivery workers
  calling/             # Approved telephony provider adapters
packages/
  api-contracts/       # Shared request/response contracts
  design-tokens/       # Shared brand tokens
database/
  migrations/
docs/
.github/
```

The structure may evolve as implementation clarifies boundaries; avoid empty placeholder packages.

## Delivery sequence

1. Web design system and usable frontend foundation.
2. Mobile foundation and shared API contracts.
3. Identity, user profile, and secure persistence.
4. Tasks, events, reminders, notes, and durable scheduling.
5. AI assistant, voice, memory controls, and integrations.
6. Calling/messaging adapters, observability, security review, and release readiness.

---

MELORA is built to help people follow through—not to create more notifications.
