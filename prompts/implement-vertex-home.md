# Implement Vertex Home Page

## Goal
Replace the current design-system showcase at `/` with a responsive, faithful implementation of the supplied `design/vertex-home.png` reference.

## Skills and guidance read
- Repository instructions in `AGENTS.md` and `CLAUDE.md`.
- Existing Next.js App Router structure in `app/`.
- Reference image: `design/vertex-home.png`.
- Existing design language and typography in `app/layout.tsx` and `app/globals.css`.

## Inspected code
- `app/page.tsx`: currently renders the Vertex design-system reference sheet.
- `app/globals.css`: contains the warm Vertex palette and responsive layout rules, plus duplicated starter variables that should be simplified for the home page.
- `app/layout.tsx`: already loads Inter and Playfair Display through `next/font/google`; metadata still describes the design system.
- `package.json`: Next 16, React 19, Tailwind 4; no icon library is installed.

## Decisions and assumptions
- The supplied home reference is the visual source of truth.
- Implement the page as semantic HTML and CSS rather than using the screenshot as a flattened background.
- Keep the page static and presentational: search and navigation controls may be visually represented, but they do not need backend behavior yet.
- Use CSS and text-based marks for the small brand/course symbols because no icon dependency exists and no external assets are provided.
- Preserve Playfair Display for editorial headings and Inter for interface/body text.
- Keep the existing light, warm-neutral Vertex visual language and make the page responsive down to mobile.

## Requirements
- Update metadata to describe Vertex learning/search home.
- Implement the visible reference composition:
  - centered desktop shell with subtle diagonal edge pattern;
  - header with Vertex mark, Courses, My Learning, notification icon, and profile avatar treatment;
  - hero badge, large two-line headline, supporting copy, Explore Courses CTA, and search field with keyboard hint;
  - All Courses heading and View all courses link;
  - three course cards for Next.js for Production, Docker Essentials, and TypeScript Deep Dive, including marks, summaries, and metadata rows;
  - weekly-content callout with star mark and warm stepped bar illustration at the bottom of the viewport.
- Match the reference's spacing, warm white background, orange accent, thin peach borders, type hierarchy, card radius, and restrained shadows.
- Use responsive grid/flex rules so cards stack and navigation remains usable on narrow screens.
- Avoid page-level horizontal scrolling and text overflow.
- Give interactive elements semantic HTML, visible focus states, and accessible labels where an icon is used.

## Expected files
- `app/page.tsx`
- `app/globals.css`
- `app/layout.tsx`

## Security considerations
No user data, external API calls, authentication, or server writes are introduced. Search and navigation remain presentational until their routes exist.

## Acceptance criteria
- Opening `/` shows the Vertex home page from the supplied reference rather than the design-system sheet.
- Desktop composition, typography, palette, cards, and hero/search hierarchy closely match the reference.
- The page reflows cleanly at mobile widths without accidental horizontal scrolling.
- `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass.
- A local dev server can start for manual inspection.

## Checks and manual test steps
1. Run `npm run lint`.
2. Run `npx tsc --noEmit`.
3. Run `npm run build`.
4. Start `npm run dev` and open the reported local URL.
5. Verify the header, hero/search region, all three cards, and lower callout at desktop width.
6. Resize to a narrow mobile viewport and verify cards stack, controls remain readable, and no page-level horizontal scroll appears.