/* 아산 · 돌담길 탐험 체험 — 외암마을 돌담 골목에서 물건을 모두 찾고 집으로 돌아가요.
 * 조작: 아래 화살표 버튼 또는 바로 옆 칸 누르기. 돌담에 부딪히면 '쿵'(부딪힌 수로 별을 매김)
 * 지도 글자: # 돌담, . 길, S 출발, H 집, a 장독대 b 우물 c 볏단 (지도는 모두 풀 수 있는지 확인해 둠) */
window.Game = (() => {
  const D = {
    id: 'asan-dolgil',
    name: '돌담길 탐험',
    theme: { main: '#6a5a3a' },
    think: '외암마을 돌담은 이웃집과 길을 나누면서도 서로 이어 주어요. 우리 동네에서 사람들을 이어 주는 길이나 곳은 어디일까요?',
    sources: [
      { title: '외암마을 5.3km 돌담길, 기와집과 초가, 설화산 물줄기 — 위키트리', url: 'https://www.wikitree.co.kr/articles/1130360' },
      { title: '외암민속마을(국가민속문화유산, 주민 거주) — 한국관광 정보', url: 'https://www.ktriptips.com/kor/tourspot/126001' }
    ]
  };
  const ITEM = { a: ['🏺', '장독대'], b: ['💧', '우물'], c: ['🌾', '볏단'] };
  const ROUNDS = [
    { map: ['S...#..', '.##.#.#', '.#..a.#', '.#.##.#', '...#...', '##.#.#.', '...#.#H'],
      fact: '외암마을 돌담은 모두 이으면 약 5.3킬로미터나 돼요.' },
    { map: ['S.#....', '..#.##b', '#...#..', '.##.#.#', 'a#..#..', '.#.##.#', '...#...', '.#.#.#.', '.....#H'],
      fact: '돌담을 사이에 두고 기와집과 초가집이 이웃해 있어요.' },
    { map: ['S..#c..', '#.##.#.', '..#..#.', '.##.##.', '...a...', '##.#.##', 'b..#...', '.#.###.', '...#..H'],
      fact: '설화산에서 내려온 물길이 마당을 지나 흘러요. 지금도 사람들이 사는 마을이에요.' }
  ];
  const CSS = `
  .dg-grid{display:grid;gap:3px;padding:6px;border-radius:var(--r-box);background:#cdbf9f;margin:0 auto;width:100%;max-width:330px;touch-action:manipulation}
  .dg-c{aspect-ratio:1;border-radius:6px;background:#efe4cc;display:grid;place-items:center;font-size:clamp(16px,6vw,24px);line-height:1;border:0;padding:0}
  .dg-c.w{background:radial-gradient(circle at 30% 35%,#b3a994 0 28%,transparent 30%),radial-gradient(circle at 70% 65%,#8f8676 0 30%,transparent 32%),radial-gradient(circle at 72% 25%,#a59a86 0 20%,transparent 22%),#9b917e}
  .dg-c.near{box-shadow:inset 0 0 0 3px rgba(242,183,5,.7)}
  .dg-c.me{background:#fff6d6;box-shadow:inset 0 0 0 3px var(--main)}
  .dg-c.got{opacity:.35}
  .dg-pad{display:grid;grid-template-columns:repeat(3,var(--tap-l,64px));grid-template-rows:repeat(2,var(--tap-s,52px));gap:6px;justify-content:center}
  .dg-pad .btn{min-height:0;padding:0;font-size:22px}
  .dg-pad .u{grid-column:2}.dg-pad .l{grid-column:1;grid-row:2}.dg-pad .d{grid-column:2;grid-row:2}.dg-pad .r{grid-column:3;grid-row:2}
  .dg-find{display:flex;gap:8px;justify-content:center;font-size:15px;font-weight:800}
  .dg-find span{padding:3px 10px;border-radius:var(--r-full);background:var(--card,#fff);box-shadow:var(--sh-low)}
  .dg-find span.ok{background:var(--main);color:#fff}
  .dg-step{display:flex;justify-content:center;gap:6px}.dg-step i{width:28px;height:6px;border-radius:9px;background:var(--border)}.dg-step i.on{background:var(--main)}`;

  let P, round, bumps, g, pos, need, got, done;

  function start(opt) {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    P = Play.init(Object.assign({}, D, opt));
    intro();
  }

  function intro() {
    P.screen(`<div class="card pl-card"><h2>🪨 돌담 골목 탐험</h2>
        <p>외암마을 골목은 돌담이 구불구불 이어져 있어요. 길을 잃지 않게 조심해요!</p></div>
      <div class="card pl-card"><h2>🧭 이렇게 해요</h2>
        <p>화살표 버튼이나 <b>바로 옆 칸</b>을 눌러 움직여요. 🏺 💧 🌾 를 모두 찾은 뒤 🏠 집으로 가요.</p></div>
      <p class="pl-note">모두 3판! 돌담에 덜 부딪힐수록 별이 많아요.</p>
      <button class="btn ghost small src">📚 어른을 위한 참고 자료</button>`,
      '<button class="btn big go">탐험 시작 ▶</button>', 'start');
    P.$('.go').onclick = () => { round = 0; bumps = 0; play(); };
    P.$('.src').onclick = P.sources;
    P.speak('외암마을 골목은 돌담이 구불구불 이어져 있어요. 물건을 모두 찾은 뒤 집으로 돌아가요!');
  }

  function play() {
    const R = ROUNDS[round];
    g = R.map.map(r => r.split(''));
    need = []; got = new Set(); done = false;
    g.forEach((row, r) => row.forEach((ch, c) => { if (ch === 'S') pos = [r, c]; if (ITEM[ch]) need.push(ch); }));
    P.screen(`<div class="dg-step">${ROUNDS.map((_, i) => `<i class="${i <= round ? 'on' : ''}"></i>`).join('')}</div>
      <div class="dg-find"></div>
      <div class="dg-grid" style="grid-template-columns:repeat(${g[0].length},1fr)"></div>
      <p class="pl-note msg">🚶 을 움직여 물건을 찾아요</p>
      <div class="dg-pad"><button class="btn u" aria-label="위">▲</button><button class="btn l" aria-label="왼쪽">◀</button>
        <button class="btn d" aria-label="아래">▼</button><button class="btn r" aria-label="오른쪽">▶</button></div>`, '', 'play');
    const grid = P.$('.dg-grid');
    grid.innerHTML = g.map((row, r) => row.map((ch, c) => `<button class="dg-c${ch === '#' ? ' w' : ''}" data-r="${r}" data-c="${c}" tabindex="-1" aria-hidden="true"></button>`).join('')).join('');
    grid.onclick = e => {
      const b = e.target.closest('.dg-c'); if (!b) return;
      const dr = +b.dataset.r - pos[0], dc = +b.dataset.c - pos[1];
      if (Math.abs(dr) + Math.abs(dc) === 1) move(dr, dc);
    };
    [['u', -1, 0], ['d', 1, 0], ['l', 0, -1], ['r', 0, 1]].forEach(([k, dr, dc]) => { P.$('.dg-pad .' + k).onclick = () => move(dr, dc); });
    draw();
  }

  function draw() {
    P.$('.dg-find').innerHTML = need.map(k => `<span class="${got.has(k) ? 'ok' : ''}">${ITEM[k][0]} ${ITEM[k][1]}</span>`).join('') +
      `<span class="${got.size === need.length ? 'ok' : ''}">🏠 집</span>`;
    P.$$('.dg-c').forEach(b => {
      const r = +b.dataset.r, c = +b.dataset.c, ch = g[r][c];
      const me = r === pos[0] && c === pos[1];
      b.className = 'dg-c' + (ch === '#' ? ' w' : '') + (me ? ' me' : '') +
        (!me && ch !== '#' && Math.abs(r - pos[0]) + Math.abs(c - pos[1]) === 1 ? ' near' : '');
      b.textContent = me ? '🚶' : ch === 'H' ? '🏠' : ITEM[ch] && !got.has(ch) ? ITEM[ch][0] : '';
    });
  }

  function move(dr, dc) {
    if (done) return;
    const r = pos[0] + dr, c = pos[1] + dc;
    const msg = P.$('.msg');
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] === '#') {
      bumps++; P.chime(false);
      const grid = P.$('.dg-grid'); grid.classList.remove('pl-shake'); void grid.offsetWidth; grid.classList.add('pl-shake');
      msg.textContent = '쿵! 돌담이에요. 다른 길을 찾아봐요';
      return;
    }
    pos = [r, c];
    const ch = g[r][c];
    if (ITEM[ch] && !got.has(ch)) {
      got.add(ch); P.chime(true);
      msg.textContent = `${ITEM[ch][0]} ${ITEM[ch][1]}을(를) 찾았어요!` + (got.size === need.length ? ' 이제 집으로!' : '');
    } else if (ch === 'H') {
      if (got.size < need.length) msg.textContent = '아직 찾을 물건이 남았어요!';
      else { done = true; P.chime(true); draw(); setTimeout(finishRound, 400); return; }
    } else msg.textContent = '';
    draw();
  }

  function finishRound() {
    const R = ROUNDS[round], last = round === ROUNDS.length - 1;
    P.sheet(`<h3>${round + 1}판 도착! 🏠</h3><p>${R.fact}</p><button class="btn big nx">${last ? '결과 보기 ▶' : '다음 골목 ▶'}</button>`, 'good');
    P.speak(R.fact);
    P.$('.sheet .nx').onclick = () => {
      P.closeSheet();
      if (last) {
        const s = bumps <= 3 ? 3 : bumps <= 8 ? 2 : 1;
        P.finish(s, s === 3 ? '우와! 돌담길 길잡이예요. 외암마을에 가도 길을 잃지 않겠어요!' : s === 2 ? '잘했어요! 골목을 잘 살폈어요.' : '끝까지 집에 도착했어요! 한 번 더 하면 더 잘할 거예요.', () => { round = 0; bumps = 0; play(); });
      } else { round++; play(); }
    };
  }

  return { start };
})();
