# Brainstorm: Home Media Film Website

## Problem Statement
Build internal home media website to browse, search, and watch films using external API (`phim.nguonc.com`). No local storage needed — all content sourced via API. Deploy via Docker + Cloudflare Tunnel with custom domain.

## API Analysis

| Endpoint | Purpose | Method |
|---|---|---|
| `/api/films/phim-moi-cap-nhat?page={N}` | Latest films (paginated) | GET |
| `/api/films/search?keyword={keyword}` | Search films | GET |
| `/api/film/{slug}` | Film detail + episodes | GET |

### Data Available
- **Film metadata**: name, slug, original_name, thumb_url, poster_url, description, quality, language, director, casts
- **Episodes**: array with `server_name` + items containing `name`, `slug`, `embed` (iframe URL), `m3u8` (HLS stream)
- **Categories**: genre, country, year, format — embedded in film detail response
- **Pagination**: current_page, total_page, total_items, items_per_page

**Verdict**: API provides everything needed. Fully feasible.

## Chosen Solution

### Tech Stack
- **Framework**: Next.js (App Router, React)
- **Styling**: Tailwind CSS
- **Player**: Iframe embed (uses provided embed URLs)
- **State**: localStorage + React Context (favorites, watch history)
- **Deployment**: Docker container + Cloudflare Tunnel
- **API strategy**: Proxy through Next.js API routes (avoids CORS)

### Pages
| Route | Description |
|---|---|
| `/` | Homepage — latest films grid + search bar |
| `/search?q={keyword}` | Search results |
| `/film/{slug}` | Film detail + episode list |
| `/film/{slug}/watch/{ep}` | Player page (iframe embed) |
| `/favorites` | Saved favorites (localStorage) |
| `/history` | Watch history (localStorage) |

### API Routes (Proxy Layer)
```
/api/films/latest?page=N     → phim.nguonc.com/api/films/phim-moi-cap-nhat?page=N
/api/films/search?q=keyword  → phim.nguonc.com/api/films/search?keyword=keyword
/api/film/[slug]              → phim.nguonc.com/api/film/{slug}
```

### Architecture
```
[Browser] → [Next.js App (Docker)]
                 ├── Pages (SSR + CSR)
                 ├── API Routes (proxy to external API)
                 └── localStorage (favorites/history)
                       ↓
              [Cloudflare Tunnel → custom-domain.com]
```

## Features
1. **Browse**: Homepage with latest films, paginated grid
2. **Search**: Search bar with real-time or submit-based search
3. **Film Detail**: Poster, description, metadata, episode list
4. **Watch**: Iframe embed player per episode
5. **Favorites**: Save/remove films to localStorage
6. **Watch History**: Track watched episodes in localStorage
7. **Categories/Filters**: Filter by genre, country, year (data from API)

## Risks & Mitigations

| Risk | Severity | Mitigation |
|---|---|---|
| API goes down | High | Add basic caching (ISR or in-memory). No full mitigation possible. |
| CORS blocking | Medium | Proxy via Next.js API routes (chosen) |
| Embed iframe blocked | Medium | Test early. Fallback: use m3u8 with HLS.js |
| Rate limiting | Low | Add caching layer, debounce search |
| Legal concerns | Variable | Personal/internal use only |

## Implementation Considerations
- Multi-stage Dockerfile for small image size
- Environment variable `API_BASE_URL` for easy source swapping
- Server Components for initial page loads (SEO, performance)
- Client Components for interactive features (search, player, favorites)
- Responsive design (mobile + desktop)
- Dark theme recommended for media viewing

## Success Criteria
- Can search and find films by keyword
- Can browse latest films with pagination
- Can watch any episode via iframe embed
- Favorites and history persist across sessions
- Runs in Docker container
- Accessible via Cloudflare Tunnel + custom domain

## Next Steps
1. Create detailed implementation plan with phases
2. Scaffold Next.js project with Docker setup
3. Implement API proxy routes
4. Build UI pages
5. Add localStorage features (favorites/history)
6. Docker build + Cloudflare Tunnel setup
