const publicFiles = new Set([
  '/',
  '/index.html',
  '/styles.css',
  '/styles-34d3f7de8e8e.css',
  '/script.js',
  '/robots.txt',
  '/sitemap.xml',
]);

const publicAsset = /^\/assets\/(?:[\w-]+\.(?:avif|ico|jpe?g|png|svg|webp)|fonts\/[\w-]+\.(?:woff2|txt))$/;

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const hostname = url.hostname.toLowerCase();
  const isPreview = hostname.endsWith('.fit-shop.pages.dev');

  if (hostname === 'www.fitshoprepair.com') {
    url.hostname = 'fitshoprepair.com';
    return Response.redirect(url, 301);
  }

  // Pages publishes from the repository root. Only serve site routes and assets.
  const isPublic = publicFiles.has(url.pathname) || publicAsset.test(url.pathname);
  const response = isPublic
    ? await context.next()
    : new Response('Page not found.', { status: 404 });

  const headers = new Headers(response.headers);
  if (isPreview) headers.set('X-Robots-Tag', 'noindex');

  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set(
    'Content-Security-Policy',
    "default-src 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'; form-action 'none'"
  );

  const secured = new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });

  if (isPreview && url.pathname === '/' && response.status === 200 &&
      headers.get('Content-Type')?.startsWith('text/html') && context.request.method === 'GET') {
    return new HTMLRewriter()
      .on('meta[property="og:image"]', {
        element(tag) {
          tag.setAttribute('content', new URL('/assets/fit-shop-original-social.jpg', url.origin).href);
        },
      })
      .transform(secured);
  }

  return secured;
}
