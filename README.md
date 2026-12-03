# Jehad Portfolio — Next.js + TypeScript + Tailwind + Shadcn-style UI

## Run locally
1. Extract this folder.
2. Open it in VS Code.
3. Run `npm install`
4. Run `npm run dev`
5. Open http://localhost:3000

## Add your images
Put your files in `public/images/` using these exact names:
- `profile.jpg` — your personal photo (shown in the Hero section)
- `pizzahub.webp` — PizzaHub project screenshot
- `greenbond.webp` — GreenBond project screenshot
- `bazardor.webp` — BazarDor screenshot (optional; update the image path in `app/page.tsx` if you add it)

PizzaHub and GreenBond screenshot locations are already wired to:
`/images/pizzahub.webp` and `/images/greenbond.webp`.

The hero currently displays a clear placeholder. To show your own photo, replace the placeholder block in `app/page.tsx` with:
`<Image src="/images/profile.jpg" alt="Jehad Bhuiyan" fill className="object-cover" />`
and add `relative` to the parent photo frame if needed.

## Add your CV
Put your PDF at `public/resume.pdf`. The Resume button is already linked to `/resume.pdf`.

## Before publishing
- Replace the LinkedIn placeholder URL in `app/page.tsx` with your real LinkedIn profile URL.
- Add education details in the Education section.
- Add your own BazarDor screenshot if available.
- Verify project links and content.

## UI components
The button is a Shadcn-style component in `components/ui/button.tsx`; `lib/utils.ts` contains the standard `cn()` helper.
