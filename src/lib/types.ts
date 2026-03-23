export interface Film {
  name: string;
  slug: string;
  original_name: string;
  thumb_url: string;
  poster_url: string;
  created: string;
  modified: string;
  description: string;
  total_episodes: number;
  current_episode: string;
  time: string;
  quality: string;
  language: string;
  director: string | null;
  casts: string | null;
}

export interface FilmDetail extends Film {
  id: string;
  category: {
    [key: string]: { group: { id: string; name: string }; list: { id: string; name: string }[] };
  };
  episodes: Episode[];
}

export interface Episode {
  server_name: string;
  items: EpisodeItem[];
}

export interface EpisodeItem {
  name: string;
  slug: string;
  embed: string;
  m3u8: string;
}

export interface PaginatedResponse {
  status: string;
  paginate: {
    current_page: number;
    total_page: number;
    total_items: number;
    items_per_page: number;
  };
  items: Film[];
}

export interface FilmDetailResponse {
  status: string;
  movie: FilmDetail;
}
