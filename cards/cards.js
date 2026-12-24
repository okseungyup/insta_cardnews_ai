for (const card of document.querySelectorAll('.card')) {
  const n = card.dataset.n, c = window.CREDITS?.[n];
  if (!c) continue;
  card.querySelector('.photo').style.backgroundImage = `url(photos/${n}.jpg)`;
  const credit = document.createElement('div');
  credit.className = 'credit';
  credit.textContent = `Photo: ${c.name} / Unsplash`;
  card.append(credit);
}
const one = location.hash.slice(1); // #01 이면 한 장만 보여 줌 (이미지로 저장할 때 사용)
if (one) { document.body.className = 'one'; document.querySelector(`[data-n="${one}"]`).classList.add('on'); }
