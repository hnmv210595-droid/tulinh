// Cloudflare Pages Function: trả thống kê lượt nhấn gọi (cần ?key= trùng biến môi trường STATS_KEY).
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  if (!env.STATS_KEY || url.searchParams.get('key') !== env.STATS_KEY) {
    return Response.json({ error: 'Sai mã truy cập hoặc chưa cấu hình STATS_KEY' }, { status: 401 });
  }
  if (!env.CALLS) return Response.json({ error: 'Chưa gắn KV namespace CALLS' }, { status: 500 });
  const days = Math.min(parseInt(url.searchParams.get('days') || '30', 10) || 30, 365);
  const since = new Date(Date.now() + 7 * 3600 * 1000 - days * 86400000).toISOString().slice(0, 10);
  const out = { byDay: {}, byLocation: {}, byPage: {}, total: 0, days };
  let cursor;
  do {
    const list = await env.CALLS.list({ cursor });
    cursor = list.list_complete ? undefined : list.cursor;
    await Promise.all(list.keys.map(async ({ name }) => {
      const [type, day, ...rest] = name.split(':');
      if (day < since) return;
      const key = rest.join(':');
      const n = parseInt((await env.CALLS.get(name)) || '0', 10);
      if (type === 'd') { (out.byDay[day] ??= {})[key] = n; out.total += n; }
      if (type === 'w') out.byLocation[key] = (out.byLocation[key] || 0) + n;
      if (type === 'p') out.byPage[key] = (out.byPage[key] || 0) + n;
    }));
  } while (cursor);
  return Response.json(out, { headers: { 'Cache-Control': 'no-store' } });
}
