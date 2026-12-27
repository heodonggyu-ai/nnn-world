// 오잘찍 사진 검색 중계 서버 (Cloudflare Workers 무료)
// 언스플래시 접속 키는 앱에 넣으면 안 되기 때문에(언스플래시 규정) 이 서버에만 숨겨 둔다.
// 설정: Workers 설정 → 변수 → 비밀 값 이름 UNSPLASH_KEY 에 접속 키(Access Key)를 넣는다.
const ALLOW = ['https://heodonggyu-ai.github.io', 'capacitor://localhost', 'http://localhost', 'https://localhost'];

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ALLOW.includes(origin) ? origin : ALLOW[0],
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Vary': 'Origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const url = new URL(req.url);
    const auth = { Authorization: 'Client-ID ' + env.UNSPLASH_KEY, 'Accept-Version': 'v1' };
    const json = (o, s = 200, extra = {}) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', ...extra } });

    // 검색: /search?q=크리스마스 트리&page=1
    if (url.pathname === '/search') {
      const q = (url.searchParams.get('q') || '').slice(0, 80).trim();
      const page = Math.min(5, Math.max(1, +url.searchParams.get('page') || 1));
      if (!q) return json({ results: [] });
      const api = new URL('https://api.unsplash.com/search/photos');
      api.search = new URLSearchParams({ query: q, page, per_page: '24', content_filter: 'high', orientation: 'portrait' });
      const r = await fetch(api, { headers: auth, cf: { cacheTtl: 86400, cacheEverything: true } });
      if (!r.ok) return json({ error: r.status === 403 ? 'limit' : 'fail' }, r.status);
      const d = await r.json();
      return json({
        total: d.total,
        results: d.results.filter(p => !p.premium).map(p => ({
          id: p.id, w: p.width, h: p.height, color: p.color, alt: p.alt_description || '',
          thumb: p.urls.small, full: p.urls.regular,
          by: p.user.name, byUrl: p.user.links.html, page: p.links.html,
          dl: p.links.download_location,
        })),
      }, 200, { 'Cache-Control': 'public, max-age=3600' });
    }

    // 사진을 골라 따라 찍기 시작할 때 다운로드 기록 (언스플래시 규정)
    if (url.pathname === '/dl') {
      const u = url.searchParams.get('u') || '';
      if (!u.startsWith('https://api.unsplash.com/photos/')) return json({ error: 'bad' }, 400);
      await fetch(u, { headers: auth });
      return json({ ok: 1 });
    }
    return json({ ok: 1, app: '오잘찍 사진 검색' });
  },
};
