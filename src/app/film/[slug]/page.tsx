'use client';

import { useEffect, useState } from 'react';
import type { FilmDetailResponse } from '@/lib/types';
import { EpisodeList } from '@/components/episode-list';

export default function FilmDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const [data, setData] = useState<FilmDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [slug, setSlug] = useState<string>('');

  useEffect(() => {
    params.then((p) => setSlug(p.slug));
  }, [params]);

  useEffect(() => {
    if (!slug) return;
    async function fetchFilm() {
      try {
        const res = await fetch(`/api/films/${slug}`);
        if (!res.ok) {
          setData(null); // Film not found
          return;
        }
        const result: FilmDetailResponse = await res.json();
        setData(result);
      } catch (error) {
        console.error('Failed to fetch film:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchFilm();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="animate-pulse grid md:grid-cols-3 gap-8">
          <div className="aspect-[2/3] rounded-xl" style={{ background: 'var(--surface-card)' }} />
          <div className="md:col-span-2 space-y-4">
            <div className="h-8 rounded w-2/3" style={{ background: 'var(--surface-highlight)' }} />
            <div className="h-4 rounded w-1/3" style={{ background: 'var(--surface-highlight)' }} />
            <div className="h-24 rounded" style={{ background: 'var(--surface-highlight)' }} />
          </div>
        </div>
      </div>
    );
  }

  if (!data?.film) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <p style={{ color: 'var(--text-muted)' }}>Film not found</p>
      </div>
    );
  }

  const film = data.film;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero section */}
      <div className="grid md:grid-cols-3 gap-8 mb-10">
        {/* Poster placeholder */}
        <div className="md:col-span-1">
          <div
            className="w-full aspect-[2/3] rounded-xl flex flex-col items-center justify-center overflow-hidden relative"
            style={{
              background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)',
              border: '1px solid var(--border)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            }}
          >
            {/* Film strip decoration */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-5 w-px h-full bg-white" />
              <div className="absolute top-0 right-5 w-px h-full bg-white" />
            </div>
            <div
              className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)' }}
            >
              <svg className="w-10 h-10" style={{ color: 'rgba(59,130,246,0.8)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="md:col-span-2 flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4" style={{ color: 'var(--text)' }}>
            {film.name}
          </h1>

          <div className="flex flex-wrap gap-2 mb-5">
            <span
              className="px-3 py-1 rounded-full text-sm font-medium"
              style={{ background: 'rgba(59,130,246,0.15)', color: 'var(--primary)', border: '1px solid rgba(59,130,246,0.3)' }}
            >
              {film.total_episodes} {film.total_episodes === 1 ? 'episode' : 'episodes'}
            </span>
          </div>

          {film.description && (
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
              {film.description}
            </p>
          )}
        </div>
      </div>

      {/* Episodes section */}
      <div
        className="rounded-xl p-6"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        <h2 className="text-xl font-heading font-semibold mb-5" style={{ color: 'var(--text)' }}>
          {film.total_episodes === 1 ? 'Watch' : 'Episodes'}
        </h2>
        {slug && <EpisodeList slug={slug} episodes={film.episodes} />}
      </div>
    </div>
  );
}
