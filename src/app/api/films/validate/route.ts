import { NextResponse } from 'next/server';
import { listFilms } from '@/lib/rclone-client';

/** POST /api/films/validate — Validate slugs against available films */
export async function GET() {
  try {
    const films = await listFilms();
    const validSlugs = films.map(f => f.slug);
    return NextResponse.json({ valid: validSlugs });
  } catch (error) {
    console.error('Failed to list films:', error);
    return NextResponse.json({ valid: [] }, { status: 502 });
  }
}

/** POST /api/films/validate — Filter invalid slugs */
export async function POST(request: Request) {
  try {
    const { slugs } = await request.json();
    if (!Array.isArray(slugs)) {
      return NextResponse.json({ valid: [] }, { status: 400 });
    }

    const films = await listFilms();
    const validSlugs = new Set(films.map(f => f.slug));
    const valid = slugs.filter(s => validSlugs.has(s));

    return NextResponse.json({ valid });
  } catch (error) {
    console.error('Failed to validate slugs:', error);
    return NextResponse.json({ valid: [] }, { status: 502 });
  }
}
