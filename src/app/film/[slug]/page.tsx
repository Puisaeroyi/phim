'use client';

import { useEffect, useState } from 'react';
import type { FilmDetailResponse } from '@/lib/types';
import { EpisodeList } from '@/components/episode-list';

export default function FilmDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const [data, setData] = useState<FilmDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [slug, setSlug] = useState<string>('');

  useEffect(() => {
    params.then((p) => {
      setSlug(p.slug);
    });
  }, [params]);

  useEffect(() => {
    if (!slug) return;

    async function fetchFilm() {
      try {
        const res = await fetch(`/api/film/${slug}`);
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-64 bg-surface rounded-lg" />
          <div className="mt-4 h-8 bg-surface rounded w-1/2" />
          <div className="mt-2 h-4 bg-surface rounded w-3/4" />
        </div>
      </div>
    );
  }

  if (!data?.movie) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-text-muted">Film not found</p>
      </div>
    );
  }

  const film = data.movie;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero section */}
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        {/* Poster */}
        <div className="md:col-span-1">
          <img
            src={film.poster_url || film.thumb_url}
            alt={film.name}
            className="w-full rounded-lg border border-border"
          />
        </div>

        {/* Info */}
        <div className="md:col-span-2">
          <h1 className="text-3xl font-heading font-bold text-text mb-2">
            {film.name}
          </h1>
          {film.original_name && film.original_name !== film.name && (
            <p className="text-lg text-text-muted mb-4">{film.original_name}</p>
          )}

          <div className="flex flex-wrap gap-2 mb-4">
            {film.quality && (
              <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                {film.quality}
              </span>
            )}
            {film.language && (
              <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">
                {film.language}
              </span>
            )}
            {film.time && (
              <span className="px-3 py-1 bg-surface-highlight border border-border rounded-full text-sm text-text-muted">
                {film.time}</span>
            )}
          </div>

          {film.description && (
            <p className="text-text-muted mb-4 line-clamp-4">{film.description}</p>
          )}

          <div className="grid grid-cols-2 gap-4 text-sm">
            {film.director && (
              <div>
                <span className="text-text-muted">Director: </span>
                <span className="text-text">{film.director}</span>
              </div>
            )}
            {film.casts && (
              <div>
                <span className="text-text-muted">Cast: </span>
                <span className="text-text">{film.casts}</span>
              </div>
            )}
            {film.total_episodes > 0 && (
              <div>
                <span className="text-text-muted">Episodes: </span>
                <span className="text-text">{film.total_episodes}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Episodes */}
      <div className="border-t border-border pt-8">
        <h2 className="text-xl font-heading font-semibold text-text mb-4">
          Episodes
        </h2>
        {slug && <EpisodeList slug={slug} />}
      </div>
    </div>
  );
}
