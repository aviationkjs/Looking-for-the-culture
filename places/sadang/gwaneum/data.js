/* 사당 · 관음사와 승방뜰 (관악산 관음사, 승방벌 마을과 승방길) — 장면 글, 그림, 퀴즈
 * 새 움직임: a-pan 카메라 지나가기, a-draw 소리 물결, data-cue 자막 줄 맞추기 */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#4a6a3a';

  // 절집 한 채 (x 가운데, y 바닥, s 크기, 지붕색)
  const hall = (x, y, s = 1, roof = '#3f4a4a') => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-46" y="-10" width="92" height="10" fill="#c9b99a"/>
    <rect x="-38" y="-50" width="76" height="40" fill="#a4473a"/>
    ${[-26, -8, 10].map(v => `<rect x="${v}" y="-44" width="14" height="30" fill="#4a7a5a"/>`).join('')}
    <rect x="-40" y="-56" width="80" height="6" fill="#4a7a5a"/>
    <path d="M-60 -52 Q0 -70 60 -52 L50 -64 Q0 -84 -50 -64Z" fill="${roof}"/></g>`;

  // 1. 관악산 기슭의 절 — 카메라가 산을 따라 지나감
  const S1 = svg('', `<rect width="400" height="240" fill="#dfeef5"/>
    <g class="a-pan" style="--px:-90px;--dur:7s;--d:.5s">
      <path d="M-20 200 L80 80 L150 130 L240 40 L330 120 L420 70 L500 160 V240 H-20Z" fill="#8fb07a"/>
      <path d="M-20 240 V210 Q240 180 500 210 V240Z" fill="#7a9a66"/>
      <g class="a-drop" style="--d:1.2s">${hall(330, 170, .9)}</g>
      ${text(240, 30, '관악산', 20, '#2f4a20', 'a-pop', .6)}</g>
    <g data-cue="2">${text(250, 76, '관음사', 30, C, 'a-pop', .2)}</g>`);

  // 2. 천 년이 넘은 절 — 세웠다고 전해지는 해
  const S2 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="196" width="400" height="44" fill="#c9b99a"/>
    <g class="a-drop" style="--d:.3s">${hall(200, 198, 1.5)}</g>
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="20" y="30" width="110" height="46" rx="10" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="75" y="61" text-anchor="middle" font-size="24" font-weight="800" fill="#5a3a20">895년</text></g>
      <text class="a-fade" style="--d:.6s" x="75" y="96" text-anchor="middle" font-size="16" font-weight="700" fill="#6b4a33">전해 오는 해</text></g>
    <g data-cue="2"><path class="a-draw" style="--dur:1.4s" pathLength="1" d="M290 60 H376 M362 48 L378 60 L362 72" stroke="${C}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${text(334, 100, '천 년 넘게', 18, C, 'a-pop', 1.2)}</g>`);

  // 3. 이름의 뜻: 사람들의 소리를 듣는 관세음보살 — 소리 물결이 그려짐
  const wave = (r, d) => `<path class="a-draw" style="--d:${d}s;--dur:.8s" pathLength="1" d="M${200 - r} 150 A${r} ${r} 0 0 1 ${200 + r} 150" stroke="#c9a37a" stroke-width="4" fill="none"/>`;
  const S3 = svg('', `<rect width="400" height="240" fill="#fbf5ea"/>
    <g class="a-pop" style="--d:.3s"><circle cx="200" cy="96" r="38" fill="#f6c453" opacity=".5"/>
      <path d="M200 70 a14 14 0 1 1 0 28 a14 14 0 1 1 0 -28 M178 150 Q178 104 200 104 Q222 104 222 150Z" fill="#d9a441"/></g>
    <g data-cue="1">${wave(70, .1)}${wave(100, .4)}${wave(130, .7)}</g>
    <g data-cue="1">${person(60, 220, '#6b4a3a')}${girl(340, 220, '#7a4a5a')}${person(110, 226, '#3a5a8b')}</g>
    <g data-cue="2">${text(200, 36, '관세음보살 → 관음사', 22, C, 'a-pop', .2)}</g>`);

  // 4. 승방뜰 → 지금의 승방길 (표지판 찾기)
  const S4 = svg('', `<rect width="400" height="240" fill="#eef3ea"/>
    <path d="M0 240 L170 120 H230 L400 240Z" fill="#cdbb98"/>
    ${[[60, 150], [110, 120], [300, 130], [350, 160]].map(([x, y], i) =>
      `<g class="a-drop" style="--d:${.3 + i * .25}s"><rect x="${x - 22}" y="${y}" width="44" height="30" fill="#f3e6cf" stroke="#8a6a4a"/>
       <path d="M${x - 30} ${y + 2} Q${x} ${y - 16} ${x + 30} ${y + 2}" fill="#6b5a4a"/></g>`).join('')}
    ${text(200, 46, '승방벌 마을', 24, '#5a3a20', 'a-pop', 1.2)}
    <g data-cue="2"><g class="a-pop" style="--d:.2s"><rect x="236" y="176" width="6" height="50" fill="#555"/>
      <rect x="196" y="160" width="130" height="34" rx="6" fill="#2f5d9a"/>
      <text x="261" y="183" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">승방길 →</text></g></g>`);

  // 5. 절에서 지키는 예절 — 조용히, 두 손 모아 인사
  const S5 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="200" width="400" height="40" fill="#c9b99a"/>
    ${hall(200, 202, 1.1)}
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><circle cx="80" cy="70" r="30" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="80" y="80" text-anchor="middle" font-size="28">🤫</text></g></g>
    <g data-cue="2">${person(90, 228, '#6b4a3a')}${girl(320, 228, '#7a4a5a')}
      <g class="a-pop" style="--d:.4s"><circle cx="320" cy="70" r="30" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="320" y="80" text-anchor="middle" font-size="28">🙏</text></g></g>`);

  window.TOUR_DATA = {
    id: 'sadang-gwaneum',
    name: '관음사와 승방뜰',
    theme: { main: C },
    intro: '사당역에서 관악산 쪽으로 오르면 오래된 절 관음사가 있어요. 가는 길에 ‘승방길’ 표지판도 찾아봐요!',
    cover: S1,

    scenes: [
      { id: 1, title: '관악산 기슭의 절', sec: 22, art: S1,
        lines: ['사당역에서 가까운', '관악산 기슭에', '관음사라는 절이 있어요.'] },
      { id: 2, title: '천 년이 넘은 절', sec: 22, art: S2,
        lines: ['아주 오래전 895년에', '도선 스님이 세웠다고 전해져요.', '천 년 넘게 이어진 절이에요.'] },
      { id: 3, title: '이름의 뜻', sec: 24, art: S3,
        lines: ['관음사는 ‘관세음보살’을 모셔요.', '사람들의 어려운 소리를 듣고', '돕는다고 믿는 보살이에요.'] },
      { id: 4, title: '승방벌 마을', sec: 24, art: S4,
        lines: ['옛날 절 아래에는', '‘승방벌’이라는 마을이 있었어요.', '지금은 ‘승방길’이라는 길 이름이 남았어요.'] },
      { id: 5, title: '절에서 지켜요', sec: 20, art: S5,
        lines: ['절에서는 조용히 걸어요.', '두 손을 모아 인사하면', '마음까지 차분해져요.'] }
    ],

    questions: [
      { id: 'sdgw-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '관음사는 어느 산 기슭에 있을까요?',
        options: ['관악산', '설악산', '지리산'], answer: 0,
        explanation: '관음사는 사당역 가까운 관악산 기슭에 있어요.' },
      { id: 'sdgw-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '관음사를 세웠다고 전해지는 분은?',
        options: ['세종대왕', '도선 스님', '이순신 장군'], answer: 1,
        explanation: '895년에 도선 스님이 세웠다고 전해져요.' },
      { id: 'sdgw-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '관음사가 모시는 보살은?',
        options: ['산타 할아버지', '도깨비', '관세음보살'], answer: 2,
        explanation: '관세음보살을 모셔서 관음사라고 해요.' },
      { id: 'sdgw-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '옛 ‘승방벌’ 마을 이름이 남은 곳은?',
        options: ['승방길', '바다', '하늘'], answer: 0,
        explanation: '지금도 ‘승방길’이라는 길 이름으로 남아 있어요.' },
      { id: 'sdgw-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '관음사는 생긴 지 10년밖에 안 된 새 절이에요.',
        options: ['O', 'X'], answer: 1,
        explanation: '천 년 넘게 이어 온 아주 오래된 절이에요.' },
      { id: 'sdgw-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '절에서는 조용히 걸어요.',
        options: ['O', 'X'], answer: 0,
        explanation: '기도하는 사람들을 위해 조용히 다녀요.' }
    ],

    sources: [
      { title: '관악산 관음사(895년 도선 창건, 조선 시대 기록, 승방벌) — 한국민족문화대백과사전', url: 'https://encykorea.aks.ac.kr/Article/E0004963' },
      { title: '관음사(서울) — 관세음보살을 모셔 관음사, 승방1길 — 여기유', url: 'https://xn--ok0b236bp0a.com/place/5817' },
      { title: 'Gwaneumsa (Seoul) — Wikipedia', url: 'https://en.wikipedia.org/wiki/Gwaneumsa_(Seoul)' }
    ]
  };
})();
