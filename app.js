const $ = id => document.getElementById(id);
const COLOR = { leaf: '#e4efcf', sauce: '#35190f', gold: '#f5a81c' };
const W = 1080, H = 1350, PAD = 72;
const title = size => `400 ${size}px Jua, sans-serif`;
const body = size => `500 ${size}px "Noto Sans KR", sans-serif`;

// 어절 단위로 줄을 나누고, 한 어절이 너무 길면 글자 단위로 나눔
function wrap(ctx, text, width) {
  const lines = [''];
  for (const word of text.split(/\s+/)) {
    const joined = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
    if (ctx.measureText(joined).width <= width) { lines[lines.length - 1] = joined; continue; }
    if (lines.at(-1)) lines.push('');
    for (const ch of word) {
      if (ctx.measureText(lines.at(-1) + ch).width > width) lines.push('');
      lines[lines.length - 1] += ch;
    }
  }
  return lines;
}

// 글을 위에서 아래로 놓고 끝나는 높이를 돌려줌. paint가 false면 높이만 잼
function layout(ctx, card, top, k, paint) {
  let y = top;
  const put = (text, font, lead, color, x = PAD, width = W - PAD * 2) => {
    ctx.font = font;
    for (const line of wrap(ctx, text, width)) {
      if (paint) { ctx.fillStyle = color; ctx.fillText(line, x, y + lead / 2); }
      y += lead;
    }
  };
  if (card.line1) {
    put(card.line1, title(112 * k), 132 * k, '#fff');
    put(card.line2, title(112 * k), 132 * k, COLOR.gold);
    y += 24 * k;
    put(card.subtitle, body(44 * k), 66 * k, '#fff');
    return y;
  }
  put(card.heading, title(78 * k), 92 * k, COLOR.sauce);
  y += 28 * k;
  for (const point of card.points.slice(0, 3)) {
    if (paint) { ctx.fillStyle = COLOR.gold; ctx.beginPath(); ctx.arc(PAD + 8, y + 31 * k, 8, 0, 7); ctx.fill(); }
    put(point, body(42 * k), 62 * k, COLOR.sauce, PAD + 34, W - PAD * 2 - 34);
    y += 14 * k;
  }
  y += 14 * k;
  ctx.font = body(37 * k);
  const height = wrap(ctx, card.note, W - PAD * 2 - 60).length * 56 * k + 44 * k;
  if (paint) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(PAD, y, W - PAD * 2, height, 20); ctx.fill(); }
  y += 22 * k;
  put(card.note, body(37 * k), 56 * k, COLOR.sauce, PAD + 30, W - PAD * 2 - 60);
  return y + 22 * k;
}

const loadImage = src => new Promise(resolve => {
  const img = new Image();
  img.crossOrigin = 'anonymous'; // 캔버스를 파일로 저장하려면 필요
  img.onload = () => resolve(img);
  img.onerror = () => resolve(null);
  img.src = src;
});

async function draw(canvas, card) {
  const cover = Boolean(card.line1);
  const photoHeight = cover ? 800 : 640;
  const words = [card.line1, card.line2, card.subtitle, card.heading, ...(card.points ?? []), card.note, card.photo?.name, 'Photo: / Unsplash'].join('');
  const [img] = await Promise.all([
    card.photo && loadImage(`${card.photo.url}&w=${W}&h=${photoHeight}&fit=crop&crop=entropy&fm=jpg&q=85`),
    document.fonts.load(title(80), words).catch(() => {}),
    document.fonts.load(body(40), words).catch(() => {}),
  ]);
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.textBaseline = 'middle';
  ctx.fillStyle = cover ? COLOR.sauce : COLOR.leaf;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = COLOR.gold;
  ctx.fillRect(0, 0, W, photoHeight);
  if (img) {
    ctx.drawImage(img, 0, 0, W, photoHeight);
    const credit = `Photo: ${card.photo.name} / Unsplash`;
    ctx.font = body(22);
    const w = ctx.measureText(credit).width + 28;
    ctx.fillStyle = 'rgba(53,25,15,.72)';
    ctx.beginPath(); ctx.roundRect(W - 28 - w, 24, w, 42, 8); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillText(credit, W - 14 - w, 45);
  }
  const top = photoHeight + 52;
  let k = 1;
  while (k > 0.5 && layout(ctx, card, top, k, false) > H - 40) k -= 0.04; // 글이 길면 조금씩 줄임
  layout(ctx, card, top, k, true);
}

async function save(canvas, card, n) {
  const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `card-0${n}.png`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
  if (card.photo && !card.tracked) {
    card.tracked = true;
    fetch('/api/track', { method: 'POST', body: JSON.stringify({ url: card.photo.download }) }).catch(() => {});
  }
}

let saves = [];

async function show(cards, keywords) {
  saves = [];
  const items = cards.map((card, i) => {
    const li = document.createElement('li');
    const canvas = document.createElement('canvas');
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', card.line1
      ? `${card.line1} ${card.line2}. ${card.subtitle}`
      : `${card.heading}. ${card.points.join('. ')}. ${card.note}`);
    const button = document.createElement('button');
    button.textContent = `${i + 1}번 카드 저장`;
    const run = () => save(canvas, card, i + 1);
    button.onclick = run;
    saves.push(run);
    li.append(canvas, button);
    if (card.photo) {
      const p = document.createElement('p');
      p.className = 'credit';
      const link = (label, href) => {
        const a = document.createElement('a');
        a.textContent = label; a.href = `${href}?utm_source=insta_cardnews_ai&utm_medium=referral`; a.target = '_blank'; a.rel = 'noopener';
        return a;
      };
      p.append('사진: ', link(card.photo.name, card.photo.profile), ' / ', link('Unsplash', 'https://unsplash.com/'));
      li.append(p);
    }
    return { li, done: draw(canvas, card) };
  });
  await Promise.all(items.map(i => i.done));
  $('cards').replaceChildren(...items.map(i => i.li));
  $('result-title').textContent = keywords.join(', ');
  $('result').hidden = false;
  $('result-title').focus({ preventScroll: true });
  $('result').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function say(message, error = false) {
  $('status').textContent = message;
  $('status').className = error ? 'error' : '';
}

$('form').onsubmit = async event => {
  event.preventDefault();
  const keywords = new FormData(event.target).getAll('k').map(k => k.trim());
  if (keywords.some(k => !k)) return say('키워드 3개를 모두 적어 주세요.', true);
  $('go').disabled = true;
  say('AI가 글을 쓰고 사진을 고르고 있어요. 이 화면을 닫지 말아 주세요.');
  try {
    const res = await fetch('/api/generate', { method: 'POST', body: JSON.stringify({ keywords }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return say(data.error ?? '서버가 응답하지 않아요. 잠시 뒤에 다시 눌러 주세요.', true);
    await show(data.cards, keywords);
    const missing = data.cards.filter(c => !c.photo).length;
    say(missing ? `카드 5장이 나왔어요. 사진을 못 찾은 ${missing}장은 색으로 채웠어요.` : '카드 5장이 나왔어요.');
  } catch {
    say('인터넷 연결을 확인하고 다시 눌러 주세요.', true);
  } finally {
    $('go').disabled = false;
  }
};

$('all').onclick = async () => {
  $('all').disabled = true;
  // 브라우저가 연속 저장을 놓치지 않게 사이를 띄움
  for (const run of saves) { await run(); await new Promise(r => setTimeout(r, 400)); }
  $('all').disabled = false;
};
