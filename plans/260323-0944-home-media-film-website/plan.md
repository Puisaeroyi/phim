---
status: complete
created: 2026-03-23
slug: home-media-film-website
---

# Home Media Film Website — Implementation Plan

## Overview
Internal home media website to browse, search, and watch films via `phim.nguonc.com` API. No local storage — all content from external API. Deploy via Docker + Cloudflare Tunnel.

## Context
- Brainstorm: `plans/reports/brainstorm-260323-0944-home-media-film-website.md`

## Tech Stack
- Next.js 15 (App Router) + React 19
- Tailwind CSS v4
- TypeScript
- Docker (multi-stage)

## Phases

| # | Phase | Priority | Effort | Status |
|---|-------|----------|--------|--------|
| 1 | [Project Scaffold & Config](phase-01-project-scaffold.md) | Critical | Small | Complete |
| 2 | [API Proxy Routes](phase-02-api-proxy-routes.md) | Critical | Small | Complete |
| 3 | [Core UI Layout & Components](phase-03-core-ui-layout.md) | Critical | Medium | Complete |
| 4 | [Browse & Search Pages](phase-04-browse-search-pages.md) | Critical | Medium | Complete |
| 5 | [Film Detail & Watch Pages](phase-05-film-detail-watch.md) | Critical | Medium | Complete |
| 6 | [Favorites & History](phase-06-favorites-history.md) | High | Medium | Complete |
| 7 | [Docker & Deployment](phase-07-docker-deployment.md) | High | Small | Complete |

## Key Dependencies
- Phase 2 unblocks all UI phases (3-6)
- Phase 3 provides shared layout for phases 4-6
- Phase 7 can start after phase 5

## Architecture
```
src/
├── app/
│   ├── layout.tsx              # Root layout (dark theme, nav)
│   ├── page.tsx                # Homepage (latest films)
│   ├── search/page.tsx         # Search results
│   ├── film/[slug]/page.tsx    # Film detail
│   ├── film/[slug]/watch/[ep]/page.tsx  # Player
│   ├── favorites/page.tsx      # Favorites
│   ├── history/page.tsx        # Watch history
│   └── api/
│       ├── films/latest/route.ts    # Proxy: latest films
│       ├── films/search/route.ts    # Proxy: search
│       └── film/[slug]/route.ts     # Proxy: film detail
├── components/
│   ├── film-card.tsx
│   ├── film-grid.tsx
│   ├── search-bar.tsx
│   ├── episode-list.tsx
│   ├── video-player.tsx
│   ├── pagination.tsx
│   └── navbar.tsx
├── lib/
│   ├── api-client.ts           # Fetch helper for proxy routes
│   ├── types.ts                # TypeScript types
│   └── storage.ts              # localStorage helpers
└── contexts/
    └── storage-context.tsx     # React Context for favorites/history
```

## Completion Summary

All 7 phases completed successfully:
- Project scaffolded with Next.js 15, TypeScript, Tailwind CSS v4
- API proxy routes implemented for phim.nguonc.com integration
- Core UI layout with dark theme, navbar, and reusable components
- Browse/search pages with pagination and loading states
- Film detail and watch pages with episode navigation
- Favorites and watch history with localStorage persistence
- Docker deployment configured with multi-stage build

**Overall Progress: 100%**
