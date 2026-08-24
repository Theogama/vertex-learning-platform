# Implement Vertex Design System

## Goal
Replace the default Next.js starter screen with a responsive, faithful implementation of the supplied `design/vertex-designsystem.png` reference as the first screen of the app.

## Skills and guidance read
- Repository instructions in `AGENTS.md` and `CLAUDE.md`.
- Existing Next.js App Router structure in `app/`.
- Reference image: `design/vertex-designsystem.png`.

## Inspected code
- `app/page.tsx`: untouched create-next-app starter page.
- `app/globals.css`: Tailwind v4 import with starter light/dark variables and Arial body fallback.
- `app/layout.tsx`: Geist/Geist Mono font setup and starter metadata.
- `package.json`: Next 16, React 19, Tailwind 4; no icon package or other UI library.

## Decisions and assumptions
- The reference image is the source of truth for visual design and content.
- Build the board as a real responsive page, not a flattened image, so tokens and components remain inspectable and usable.
- Use CSS variables and semantic class names in `globals.css`; keep page composition in `app/page.tsx`.
- Use CSS-drawn simple marks where appropriate and avoid adding a dependency just for icons; preserve recognizable outline/filled icon samples with accessible labels.
- Load Playfair Display and Inter through `next/font/google` in the root layout to match the reference typography.
- Preserve the existing Next.js and Tailwind setup; do not add backend behavior.

## Requirements
- Update metadata to Vertex / Design System.
- Implement the full reference board sections:
  1. Brand intro and primary/neutral color swatches.
  2. Typography specimens.
  3. Type scale table.
  4. Spacing system.
  5. Radius and shadows.
  6. Icon examples/specifications.
  7. Button states and specs.
  8. Input/select examples and field specs.
  9. Badges/tags.
  10. Status/indicators.
  11. Progress bar.
  12. Course, lesson, video, and resource cards.
  13. Navigation, breadcrumbs, and pagination.
  14. Principles.
- Match the reference's warm neutral palette, orange accents, thin borders, compact labels, section numbering, spacing, and card treatments.
- Keep the desktop composition close to the supplied 1536px-wide reference while allowing sections to stack/reflow cleanly on mobile.
- Ensure text never overflows its containers and controls have appropriate semantic HTML and accessible names.
- Avoid dark-mode overrides because the reference is explicitly a light design-system sheet.
- Do not introduce rounded UI text containers where an icon-only control is the natural representation.

## Expected files
- `app/page.tsx`
- `app/globals.css`
- `app/layout.tsx`

## Security considerations
No user data, forms with submission behavior, external API calls, authentication, or server writes are introduced. All content is static presentation.

## Acceptance criteria
- Opening `/` shows the complete Vertex design-system sheet rather than the Next starter.
- Visual hierarchy, colors, typography, cards, tokens, and examples correspond closely to the reference image.
- The page is usable at desktop and mobile widths without horizontal scrolling caused by the implementation.
- `npm run lint` passes.
- `npx tsc --noEmit` passes.
- `npm run build` passes.
- A local dev server can start successfully for manual inspection.

## Checks and manual test steps
1. Run `npm run lint`.
2. Run `npx tsc --noEmit`.
3. Run `npm run build`.
4. Start `npm run dev` and open the reported local URL.
5. Verify the top brand/color area, all numbered sections, and bottom principles area at desktop width.
6. Resize to a narrow mobile viewport and verify the layout stacks, text stays inside its section, and no page-level horizontal scroll appears.
