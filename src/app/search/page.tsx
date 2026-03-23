'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { FilmGrid } from '@/components/film-grid';
import { Pagination } from '@/components/pagination';
import type { Film, PaginatedResponse } from '@/lib/types';

function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  const page = parseInt(searchParams.get('page') || '1');

  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function search() {
      if (!query || query.length < 2) {
        setFilms([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(`/api/films/search?keyword=${encodeURIComponent(query)}&page=${page}`);
        const data: PaginatedResponse = await res.json();

        if (data.items) {
          setFilms(data.items);
          setTotalPages(data.paginate.total_page);
        }
      } catch (error) {
        console.error('Failed to search films:', error);
      } finally {
        setLoading(false);
      }
    }

    search();
  }, [query, page]);

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', newPage.toString());
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-text mb-2">
          Search Results
        </h1>
        <p className="text-text-muted">
          {query && films.length > 0
            ? `Found ${films.length} results for "${query}"`
            : query
            ? `No results found for "${query}"`
            : 'Enter at least 2 characters to search'}
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[2/3] bg-surface rounded-lg" />
              <div className="mt-3 h-4 bg-surface rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <FilmGrid films={films} />
          {totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-text-muted">Loading...</div>}>
      <SearchResults />
    </Suspense>
  );
}
