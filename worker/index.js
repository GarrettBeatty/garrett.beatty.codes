// Serves the static Astro build, plus the resume fetched live from the resume repo
// (so resume updates show up without a rebuild).
const RESUME_PATH = "/GarrettBeattyResume.pdf";
const RESUME_SOURCE =
  "https://raw.githubusercontent.com/GarrettBeatty/resume/master/GarrettBeattyResume.pdf";
const RESUME_TTL_SECONDS = 3600;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === RESUME_PATH) {
      return serveResume(request, ctx);
    }
    return env.ASSETS.fetch(request);
  },
};

async function serveResume(request, ctx) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
  }

  const cache = caches.default;
  const cacheKey = new Request(new URL(RESUME_PATH, request.url).toString());
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const upstream = await fetch(RESUME_SOURCE);
  if (!upstream.ok) {
    return new Response("Resume temporarily unavailable", { status: 502 });
  }
  const body = await upstream.arrayBuffer();
  // Fail loudly rather than serve something that isn't a PDF.
  const magic = new TextDecoder().decode(new Uint8Array(body, 0, Math.min(4, body.byteLength)));
  if (magic !== "%PDF") {
    return new Response("Resume temporarily unavailable", { status: 502 });
  }

  const response = new Response(body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="GarrettBeattyResume.pdf"',
      "Cache-Control": `public, max-age=${RESUME_TTL_SECONDS}`,
    },
  });
  ctx.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}
