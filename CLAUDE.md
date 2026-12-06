# Lumen - context for Claude Code

Student learning dashboard. Next.js 15 App Router, TypeScript, Tailwind 4, shadcn/ui-style components in `src/components/ui`, Firebase Auth + Firestore (client SDK), sonner toasts, Paystack inline checkout.

## Commands
`npm install`, `npm run dev`, `npm run build` (run this and fix every type or lint error).

## Layout
- `/` landing + sign in/up button; `/signin`; protected app under `src/app/(app)`: `/dashboard`, `/topics`, `/assignments`, `/groups`, `/upgrade`
- `src/components/study-provider.tsx`: per-user topics, assignments, completed ids and plan, stored in `users/{uid}`
- `src/components/profile-gate.tsx`: unique username claim (`usernames/{name}`) before the app opens
- `firestore.rules` must be published in the Firebase console for the `onboarding` project

## Ask Claude Code to do next
1. Run `npm run build` and fix any errors (the code was written without being compiled).
2. Move plan upgrades server-side: Paystack webhook + firebase-admin writes `plan`, and tighten rules so users cannot write `plan` themselves.
3. Add tests for `assignmentStatus`, `averageOf` and the Firestore rules (Firebase emulator).
4. Review accessibility (focus order, labels, contrast) and add loading and error boundaries.
