/* 홍성 · 훈민정음 글자 만들기 체험 — 자음(첫소리)·모음(가운뎃소리)·받침(끝소리)을 차례로 골라 낱말을 지어요.
 * 배우는 것: ① 자음은 소리 낼 때의 입·혀 모양을 본떴다 ② 모음은 하늘(·)·땅(ㅡ)·사람(ㅣ)을 본떴다
 *            ③ 1446년 훈민정음을 알렸고, 성삼문 같은 집현전 학자들이 도왔다
 * 글자 합치기: 유니코드 한글 공식 0xAC00 + (첫소리×21 + 가운뎃소리)×28 + 끝소리 */
window.Game = (() => {
  const D = {
    id: 'hongseong-hangeul',
    name: '훈민정음 글자 만들기',
    theme: { main: '#3a5a8a' },
    think: '한글은 소리 나는 모양을 본떠 만들어서 배우기 쉬워요. 한글이 없었다면 우리는 어떻게 글을 썼을까요?',
    sources: [
      { title: '성삼문 — 한국민족문화대백과사전(집현전, 훈민정음 창제에 참여)', url: 'https://encykorea.aks.ac.kr/Article/E0029365' },
      { title: '성삼문과 훈민정음(1446년 반포) — 아르코 예술지', url: 'https://www.arko.or.kr/zine/artspaper2002_07/156.pdf' }
    ]
  };
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
  const JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const BASIC_C = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ', BASIC_V = 'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ';
  const ROUNDS = [
    { words: [['나무', '🌳'], ['오리', '🦆']], tip: '받침 없는 글자',
      fact: '자음은 소리 낼 때의 입과 혀 모양을 본떠 만들었어요. ‘ㄱ’은 혀뿌리가 목구멍을 막는 모양이에요.' },
    { words: [['달', '🌙'], ['산', '⛰️']], tip: '받침 있는 글자',
      fact: '모음은 하늘(·), 땅(ㅡ), 사람(ㅣ)을 본떠 만들고, 이것들을 합쳐 여러 소리를 만들었어요.' },
    { words: [['홍성', '🏯'], ['한글', '📜']], tip: '홍성 낱말',
      fact: '1446년 훈민정음이 세상에 알려졌어요. 홍성에서 태어난 성삼문 같은 집현전 학자들이 함께 도왔어요.' }
  ];
  const CSS = `
  .hg-word{display:flex;justify-content:center;align-items:center;gap:10px;font-size:46px}
  .hg-say{font-size:18px;font-weight:800;color:var(--text-2);border:2px dashed var(--border);border-radius:var(--r-full);padding:2px 12px}
  .hg-slots{display:flex;justify-content:center;gap:8px}
  .hg-syl{min-width:78px;height:86px;border-radius:var(--r-box);background:#fff;box-shadow:var(--sh-low);display:grid;place-items:center;font-size:52px;font-weight:900;color:var(--main)}
  .hg-syl.now{box-shadow:0 0 0 4px #f2b705}
  .hg-syl.empty{color:#ccd}
  .hg-steps{display:flex;justify-content:center;gap:6px;font-size:14px;font-weight:800}
  .hg-steps span{padding:3px 10px;border-radius:var(--r-full);background:var(--border)}
  .hg-steps span.on{background:var(--main);color:#fff}.hg-steps span.ok{background:#cfe8d0}
  .hg-keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
  .hg-keys .btn{font-size:30px;min-height:var(--tap-l,60px);padding:0}
  .hg-step{display:flex;justify-content:center;gap:6px}.hg-step i{width:28px;height:6px;border-radius:9px;background:var(--border)}.hg-step i.on{background:var(--main)}`;

  let P, round, wi, si, part, errs, cur, parts;
  const split = ch => { const n = ch.charCodeAt(0) - 0xAC00; return [CHO[Math.floor(n / 588)], JUNG[Math.floor(n % 588 / 28)], JONG[n % 28]]; };
  const join = (c, v, j) => String.fromCharCode(0xAC00 + (CHO.indexOf(c) * 21 + JUNG.indexOf(v)) * 28 + JONG.indexOf(j || ''));
  const pick = (pool, need, n) => { const s = new Set([need]); const a = [...pool]; while (s.size < n) s.add(a[Math.floor(Math.random() * a.length)]); return [...s].sort(() => Math.random() - .5); };

  function start(opt) {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    P = Play.init(Object.assign({}, D, opt));
    intro();
  }

  function intro() {
    P.screen(`<div class="card pl-card"><h2>🔤 훈민정음 글자 공방</h2>
        <p>한글 한 글자는 <b>첫소리(자음) + 가운뎃소리(모음) + 끝소리(받침)</b>를 모아 만들어요.</p></div>
      <div class="card pl-card"><h2>✋ 이렇게 해요</h2>
        <p>그림을 보고, 반짝이는 칸에 맞는 소리를 차례로 눌러 글자를 지어요.</p></div>
      <p class="pl-note">받침 없는 글자 → 받침 있는 글자 → 홍성 낱말, 모두 3판!</p>
      <button class="btn ghost small src">📚 어른을 위한 참고 자료</button>`,
      '<button class="btn big go">글자 만들기 ▶</button>', 'start');
    P.$('.go').onclick = () => { round = 0; errs = 0; play(); };
    P.$('.src').onclick = P.sources;
    P.speak('한글 한 글자는 첫소리, 가운뎃소리, 끝소리를 모아 만들어요. 그림을 보고 글자를 지어 봐요!');
  }

  function play() { wi = 0; word(); }

  function word() {
    const R = ROUNDS[round], [w, pic] = R.words[wi];
    si = 0; part = 0; cur = [];
    parts = [...w].map(split);
    P.screen(`<div class="hg-step">${ROUNDS.map((_, i) => `<i class="${i <= round ? 'on' : ''}"></i>`).join('')}</div>
      <div class="pl-prog"><span>${round + 1}판 · ${R.tip} (${wi + 1}/${R.words.length})</span></div>
      <div class="hg-word">${pic}<span class="hg-say">${w}</span></div>
      <div class="hg-slots">${parts.map((_, i) => `<div class="hg-syl empty" data-i="${i}">?</div>`).join('')}</div>
      <div class="hg-steps"></div>
      <p class="pl-note msg">반짝이는 칸의 첫소리부터 골라요</p>
      <div class="hg-keys"></div>`, '', 'play');
    P.speak(w);
    keys();
  }

  function keys() {
    const p = parts[si], done = !p;
    const names = ['첫소리', '가운뎃소리', '끝소리'];
    P.$('.hg-steps').innerHTML = done ? '' : names.slice(0, p[2] ? 3 : 2).map((n, k) => `<span class="${k < part ? 'ok' : k === part ? 'on' : ''}">${n}</span>`).join('');
    P.$$('.hg-syl').forEach((b, i) => {
      b.classList.toggle('now', i === si);
      const c = i < si ? [...parts[i]] : i === si ? cur : [];
      b.textContent = i < si ? join(...parts[i]) : i === si && c.length >= 2 ? join(c[0], c[1], c[2]) : i === si && c.length === 1 ? c[0] : '?';
      b.classList.toggle('empty', !(i < si || (i === si && c.length)));
    });
    if (done) { P.$('.hg-keys').innerHTML = ''; return; }
    const pool = part === 1 ? BASIC_V : BASIC_C;
    P.$('.hg-keys').innerHTML = pick(pool, p[part], 8).map(k => `<button class="btn" data-k="${k}">${k}</button>`).join('');
    P.$$('.hg-keys .btn').forEach(b => { b.onclick = () => press(b.dataset.k, b); });
  }

  function press(k, b) {
    const p = parts[si];
    if (k !== p[part]) {
      errs++; P.chime(false); b.classList.remove('pl-shake'); void b.offsetWidth; b.classList.add('pl-shake');
      P.$('.msg').textContent = '소리를 다시 생각해 봐요! 낱말을 소리 내어 읽어 봐요';
      return;
    }
    P.chime(true); cur.push(k); part++;
    P.$('.msg').textContent = '';
    if (part === (p[2] ? 3 : 2)) {
      si++; part = 0; cur = [];
      if (si === parts.length) { keys(); P.$('.msg').textContent = '완성! ' + ROUNDS[round].words[wi][0]; P.speak(ROUNDS[round].words[wi][0]); setTimeout(nextWord, 900); return; }
    }
    keys();
  }

  function nextWord() {
    const R = ROUNDS[round];
    if (++wi < R.words.length) { word(); return; }
    const last = round === ROUNDS.length - 1;
    P.sheet(`<h3>${round + 1}판 완성! ✍️</h3><p>${R.fact}</p><button class="btn big nx">${last ? '결과 보기 ▶' : '다음 판 ▶'}</button>`, 'good');
    P.speak(R.fact);
    P.$('.sheet .nx').onclick = () => {
      P.closeSheet();
      if (last) {
        const s = errs <= 1 ? 3 : errs <= 4 ? 2 : 1;
        P.finish(s, s === 3 ? '우와! 훈민정음 박사예요. 성삼문도 깜짝 놀라겠어요!' : s === 2 ? '잘했어요! 소리를 잘 듣고 글자를 지었어요.' : '끝까지 해냈어요! 소리 내어 읽으며 다시 해 봐요.', () => { round = 0; errs = 0; play(); });
      } else { round++; play(); }
    };
  }

  return { start };
})();
