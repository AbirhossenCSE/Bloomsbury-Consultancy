import { defineMiddleware } from 'astro:middleware';
import { normalizeHead } from '../lib/normalize-head';

const pages = new Set(['/', '/about-us', '/services', '/faqs', '/contact', '/privacy-notice', '/website-terms']);
const excludedFromIndex = new Set(['/privacy-notice', '/website-terms']);

export const onRequest = defineMiddleware(async (context, next) => {
  if (/^\/muslim-advisory\/?$/.test(context.url.pathname)) {
    return context.redirect("/services#faith-advisory", 301);
  }
  const response = await next();
  if (response.status !== 200 || !pages.has(context.url.pathname) || !response.headers.get('content-type')?.includes('text/html')) return response;
  const document = await response.text();
  const clean = normalizeHead(document);
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.delete('etag');
  if (excludedFromIndex.has(context.url.pathname)) headers.set('X-Robots-Tag', 'noindex, follow');
  return new Response(clean, { status: response.status, statusText: response.statusText, headers });
});
