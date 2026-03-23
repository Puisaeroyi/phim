import type { Film } from '@/lib/types';
import { FilmCard } from './film-card';

interface FilmGridProps {
  films: Film[];
}

export function FilmGrid({ films }: FilmGridProps) {
  if (films.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-text-muted text-lg">No films found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
      {films.map((film) => (
        <FilmCard key={film.slug} film={film} />
      ))}
    </div>
  );
}
