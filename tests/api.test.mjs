import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { POST as generate } from '../api/generate.mjs';
import { POST as track } from '../api/track.mjs';

process.env.ANTHROPIC_API_KEY = 'test-ai';
process.env.UNSPLASH_ACCESS_KEY = 'test-photo';

const card = { heading: '제목', points: ['하나', '둘', '셋'], note: '이유', photo: 'pork' };
const written = { cover: { line1: '첫 줄', line2: '둘째 줄', subtitle: '설명', photo: 'pork' }, card2: card, card3: card, card4: card, card5: card };
const photos = [1, 2, 3].map(id => ({
  id, urls: { raw: `https://images.unsplash.com/${id}?a=1` },
  user: { name: 'A', links: { html: 'https://unsplash.com/@a' } },
  links: { download_location: `https://api.unsplash.com/photos/${id}/download` },
}));

let ai, unsplash, calls;
beforeEach(() => {
  calls = [];
  ai = () => Response.json({ type: 'message', role: 'assistant', stop_reason: 'end_turn', usage: {}, content: [{ type: 'text', text: JSON.stringify(written) }] });
  unsplash = () => Response.json({ results: photos });
});
globalThis.fetch = async (url, init) => {
  calls.push({ url: String(url), init });
  return String(url).includes('unsplash') ? unsplash() : ai();
};

let ip = 0;
const post = (keywords, from = `ip-${ip++}`) => generate(new Request('http://x/api/generate', {
  method: 'POST', headers: { 'x-forwarded-for': from }, body: JSON.stringify({ keywords }),
}));

test('키워드가 정확히 3개가 아니면 AI를 부르지 않는다', async () => {
  for (const bad of [undefined, 'abc', ['a', 'b'], ['a', 'b', 'c', 'd'], ['a', 'b', '  '], ['a', 'b', 3], ['a', 'b', 'c'.repeat(21)]]) {
    assert.equal((await post(bad)).status, 400);
  }
  assert.equal(calls.length, 0);
});

test('카드 5장을 돌려주고, 같은 사진은 두 번 쓰지 않는다', async () => {
  const res = await post(['돈까스', '집밥', '점심']);
  assert.equal(res.status, 200);
  const { cards } = await res.json();
  assert.equal(cards.length, 5);
  assert.deepEqual(cards.map(c => c.photo?.url.match(/(\d)\?/)[1] ?? null), ['1', '2', '3', null, null]);
});

test('사진 검색이 실패해도 글은 돌려준다', async () => {
  unsplash = () => new Response('', { status: 403 });
  const { cards } = await (await post(['a', 'b', 'c'])).json();
  assert.equal(cards.length, 5);
  assert.ok(cards.every(c => c.photo === null));
});

test('AI가 거절하거나, 중간에 끊기거나, 키가 틀리면 가짜 카드 대신 오류를 준다', async () => {
  const stopped = stop_reason => () => Response.json({ type: 'message', role: 'assistant', stop_reason, usage: {}, content: [] });
  ai = stopped('refusal');
  assert.equal((await post(['a', 'b', 'c'])).status, 422);
  ai = stopped('max_tokens');
  assert.equal((await post(['a', 'b', 'c'])).status, 502);
  ai = () => Response.json({ type: 'error', error: { type: 'authentication_error', message: 'x' } }, { status: 401 });
  assert.equal((await post(['a', 'b', 'c'])).status, 503);
});

test('AI 연결 정보가 없으면 503', async () => {
  delete process.env.ANTHROPIC_API_KEY;
  try { assert.equal((await post(['a', 'b', 'c'])).status, 503); } finally { process.env.ANTHROPIC_API_KEY = 'test-ai'; }
  assert.equal(calls.length, 0);
});

test('한 사람이 한 시간에 10번을 넘기면 막는다', async () => {
  for (let i = 0; i < 10; i++) assert.equal((await post(['a', 'b', 'c'], 'same')).status, 200);
  assert.equal((await post(['a', 'b', 'c'], 'same')).status, 429);
});

test('사진 키는 Unsplash 다운로드 주소로만 보낸다', async () => {
  const send = url => track(new Request('http://x/api/track', { method: 'POST', body: JSON.stringify({ url }) }));
  for (const bad of [undefined, 'https://evil.com/photos/a/download', 'https://api.unsplash.com.evil.com/photos/a/download', 'https://api.unsplash.com/me', 'https://api.unsplash.com/photos/../me/download']) {
    assert.equal((await send(bad)).status, 400);
  }
  assert.equal(calls.length, 0);
  assert.equal((await send('https://api.unsplash.com/photos/a-B_1/download?ixid=x')).status, 204);
});
