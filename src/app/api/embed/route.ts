import { NextRequest, NextResponse } from 'next/server';

const RATE_LIMIT_MAP = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const limit = RATE_LIMIT_MAP.get(ip);

  if (!limit || now > limit.resetTime) {
    RATE_LIMIT_MAP.set(ip, { count: 1, resetTime: now + 60000 });
    return true;
  }

  if (limit.count >= 100) {
    return false;
  }

  limit.count++;
  return true;
}

const ALLOWED_HOSTS = [
  'embed.streamc.xyz',
  'embed1.streamc.xyz',
  'embed2.streamc.xyz',
  'embed3.streamc.xyz',
  'embed4.streamc.xyz',
  'embed5.streamc.xyz',
  'embed6.streamc.xyz',
  'embed7.streamc.xyz',
  'embed8.streamc.xyz',
  'embed9.streamc.xyz',
  'embed10.streamc.xyz',
  'embed11.streamc.xyz',
  'embed12.streamc.xyz',
  'embed13.streamc.xyz',
  'embed14.streamc.xyz',
  'embed15.streamc.xyz',
];

// Extract hash from embed URL for fallback rotation
function extractHash(url: string): string | null {
  try {
    const urlObj = new URL(url);
    return urlObj.searchParams.get('hash');
  } catch {
    return null;
  }
}

// Build fallback server list, starting with the requested server
function buildFallbackList(requestedHost: string, hash: string | null): string[] {
  const hosts = [...ALLOWED_HOSTS];
  // Move requested host to front
  const index = hosts.indexOf(requestedHost);
  if (index > 0) {
    hosts.splice(index, 1);
    hosts.unshift(requestedHost);
  }
  // Build full URLs with hash
  return hosts.map(host => `https://${host}/embed.php${hash ? `?hash=${hash}` : ''}`);
}

export async function GET(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get('x-forwarded-for');
    const realIp = request.headers.get('x-real-ip');
    const ip = forwardedFor?.split(',')[0] || realIp || 'unknown';

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests' },
        { status: 429 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const embedUrl = searchParams.get('url');

    if (!embedUrl) {
      return NextResponse.json(
        { error: 'Missing embed URL' },
        { status: 400 }
      );
    }

    // Validate URL is from expected domains
    const urlObj = new URL(embedUrl);
    if (!ALLOWED_HOSTS.includes(urlObj.hostname)) {
      return NextResponse.json(
        { error: 'Invalid embed source' },
        { status: 403 }
      );
    }

    // Extract hash for fallback rotation
    const hash = extractHash(embedUrl);
    const fallbackUrls = buildFallbackList(urlObj.hostname, hash);

    // Try each server until one works
    let lastError: { status: number; host: string } | null = null;
    for (const fallbackUrl of fallbackUrls) {
      try {
        const response = await fetch(fallbackUrl, {
          method: 'GET',
          headers: {
            'Accept': 'text/html',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            'Referer': 'https://phim.nguonc.com/',
          },
        });

        if (response.ok) {
          const html = await response.text();
          return processEmbedHtml(html);
        }

        if (response.status === 429) {
          lastError = { status: response.status, host: new URL(fallbackUrl).hostname };
          continue; // Try next server
        }

        return NextResponse.json(
          { error: `Failed to fetch embed: ${response.status}` },
          { status: response.status }
        );
      } catch (error) {
        console.warn(`Failed to fetch ${fallbackUrl}:`, error);
        continue;
      }
    }

    // All servers returned 429
    return NextResponse.json(
      { error: 'All embed servers are rate limited. Try again later.', host: lastError?.host },
      { status: 429 }
    );
  } catch (error) {
    console.error('Error proxying embed:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function processEmbedHtml(html: string) {
  let modifiedHtml = html
    // Remove frame-busting scripts
    .replace(/if\s*\(\s*top\s*!==\s*self\s*\)\s*top\.location\s*=\s*self\.location/gi, '// disabled')
    .replace(/if\s*\(\s*window\.top\s*!==\s*window\.self\s*\)/gi, 'if (false)')
    .replace(/top\.location\s*=/gi, '// top.location=')
    .replace(/window\.top\.location\s*=/gi, '// window.top.location=')
    .replace(/parent\.location\s*=/gi, '// parent.location=')
    .replace(/self\.location\s*=\s*top\.location/gi, '// disabled');

  // Add CSP to allow embedding from our domain
  const cspMeta = `<meta http-equiv="Content-Security-Policy" content="frame-ancestors 'self' https://phim.nguonc.com http://localhost:*;">`;
  modifiedHtml = modifiedHtml.replace('<head>', `<head>${cspMeta}`);

  return new NextResponse(modifiedHtml, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Frame-Options': 'SAMEORIGIN',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
