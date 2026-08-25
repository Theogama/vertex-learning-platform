# Add Clerk Authentication

## Goal
Add Clerk authentication to the existing Next.js App Router application and expose clear sign-in, sign-up, and signed-in user controls from the homepage.

## Skills and guidance read
- `clerk`
- `clerk-setup`
- `clerk-cli`
- Repository guidance in `AGENTS.md`

## Inspected code
- `package.json`: Next.js 16.3.2, npm project, no Clerk dependency.
- `app/layout.tsx`: root layout currently renders children directly inside `body`.
- `app/page.tsx`: homepage header contains a placeholder profile avatar button.
- No `proxy.ts`, `middleware.ts`, `.env*`, or `components.json` exists.

## Decisions and assumptions
- This is an existing Next.js project, so initialization should use the linked Clerk app ID and npm detection.
- The Clerk native CLI is installed but crashes immediately on Windows with exit code `-1073741795`; manual setup will follow the official Next.js integration equivalent after the CLI attempt.
- The app remains publicly browsable. Only authentication controls are added; no routes are protected by this request.
- Clerk secret values are not read or printed. A committed `.env.example` will document required variable names only.

## Expected files
- `package.json` and `package-lock.json`: add `@clerk/nextjs`.
- `app/layout.tsx`: add `ClerkProvider` inside `body`.
- `app/page.tsx`: use Clerk `Show`, `SignInButton`, `SignUpButton`, and `UserButton` in the header.
- `proxy.ts`: add Clerk middleware/proxy with the required `/(api|trpc)(.*)` and `/__clerk/:path*` matchers.
- `.env.example`: document `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` without values.

## Requirements
- Use `@clerk/nextjs`, never `@clerk/clerk-react`.
- Keep `ClerkProvider` inside `body`, not around `html`.
- Do not expose `CLERK_SECRET_KEY` to client code.
- Preserve the existing visual language and layout.
- Show sign-in and sign-up actions while signed out and `UserButton` while signed in.

## Security considerations
- No secret values are added to source control or client components.
- No protected routes or server auth reads are introduced without a feature requiring them.

## Acceptance criteria
- TypeScript and ESLint pass.
- Next.js build passes.
- Homepage renders without auth errors when publishable key is configured.
- Signed-out users can see sign-in and sign-up controls.
- Signed-in users can see the Clerk user button.
- Proxy matcher includes `/__clerk/:path*` exactly once after `/(api|trpc)(.*)`.

## Checks
- `npm install @clerk/nextjs`
- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`
- `clerk doctor` if the CLI becomes executable

## Manual test
1. Put valid Clerk development keys in `.env.local`.
2. Run `npm run dev`.
3. Confirm Sign in and Sign up are visible while signed out.
4. Complete sign-up from the nav and confirm the profile icon appears.
5. Open the profile icon and confirm Clerk account controls render.
