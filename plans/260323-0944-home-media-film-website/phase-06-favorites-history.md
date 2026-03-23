# Phase 6: Favorites & Watch History

## Priority: High | Effort: Medium | Status: Complete
## Blocked by: Phase 3, Phase 5

## Overview
localStorage-based favorites and watch history with React Context for state sharing.

## Implementation Steps

1. **Storage helpers** (`src/lib/storage.ts`)
   ```typescript
   // Favorites: store Film objects (slug, name, thumb_url, quality)
   export function getFavorites(): Film[]
   export function addFavorite(film: Film): void
   export function removeFavorite(slug: string): void
   export function isFavorite(slug: string): boolean

   // History: store { film, episode, timestamp }
   export function getHistory(): WatchHistoryItem[]
   export function addToHistory(film: Film, episode: EpisodeItem): void
   export function clearHistory(): void
   ```

2. **Storage context** (`src/contexts/storage-context.tsx`)
   - React Context + Provider wrapping app
   - Exposes favorites/history state and actions
   - Syncs with localStorage on changes
   - Client component (`'use client'`)

3. **Favorite button** — add to film detail page and film cards
   - Heart icon toggle (filled = favorited)
   - Stores minimal film data (slug, name, thumb_url)

4. **Auto-track watch history** — on watch page mount, save entry
   - Store: film slug/name, episode name, timestamp
   - Deduplicate: update timestamp if re-watching same episode

5. **Favorites page** (`src/app/favorites/page.tsx`)
   - Render saved favorites using `FilmGrid`
   - "No favorites yet" empty state
   - Remove button on each card

6. **History page** (`src/app/history/page.tsx`)
   - List watched episodes with timestamps
   - Link back to continue watching
   - Clear history button

## Related Code Files
- Create: `src/lib/storage.ts`, `src/contexts/storage-context.tsx`
- Create: `src/app/favorites/page.tsx`, `src/app/history/page.tsx`
- Modify: `src/app/layout.tsx` (wrap with StorageProvider)
- Modify: `src/app/film/[slug]/page.tsx` (add favorite button)
- Modify: `src/app/film/[slug]/watch/[ep]/page.tsx` (track history)

## Todo
- [ ] Create localStorage helper functions
- [ ] Create StorageContext + Provider
- [ ] Add favorite toggle to film detail
- [ ] Auto-track watch history on player page
- [ ] Build favorites page
- [ ] Build history page
- [ ] Test persistence across page reloads

## Success Criteria
- Favorites persist across sessions
- Watch history auto-records on play
- Favorites/history pages display correctly
- Remove/clear actions work
