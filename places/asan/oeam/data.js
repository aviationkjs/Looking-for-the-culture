/* 아산 · 돌담길 외암마을 (국가민속문화유산 아산 외암마을) — 500년 마을, 5.3km 돌담, 기와집과 초가, 물길, 지금도 사는 마을
 * 움직임: a-draw 돌담길 그리기, a-pan, data-tap(물길 열기), data-cue */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#7a6a4a';

  const giwa = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-36" width="68" height="36" fill="#f1e3c8" stroke="#8a6a4a" stroke-width="2"/>
    <rect x="-8" y="-26" width="16" height="26" fill="#8a5a3a"/><path d="M-46 -34 Q0 -50 46 -34 L38 -46 Q0 -62 -38 -46Z" fill="#4a4a4a"/></g>`;
  const choga = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-28" y="-30" width="56" height="30" fill="#efe0c0" stroke="#8a6a4a" stroke-width="2"/>
    <rect x="-7" y="-22" width="14" height="22" fill="#8a5a3a"/><path d="M-38 -26 Q0 -62 38 -26Z" fill="#c9a45a"/></g>`;
  // 돌담 한 줄 (x1→x2, y)
  const wall = (x1, x2, y, d = 0) => `<g class="a-fade" style="--d:${d}s">${[...Array(Math.ceil((x2 - x1) / 18))].map((_, i) =>
    `<ellipse cx="${x1 + 9 + i * 18}" cy="${y + (i % 2 ? -10 : 0)}" rx="10" ry="7" fill="${['#a59a86', '#8f8676', '#b3a994'][i % 3]}" stroke="#6a6456"/>`).join('')}</g>`;
  const mountain = `<path d="M0 120 L80 60 L150 90 L230 30 L310 80 L400 50 V240 H0Z" fill="#9fbf86"/>`;

  // 1. 설화산 아래 500년 마을
  const S1 = svg('', `<rect width="400" height="240" fill="#e8f1f6"/>${mountain}
    <rect y="160" width="400" height="80" fill="#d9c7a8"/>
    ${text(230, 22, '설화산', 18, '#2f4a20', 'a-pop', .4)}
    <g data-cue="1">${giwa(110, 172, .8)}${choga(200, 176, .9)}${giwa(290, 170, .8)}${choga(360, 180, .7)}</g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s"><rect x="20" y="186" width="120" height="44" rx="10" fill="#fff" stroke="${C}" stroke-width="2"/>
      <text x="80" y="216" text-anchor="middle" font-size="20" font-weight="800" fill="${C}">약 500년</text></g></g>`);

  // 2. 마을을 감싸는 돌담길 — 길이 그려짐
  const S2 = svg('', `<rect width="400" height="240" fill="#f3efe4"/>
    <path class="a-draw" style="--d:.2s;--dur:3.4s" pathLength="1" d="M30 200 Q30 60 140 60 Q200 60 200 120 Q200 200 290 190 Q380 180 370 70" stroke="#8f8676" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path class="a-draw" style="--d:.2s;--dur:3.4s" pathLength="1" d="M30 200 Q30 60 140 60 Q200 60 200 120 Q200 200 290 190 Q380 180 370 70" stroke="#b3a994" stroke-width="6" fill="none" stroke-dasharray="1" stroke-linecap="round"/>
    <g data-cue="1"><g class="a-walk" style="--fx:-150px;--fy:20px;--dur:3s">${person(240, 186, '#6b4a3a', true)}${girl(266, 186, '#7a4a5a', true)}</g></g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s"><rect x="230" y="20" width="150" height="46" rx="10" fill="${C}"/>
      <text x="305" y="51" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">약 5.3km</text></g></g>`);

  // 3. 기와집과 초가가 함께 — 카메라가 골목을 지나감
  const S3 = svg('', `<rect width="400" height="240" fill="#eef3f6"/><rect y="180" width="400" height="60" fill="#d9c7a8"/>
    <g class="a-pan" style="--px:-160px;--dur:6s;--d:.3s">
      ${giwa(70, 182, 1.1)}${choga(170, 182, 1.1)}${choga(250, 182, 1)}${giwa(360, 182, 1.2)}${choga(460, 182, 1)}${giwa(540, 182, 1)}
      ${wall(0, 560, 194, .2)}</g>
    <g data-cue="1">${text(110, 40, '기와집', 22, '#4a4a4a', 'a-pop', .2)}${text(290, 40, '초가집', 22, '#a07a2a', 'a-pop', .5)}</g>
    <g data-cue="2">${text(200, 80, '참판댁 · 영암댁', 18, C, 'a-pop', .2)}</g>`);

  // 4. 산에서 내려온 물길 — 눌러서 물을 흘려 봐요
  const S4 = svg('', `<rect width="400" height="240" fill="#eef3ea"/>${mountain}<rect y="150" width="400" height="90" fill="#d9c7a8"/>
    ${giwa(300, 180, .9)}${wall(200, 400, 194)}
    <g data-tap><circle class="tap-ring" cx="80" cy="100" r="40" fill="none" stroke="#f2b705" stroke-width="5"/>
      <path d="M60 60 Q80 80 70 100" stroke="#7fb3d5" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path class="t-on" d="M70 100 Q90 150 160 170 Q240 190 260 220 Q280 236 400 232" stroke="#7fb3d5" stroke-width="10" fill="none" stroke-linecap="round"/>
      <g class="t-on" style="--d:.5s">${[0, 1, 2].map(i => `<circle cx="${150 + i * 60}" cy="${174 + i * 18}" r="4" fill="#fff"/>`).join('')}</g></g>
    <g data-cue="1">${text(250, 40, '마당을 지나는 물길', 18, '#2f5d7a', 'a-pop', .2)}</g>`);

  // 5. 지금도 사는 마을 — 조용히 걸어요
  const S5 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="190" width="400" height="50" fill="#d9c7a8"/>
    ${choga(130, 194, 1.3)}${wall(190, 400, 204)}
    <g data-cue="0">${person(130, 196, '#5a4a3a')}<path class="a-rise" style="--d:.4s" d="M150 120 q-6 -10 0 -20 q6 -10 0 -20" stroke="#ccc" stroke-width="3" fill="none"/></g>
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><circle cx="300" cy="80" r="30" fill="#fff" stroke="#c9b99a" stroke-width="2"/><text x="300" y="90" text-anchor="middle" font-size="28">🤫</text></g></g>
    <g data-cue="2">${person(280, 196, '#6b4a3a', true)}${girl(320, 196, '#7a4a5a', true)}</g>`);

  window.TOUR_DATA = {
    id: 'asan-oeam',
    name: '돌담길 외암마을',
    theme: { main: C },
    intro: '설화산 아래, 돌담이 구불구불 이어진 외암마을이에요. 옛날 집에 지금도 사람들이 살고 있어요.',
    cover: S1,

    scenes: [
      { id: 1, title: '500년 된 마을', sec: 22, art: S1,
        lines: ['설화산 아래 외암마을이에요.', '약 500년 전부터', '사람들이 모여 살았어요.'] },
      { id: 2, title: '구불구불 돌담길', sec: 22, art: S2,
        lines: ['마을 골목마다 돌담이 이어져요.', '돌담길을 모두 이으면', '약 5.3킬로미터나 된대요!'] },
      { id: 3, title: '기와집과 초가', sec: 24, art: S3,
        lines: ['기와집과 초가집이 함께 있어요.', '집 이름은 주인의 벼슬이나 고향을 따서', '‘참판댁’, ‘영암댁’처럼 불러요.'] },
      { id: 4, title: '마당을 지나는 물길', sec: 22, art: S4,
        lines: ['설화산에서 내려온 물줄기가', '집 마당을 지나 흘러요.', '산을 눌러 물을 흘려 봐요!'] },
      { id: 5, title: '지금도 사는 마을', sec: 22, art: S5,
        lines: ['외암마을에는 지금도 사람들이 살아요.', '골목에서는 조용히 걷고,', '남의 집에 함부로 들어가지 않아요.'] }
    ],

    questions: [
      { id: 'asoe-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '외암마을 뒤에 있는 산은?',
        options: ['설화산', '설악산', '한라산'], answer: 0,
        explanation: '외암마을은 설화산 아래에 있어요.' },
      { id: 'asoe-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '외암마을은 약 몇 년 전부터 사람이 살았을까요?',
        options: ['5년', '50년', '500년'], answer: 2,
        explanation: '약 500년 전부터 사람들이 모여 살았어요.' },
      { id: 'asoe-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '외암마을 골목을 따라 이어진 것은?',
        options: ['돌담', '철조망', '유리벽'], answer: 0,
        explanation: '골목마다 돌담이 이어져 있어요.' },
      { id: 'asoe-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '외암마을에는 기와집과 초가집이 함께 있어요.',
        options: ['O', 'X'], answer: 0,
        explanation: '기와집과 초가집이 함께 어우러져 있어요.' },
      { id: 'asoe-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '마을 마당을 지나 흐르는 것은?',
        options: ['우유', '용암', '산에서 내려온 물'], answer: 2,
        explanation: '설화산에서 내려온 물줄기가 마당을 지나요.' },
      { id: 'asoe-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '외암마을에서는 아무 집에나 들어가도 돼요.',
        options: ['O', 'X'], answer: 1,
        explanation: '사람이 사는 집이라 함부로 들어가지 않아요.' }
    ],

    sources: [
      { title: '온 마을이 국가유산, 5.3km 돌담길 500년 전통 마을(설화산, 참판댁·영암댁, 물줄기) — 위키트리', url: 'https://www.wikitree.co.kr/articles/1130360' },
      { title: '외암민속마을(국가민속문화유산, 주민 거주) — 한국관광 정보', url: 'https://www.ktriptips.com/kor/tourspot/126001' },
      { title: '외암민속마을에서 500여 년 전으로(초가 돌담 5.3㎞, 60여 채) — 브런치', url: 'https://brunch.co.kr/@6fe5671e95844e0/596' }
    ]
  };
})();
