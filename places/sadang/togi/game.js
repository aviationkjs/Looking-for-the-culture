/* 사당 · 깨진 토기 붙이기 체험 — 가마터 폐기장에서 나온 조각을 아래부터 차례로 맞춰 그릇을 되살려요.
 * 배우는 것: ① 토기는 흙을 빚어 가마에서 구운 그릇 ② 가마터 옆에는 실패작을 버린 폐기장
 *            ③ 찌그러진 주름무늬병이 '통일신라 가마터'라는 증거가 되었다 (조각으로 역사를 맞춰요) */
window.Game = (() => {
  const D = {
    id: 'sadang-togi',
    name: '깨진 토기 붙이기',
    theme: { main: '#7a5a3a' },
    think: '깨진 조각 몇 개만 보고도 옛날을 알아낼 수 있어요. 내가 오늘 쓴 물건이 천 년 뒤에 발견되면, 사람들은 무엇을 알게 될까요?',
    sources: [
      { title: '서울 남현동 요지 해설문(통일신라 가마터 폐기장) — 디지털 문화유산 위키', url: 'https://dh.aks.ac.kr/~heritage/wiki/index.php/서울_남현동_요지' },
      { title: '사당동 백제요지 출토 주름무늬병(소성 실패로 찌그러진 병) — 서울시 문화분야', url: 'https://news.seoul.go.kr/culture/archives/15651' }
    ]
  };
  // 판: 그릇 모양(120 너비), 조각 경계 높이(아래로 갈수록 큼), 다 맞춘 뒤 알려 줄 이야기
  const ROUNDS = [
    { name: '사발', ribs: 0, bands: [34, 62, 96, 134],
      path: 'M8 40 Q60 50 112 40 Q108 118 60 128 Q12 118 8 40Z',
      fact: '토기는 흙을 빚어 가마에서 구운 그릇이에요. 밥과 국을 담았어요.' },
    { name: '항아리', ribs: 0, bands: [6, 32, 66, 106, 150],
      path: 'M40 10 H80 L84 22 Q120 50 110 100 Q100 140 60 146 Q20 140 10 100 Q0 50 36 22Z',
      fact: '가마터 옆에는 굽다가 깨지거나 찌그러진 그릇을 버린 ‘폐기장’이 있었어요.' },
    { name: '주름무늬병', ribs: 1, bands: [2, 32, 62, 92, 122, 156],
      path: 'M48 6 H72 V30 Q74 40 90 52 Q118 74 108 110 Q100 146 60 150 Q20 146 12 110 Q2 74 30 52 Q46 40 48 30Z',
      fact: '사당 가마터에서 찌그러진 주름무늬병이 나왔어요. 이 병이 ‘통일신라 가마터’라는 증거가 되었어요.' }
  ];
  const CSS = `
  .tg-frame{display:grid;place-items:center;padding:8px;border-radius:var(--r-box);background:#efe4d0;box-shadow:inset 0 3px 8px rgba(90,60,30,.25)}
  .tg-frame svg{width:118px;height:auto;overflow:visible}
  .tg-tray{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;min-height:90px}
  .tg-pc{border:0;background:#fffaf0;border-radius:var(--r-el);box-shadow:var(--sh-low);padding:6px;cursor:pointer;line-height:0;min-width:var(--tap-s);min-height:var(--tap-s)}
  .tg-pc svg{height:auto;overflow:visible;display:block}
  .tg-pc:disabled{opacity:.2}
  .tg-next{animation:tgglow 1.1s ease-in-out infinite}
  @keyframes tgglow{0%,100%{opacity:.35}50%{opacity:1}}
  .tg-done{animation:tgbake 1.4s ease both}
  @keyframes tgbake{0%{filter:none}40%{filter:drop-shadow(0 0 14px #f39c3d) brightness(1.2)}100%{filter:none}}
  .tg-step{display:flex;justify-content:center;gap:6px}
  .tg-step i{width:28px;height:6px;border-radius:9px;background:var(--border)}
  .tg-step i.on{background:var(--main)}`;

  let P, round, next, errs, order;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // 조각 경계: 들쭉날쭉한 선 (판마다 같은 모양이 나오게 고정된 수)
  const edge = (y, k) => [0, 15, 30, 45, 60, 75, 90, 105, 120].map((x, i) => [x, y + ((i + k) % 2 ? 6 : -6) * (i % 3 ? 1 : .4)]);
  // k번째 조각(아래에서부터 0)의 잘라 낼 다각형
  function clip(R, k) {
    const b = R.bands, n = b.length - 1, top = n - 1 - k;   // 위에서부터 셈
    const t = top === 0 ? [[-10, b[0] - 10], [130, b[0] - 10]] : edge(b[top], top);
    const u = top === n - 1 ? [[130, b[n] + 10], [-10, b[n] + 10]] : edge(b[top + 1], top + 1).reverse();
    return [...t, ...u].map(p => p.join(' ')).join(' L');
  }
  // 주름무늬는 병 모양 안쪽만 보이게 (같은 id 가 여러 번 있어도 모양이 같아서 괜찮음)
  const pot = R => `<path d="${R.path}" fill="#8c8f92" stroke="#55585b" stroke-width="2.5"/>` +
    (R.ribs ? `<g clip-path="url(#tgbody)">${[64, 80, 96, 112, 128].map(y => `<path d="M6 ${y} H114" stroke="#6e7174" stroke-width="2.5"/>`).join('')}</g>` : '');
  const defs = (R, id) => `<defs>${R.ribs ? `<clipPath id="tgbody"><path d="${R.path}"/></clipPath>` : ''}${R.bands.slice(1).map((_, k) => `<clipPath id="${id}${k}"><path d="M${clip(R, k)}Z"/></clipPath>`).join('')}</defs>`;

  function start(opt) {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    P = Play.init(Object.assign({}, D, opt));
    intro();
  }

  function intro() {
    P.screen(`<div class="card pl-card"><h2>🔥 가마터 옆 폐기장</h2>
        <p>사당 가마터 옆에서는 굽다 실패해 버린 토기 조각이 잔뜩 나왔어요.</p></div>
      <div class="card pl-card"><h2>🧩 조각을 맞춰요</h2>
        <p>반짝이는 자리에 꼭 맞는 조각을 골라요. <b>아래 조각부터</b> 차례로 붙여요!</p></div>
      <p class="pl-note">사발 → 항아리 → 주름무늬병, 모두 3판!</p>
      <button class="btn ghost small src">📚 어른을 위한 참고 자료</button>`,
      '<button class="btn big go">붙이기 시작 ▶</button>', 'start');
    P.$('.go').onclick = () => { round = 0; errs = 0; play(); };
    P.$('.src').onclick = P.sources;
    P.speak('가마터 옆에서는 굽다 실패해 버린 토기 조각이 잔뜩 나왔어요. 반짝이는 자리에 꼭 맞는 조각을 골라, 아래부터 붙여 봐요!');
  }

  function play() {
    const R = ROUNDS[round], n = R.bands.length - 1;
    next = 0;
    order = shuffle([...Array(n).keys()]);
    const vb = `-10 ${R.bands[0] - 10} 140 ${R.bands[n] - R.bands[0] + 20}`;
    P.screen(`<div class="tg-step">${ROUNDS.map((_, i) => `<i class="${i <= round ? 'on' : ''}"></i>`).join('')}</div>
      <div class="pl-prog"><span>${round + 1}판 · ${R.name}</span><div class="bar-prog"><i style="width:0%"></i></div></div>
      <div class="tg-frame"><svg viewBox="${vb}">${defs(R, 'f')}
        <path d="${R.path}" fill="#fffaf0" stroke="#b9a88a" stroke-width="2" stroke-dasharray="5 4"/>
        <g class="placed"></g><path class="glow" fill="none" stroke="#f2b705" stroke-width="4"/></svg></div>
      <p class="pl-note msg">반짝이는 자리에 맞는 조각을 눌러요</p>
      <div class="tg-tray">${order.map(k => {
        const y0 = R.bands[n - 1 - k] - 8, h = R.bands[n - k] - R.bands[n - 1 - k] + 16;
        return `<button class="tg-pc" data-k="${k}" aria-label="조각"><svg viewBox="-6 ${y0} 132 ${h}" style="width:104px;transform:rotate(${(k % 2 ? 1 : -1) * (2 + k)}deg)">${defs(R, 'p' + k + '_')}<g clip-path="url(#p${k}_${k})">${pot(R)}</g></svg></button>`;
      }).join('')}</div>`, '', 'play');
    P.$$('.tg-pc').forEach(b => { b.onclick = () => pick(+b.dataset.k, b); });
    glow();
  }

  function glow() {
    const R = ROUNDS[round], g = P.$('.glow');
    if (next >= R.bands.length - 1) { g.setAttribute('d', ''); return; }
    g.setAttribute('d', 'M' + clip(R, next) + 'Z'); g.setAttribute('class', 'glow tg-next');
    g.setAttribute('clip-path', '');
  }

  function pick(k, b) {
    const R = ROUNDS[round], n = R.bands.length - 1;
    if (k !== next) {
      errs++; b.classList.remove('pl-shake'); void b.offsetWidth; b.classList.add('pl-shake');
      P.chime(false); P.$('.msg').textContent = '모양이 달라요. 반짝이는 자리를 잘 봐요!';
      return;
    }
    b.disabled = true; P.chime(true);
    P.$('.placed').insertAdjacentHTML('beforeend', `<g class="pl-pop" clip-path="url(#f${k})">${pot(R)}</g>`);
    next++;
    P.$('.bar-prog i').style.width = (next / n) * 100 + '%';
    P.$('.msg').textContent = next < n ? '딱 맞아요! 다음 자리도 찾아봐요' : '다 붙였어요! 가마에 구워 볼까요?';
    glow();
    if (next === n) setTimeout(bake, 500);
  }

  function bake() {
    const R = ROUNDS[round], last = round === ROUNDS.length - 1;
    P.$('.tg-frame svg').classList.add('tg-done');
    P.sheet(`<h3>${R.name} 완성! 🏺</h3><p>${R.fact}</p><button class="btn big nx">${last ? '결과 보기 ▶' : '다음 판 ▶'}</button>`, 'good');
    P.speak(R.name + ' 완성! ' + R.fact);
    P.$('.sheet .nx').onclick = () => {
      P.closeSheet();
      if (last) {
        const s = errs <= 1 ? 3 : errs <= 4 ? 2 : 1;
        P.finish(s, s === 3 ? '우와! 조각 박사예요. 깨진 조각으로 역사를 맞췄어요!' : s === 2 ? '잘했어요! 조각을 보고 모양을 찾는 눈이 좋아요.' : '끝까지 해냈어요! 한 번 더 하면 더 빨라져요.', () => { round = 0; errs = 0; play(); });
      } else { round++; play(); }
    };
  }

  return { start };
})();
