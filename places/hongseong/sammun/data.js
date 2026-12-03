/* 홍성 · 한글을 도운 성삼문 (홍북 노은리 성삼문선생 유허지) — 태어난 곳, 이름 이야기, 집현전, 요동 13번, 끝까지 지킨 마음
 * 움직임: a-draw 요동 길 13번, a-count, data-tap(글자 나타나기), data-cue — 죽음 장면 없이 '절개'만 짧게 */
(() => {
  const { person, text, svg } = window.ART;
  const C = '#3a5a8a';

  const giwa = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-8" width="80" height="8" fill="#c9b99a"/>
    <rect x="-34" y="-44" width="68" height="36" fill="#f1e3c8" stroke="#8a6a4a" stroke-width="2"/>
    <rect x="-8" y="-34" width="16" height="26" fill="#8a5a3a"/><path d="M-48 -42 Q0 -58 48 -42 L40 -54 Q0 -70 -40 -54Z" fill="#4a4a4a"/></g>`;
  const scholar = (x, y, col = C) => `<g transform="translate(${x} ${y})"><circle cy="-40" r="8" fill="#3a2a2a"/><rect x="-9" y="-54" width="18" height="8" rx="2" fill="#222"/>
    <path d="M-14 0 L-10 -32 H10 L14 0Z" fill="${col}"/></g>`;

  // 1. 노은리에서 태어났어요
  const S1 = svg('', `<rect width="400" height="240" fill="#eef3f6"/><rect y="196" width="400" height="44" fill="#cfd8c0"/>
    <g class="a-drop" style="--d:.3s">${giwa(200, 198, 1.5)}</g>
    <g data-cue="1">${text(200, 50, '홍북 노은리', 24, C, 'a-pop', .2)}</g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s"><rect x="290" y="70" width="96" height="40" rx="10" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="338" y="97" text-anchor="middle" font-size="18" font-weight="800" fill="#5a3a20">1418년</text></g></g>`);

  // 2. 하늘에서 세 번 물었대요 — 三問
  const ask = (x, y, d) => `<g class="a-pop" style="--d:${d}s"><rect x="${x - 50}" y="${y - 20}" width="100" height="36" rx="12" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
    <text x="${x}" y="${y + 4}" text-anchor="middle" font-size="16" font-weight="800" fill="#5a3a20">낳았느냐?</text></g>`;
  const S2 = svg('', `<rect width="400" height="240" fill="#dfe8f6"/>
    ${[0, 1, 2, 3, 4].map(i => `<circle class="a-fade" style="--d:${i * .2}s" cx="${40 + i * 80}" cy="${30 + (i % 2) * 20}" r="3" fill="#fff"/>`).join('')}
    <g data-cue="1">${ask(90, 60, .2)}${ask(210, 40, .8)}${ask(320, 70, 1.4)}</g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s"><rect x="130" y="120" width="140" height="80" rx="10" fill="#f6ecd2" stroke="#8a6a4a" stroke-width="3"/>
      <text x="200" y="174" text-anchor="middle" font-size="40" font-weight="900" fill="${C}">三問</text></g></g>`);

  // 3. 세종의 집현전
  const S3 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    ${giwa(200, 198, 1.8)}
    <g data-cue="1">${scholar(110, 198)}${scholar(290, 198, '#4a6a5a')}</g>
    <g data-cue="0">${text(200, 40, '집현전', 28, C, 'a-pop', .6)}</g>`);

  // 4. 소리를 배우러 요동까지 13번 — 길이 13번 그려짐
  const S4 = svg('', `<rect width="400" height="240" fill="#eef3ea"/>
    <circle cx="60" cy="170" r="16" fill="${C}"/>${text(60, 206, '한양', 16, '#333', '', 0)}
    <circle cx="340" cy="60" r="16" fill="#8a3a4a"/>${text(340, 30, '요동', 16, '#333', '', 0)}
    <g data-cue="0"><path class="a-draw" style="--dur:1.6s" pathLength="1" d="M76 164 Q200 160 326 68" stroke="${C}" stroke-width="4" fill="none" stroke-dasharray="1"/></g>
    <g data-cue="1">${[...Array(13)].map((_, i) => `<circle class="a-count" style="--d:${i * .12}s" cx="${110 + (i % 7) * 30}" cy="${200 + Math.floor(i / 7) * 22}" r="9" fill="${C}"/>`).join('')}</g>
    <g data-cue="2">${text(170, 60, '13번!', 32, '#c0392b', 'a-pop', .2)}</g>`);

  // 5. 끝까지 지킨 마음 — 매화와 대나무(매죽헌), 유허비를 눌러 봐요
  const S5 = svg('', `<rect width="400" height="240" fill="#f4f1ea"/><rect y="200" width="400" height="40" fill="#cfc6bd"/>
    <g class="a-rise" style="--d:.2s"><path d="M60 200 V90" stroke="#5a7a3a" stroke-width="8"/><path d="M60 120 l26 -14 M60 150 l-24 -12" stroke="#5a7a3a" stroke-width="4"/>
      <path d="M100 200 Q110 150 90 110" stroke="#6a4a3a" stroke-width="5" fill="none"/>${[[92, 112], [104, 140], [96, 166]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#f0a0b8"/>`).join('')}</g>
    <g data-tap><circle class="tap-ring" cx="260" cy="140" r="56" fill="none" stroke="#f2b705" stroke-width="5"/>
      <path d="M230 200 V100 Q260 82 290 100 V200Z" fill="#9a958a" stroke="#6a655a" stroke-width="3"/>
      <text class="t-on" x="260" y="140" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">성삼문</text>
      <text class="t-on" style="--d:.3s" x="260" y="164" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">유허비</text></g>
    <g data-cue="2">${text(200, 40, '사육신', 26, C, 'a-pop', .2)}</g>`);

  window.TOUR_DATA = {
    id: 'hongseong-sammun',
    name: '한글을 도운 성삼문',
    theme: { main: C },
    intro: '세종을 도와 훈민정음을 만드는 데 힘쓴 성삼문은 홍성에서 태어났어요. 홍북 노은리, 그가 태어난 곳을 찾아가요.',
    cover: S4,

    scenes: [
      { id: 1, title: '노은리에서 태어났어요', sec: 22, art: S1,
        lines: ['성삼문은 1418년', '지금의 홍북 노은리,', '외할아버지 집에서 태어났어요.'] },
      { id: 2, title: '세 번 물은 이름', sec: 24, art: S2,
        lines: ['태어날 때 하늘에서', '“낳았느냐?” 하는 소리가 세 번 들렸대요.', '그래서 이름이 ‘삼문(三問)’이라고 전해져요.'] },
      { id: 3, title: '세종의 집현전', sec: 22, art: S3,
        lines: ['어른이 된 성삼문은', '세종의 ‘집현전’에서 공부하는', '뛰어난 학자가 되었어요.'] },
      { id: 4, title: '요동까지 13번', sec: 26, art: S4,
        lines: ['정확한 말소리를 배우려고', '요동에 있는 학자를 찾아', '무려 13번이나 오갔어요!'] },
      { id: 5, title: '끝까지 지킨 마음', sec: 24, art: S5,
        lines: ['성삼문은 어린 임금 단종을 지키려다', '목숨을 잃었어요.', '사람들은 ‘사육신’이라 부르며 기억해요.'] }
    ],

    questions: [
      { id: 'hssm-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '성삼문이 태어난 곳은?',
        options: ['홍성 노은리', '제주도', '평양'], answer: 0,
        explanation: '지금의 홍성 홍북 노은리 외갓집에서 태어났어요.' },
      { id: 'hssm-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '‘삼문’이라는 이름에 얽힌 이야기는?',
        options: ['세 번 웃어서', '하늘에서 세 번 물어서', '문이 세 개라서'], answer: 1,
        explanation: '하늘에서 “낳았느냐?”고 세 번 물었다고 전해져요.' },
      { id: 'hssm-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '성삼문이 공부하던 세종의 기관은?',
        options: ['집현전', '경찰서', '우체국'], answer: 0,
        explanation: '세종의 집현전에서 공부한 학자였어요.' },
      { id: 'hssm-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '말소리를 배우러 요동에 몇 번 갔을까요?',
        options: ['1번', '3번', '13번'], answer: 2,
        explanation: '무려 13번이나 오갔어요.' },
      { id: 'hssm-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '성삼문은 훈민정음(한글) 만들기를 도왔어요.',
        options: ['O', 'X'], answer: 0,
        explanation: '집현전 학자로 훈민정음 만들기에 힘썼어요.' },
      { id: 'hssm-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '성삼문이 끝까지 지키려 한 임금은?',
        options: ['태조', '단종', '정조'], answer: 1,
        explanation: '어린 임금 단종을 지키려 했어요.' }
    ],

    sources: [
      { title: '성삼문 — 한국민족문화대백과사전(1418~1456, 홍성 출신, 요동 황찬, 훈민정음)', url: 'https://encykorea.aks.ac.kr/Article/E0029365' },
      { title: '성삼문 선생 유허지(외조부 집터, 출생지) — 한국민족문화대백과사전', url: 'https://encykorea.aks.ac.kr/Article/E0029366' },
      { title: '성삼문선생 유허지 해설문(사육신, 훈민정음 창제 공헌) — 디지털 문화유산 위키', url: 'https://dh.aks.ac.kr/~heritage/wiki/index.php/성삼문선생_유허지' },
      { title: '성삼문(이름 이야기, 요동 13회 왕래) — 아르코 예술지', url: 'https://www.arko.or.kr/zine/artspaper2002_07/156.pdf' }
    ]
  };
})();
