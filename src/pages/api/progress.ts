/**
 * Sets the progress cookie from the server. Safari deletes cookies made by page
 * scripts after seven days without a visit, but not ones that arrive like this.
 * Nothing is stored or logged here: the cookie goes straight back.
 */
import type { APIRoute } from 'astro';
import { cookieFor, decode, MAX_ENCODED, readCookie } from '../../lib/progress.ts';

export const prerender = false;

function reply(status: number, cookie?: string): Response {
  const headers = new Headers({ 'Cache-Control': 'no-store' });
  if (cookie) headers.set('Set-Cookie', cookie);
  return new Response(null, { status, headers });
}

const sameSite = (request: Request, url: URL) => request.headers.get('Origin') === url.origin;

/** Renews an existing save for another 400 days. */
export const GET: APIRoute = ({ request }) => {
  const saved = readCookie(request.headers.get('Cookie') ?? '');
  return saved && decode(saved) ? reply(204, cookieFor(saved)) : reply(204);
};

export const POST: APIRoute = async ({ request, url }) => {
  if (!sameSite(request, url)) return reply(403);
  if (Number(request.headers.get('Content-Length') ?? 0) > MAX_ENCODED) return reply(413);
  const body = await request.text();
  return decode(body) ? reply(204, cookieFor(body)) : reply(400);
};

export const DELETE: APIRoute = ({ request, url }) =>
  sameSite(request, url) ? reply(204, cookieFor('', 0)) : reply(403);
