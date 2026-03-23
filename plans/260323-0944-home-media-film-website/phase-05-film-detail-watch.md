# Phase 5: Film Detail & Watch Pages

## Priority: Critical | Effort: Medium | Status: Complete
## Blocked by: Phase 2, Phase 3

## Overview
Build film detail page (metadata + episode list) and watch page (iframe player).

## Implementation Steps

1. **Film detail page** (`src/app/film/[slug]/page.tsx`)
   - Fetch film detail from `/api/film/{slug}` (server component)
   - Display: poster, name, original name, description
   - Metadata: quality, language, duration, director, cast
   - Category tags: genre, country, year
   - Episode list component

2. **Episode list** (`src/components/episode-list.tsx`)
   - List episodes grouped by `server_name`
   - Each episode links to `/film/{slug}/watch/{episode-slug}`
   - Highlight current episode if watching
   - Handle single-episode films ("FULL")

3. **Watch/player page** (`src/app/film/[slug]/watch/[ep]/page.tsx`)
   - Iframe embed: `<iframe src="{embed_url}" allowFullScreen />`
   - Full-width player area
   - Film title + current episode name above player
   - Episode list below/beside player for navigation
   - Back to film detail link

4. **Video player wrapper** (`src/components/video-player.tsx`)
   - Responsive iframe container (16:9 aspect ratio)
   - `allow="autoplay; fullscreen; encrypted-media"` attributes
   - Loading placeholder while iframe loads

## Related Code Files
- Create: `src/app/film/[slug]/page.tsx`
- Create: `src/app/film/[slug]/watch/[ep]/page.tsx`
- Create: `src/components/episode-list.tsx`
- Create: `src/components/video-player.tsx`

## Todo
- [ ] Build film detail page with metadata
- [ ] Build episode list component
- [ ] Build watch page with iframe player
- [ ] Build responsive video player wrapper
- [ ] Test with single and multi-episode films
- [ ] Verify iframe embed works (critical risk)

## Success Criteria
- Film detail shows all metadata and poster
- Episodes listed and navigable
- Iframe player loads and plays video
- Responsive layout works on mobile
