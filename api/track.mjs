// Unsplash API 규칙: 이용자가 사진이 든 카드를 저장하면 다운로드를 알려야 함
export async function POST(request) {
  const { url } = await request.json().catch(() => ({}));
  // 키가 다른 곳으로 나가지 않게 Unsplash 다운로드 주소만 허용
  if (typeof url !== 'string' || !/^https:\/\/api\.unsplash\.com\/photos\/[\w-]+\/download(\?|$)/.test(url)) return new Response(null, { status: 400 });
  const res = await fetch(url, { headers: { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` } });
  return new Response(null, { status: res.ok ? 204 : 502 });
}
