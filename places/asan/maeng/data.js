/* 아산 · 맹사성 집과 은행나무 (아산 맹씨행단, 사적) — 오래된 살림집, 최영에서 맹사성으로, 은행나무 두 그루, 행단의 뜻, 소 탄 정승
 * 움직임: a-rise 나무 자라기, a-walk, data-tap(소 걷기), data-cue */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#5a7a2a';

  const ginkgo = (x, y, s = 1, d = 0) => `<g class="a-rise" style="--d:${d}s"><g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-60" width="14" height="60" fill="#7a5a3a"/>
    <path d="M0 -140 Q-60 -100 -46 -64 Q0 -48 46 -64 Q60 -100 0 -140Z" fill="#e3b83a"/></g></g>`;
  // ㄷ자 맞배집 (앞에서 본 모습)
  const house = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-56" y="-8" width="112" height="8" fill="#b9a88a"/>
    <rect x="-48" y="-46" width="96" height="38" fill="#e9dcc0" stroke="#7a5a3a" stroke-width="2"/>
    <rect x="-16" y="-40" width="32" height="32" fill="#6a4a2a"/>
    ${[-48, -16, 16, 48].map(v => `<rect x="${v - 3}" y="-46" width="6" height="38" fill="#7a5a3a"/>`).join('')}
    <path d="M-62 -44 L0 -70 L62 -44Z" fill="#4a4a4a"/></g>`;
  const ox = (x, y) => `<g transform="translate(${x} ${y})" fill="#3a3a3a"><ellipse cx="0" cy="-26" rx="30" ry="15"/><circle cx="30" cy="-32" r="10"/>
    <path d="M34 -42 l8 -6 M26 -42 l-4 -8" stroke="#ddd" stroke-width="3"/>${[-20, -8, 10, 20].map(v => `<rect x="${v}" y="-14" width="5" height="14"/>`).join('')}</g>`;
  const rider = (x, y) => `<g transform="translate(${x} ${y})"><circle cy="-62" r="7" fill="#5a4a3a"/><rect x="-6" y="-56" width="12" height="20" rx="5" fill="#e8e0d0"/></g>`;

  // 1. 아주 오래된 살림집
  const S1 = svg('', `<rect width="400" height="240" fill="#fbf3dc"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    <g class="a-drop" style="--d:.2s">${house(200, 198, 1.6)}</g>
    <g data-cue="2">${text(200, 40, '가장 오래된 살림집', 22, C, 'a-pop', .2)}</g>`);

  // 2. 최영 장군 → 손녀사위 맹사성
  const S2 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    ${house(200, 198, .9)}
    <g class="a-fade" style="--d:.3s">${person(70, 198, '#6a3a2a')}${text(70, 110, '최영', 20, '#6a3a2a', '', 0)}</g>
    <g data-cue="1"><path class="a-draw" style="--dur:1s" pathLength="1" d="M96 150 Q200 80 304 150" stroke="${C}" stroke-width="5" fill="none"/>
      <path class="a-pop" style="--d:.9s" d="M304 150 l-14 -2 l8 -10Z" fill="${C}"/></g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s">${person(330, 198, '#2f5d7a')}${text(330, 110, '맹사성', 20, '#2f5d7a', '', 0)}</g></g>`);

  // 3. 은행나무 두 그루
  const S3 = svg('', `<rect width="400" height="240" fill="#fbf6e6"/><rect y="200" width="400" height="40" fill="#d9c7a8"/>
    ${house(200, 202, .8)}
    <g data-cue="0">${ginkgo(70, 204, 1.1, .4)}${ginkgo(330, 204, 1.1, .9)}</g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s"><rect x="140" y="24" width="120" height="44" rx="10" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="200" y="54" text-anchor="middle" font-size="20" font-weight="800" fill="#5a3a20">약 600살</text></g></g>`);

  // 4. ‘행단’의 뜻 — 은행나무 아래 배우는 곳
  const S4 = svg('', `<rect width="400" height="240" fill="#f3f6ea"/><rect y="200" width="400" height="40" fill="#c9d4a8"/>
    ${ginkgo(200, 204, 1.2)}
    <g data-cue="1">${person(120, 206, '#2f5d7a')}</g>
    <g data-cue="2">${girl(250, 210, '#7a4a5a', true)}${person(290, 210, '#6b4a3a', true)}${girl(330, 210, '#3a5a8b', true)}</g>
    <g data-cue="0">${text(80, 50, '杏壇 행단', 22, C, 'a-pop', .4)}</g>`);

  // 5. 소를 탄 정승 — 소를 눌러 봐요
  const S5 = svg('', `<rect width="400" height="240" fill="#eef3ea"/><rect y="196" width="400" height="44" fill="#c9b98a"/>
    <path d="M0 208 Q200 196 400 208" stroke="#e8dcc0" stroke-width="10" fill="none"/>
    <g data-tap><circle class="tap-ring" cx="120" cy="170" r="52" fill="none" stroke="#f2b705" stroke-width="5"/>
      <g class="t-go" style="--tx:170px;--dur:3s">${ox(120, 204)}${rider(116, 192)}</g>
      <g class="t-on" style="--d:.2s">${text(220, 120, '음매~', 22, '#5a3a20', '', 0)}</g></g>
    <g data-cue="2">${text(260, 50, '청백리', 28, C, 'a-pop', .2)}</g>`);

  window.TOUR_DATA = {
    id: 'asan-maeng',
    name: '맹사성 집과 은행나무',
    theme: { main: C },
    intro: '아산 배방에는 우리나라에서 아주 오래된 살림집이 있어요. 은행나무 두 그루가 지키는 ‘맹씨행단’이에요.',
    cover: S3,

    scenes: [
      { id: 1, title: '아주 오래된 집', sec: 20, art: S1,
        lines: ['이 집은 수백 년 동안', '옛 모습을 지켜 왔어요.', '사람이 살던 집 가운데 가장 오래되었대요.'] },
      { id: 2, title: '할아버지에게서 손녀사위에게', sec: 24, art: S2,
        lines: ['처음엔 고려의 최영 장군 집이었대요.', '최영 장군은 손녀사위 맹사성에게', '이 집을 물려주었다고 해요.'] },
      { id: 3, title: '은행나무 두 그루', sec: 22, art: S3,
        lines: ['마당에는 은행나무 두 그루가 있어요.', '맹사성이 직접 심었다고 전해져요.', '나이가 약 600살이나 되었대요.'] },
      { id: 4, title: '‘행단’의 뜻', sec: 24, art: S4,
        lines: ['‘행단’은 은행나무가 있는 곳이에요.', '옛날 공자가 은행나무 아래서 가르쳤대요.', '그래서 ‘배우는 곳’이라는 뜻도 있어요.'] },
      { id: 5, title: '소를 탄 정승', sec: 24, art: S5,
        lines: ['맹사성은 세종 때 아주 높은 벼슬을 했어요.', '그래도 소를 타고 다닐 만큼 검소했대요.', '욕심 없이 깨끗한 관리, ‘청백리’예요.'] }
    ],

    questions: [
      { id: 'asmg-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '맹씨행단의 집은 어떤 집일까요?',
        options: ['아주 오래된 살림집', '새로 지은 아파트', '놀이공원 성'], answer: 0,
        explanation: '사람이 살던 집 가운데 아주 오래된 집이에요.' },
      { id: 'asmg-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '이 집을 맹사성에게 물려주었다고 하는 사람은?',
        options: ['세종대왕', '최영 장군', '이순신 장군'], answer: 1,
        explanation: '최영 장군이 손녀사위 맹사성에게 물려주었다고 해요.' },
      { id: 'asmg-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '마당의 은행나무는 몇 그루일까요?',
        options: ['한 그루', '열 그루', '두 그루'], answer: 2,
        explanation: '은행나무 두 그루가 있어요.' },
      { id: 'asmg-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '‘행단’은 무엇이 있는 곳이라는 뜻일까요?',
        options: ['은행나무', '바다', '시장'], answer: 0,
        explanation: '‘행단’은 은행나무가 있는 곳이라는 뜻이에요.' },
      { id: 'asmg-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '맹사성은 무엇을 타고 다녔다고 전해질까요?',
        options: ['자동차', '소', '비행기'], answer: 1,
        explanation: '검소한 맹사성은 소를 타고 다녔다고 전해져요.' },
      { id: 'asmg-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '‘청백리’는 욕심 없이 깨끗한 관리를 말해요.',
        options: ['O', 'X'], answer: 0,
        explanation: '맹사성은 대표적인 청백리로 알려져 있어요.' }
    ],

    sources: [
      { title: '아산 맹씨 행단(가장 오래된 살림집 모습, 최영→손녀사위 맹사성, 은행나무 두 그루) — 한국관광 정보', url: 'https://www.ktriptips.com/kor/tourspot/125925' },
      { title: '아산맹씨 행단(1963 사적, 청백리 맹사성 1360~1438) — 한국민족문화대백과사전', url: 'https://encykorea.aks.ac.kr/Article/E0034334' },
      { title: '맹씨행단(600년 된 은행나무, 행단의 뜻) — 한국과학기술정보 논문 자료', url: 'https://koreascience.kr/article/JAKO201170764945279.pdf' },
      { title: '맹사성, 소를 타고 다닌 청백리 정승 — 내 손안에 서울', url: 'https://mediahub.seoul.go.kr/archives/180423' }
    ]
  };
})();
