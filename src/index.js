const PAGE_MAP = {
  "/": "/index.html"
};

export default {
  async fetch(request, env) {
    const file = PAGE_MAP[new URL(request.url).pathname];
    if (file) {
      return env.ASSETS.fetch(new Request(new URL(file, request.url)));
    }
    return env.ASSETS.fetch(request);
  },
};
