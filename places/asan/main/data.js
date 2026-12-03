/* 아산 · 온천과 장군의 고장 아산 (온양온천, 이순신, 맹씨행단, 외암마을 한눈에) — 장면 글, 그림, 퀴즈
 * 움직임: a-draw 선 그리기, a-walk 걸어오기, a-count 톡, data-cue 자막 줄 맞추기 (common/motion.css) */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#2f5d7a';

  // 김(수증기) 세 줄기
  const steam = (x, y, d = 0) => [0, 1, 2].map(i => `<path class="a-rise" style="--d:${d + i * .3}s" d="M${x + i * 18} ${y} q-8 -12 0 -24 q8 -12 0 -24" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>`).join('');
  // 기와집 / 초가
  const giwa = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-36" width="68" height="36" fill="#f1e3c8" stroke="#8a6a4a" stroke-width="2"/>
    <rect x="-8" y="-26" width="16" height="26" fill="#8a5a3a"/><path d="M-46 -34 Q0 -50 46 -34 L38 -46 Q0 -62 -38 -46Z" fill="#4a4a4a"/></g>`;
  const choga = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-28" y="-30" width="56" height="30" fill="#efe0c0" stroke="#8a6a4a" stroke-width="2"/>
    <rect x="-7" y="-22" width="14" height="22" fill="#8a5a3a"/><path d="M-38 -26 Q0 -62 38 -26Z" fill="#c9a45a"/></g>`;
  const ginkgo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-50" width="12" height="50" fill="#7a5a3a"/>
    <path d="M0 -110 Q-46 -80 -36 -52 Q0 -40 36 -52 Q46 -80 0 -110Z" fill="#e3b83a"/></g>`;

  // 1. 아산에 왔어요 — 기차가 들어옴
  const S1 = svg('', `<rect width="400" height="240" fill="#e8f1f6"/><rect y="170" width="400" height="70" fill="#cfd8c0"/>
    <rect y="186" width="400" height="6" fill="#777"/><rect y="200" width="400" height="6" fill="#777"/>
    <g class="a-walk" style="--fx:360px;--dur:2.6s;--d:.3s"><rect x="40" y="146" width="160" height="40" rx="12" fill="${C}"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${56 + i * 34}" y="154" width="22" height="16" rx="3" fill="#dff1fb"/>`).join('')}</g>
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="210" y="40" width="150" height="56" rx="10" fill="#fff" stroke="${C}" stroke-width="3"/>
      <text x="285" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="${C}">온양온천역</text></g></g>
    <g data-cue="2">${person(300, 168, '#6b4a3a')}${girl(330, 168, '#7a4a5a')}</g>`);

  // 2. 따뜻한 물이 솟아요
  const S2 = svg('', `<rect width="400" height="240" fill="#f1ece4"/>
    <ellipse cx="200" cy="180" rx="150" ry="40" fill="#7fb3d5" stroke="#8a7a6a" stroke-width="6"/>
    ${steam(170, 160, .2)}
    <g data-cue="1"><rect class="a-pop" style="--d:.2s" x="270" y="36" width="110" height="44" rx="10" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      ${text(325, 66, '약 1300년', 20, C, 'a-pop', .3)}</g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s"><rect x="24" y="36" width="96" height="44" rx="10" fill="#e0533a"/>
      <text x="72" y="66" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">57℃</text></g></g>`);

  // 3. 장군이 자란 곳 — 활터
  const S3 = svg('', `<rect width="400" height="240" fill="#eef3ea"/><rect y="190" width="400" height="50" fill="#b9c99a"/>
    ${person(80, 196, '#2f5d7a')}
    <path class="a-draw" style="--d:.6s;--dur:.8s" pathLength="1" d="M100 150 H330" stroke="#5a3a20" stroke-width="3" fill="none"/>
    <g class="a-pop" style="--d:.2s"><circle cx="340" cy="150" r="30" fill="#fff" stroke="#c0392b" stroke-width="6"/><circle cx="340" cy="150" r="14" fill="#c0392b"/></g>
    <g data-cue="2">${text(200, 50, '이순신', 32, C, 'a-pop', .2)}</g>`);

  // 4. 은행나무 집
  const S4 = svg('', `<rect width="400" height="240" fill="#fbf3dc"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    <g class="a-drop" style="--d:.2s">${giwa(220, 198, 1.4)}</g>
    <g class="a-rise" style="--d:.8s">${ginkgo(70, 200)}${ginkgo(350, 200, .9)}</g>
    <g data-cue="1">${text(210, 46, '맹씨행단', 26, '#5a7a2a', 'a-pop', .2)}</g>`);

  // 5. 차례로 만나요 — 지도
  const pin = (x, y, ic, label, d) => `<g class="a-pop" style="--d:${d}s"><circle cx="${x}" cy="${y}" r="20" fill="#fff" stroke="${C}" stroke-width="4"/>
    <text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20">${ic}</text>
    <text x="${x}" y="${y + 42}" text-anchor="middle" font-size="15" font-weight="800" fill="#2a3a4a">${label}</text></g>`;
  const S5 = svg('', `<rect width="400" height="240" fill="#eef3f6"/>
    <path class="a-draw" style="--d:.2s;--dur:3s" pathLength="1" d="M70 70 Q150 30 220 60 Q300 100 250 150 Q200 200 330 190" stroke="#9fb7c7" stroke-width="6" fill="none"/>
    ${pin(70, 70, '♨️', '온양온천', .3)}${pin(220, 60, '🏹', '현충사', 1)}${pin(250, 150, '🌳', '맹씨행단', 1.8)}${pin(330, 182, '🪨', '외암마을', 2.6)}
    <g data-cue="2"><g class="a-pop">${choga(110, 210, .9)}</g></g>`);

  window.TOUR_DATA = {
    id: 'asan',
    name: '온천과 장군의 고장 아산',
    theme: { main: C },
    intro: '충청남도 아산은 따뜻한 온천, 이순신 장군, 오래된 집과 돌담 마을이 모여 있는 곳이에요. 온양온천역에서 출발해요!',
    cover: S1,

    scenes: [
      { id: 1, title: '아산에 왔어요', sec: 20, art: S1,
        lines: ['기차를 타고 아산에 왔어요.', '여기는 온양온천역이에요.', '어떤 이야기가 숨어 있을까요?'] },
      { id: 2, title: '따뜻한 물이 솟아요', sec: 24, art: S2,
        lines: ['온양에는 땅속에서 뜨거운 물이 솟아요.', '약 1300년 전부터 썼다는 오래된 온천이에요.', '물의 온도는 약 57도예요.'] },
      { id: 3, title: '장군이 자란 곳', sec: 22, art: S3,
        lines: ['이순신 장군은 서울에서 태어나', '어린 시절 아산에서 자랐어요.', '현충사에 장군의 옛집과 활터가 있어요.'] },
      { id: 4, title: '은행나무 집', sec: 22, art: S4,
        lines: ['은행나무 두 그루가 지키는', '아주 오래된 집도 있어요.', '맹사성이 살던 맹씨행단이에요.'] },
      { id: 5, title: '차례로 만나요', sec: 22, art: S5,
        lines: ['돌담길이 예쁜 외암마을도 있어요.', '지금도 사람들이 살아요.', '이제 하나씩 만나러 가요!'] }
    ],

    questions: [
      { id: 'as-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '온양에서 땅속에서 솟는 것은?',
        options: ['차가운 얼음', '뜨거운 온천물', '초콜릿'], answer: 1,
        explanation: '온양에서는 땅속에서 뜨거운 온천물이 솟아요.' },
      { id: 'as-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '온양온천은 아주 오래전부터 쓰던 온천이에요.',
        options: ['O', 'X'], answer: 0,
        explanation: '약 1300년 전부터 썼다고 전해지는 오래된 온천이에요.' },
      { id: 'as-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '어린 시절 아산에서 자란 장군은?',
        options: ['을지문덕', '강감찬', '이순신'], answer: 2,
        explanation: '이순신 장군은 어린 시절 아산에서 자랐어요.' },
      { id: 'as-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '맹씨행단을 지키는 나무는?',
        options: ['은행나무', '야자나무', '크리스마스트리'], answer: 0,
        explanation: '은행나무 두 그루가 맹씨행단을 지켜요.' },
      { id: 'as-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '외암마을에는 지금 아무도 살지 않아요.',
        options: ['O', 'X'], answer: 1,
        explanation: '외암마을에는 지금도 사람들이 살아요.' },
      { id: 'as-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '외암마을에서 볼 수 있는 예쁜 길은?',
        options: ['돌담길', '고속도로', '바닷길'], answer: 0,
        explanation: '외암마을은 돌담길이 마을을 감싸고 있어요.' }
    ],

    sources: [
      { title: '온양온천(기록상 가장 오래된 온천, 1300여 년, 57℃ 내외) — 여기유', url: 'https://xn--ok0b236bp0a.com/place/6984' },
      { title: '불멸의 길을 걷다 충무공(어린 시절 외가 아산에서 성장) — 다음 카페 재수록 기사', url: 'https://m.cafe.daum.net/jeonchon42/MA8W/6169?svc=AXZ' },
      { title: '아산 맹씨 행단(은행나무 두 그루) — 한국관광 정보', url: 'https://www.ktriptips.com/kor/tourspot/125925' },
      { title: '외암민속마을(500년, 주민이 사는 마을) — 한국관광 정보', url: 'https://www.ktriptips.com/kor/tourspot/126001' }
    ]
  };
})();
