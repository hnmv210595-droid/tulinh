// Cloudflare Pages Function: ghi nhận lượt nhấn nút gọi điện.
// Cần gắn KV namespace với tên biến CALLS (xem README). Nếu chưa gắn, endpoint vẫn trả 204.
const PHONES = ['0367016234', '0915442932'];

export async function onRequestPost({ request, env }) {
  if (!env.CALLS) return new Response(null, { status: 204 });
  let data = {};
  try { data = await request.json(); } catch (_) {}
  const phone = PHONES.includes(String(data.phone)) ? String(data.phone) : 'khac';
  const where = String(data.where || 'content').slice(0, 40).replace(/[^a-z0-9-]/gi, '');
  const page = String(data.page || '/').slice(0, 200);
  // Ngày theo giờ Việt Nam
  const day = new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);

  const bump = async (key) => {
    const n = parseInt((await env.CALLS.get(key)) || '0', 10) + 1;
    await env.CALLS.put(key, String(n), { expirationTtl: 60 * 60 * 24 * 400 });
  };
  await Promise.all([
    bump(`d:${day}:${phone}`),
    bump(`w:${day}:${where}`),
    bump(`p:${day}:${page}`),
  ]);
  return new Response(null, { status: 204 });
}

export function onRequestGet() {
  return new Response('Method Not Allowed', { status: 405 });
}
