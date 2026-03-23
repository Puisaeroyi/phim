'use client';

import { useEffect, useState } from 'react';
import { FilmGrid } from '@/components/film-grid';
import { Pagination } from '@/components/pagination';
import type { Film, PaginatedResponse } from '@/lib/types';

export default function HomePage() {
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function fetchLatestFilms() {
      try {
        setLoading(true);
        const res = await fetch(`/api/films/latest?page=${currentPage}`);
        const data: PaginatedResponse = await res.json();

        if (data.items) {
          setFilms(data.items);
          setTotalPages(data.paginate.total_page);
        }
      } catch (error) {
        console.error('Failed to fetch films:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchLatestFilms();
  }, [currentPage]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-text mb-2">
          Latest Films
        </h1>
        <p className="text-text-muted">
          Browse the latest updates from phim.nguonc.com
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[2/3] bg-surface rounded-lg" />
              <div className="mt-3 h-4 bg-surface rounded w-3/4" />
              <div className="mt-2 h-3 bg-surface rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <FilmGrid films={films} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}
