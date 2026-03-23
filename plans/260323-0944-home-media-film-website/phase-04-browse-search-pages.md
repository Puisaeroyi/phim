# Phase 4: Browse & Search Pages

## Priority: Critical | Effort: Medium | Status: Complete
## Blocked by: Phase 2, Phase 3

## Overview
Build homepage (latest films) and search results page using shared components.

## Implementation Steps

1. **Homepage** (`src/app/page.tsx`)
   - Fetch latest films from `/api/films/latest?page=1` (server component)
   - Render `FilmGrid` with results
   - Add `Pagination` at bottom
   - Page changes via URL query param `?page=N`

2. **Search page** (`src/app/search/page.tsx`)
   - Read `q` from URL search params
   - Fetch from `/api/films/search?q={keyword}`
   - Show search keyword as heading: "Results for: {keyword}"
   - Render `FilmGrid` + `Pagination`
   - Handle empty results state

3. **Loading states**
   - Use Next.js `loading.tsx` for each route
   - Skeleton cards during loading

4. **Error states**
   - Graceful error display when API fails
   - "No results found" for empty search

## Related Code Files
- Modify: `src/app/page.tsx`
- Create: `src/app/search/page.tsx`, `src/app/loading.tsx`, `src/app/search/loading.tsx`

## Todo
- [ ] Build homepage with latest films
- [ ] Build search results page
- [ ] Add loading skeletons
- [ ] Add error/empty states
- [ ] Test pagination on both pages

## Success Criteria
- Homepage shows latest films in grid
- Pagination works (URL-based)
- Search returns relevant results
- Loading/error states display properly
