/* 사당 · 사당이 있던 마을 (이름의 비밀, 옛 사당리, 고개 아래 마을) — 장면 글, 그림, 퀴즈
 * 새 움직임(common/motion.css): a-draw 선 그리기, a-walk 걸어오기, data-cue 자막 줄 맞추기 */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#9a5a2e';
  const sky = (c = '#f3ece2') => `<rect width="400" height="240" fill="${c}"/>`;

  // 기와지붕 사당 한 채 (x 가운데, y 바닥)
  const shrine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-40" y="-8" width="80" height="8" fill="#b9a88a"/>
    <rect x="-32" y="-48" width="64" height="40" fill="#f1e3c8" stroke="#8a6a4a" stroke-width="2"/>
    <rect x="-10" y="-34" width="20" height="26" fill="#a4473a"/>
    <path d="M-50 -46 Q0 -64 50 -46 L42 -58 Q0 -76 -42 -58Z" fill="#4a4a4a"/></g>`;

  // 1. 두 지하철이 만나는 사당역 — 노선이 그려지며 만남
  const S1 = svg('', `${sky('#eef3f6')}
    <path class="a-draw" style="--d:.3s" pathLength="1" d="M20 120 H380" stroke="#33a23d" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path class="a-draw" style="--d:1.1s" pathLength="1" d="M200 20 V220" stroke="#00a5de" stroke-width="12" fill="none" stroke-linecap="round"/>
    <g class="a-pop" style="--d:2s"><circle cx="200" cy="120" r="22" fill="#fff" stroke="#333" stroke-width="5"/></g>
    <g data-cue="1"><text class="a-pop" style="--d:.2s" x="70" y="104" text-anchor="middle" font-size="20" font-weight="800" fill="#33a23d">2호선</text>
      <text class="a-pop" style="--d:.5s" x="246" y="46" font-size="20" font-weight="800" fill="#00a5de">4호선</text></g>
    <g data-cue="2"><g class="a-walk" style="--fx:-150px;--dur:3s"><rect x="250" y="106" width="70" height="28" rx="8" fill="#33a23d"/>
      <rect x="258" y="112" width="12" height="10" fill="#fff"/><rect x="276" y="112" width="12" height="10" fill="#fff"/><rect x="294" y="112" width="12" height="10" fill="#fff"/></g></g>
    <g class="a-pop" style="--d:2.4s"><rect x="236" y="160" width="128" height="50" rx="12" fill="#fff" stroke="${C}" stroke-width="3"/></g>${text(300, 196, '사당역', 30, C, 'a-pop', 2.4)}`);

  // 2. 이름의 비밀: 마을에 사당이 있었어요
  const S2 = svg('', `${sky()}<rect y="190" width="400" height="50" fill="#d9c7a8"/>
    <g class="a-drop" style="--d:.3s">${shrine(200, 192, 1.6)}</g>
    <g data-cue="1"><g class="a-fade">${person(110, 214, '#6b4a3a')}${girl(290, 214, '#7a4a5a')}</g>
      <g class="a-rise" style="--d:1s"><path d="M200 70 q-6 -10 0 -20 q6 -10 0 -20" stroke="#b9a88a" stroke-width="3" fill="none"/></g></g>
    <g data-cue="2">${text(200, 40, '사당 = 모시는 집', 24, C, 'a-pop', .2)}</g>`);

  // 3. 옛 사당리 = 사당동 + 남현동 (두 조각이 하나로)
  const S3 = svg('', `${sky('#f6f1e8')}
    <g class="a-walk" style="--fx:-60px;--dur:1.6s;--d:.4s"><path d="M70 60 L190 50 L200 180 L80 190Z" fill="#e8c9a0" stroke="${C}" stroke-width="3"/>
      <text x="138" y="125" text-anchor="middle" font-size="20" font-weight="800" fill="#5a3a20">사당동</text></g>
    <g class="a-walk" style="--fx:60px;--dur:1.6s;--d:.4s"><path d="M200 50 L330 60 L320 190 L200 180Z" fill="#cfe0b8" stroke="#4a6a3a" stroke-width="3"/>
      <text x="262" y="125" text-anchor="middle" font-size="20" font-weight="800" fill="#2f4a20">남현동</text></g>
    <g data-cue="1"><rect class="a-pop" style="--d:.2s" x="128" y="196" width="144" height="36" rx="10" fill="${C}"/>
      ${text(200, 221, '옛 사당리', 20, '#fff', 'a-pop', .3)}</g>
    <g data-cue="2">${text(200, 36, '1963년, 서울이 되었어요', 20, '#5a3a20', 'a-pop', .2)}</g>`);

  // 4. 산과 고개 사이 마을 — 남쪽으로 넘어가는 길
  const S4 = svg('', `${sky('#dfeef5')}
    <path d="M0 200 L90 90 L150 140 L230 70 L330 170 L400 120 V240 H0Z" fill="#8fb07a"/>
    <path d="M0 240 V215 Q200 190 400 215 V240Z" fill="#cdbb98"/>
    <path class="a-draw" style="--d:.4s;--dur:2.6s" pathLength="1" d="M30 222 Q120 205 180 160 Q230 120 300 150 Q350 170 390 160" stroke="#a4473a" stroke-width="6" stroke-dasharray="1" fill="none" stroke-linecap="round"/>
    ${text(90, 70, '관악산', 20, '#2f4a20', 'a-pop', .8)}
    <g data-cue="1"><g class="a-walk" style="--fx:-120px;--fy:50px;--dur:3.2s">${person(220, 132, '#5a3e8a', false)}</g></g>
    <g data-cue="2">${text(250, 40, '남태령 고개', 24, C, 'a-pop', .2)}</g>`);

  // 5. 걷는 순서대로 만나요 — 지도 핀이 차례로
  const pin = (x, y, n, label, d) => `<g class="a-pop" style="--d:${d}s"><circle cx="${x}" cy="${y}" r="16" fill="${C}"/>
    <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">${n}</text>
    <text x="${x}" y="${y + 36}" text-anchor="middle" font-size="16" font-weight="800" fill="#5a3a20">${label}</text></g>`;
  const S5 = svg('', `${sky('#f6f1e8')}
    <path class="a-draw" style="--d:.3s;--dur:3s" pathLength="1" d="M60 70 Q120 70 150 120 Q180 170 250 150 Q320 130 340 70" stroke="#c9a37a" stroke-width="5" fill="none" stroke-dasharray="1"/>
    ${pin(60, 70, 1, '사당역', .4)}${pin(150, 120, 2, '가마터', 1.2)}${pin(250, 150, 3, '관음사', 2)}${pin(340, 70, 4, '남태령', 2.8)}
    <g data-cue="2">${person(180, 228, '#6b4a3a', true)}${girl(210, 228, '#7a4a5a', true)}</g>`);

  window.TOUR_DATA = {
    id: 'sadang',
    name: '사당이 있던 마을',
    theme: { main: C },
    intro: '지하철 2호선과 4호선이 만나는 사당. 이 동네 이름은 어디서 왔을까요? 사당역에서 출발해요.',
    cover: S1,

    scenes: [
      { id: 1, title: '두 지하철이 만나요', sec: 20, art: S1,
        lines: ['사당역은 사람이 아주 많은 역이에요.', '2호선과 4호선이', '여기서 만나요.'] },
      { id: 2, title: '이름의 비밀', sec: 24, art: S2,
        lines: ['옛날 이 마을에는', '‘사당’이 있었다고 해요.', '조상이나 훌륭한 분을 모시는 집이에요.'] },
      { id: 3, title: '옛 사당리', sec: 24, art: S3,
        lines: ['옛날 ‘사당리’는', '지금의 사당동과 남현동이에요.', '1963년에 서울이 되었어요.'] },
      { id: 4, title: '고개 아래 마을', sec: 22, art: S4,
        lines: ['마을 뒤에는 관악산이 있어요.', '남쪽으로 가는 사람들은', '남태령 고개를 넘었어요.'] },
      { id: 5, title: '걸어서 만나요', sec: 22, art: S5,
        lines: ['토기 가마터, 관음사, 남태령.', '오래된 이야기가 숨어 있어요.', '걷는 순서대로 하나씩 만나 봐요!'] }
    ],

    questions: [
      { id: 'sdg-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '사당역에서 만나는 지하철은?',
        options: ['2호선과 4호선', '1호선과 9호선', '기차와 배'], answer: 0,
        explanation: '사당역은 2호선과 4호선이 만나는 역이에요.' },
      { id: 'sdg-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '‘사당’은 어떤 집일까요?',
        options: ['과자 가게', '조상을 모시는 집', '놀이터'], answer: 1,
        explanation: '사당은 조상이나 훌륭한 분을 모시고 제사를 지내는 집이에요.' },
      { id: 'sdg-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '사당동이라는 이름은 마을에 사당이 있어서 붙었다고 해요.',
        options: ['O', 'X'], answer: 0,
        explanation: '옛날 마을에 사당이 있어서 붙은 이름이라고 해요.' },
      { id: 'sdg-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '옛 ‘사당리’는 지금의 어느 동네일까요?',
        options: ['명동과 인사동', '여의도', '사당동과 남현동'], answer: 2,
        explanation: '옛 사당리는 지금의 사당동과 남현동을 합친 곳이에요.' },
      { id: 'sdg-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '마을 뒤에 있는 산은?',
        options: ['한라산', '관악산', '백두산'], answer: 1,
        explanation: '사당 뒤에는 관악산이 있어요.' },
      { id: 'sdg-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '사당은 아주 옛날부터 쭉 서울이었어요.',
        options: ['O', 'X'], answer: 1,
        explanation: '1963년에 서울이 되었어요. 그전에는 서울 밖이었어요.' }
    ],

    sources: [
      { title: 'Sadang-dong(마을의 사당에서 온 이름, 이수교차로 근처) — Wikipedia', url: 'https://en.wikipedia.org/wiki/Sadang-dong' },
      { title: '관악구 역사(사당리 = 현 사당동·남현동) — 더위키', url: 'https://thewiki.kr/w/관악구' },
      { title: '남성역(1963년 시흥군에서 서울 편입) — 더위키', url: 'https://thewiki.kr/w/남성역' },
      { title: '4호선 역명 따라 역사 산책(사당·남태령) — 내 손안에 서울', url: 'https://mediahub.seoul.go.kr/archives/2019914' },
      { title: '남태령 옛길(한양과 삼남을 잇던 고갯길) — 프레시안', url: 'https://www.pressian.com/pages/articles/2023061400321315134' }
    ]
  };
})();
