import Link from 'next/link';
import type { Film } from '@/lib/types';

interface FilmCardProps {
  film: Film;
}

export function FilmCard({ film }: FilmCardProps) {
  return (
    <Link href={`/film/${film.slug}`} className="group block cursor-pointer">
      <div className="relative overflow-hidden rounded-lg bg-surface border border-border transition-transform duration-300 group-hover:scale-105 group-hover:shadow-glow">
        {/* Thumbnail */}
        <div className="aspect-[2/3] relative">
          <img
            src={film.thumb_url || film.poster_url}
            alt={film.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Quality badge */}
        {film.quality && (
          <span className="absolute top-2 left-2 bg-primary/90 backdrop-blur text-white text-xs font-semibold px-2 py-1 rounded">
            {film.quality}
          </span>
        )}

        {/* Language badge */}
        {film.language && (
          <span className="absolute top-2 right-2 bg-accent/90 backdrop-blur text-white text-xs font-semibold px-2 py-1 rounded">
            {film.language}
          </span>
        )}

        {/* Episode count */}
        {film.total_episodes > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3">
            <p className="text-xs text-text-muted">
              {film.total_episodes} {film.total_episodes === 1 ? 'episode' : 'episodes'}
            </p>
          </div>
        )}
      </div>

      {/* Film info */}
      <div className="mt-3">
        <h3 className="font-heading font-semibold text-text group-hover:text-primary transition-colors line-clamp-2">
          {film.name}
        </h3>
        {film.original_name && film.original_name !== film.name && (
          <p className="text-sm text-text-muted mt-1">{film.original_name}</p>
        )}
      </div>
    </Link>
  );
}
