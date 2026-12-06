# Lumen - Student Learning Dashboard
Next.js 15 (App Router, TypeScript), Tailwind 4, shadcn/ui components, Firebase Auth (Google + email/password) and Firestore.

1. `npm install`
2. `.env.local` already holds the Firebase web config (see `.env.example`)
3. Firebase console: enable Google and Email/Password sign-in, create Firestore, publish `firestore.rules`, keep `localhost` in Authorized domains
4. `npm run dev`

Pages: `/` (dashboard), `/topics`, `/assignments`, `/about`, `/signin`. Signed-out visitors are redirected to `/signin`. Completed assignments are saved per user in Firestore (`users/{uid}`).

## Study groups
Create a group, add partners by username, chat in real time and send photos or PDFs. Files are stored inside the Firestore message (images are shrunk in the browser, PDFs up to about 650 KB), so no paid Firebase Storage plan is needed. Publish the updated `firestore.rules` after pulling this change. Every user picks a unique username (3 to 20 letters, numbers or underscores) the first time they sign in.

## Version 2
Landing page with the sign in/up button at `/`, dashboard at `/dashboard`, new accounts start empty, topics and assignments are editable, sonner toasts, loaders and skeletons, page animations, and a Paystack Pro plan (set `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` and `PAYSTACK_SECRET_KEY`; both are in `.env.example`). See `CLAUDE.md` for hand-off notes.
