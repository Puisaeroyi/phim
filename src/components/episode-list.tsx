'use client';

import { useEffect, useState } from 'react';
import { FilmDetailResponse } from '@/lib/types';

interface Props {
  slug: string;
}

export function EpisodeList({ slug }: Props) {
  const [data, setData] = useState<FilmDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedServer, setSelectedServer] = useState(0);

  useEffect(() => {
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
    return <div className="text-text-muted">Loading episodes...</div>;
  }

  if (!data?.movie?.episodes?.length) {
    return <div className="text-text-muted">No episodes available</div>;
  }

  const episodes = data.movie.episodes;

  return (
    <div className="space-y-4">
      {/* Server tabs */}
      <div className="flex gap-2 flex-wrap">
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

      {/* Episode list */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
        {episodes[selectedServer]?.items.map((item) => (
          <a
            key={item.slug}
            href={`/film/${slug}/watch/${item.slug}`}
            className="px-3 py-2 bg-surface-highlight border border-border rounded-lg text-sm text-center hover:bg-primary hover:border-primary hover:text-white transition-colors cursor-pointer"
          >
            {item.name.replace(/Tập /, '')}
          </a>
        ))}
      </div>
    </div>
  );
}
