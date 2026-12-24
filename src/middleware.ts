import { defineMiddleware } from 'astro:middleware';
import llmsContent from '../public/llms-full.txt?raw';
import { arabicMarkdown } from './data/markdown';

// Same value as public/_headers, which only covers static files.
const HSTS = 'max-age=31536000; includeSubDomains; preload';

export const onRequest = defineMiddleware((context, next) => {
  const url = new URL(context.request.url);
  if (url.hostname === 'www.thabetamer.com') {
    url.hostname = 'thabetamer.com';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  if (
    url.protocol === 'http:' &&
    url.hostname !== 'localhost' &&
    !url.hostname.startsWith('127.')
  ) {
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }

  const accept = context.request.headers.get('Accept') ?? '';
  const isEnglish = url.pathname === '/';
  const isArabic = /^\/ar\/?$/.test(url.pathname);
  if (accept.includes('text/markdown') && (isEnglish || isArabic)) {
    return new Response(isArabic ? arabicMarkdown() : llmsContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
        'Content-Language': isArabic ? 'ar' : 'en',
        'Vary': 'Accept',
        'X-Content-Type-Options': 'nosniff',
        'Strict-Transport-Security': HSTS,
      },
    });
  }

  return next().then((response) => {
    response.headers.set('Vary', 'Accept');
    response.headers.set('Strict-Transport-Security', HSTS);
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    response.headers.set(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' https://images.unsplash.com data:; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://cloudflareinsights.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
    );
    response.headers.append(
      'Link',
      '</.well-known/agent-skills/index.json>; rel="agent-skills", </.well-known/api-catalog>; rel="api-catalog", </llms.txt>; rel="describedby", </sitemap-index.xml>; rel="sitemap"'
    );
    return response;
  });
});
