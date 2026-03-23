'use client';

import { useEffect, useState } from 'react';
import { FilmGrid } from '@/components/film-grid';
import { useStorage } from '@/contexts/storage-context';
import type { Film } from '@/lib/types';

export default function HistoryPage() {
  const { history, clearHistory } = useStorage();
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      if (!history.length) {
        setLoading(false);
        return;
      }
      try {
        const promises = history.map(async ({ slug }) => {
          const res = await fetch(`/api/films/${slug}`);
          if (!res.ok) return null; // Skip invalid slugs
          const data = await res.json();
          return data.film;
        });
        const results = await Promise.all(promises);
        const validFilms = results.filter(Boolean);
        // If some films were invalid (404), they'll be auto-removed by storage-context
        setFilms(validFilms);
      } catch (error) {
        console.error('Failed to fetch history:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, [history]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-4xl font-heading font-bold mb-1" style={{ color: 'var(--text)' }}>
            Watch History
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {loading ? 'Loading...' : `${history.length} ${history.length === 1 ? 'film' : 'films'} watched`}
          </p>
        </div>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--text-muted)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = 'rgba(239,68,68,0.1)';
              el.style.borderColor = 'rgba(239,68,68,0.5)';
              el.style.color = '#f87171';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = 'var(--surface)';
              el.style.borderColor = 'var(--border)';
              el.style.color = 'var(--text-muted)';
            }}
          >
            Clear History
          </button>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[2/3] rounded-xl" style={{ background: 'var(--surface-card)' }} />
              <div className="mt-2 h-4 rounded w-3/4" style={{ background: 'var(--surface-highlight)' }} />
            </div>
          ))}
        </div>
      ) : films.length === 0 ? (
        <div className="text-center py-20">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: 'var(--surface-highlight)' }}
          >
            <svg className="w-8 h-8" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-lg font-medium mb-1" style={{ color: 'var(--text-muted)' }}>No watch history</p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Films you watch will appear here</p>
        </div>
      ) : (
        <FilmGrid films={films} />
      )}
    </div>
  );
}
