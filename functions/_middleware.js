// flamesentinel.com shows the pages in flame-sentinel/ at its own root. Every other host is untouched.
const SHARED = /^\/(api|fonts)\//;

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (url.hostname === 'www.flamesentinel.com') {
    url.hostname = 'flamesentinel.com';
    return Response.redirect(url, 301);
  }
  if (url.hostname !== 'flamesentinel.com' || SHARED.test(url.pathname)) return next();
  if (/^\/flame-sentinel(\/|$)/.test(url.pathname)) {
    url.pathname = url.pathname.replace(/^\/flame-sentinel\/*/, '/');
    return Response.redirect(url, 301);
  }
  url.pathname = '/flame-sentinel' + url.pathname;
  return env.ASSETS.fetch(new Request(url, request));
}
