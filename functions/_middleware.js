export function onRequest(context) {
  const url = new URL(context.request.url);

  if (url.hostname.toLowerCase() === "www.fitshoprepair.com") {
    url.hostname = "fitshoprepair.com";
    return Response.redirect(url, 301);
  }

  return context.next();
}
