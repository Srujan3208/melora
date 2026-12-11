# Web frontend

## Stack

- Next.js App Router
- React 19
- TypeScript with strict checking
- CSS custom properties for the MELORA design tokens
- Lucide icons

## Current experience

The first frontend slice establishes the visual language and the primary workspace:

- Responsive application shell and workspace navigation
- Daily overview with assistant entry point
- Task list, completion state, filtering, and add-task dialog
- Upcoming-event preview
- Calendar, notes, and goals section entry points
- Mobile navigation and responsive layouts
- Reduced-motion support and keyboard-visible focus states

## Prototype boundaries

This initial slice is a frontend prototype. Task changes are held in client-side component state and reset on reload. Assistant submission returns an explicit prototype message. Voice input, account authentication, calendar synchronization, server persistence, scheduled notifications, and external integrations are not connected yet.

Do not present this UI state as production persistence or a delivered AI/reminder service. Backend integration will replace the prototype state through typed API contracts and authenticated application services.

## Local workflow

```bash
npm install
npm run dev
```

Quality gates:

```bash
npm run lint
npm run typecheck
npm run build
```

## Component boundaries

- `app/layout.tsx`: document metadata and global stylesheet.
- `app/page.tsx`: route entry point.
- `components/brand-mark.tsx`: reusable identity mark.
- `components/dashboard-shell.tsx`: interactive workspace shell and section composition.
- `app/globals.css`: design tokens, component styles, responsive breakpoints, and reduced-motion rules.

As the application grows, split task, calendar, notes, goals, and assistant experiences into focused feature components and move data access into typed client services. Avoid adding abstractions before there is a real integration to support.
