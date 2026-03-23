'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { FilmDetailResponse } from '@/lib/types';
import { useStorage } from '@/contexts/storage-context';

export default function WatchPage() {
  const params = useParams<{ slug: string; ep: string }>();
  const router = useRouter();
  const { addToHistory } = useStorage();
  const [data, setData] = useState<FilmDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedServer, setSelectedServer] = useState(0);

  const slug = params?.slug;
  const episodeSlug = params?.ep;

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

  // Add to history when episode loads
  useEffect(() => {
    if (slug && !loading) {
      addToHistory(slug);
    }
  }, [slug, loading, addToHistory]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="aspect-video bg-surface rounded-lg animate-pulse" />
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
  const episodes = film.episodes || [];
  const currentEpisode = episodes[selectedServer]?.items.find((e) => e.slug === episodeSlug);
  const embedUrl = currentEpisode?.embed;
  // Use server-side proxy to bypass X-Frame-Options and rate limiting
  const proxyEmbedUrl = embedUrl ? `/api/embed?url=${encodeURIComponent(embedUrl)}` : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-heading font-bold text-text mb-4">
        {film.name} - {currentEpisode?.name || 'Watch'}
      </h1>

      {/* Video player */}
      <div className="aspect-video bg-black rounded-lg overflow-hidden mb-6">
        {proxyEmbedUrl ? (
          <iframe
            src={proxyEmbedUrl}
            className="w-full h-full"
            sandbox="allow-same-origin allow-scripts allow-fullscreen allow-popups"
            allow="autoplay; fullscreen; picture-in-picture"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-text-muted">
            No video source available
          </div>
        )}
      </div>

      {/* Server selection */}
      {episodes.length > 1 && (
        <div className="flex gap-2 flex-wrap mb-6">
          {episodes.map((ep, index) => (
            <button
              key={ep.server_name}
              onClick={() => setSelectedServer(index)}
              className={`px-4 py-2 rounded-lg border transition-colors cursor-pointer ${
                selectedServer === index
                  ? 'bg-primary border-primary text-white'
                  : 'bg-surface border-border text-text hover:bg-surface-highlight hover:border-primary'
              }`}
            >
              {ep.server_name}
            </button>
          ))}
        </div>
      )}

      {/* Episode links */}
      <div className="border-t border-border pt-6">
        <h2 className="text-lg font-heading font-semibold text-text mb-4">
          All Episodes
        </h2>
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-2">
          {episodes[selectedServer]?.items.map((item) => (
            <a
              key={item.slug}
              href={`/film/${slug}/watch/${item.slug}`}
              className={`px-3 py-2 rounded-lg text-sm text-center transition-colors cursor-pointer ${
                item.slug === episodeSlug
                  ? 'bg-primary border-primary text-white'
                  : 'bg-surface-highlight border border-border text-text hover:bg-primary hover:border-primary hover:text-white'
              }`}
            >
              {item.name.replace(/Tập /, '')}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
