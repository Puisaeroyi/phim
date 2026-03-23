# Phase 2: API Proxy Routes

## Priority: Critical | Effort: Small | Status: Complete
## Blocked by: Phase 1

## Overview
Create Next.js API route handlers that proxy requests to `phim.nguonc.com`, avoiding CORS issues.

## Context Links
- [Plan Overview](plan.md)

## Key Insights
- All external API endpoints use GET method
- Proxy adds flexibility to swap API source via env var
- Add basic error handling and response forwarding

## Implementation Steps

1. **Latest films route** (`src/app/api/films/latest/route.ts`)
   ```typescript
   // GET /api/films/latest?page=1
   // Proxies to: ${API_BASE_URL}/api/films/phim-moi-cap-nhat?page=1
   export async function GET(request: Request) {
     const { searchParams } = new URL(request.url);
     const page = searchParams.get('page') || '1';
     const res = await fetch(`${process.env.API_BASE_URL}/api/films/phim-moi-cap-nhat?page=${page}`);
     const data = await res.json();
     return Response.json(data);
   }
   ```

2. **Search route** (`src/app/api/films/search/route.ts`)
   ```typescript
   // GET /api/films/search?q=keyword
   // Proxies to: ${API_BASE_URL}/api/films/search?keyword=keyword
   ```

3. **Film detail route** (`src/app/api/film/[slug]/route.ts`)
   ```typescript
   // GET /api/film/mai
   // Proxies to: ${API_BASE_URL}/api/film/mai
   ```

4. **Error handling pattern** — return `{ status: "error", message }` with appropriate HTTP status codes

## Related Code Files
- Create: `src/app/api/films/latest/route.ts`
- Create: `src/app/api/films/search/route.ts`
- Create: `src/app/api/film/[slug]/route.ts`

## Todo
- [ ] Create latest films proxy route
- [ ] Create search proxy route
- [ ] Create film detail proxy route
- [ ] Test all routes via browser/curl
- [ ] Verify error handling works

## Success Criteria
- `/api/films/latest?page=1` returns film list JSON
- `/api/films/search?q=spider` returns search results
- `/api/film/mai` returns film detail with episodes
- Error responses return proper status codes
