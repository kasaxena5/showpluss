# Show Pluss

A redesign of the Show Pluss Expo website based on the updated Figma design.

**Stack:** Next.js (App Router), React, TypeScript, and CSS Modules.

Build responsive, accessible, statically generated pages with reusable components. Use Client Components only for interactivity.

## Design foundation

- [Design tokens](Web/src/styles/tokens.css): extracted colors, gradients, typography, spacing, radii, and desktop reference dimensions.
- [Local font declarations](Web/src/styles/fonts.css): Figtree, Plus Jakarta Sans, and Bricolage Grotesque. Font files and their SIL Open Font Licenses are in [public/fonts](Web/public/fonts).
- [Design assets](Web/public/assets): SVG brand symbol, photographs, illustration sheets, and icons.

Section styles use tablet (`1024px`) and phone (`640px`) media queries, with shared responsive typography, spacing, and radii in the design tokens. Phone layouts stack content, cards, project galleries, and form fields while keeping the desktop design unchanged. Navigation switches to a hamburger menu at `1200px`.

The hero carousel sits between navigation and Overview. It has four manually controlled, horizontally sliding images with arrows, indicators, keyboard arrow keys, and touch swipes. The heading and contact link remain fixed. All slides currently use the same local India pavilion photograph; update the image entries in [HeroSection](Web/src/components/sections/HeroSection.tsx) to change them. Reduced-motion preferences disable slide animations.

The contact form submits a standard browser POST to `https://www.showpluss.com/sendemail.php` and navigates to its response. It sends `name`, `email`, `number` (phone), `company`, `subject`, and `message`, retaining native required-field and email validation. Email delivery and response handling are managed by the existing PHP server.