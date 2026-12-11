# MELORA web frontend

## Product experience

MELORA is a personal AI life companion. The web workspace is organised around a calm daily overview and focused areas for the user's life:

- Home dashboard and quick capture.
- AI Companion entry point.
- Tasks, reminders and calendar.
- Notes and goals & habits.
- Automation templates.
- Call Centre.
- Integrations.
- Personal memory controls.
- Activity analytics.

## Brand and visual system

- Frost White \`#F5F3EF\`: page canvas and calm surfaces.
- Neon Lime \`#C8FF00\`: primary actions, selected navigation and progress.
- Royal Gold \`#D4AF37\`: premium accents and supporting icon details.
- Pearl-white companion robot with a dark expressive face, lime eyes and restrained gold details.
- Warm neutral borders, soft elevation, deliberate whitespace and a consistent icon family.
- System font stacks avoid a third-party font dependency and external font blocking.

## Current functional scope

The current browser preview supports:
- Creating and deleting tasks, toggling completion, and priority display.
- Creating and deleting notes.
- Creating goals and adjusting progress in 10% increments.
- Creating, completing and deleting local reminders.
- Creating and deleting local calendar events.
- Search filtering for tasks.
- Local workspace persistence with defensive parsing and validation.
- Responsive navigation, light/dark appearance toggle, notification empty state, and honest unavailable-service messaging.
- Dashboard metrics derived from the user's locally stored records only.

All browser data is stored in localStorage on the current browser/device. It is not account-synchronised, backed up or suitable for sensitive information. Browser-local reminders do not deliver push notifications, emails or phone calls.

## Integrations not yet connected

The UI must not claim these are active until a real service is configured and verified:
- AI chat, voice conversation and file understanding.
- Authentication, user accounts and cloud database persistence.
- Push, email, messaging and phone reminders.
- External calendar synchronisation.
- Automation execution and webhooks.
- Outbound calling.
- Persistent AI memory and third-party integrations.

The UI exposes these product areas with explicit connection states rather than fabricated success.

## Responsive and accessibility standards

- Desktop sidebar becomes an off-canvas navigation on smaller screens.
- Dashboard columns collapse at tablet and mobile breakpoints.
- Keyboard-visible focus, semantic labels and reduced-motion support.
- Touch-friendly action targets and no intended horizontal overflow.
- Empty, disabled and connection states explain what is unavailable.

## Quality gates

\`\`\`bash
npm install
npm run lint
npm run typecheck
npm run build
\`\`\`

GitHub Actions runs lint, TypeScript checking and a production build on pushes and pull requests to \`main\`.

## Component boundaries

- \`app/layout.tsx\`: document metadata, viewport and global styles.
- \`app/page.tsx\`: route entry point.
- \`components/brand-mark.tsx\`: MELORA monogram and wordmark.
- \`components/melora-companion.tsx\`: signature robot illustration.
- \`components/dashboard-shell.tsx\`: workspace sections and local interactions.
- \`app/globals.css\`: tokens, component styling, breakpoints and reduced motion.

## Next production engineering phases

1. Add a typed backend API and authenticated user boundary.
2. Replace browser-only storage with per-user database persistence and migrations.
3. Implement AI orchestration with server-side secrets, quotas, rate limits and safe tool permissions.
4. Implement a reliable reminder scheduler, delivery provider, retry policy, quiet hours and opt-out.
5. Add calendar OAuth and event synchronisation.
6. Add an automation engine with idempotent jobs, audit logs and failure recovery.
7. Add consent-based telephony only after provider, identity and regional compliance review.
8. Add end-to-end tests, accessibility audits, performance budgets and operational monitoring.
