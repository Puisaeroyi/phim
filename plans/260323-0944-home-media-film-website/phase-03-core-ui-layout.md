# Phase 3: Core UI Layout & Components

## Priority: Critical | Effort: Medium | Status: Complete
## Blocked by: Phase 1

## Overview
Build shared layout (navbar, footer), reusable UI components, and global styles. Dark theme by default.

## Implementation Steps

1. **Root layout** (`src/app/layout.tsx`)
   - Dark background (`bg-gray-950 text-white`)
   - Include navbar component
   - Set metadata (title, description)

2. **Navbar** (`src/components/navbar.tsx`)
   - Logo/site name linking to `/`
   - Navigation links: Home, Favorites, History
   - Inline search bar (submit on Enter, min 2 chars)
   - Responsive: hamburger menu on mobile

3. **Film card** (`src/components/film-card.tsx`)
   - Thumbnail image with lazy loading
   - Film name, quality badge, language badge
   - Episode count indicator
   - Link to `/film/{slug}`
   - Hover effect (scale/shadow)

4. **Film grid** (`src/components/film-grid.tsx`)
   - Responsive grid: 2 cols mobile, 3 tablet, 4-5 desktop
   - Accepts `Film[]` prop, renders `FilmCard` for each

5. **Pagination** (`src/components/pagination.tsx`)
   - Previous/Next buttons + page numbers
   - Accepts `currentPage`, `totalPages`, `onPageChange`

6. **Search bar** (`src/components/search-bar.tsx`)
   - Input field with submit handler
   - Minimum 2 characters validation
   - Navigates to `/search?q={keyword}` on Enter

## Related Code Files
- Modify: `src/app/layout.tsx`, `src/app/globals.css`
- Create: `src/components/navbar.tsx`, `src/components/film-card.tsx`, `src/components/film-grid.tsx`, `src/components/pagination.tsx`, `src/components/search-bar.tsx`

## Todo
- [ ] Build root layout with dark theme
- [ ] Build navbar with responsive design
- [ ] Build film card component
- [ ] Build film grid component
- [ ] Build pagination component
- [ ] Build search bar component

## Success Criteria
- Dark theme renders correctly
- Navbar displays on all pages
- Film cards show thumbnail, name, quality
- Grid is responsive across breakpoints
- Pagination navigates correctly
