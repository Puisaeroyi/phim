# Code Review Summary

## Scope

- **Files reviewed**: 19 files (TypeScript/React)
- **LOC**: ~850 lines
- **Focus**: Full codebase review
- **Build status**: Passes (Next.js 16.2.1, TypeScript strict mode)
- **Lint status**: Configured with `next/core-web-vitals`

## Overall Assessment

Clean, well-structured Next.js application with good TypeScript usage and React patterns. The codebase follows modern conventions with functional components, hooks, and proper separation of concerns. Minor issues in typing completeness and edge case handling.

---

## Critical Issues

### 1. Missing Error Boundary
**Impact**: Unhandled errors crash entire app
**Location**: No error boundaries in component tree

```tsx
// Missing: app/error.tsx for global error boundary
// Missing: Suspense error states in nested components
```

**Fix**: Add `error.tsx` and `global-error.tsx`:
```tsx
'use client'
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="p-8 text-center">
      <h2 className="text-xl font-bold mb-4">Something went wrong</h2>
      <button onClick={reset} className="px-4 py-2 bg-primary rounded">Try again</button>
    </div>
  )
}
```

### 2. localStorage SSR Race Condition
**Impact**: Hydration mismatch, potential data loss
**Location**: `src/contexts/storage-context.tsx:23-31`

```tsx
// Current: checks typeof window in useEffect (correct)
// BUT: loaded state causes double-render and potential race
```

**Fix**: Use `useSyncExternalStore` for localStorage sync:
```tsx
import { useSyncExternalStore } from 'react'

function subscribe() { return () => {} }
const getSnapshot = () => localStorage.getItem('favorites')
const getServerSnapshot = () => null

// Prevents hydration mismatch
```

---

## High Priority

### 3. Incomplete Type Definitions
**Impact**: Runtime errors from undefined properties

**Location**: `src/lib/types.ts`

```typescript
// Missing null/undefined handling
export interface PaginatedResponse {
  status: string;  // Could be more specific: 'success' | 'error'
  paginate: { ... };
  items: Film[];   // What if API returns null?
}
```

**Fix**: Add union types and optional fields:
```typescript
export interface PaginatedResponse {
  status: 'success' | 'error';
  paginate?: PaginateInfo;
  items: Film[];
  error?: string;
}
```

### 4. Missing HTTP Error Handling in API Client
**Impact**: Silent failures, poor UX
**Location**: `src/lib/api-client.ts:8-36`

```typescript
// Current: Generic "Failed to fetch" for all errors
export async function getLatestFilms(page: number = 1): Promise<PaginatedResponse> {
  const res = await fetch(`/api/films/latest?page=${page}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch latest films');  // Loses status info
  return res.json();
}
```

**Fix**: Preserve error details:
```typescript
if (!res.ok) {
  const error = await res.json().catch(() => ({}));
  throw new ApiError(error.message || `HTTP ${res.status}`, res.status);
}
```

### 5. No Loading/Error States in FilmCard Image
**Impact**: Broken images show ugly browser default
**Location**: `src/components/film-card.tsx:14-18`

```tsx
<img
  src={film.thumb_url || film.poster_url}
  alt={film.name}
  loading="lazy"
  className="w-full h-full object-cover"
/>
```

**Fix**: Add `onError` handler with fallback:
```tsx
const [imgError, setImgError] = useState(false);
<img
  src={!imgError ? (film.thumb_url || film.poster_url) : '/placeholder.png'}
  onError={() => setImgError(true)}
  ...
/>
```

---

## Medium Priority

### 6. Search Page Pagination Broken
**Impact**: Pagination doesn't actually navigate
**Location**: `src/app/search/page.tsx:76-79`

```tsx
<Pagination
  currentPage={page}
  totalPages={totalPages}
  onPageChange={(newPage) => {
    window.history.pushState({}, '', `/search?q=${query}&page=${newPage}`);
    window.dispatchEvent(new PopStateEvent('popstate'));  // Won't trigger useEffect
  }}
/>
```

**Fix**: Use Next.js router properly:
```tsx
import { useRouter, usePathname } from 'next/navigation';
const router = useRouter();
const pathname = usePathname();

onPageChange={(newPage) => {
  const params = new URLSearchParams(searchParams);
  params.set('page', String(newPage));
  router.push(`${pathname}?${params}`);
}}
```

### 7. Favorites/History Fetch Inefficient
**Impact**: N+1 API calls, slow page loads
**Location**: `src/app/favorites/page.tsx:20-28`, `src/app/history/page.tsx:20-28`

```tsx
// Each film triggers separate API call
const promises = favorites.map(async (slug) => {
  const res = await fetch(`/api/film/${slug}`);  // N requests!
  const data = await res.json();
  return data.movie;
});
```

**Fix**: Batch endpoint or cache responses:
```tsx
// Add /api/films/batch endpoint accepting slugs array
// Or use React Query with stale-while-revalidate
```

### 8. Watch Page Doesn't Track History
**Impact**: Missing feature - history never recorded
**Location**: `src/app/film/[slug]/watch/[ep]/page.tsx`

```tsx
// Missing: addToHistory(slug) call when watching
```

**Fix**: Add context usage:
```tsx
import { useStorage } from '@/contexts/storage-context';
const { addToHistory } = useStorage();

useEffect(() => {
  if (slug) addToHistory(slug);
}, [slug]);
```

---

## Low Priority

### 9. Missing Favorite Toggle UI
**Location**: Film detail and watch pages have no favorite button

### 10. No Keyboard Navigation for Mobile Menu
**Location**: `src/components/navbar.tsx:45-59` - Missing `onKeyDown` handler

### 11. Hardcoded API Fallback
**Location**: Multiple API routes use `https://phim.nguonc.com` as fallback
**Risk**: External dependency should fail fast, not silently use default

---

## Edge Cases Found by Scout

| Edge Case | Location | Risk |
|-----------|----------|------|
| Empty favorites array causes no render | `favorites/page.tsx:59-63` | Handled |
| Missing episode in URL | `watch/[ep]/page.tsx:52` | Returns undefined |
| Search query < 2 chars | `search/page.tsx:20-23` | Handled |
| Total pages = 0 | `page.tsx:46-55` | Grid shows "No films" |
| LocalStorage disabled | `storage-context.tsx` | Will throw on write |

---

## Accessibility Compliance

| Check | Status | Notes |
|-------|--------|-------|
| Semantic HTML | Pass | Proper heading hierarchy |
| ARIA labels | Pass | Buttons have `aria-label` |
| Focus visible | Pass | CSS has `:focus-visible` |
| Reduced motion | Pass | `prefers-reduced-motion` handled |
| Color contrast | Likely pass | Dark theme with light text |
| Screen reader | Partial | Missing `role` on some divs |
| Keyboard nav | Partial | Mobile menu needs keyboard support |

---

## Performance Optimization Opportunities

1. **Add Next.js Image component** - Currently using raw `<img>`, missing optimization
2. **Implement React Query/SWR** - For caching and deduplication
3. **Add streaming SSR** - For slower film detail pages
4. **Bundle analysis** - No third-party libs, but check CSS bundle
5. **Prefetch film details** - On hover of FilmCard

---

## Security Considerations

| Concern | Status | Notes |
|---------|--------|-------|
| XSS via API data | Partial | React escapes by default, but `dangerouslySetInnerHTML` not used |
| iframe sandbox | Missing | Watch page iframe needs `sandbox` attribute |
| CSP headers | Unknown | Check `next.config.ts` |
| Environment secrets | Pass | API_BASE_URL is public but non-sensitive |
| Rate limiting | Missing | No rate limiting on API routes |

**Fix for iframe**:
```tsx
<iframe
  sandbox="allow-scripts allow-same-origin allow-presentation"
  ...
/>
```

---

## Positive Observations

- Clean component composition
- Proper TypeScript strict mode
- Good use of React hooks
- Consistent naming conventions
- Tailwind CSS organization
- Reduced motion accessibility
- Loading skeleton states
- Context for global state

---

## Recommended Actions

1. **Add error boundaries** (Critical)
2. **Fix search pagination** (High)
3. **Add history tracking on watch page** (High)
4. **Improve error handling in API client** (High)
5. **Add image error fallback** (Medium)
6. **Optimize batch fetching for favorites/history** (Medium)
7. **Add iframe sandbox attributes** (Security)
8. **Add keyboard navigation to mobile menu** (A11y)

---

## Metrics

| Metric | Value |
|--------|-------|
| Type Coverage | ~95% (some implicit any in catch blocks) |
| Test Coverage | 0% (no tests present) |
| Build Status | Pass |
| Lint Issues | 0 (minimal config) |
| TypeScript Errors | 0 |

---

## Unresolved Questions

1. Is the external API (`phim.nguonc.com`) under your control? If not, consider circuit breaker pattern.
2. Should favorites/history be persisted to backend instead of localStorage?
3. Any plans for user authentication?
4. What's the expected max items per page for pagination?
