/**
 * API Client for proxy routes
 * All requests go through internal Next.js API routes
 */

import type { PaginatedResponse, FilmDetailResponse } from './types';

export async function getLatestFilms(page: number = 1): Promise<PaginatedResponse> {
  const res = await fetch(`/api/films/latest?page=${page}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error('Failed to fetch latest films');
  }
  return res.json();
}

export async function searchFilms(keyword: string, page: number = 1): Promise<PaginatedResponse> {
  const res = await fetch(`/api/films/search?keyword=${encodeURIComponent(keyword)}&page=${page}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error('Failed to search films');
  }
  return res.json();
}

export async function getFilmDetail(slug: string): Promise<FilmDetailResponse> {
  const res = await fetch(`/api/film/${slug}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error('Failed to fetch film detail');
  }
  return res.json();
}
