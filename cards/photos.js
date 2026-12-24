// 사용법 (폴더 맨 위에서):
//   node cards/photos.js search <미리보기 저장 폴더> "검색어"
//   node cards/photos.js get blog-01 <카드 번호> <사진 id> <미리보기 저장 폴더>
const fs = require('fs');
const key = (fs.readFileSync('.env', 'utf8').match(/^UNSPLASH_ACCESS_KEY=(.*)$/m)?.[1] ?? '').trim();
if (!key) { console.error('.env의 UNSPLASH_ACCESS_KEY= 뒤에 키를 넣어 주세요.'); process.exit(1); }
const api = async url => {
  const r = await fetch(url, { headers: { Authorization: `Client-ID ${key}` } });
  if (!r.ok) throw new Error(`Unsplash ${r.status}: ${await r.text()}`);
  console.log(`남은 요청 수: ${r.headers.get('x-ratelimit-remaining')}`);
  return r.json();
};
const save = async (url, file) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`사진 내려받기 실패 ${r.status}`);
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
};
(async () => {
  const [cmd, a, b, c, d] = process.argv.slice(2);
  if (cmd === 'search') {
    fs.mkdirSync(a, { recursive: true });
    const { results } = await api(`https://api.unsplash.com/search/photos?per_page=12&content_filter=high&query=${encodeURIComponent(b)}`);
    await Promise.all(results.map(async p => {
      await save(p.urls.small, `${a}/${p.id}.jpg`);
      fs.writeFileSync(`${a}/${p.id}.json`, JSON.stringify(p)); // get에서 다시 써서 요청 수를 아낌
      console.log(p.id, p.user.name, '|', p.alt_description);
    }));
  } else if (cmd === 'get') {
    const p = JSON.parse(fs.readFileSync(`${d}/${c}.json`, 'utf8'));
    await api(p.links.download_location); // Unsplash API 규칙: 사진을 쓸 때 다운로드를 알려야 함
    await save(`${p.urls.raw}&w=1600&q=85&fm=jpg`, `cards/${a}/photos/${b}.jpg`);
    const file = `cards/${a}/photos/credits.js`;
    const credits = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8').replace(/^window\.CREDITS=/, '')) : {};
    credits[b] = { name: p.user.name, profile: p.user.links.html, photo: p.links.html };
    fs.writeFileSync(file, `window.CREDITS=${JSON.stringify(credits, null, 2)}`);
    console.log('저장:', b, p.user.name);
  } else { console.error('search 또는 get'); process.exit(1); }
})().catch(e => { console.error(e.message); process.exit(1); });
