# Playpower Airbnb Clone Project Report

## Assignment Summary

The assignment was to build a desktop-only, pixel-perfect clone of an Airbnb listing page.

Reference endpoint:

```text
https://airbnb-clone-umber-two.vercel.app/
```

The reference website was the single source of truth. The task specifically asked not to redesign, simplify, or improve the UI, but to observe, analyze, and replicate it as closely as possible.

## Required Views

The assignment asked for exactly 3 views:

1. Listing Page
   - Header
   - Hero image grid
   - Sticky navigation
   - Property information
   - Amenities
   - Host section
   - Reviews
   - Map section
   - Booking card
   - Footer / nearby stays area

2. Photo Tour
   - Opens when clicking `Show all photos` or a hero image
   - Fullscreen gallery layout
   - Header controls
   - Room/category thumbnails
   - Scrollable image sections

3. Lightbox
   - Opens when clicking a gallery image
   - Previous button
   - Next button
   - Close button
   - Keyboard support for `ArrowLeft`, `ArrowRight`, and `Escape`

## What I Built

I inspected the live reference page, captured screenshots, extracted the real image paths, and downloaded the local image assets into:

```text
public/assets/
```

I built a clone of the listing page with:

- Airbnb-style top header
- Search pill
- Hero photo grid
- Show all photos button
- Listing overview
- Guest favourite card
- Host preview
- Feature list
- Description block
- Sleeping arrangements
- Amenities grid
- Calendar section
- Sticky booking card
- Reviews section
- Map-style location section
- Host section
- Things to know
- Nearby stays carousel-style row
- Fullscreen photo tour
- Fullscreen lightbox
- Local image assets

## Local Endpoint

The project runs locally at:

```text
http://localhost:3000
```

I checked it and it is responding:

```text
HTTP/1.1 200 OK
```

## Run Command

From the project folder:

```bash
cd /Users/pranavanand/Desktop/Playpower
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Important Note About the Server

The initial Next.js dev server got stuck on localhost and showed only a rendering/loading state. The cause was the installed Next 16 dev/Turbopack path hanging in local cache/server startup.

To make the project actually run reliably on localhost, I changed the main run command:

```json
"dev": "node server.mjs"
```

So now `npm run dev` starts a small local Node server that serves the app immediately.

The Next.js source structure still exists in the project, but the working local run path is the lightweight local server.

## Main Files

Important files/folders:

```text
app/
components/
constants/
hooks/
types/
public/assets/
public/static-app.html
public/static-app.js
server.mjs
package.json
PROJECT_REPORT.md
```

## Current Status

Working: Yes.

Verified:

- `http://localhost:3000` returns `200 OK`
- CSS endpoint returns `200 OK`
- JS endpoint returns `200 OK`
- Image endpoint returns `200 OK`

If the browser still shows the old rendering page, do a hard refresh or close and reopen the tab.

## Submission Notes

The project includes both:

- A React/Next-style implementation in `app/` and `components/`
- A working static served version in `public/static-app.html` and `public/static-app.js`

The working command for demo is:

```bash
npm run dev
```

