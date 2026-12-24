// Reindirizza l'indirizzo tecnico di Cloudflare Pages al dominio principale.
// Le anteprime (<hash>.lucapaolomartinelli.pages.dev) restano raggiungibili.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === 'lucapaolomartinelli.pages.dev') {
    url.protocol = 'https:';
    url.hostname = 'lucapaolomartinelli.it';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
