export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const www = url.hostname === 'www.commentorcomplaint.com';
    const http = url.hostname === 'commentorcomplaint.com' && url.protocol === 'http:';
    if (www || http) {
      url.protocol = 'https:';
      url.hostname = 'commentorcomplaint.com';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
