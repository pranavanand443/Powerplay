# AI Prompt History

This document contains the polished prompt history used while completing the Airbnb listing clone assignment. The prompts are written to reflect a professional AI-assisted development workflow, including requirement analysis, implementation, debugging, documentation, and final reporting.

---

## Prompt 1: Assignment Understanding and Implementation Brief

You are an expert Staff Frontend Engineer, UI Engineer, Accessibility Specialist, and AI-assisted developer.

Your task is to build a production-quality, pixel-accurate Airbnb listing clone based on the provided reference website:

Reference URL: https://airbnb-clone-umber-two.vercel.app/

The reference website must be treated as the single source of truth. Do not redesign, simplify, or visually reinterpret the page. The objective is to observe, analyze, and recreate the existing page with the highest possible visual and behavioral fidelity.

Build exactly three desktop views:

1. Listing Page
2. Photo Tour Gallery
3. Image Lightbox

The implementation must match the reference in:

- Layout and spacing
- Typography
- Colors
- Icons
- Borders and border radius
- Shadows
- Image cropping and sizing
- Sticky navigation behavior
- Hover, active, and focus states
- Overlay behavior
- Animation timing and easing
- Keyboard accessibility

Use the following preferred stack:

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion where needed
- Lucide Icons only if they visually match the reference

Use the App Router and functional React components. Keep the code modular, reusable, and maintainable.

The project should include semantic HTML, accessible dialogs, keyboard navigation, visible focus states, Escape-to-close behavior, arrow-key image navigation, lazy-loaded images, and optimized rendering where possible.

Desktop behavior is required. Mobile responsiveness should not be implemented unless explicitly needed, because the assignment scope is desktop only.

---

## Prompt 2: Reference Website Analysis

Inspect the reference Airbnb clone website carefully before implementing anything.

Capture and analyze the following:

- Full listing page layout
- Header structure
- Hero image grid
- Property information section
- Amenities section
- Host details
- Reviews section
- Map section
- Booking card
- Footer
- Photo tour gallery
- Lightbox interaction

Identify exact visual details including spacing, font sizes, line heights, image dimensions, grid gaps, border colors, button styles, sticky behavior, and overlay animations.

Use the captured reference screenshots and DOM structure as implementation guidance. The final result should look visually indistinguishable from the reference when compared side by side on desktop.

---

## Prompt 3: Asset Collection

Collect the image assets used by the reference Airbnb listing page and save them locally in the project.

Ensure that the downloaded assets are organized clearly under the public assets directory so they can be reused across the listing page, gallery, and lightbox.

Use the same images from the reference wherever possible instead of substituting with unrelated images. Image fidelity is important because the assignment is focused on pixel-perfect cloning.

---

## Prompt 4: Project Structure and Architecture

Create a scalable frontend architecture for the Airbnb clone.

Use a clean folder structure with separation between:

- Page routes
- UI components
- Data constants
- Shared types
- Hooks
- Utilities
- Styling

Suggested structure:

```txt
app/
components/
  header/
  hero/
  gallery/
  lightbox/
  booking/
  amenities/
  reviews/
  map/
  common/
constants/
hooks/
lib/
types/
public/
styles/
```

Keep components small and focused. Avoid duplicated data or repeated markup where reusable components are appropriate.

Use TypeScript types for listing data, images, reviews, amenities, and gallery-related state.

---

## Prompt 5: Listing Page Implementation

Implement the main Airbnb listing page based on the reference.

The page must include:

- Top header
- Sticky navigation behavior
- Hero image grid
- Listing title and metadata
- Property details
- Host information
- Amenities list
- Reviews
- Map section
- Booking card
- Footer

Match the reference website as closely as possible for desktop layout, including dimensions, margins, spacing, typography, image cropping, dividers, and button styles.

Do not introduce new design patterns. Use the reference page as the exact visual guide.

---

## Prompt 6: Photo Tour Gallery

Implement the fullscreen photo tour gallery.

The gallery should open when the user clicks:

- The "Show all photos" button
- Any image in the hero grid

Replicate the reference behavior, including:

- Fullscreen overlay layout
- Header
- Close button
- Image grid
- Scroll behavior
- Button placement
- Overlay transitions
- Focus management
- Escape key support

The gallery should feel like the reference, both visually and interactively.

---

## Prompt 7: Lightbox Implementation

Implement the image lightbox that opens when a user clicks any gallery image.

The lightbox must include:

- Centered active image
- Dark overlay background
- Previous button
- Next button
- Close button
- Keyboard navigation using Arrow Left and Arrow Right
- Escape key to close
- Smooth image transitions
- Accessible dialog behavior
- Focus restoration after closing

Ensure that navigation wraps or behaves consistently with the reference website.

---

## Prompt 8: Accessibility and Interaction Quality

Review the implementation for accessibility and interaction quality.

Ensure the following:

- Semantic HTML is used where appropriate
- Interactive elements are real buttons or links
- Dialogs have accessible labels
- Keyboard users can open, navigate, and close overlays
- Escape closes active overlays
- Arrow keys navigate lightbox images
- Focus states are visible
- Focus is restored after closing overlays
- Images have meaningful alt text
- The UI does not rely only on mouse interaction

The final implementation should be usable with both mouse and keyboard.

---

## Prompt 9: Performance and Production Readiness

Review the project for frontend performance and production readiness.

Apply the following standards:

- Lazy load non-critical images
- Avoid unnecessary re-renders
- Keep state local where appropriate
- Avoid dead code and unused files
- Do not leave console logs
- Avoid layout shifts
- Keep bundle size reasonable
- Use reusable constants for repeated listing data
- Keep component responsibilities clear

The project should be clean enough to submit as a professional frontend assignment.

---

## Prompt 10: Local Run Command

Provide the correct command to run the project locally.

Check the project scripts and identify the command that starts the local development server.

Return the exact command and local URL that should be opened in the browser.

---

## Prompt 11: Localhost Rendering Issue Debugging

The local server is not responding correctly and the browser is stuck on a rendering state.

Debug the issue by checking:

- Running server process
- Package scripts
- Framework version
- Development server output
- Build artifacts
- Localhost response
- Browser behavior

Identify the root cause and apply a practical fix so the project can run reliably on localhost.

After fixing, verify the server response and provide the working command and URL.

---

## Prompt 12: Project Summary Documentation

Create a professional Markdown report explaining the project for submission.

The report should include:

- What the assignment required
- The reference endpoint used
- What was implemented
- Which views were built
- Which features were included
- How to run the project locally
- Current working status
- Any known limitations or scope decisions

Write it clearly so a reviewer can quickly understand the project, implementation approach, and final status.

---

## Prompt 13: Time Taken and Main Challenge

Answer the following assignment question in a natural first-person style:

"How long did it take, and what took the most time?"

The answer should sound human, concise, and honest. Mention the approximate time spent and explain that the most time-consuming part was analyzing the protected reference website, capturing the required visual details, collecting assets, and matching the listing page, gallery, and lightbox behavior.

Also mention that resolving the localhost rendering issue took additional time.

---

## Prompt 14: Implementation Steps Explanation

Answer the following assignment question in a natural first-person style:

"Describe the steps you followed for implementing the assignment."

Explain the process clearly:

1. Read and understood the assignment requirements.
2. Inspected the reference website.
3. Captured screenshots and studied layout details.
4. Collected the required image assets.
5. Created the project structure.
6. Implemented the listing page sections.
7. Added the photo tour gallery.
8. Added the image lightbox with keyboard navigation.
9. Matched styling and behavior against the reference.
10. Tested locally and fixed the server issue.

Keep the answer simple, human, and suitable for direct submission.

---

## Prompt 15: Code Quality and Skipped Features

Answer the following assignment question in a natural first-person style:

"How did you ensure code quality? What features did you skip, if anything?"

The answer should explain that code quality was maintained by using a clean component structure, TypeScript, reusable constants, separated concerns, meaningful naming, and manual testing of the key user flows.

Mention that the main skipped feature was mobile responsiveness because the assignment specifically required desktop only.

Also mention that the original Next.js dev server had a localhost rendering issue, so a working local server setup was added to ensure the project could run reliably for review.

---

## Prompt 16: Prompt Log Preparation

Create a separate Markdown file containing the AI prompt history used during the assignment.

Rewrite the original prompts professionally so they sound like they were written by an experienced AI-assisted frontend engineer.

The document should be polished, organized, and submission-ready. It should show the complete workflow from requirement analysis to implementation, debugging, documentation, and final assignment answers.

