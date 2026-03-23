# Phase 1: Project Scaffold & Config

## Priority: Critical | Effort: Small | Status: Complete

## Overview
Initialize Next.js project with TypeScript, Tailwind CSS, and base configuration.

## Context Links
- [Plan Overview](plan.md)
- [Brainstorm Report](../reports/brainstorm-260323-0944-home-media-film-website.md)

## Implementation Steps

1. **Initialize Next.js project**
   ```bash
   npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias
   ```

2. **Create environment config**
   - `.env.local` with `API_BASE_URL=https://phim.nguonc.com`
   - `.env.example` with placeholder

3. **Configure Tailwind for dark theme**
   - Set `darkMode: 'class'` in tailwind config
   - Default to dark theme in root layout

4. **Create TypeScript types** (`src/lib/types.ts`)
   ```typescript
   export interface Film {
     name: string;
     slug: string;
     original_name: string;
     thumb_url: string;
     poster_url: string;
     created: string;
     modified: string;
     description: string;
     total_episodes: number;
     current_episode: string;
     time: string;
     quality: string;
     language: string;
     director: string | null;
     casts: string | null;
   }

   export interface FilmDetail extends Film {
     id: string;
     category: {
       [key: string]: { group: { id: string; name: string }; list: { id: string; name: string }[] };
     };
     episodes: Episode[];
   }

   export interface Episode {
     server_name: string;
     items: EpisodeItem[];
   }

   export interface EpisodeItem {
     name: string;
     slug: string;
     embed: string;
     m3u8: string;
   }

   export interface PaginatedResponse {
     status: string;
     paginate: {
       current_page: number;
       total_page: number;
       total_items: number;
       items_per_page: number;
     };
     items: Film[];
   }

   export interface FilmDetailResponse {
     status: string;
     movie: FilmDetail;
   }
   ```

5. **Create API client helper** (`src/lib/api-client.ts`)
   - Centralized fetch function pointing to internal proxy routes
   - Functions: `getLatestFilms(page)`, `searchFilms(keyword)`, `getFilmDetail(slug)`

6. **Setup `.gitignore`** — ensure `node_modules`, `.env.local`, `.next` excluded

## Related Code Files
- Create: `src/lib/types.ts`, `src/lib/api-client.ts`, `.env.local`, `.env.example`
- Modify: `tailwind.config.ts`, `src/app/layout.tsx`, `src/app/globals.css`

## Todo
- [ ] Init Next.js project
- [ ] Create `.env.local` and `.env.example`
- [ ] Configure dark theme defaults
- [ ] Create TypeScript types
- [ ] Create API client helper
- [ ] Verify dev server runs

## Success Criteria
- `npm run dev` starts without errors
- Dark theme applied by default
- Types and API client compile without errors
