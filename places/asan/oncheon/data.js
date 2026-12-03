/* 아산 · 임금님의 온천, 온궁 (고학년) — 온행, 세종의 온궁과 백성 탕, 세조 신정비, 사도세자 회화나무(영괴대), 지금의 터
 * 움직임: a-draw, a-walk, a-zoom, data-tap(탕 열기), data-cue — 사당 '정조의 효도 행차'와 이어져요(사도세자·정조) */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#8a4a6a';

  const steam = (x, y, d = 0) => [0, 1, 2].map(i => `<path class="a-rise" style="--d:${d + i * .3}s" d="M${x + i * 16} ${y} q-7 -10 0 -20 q7 -10 0 -20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('');
  const palace = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="-10" width="100" height="10" fill="#c9b99a"/>
    <rect x="-42" y="-50" width="84" height="40" fill="#a4473a"/>${[-30, -12, 6, 24].map(v => `<rect x="${v}" y="-44" width="12" height="30" fill="#4a7a5a"/>`).join('')}
    <path d="M-62 -48 Q0 -68 62 -48 L52 -62 Q0 -84 -52 -62Z" fill="#3f4a4a"/></g>`;
  const king = (x, y, c = '#b23a2a') => `<g transform="translate(${x} ${y})" fill="${c}"><circle cy="-34" r="8" fill="#3a2a2a"/><rect x="-7" y="-46" width="14" height="6" rx="2" fill="#222"/>
    <path d="M-14 0 L-11 -26 H11 L14 0Z"/><circle cy="-16" r="4" fill="#f2b705"/></g>`;
  const tree = (x, y, s = 1, d = 0) => `<g class="a-rise" style="--d:${d}s"><g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-46" width="10" height="46" fill="#6a4a2a"/>
    <circle cx="0" cy="-60" r="26" fill="#5a8a3a"/><circle cx="-18" cy="-48" r="16" fill="#6a9a4a"/><circle cx="18" cy="-48" r="16" fill="#6a9a4a"/></g></g>`;

  // 1. 임금님도 온천에 — 행렬이 온양으로
  const S1 = svg('', `<rect width="400" height="240" fill="#f3eef4"/><rect y="186" width="400" height="54" fill="#d9c7a8"/>
    <ellipse cx="330" cy="196" rx="56" ry="14" fill="#7fb3d5"/>${steam(312, 186, .6)}
    <g class="a-walk" style="--fx:-220px;--dur:3.4s;--d:.3s">${king(180, 188)}${person(140, 188, '#5a4a3a')}${person(216, 188, '#5a4a3a')}</g>
    <g data-cue="2">${text(200, 50, '온행 = 임금님의 온천 나들이', 20, C, 'a-pop', .2)}</g>`);

  // 2. 세종이 지은 온궁 (1433년)
  const S2 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="200" width="400" height="40" fill="#d9c7a8"/>
    <g class="a-drop" style="--d:.3s">${palace(200, 202, 1.5)}</g>
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="20" y="24" width="120" height="44" rx="10" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="80" y="54" text-anchor="middle" font-size="20" font-weight="800" fill="#5a3a20">1433년</text></g></g>
    <g data-cue="2">${text(310, 50, '온궁', 30, C, 'a-pop', .2)}</g>`);

  // 3. 백성과 함께 — 문을 눌러 백성 탕을 열어요
  const S3 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    ${palace(110, 198, 1)}
    <g data-tap><circle class="tap-ring" cx="300" cy="150" r="46" fill="none" stroke="#f2b705" stroke-width="5"/>
      <rect x="258" y="118" width="84" height="76" fill="#f1e3c8" stroke="#8a6a4a" stroke-width="3"/>
      <path d="M248 120 Q300 96 352 120Z" fill="#6b5a4a"/>
      <g class="t-on"><ellipse cx="300" cy="178" rx="32" ry="8" fill="#7fb3d5"/>${steam(286, 170, .2)}</g>
      <g class="t-on" style="--d:.5s">${person(234, 200, '#6b4a3a')}${girl(366, 200, '#7a4a5a')}</g></g>
    <g data-cue="0">${text(110, 60, '임금님 탕', 18, C, 'a-pop', .4)}</g>
    <g data-cue="1">${text(300, 60, '백성 탕', 20, '#2f7d4a', 'a-pop', .2)}</g>`);

  // 4. 세조와 맑은 샘 — 신정비
  const S4 = svg('', `<rect width="400" height="240" fill="#eef3f6"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    <g class="a-zoom" style="--ox:120px;--oy:180px;--zs:1.2;--d:2.6s;--dur:2s">
      <ellipse cx="120" cy="188" rx="46" ry="12" fill="#5a4a3a"/><ellipse cx="120" cy="186" rx="38" ry="8" fill="#9fd3f0"/>
      ${[0, 1, 2].map(i => `<circle class="a-rise" style="--d:${.4 + i * .4}s" cx="${108 + i * 12}" cy="176" r="5" fill="#cfeaf8"/>`).join('')}
      ${king(200, 196)}</g>
    <g data-cue="1"><g class="a-drop" style="--d:.2s"><path d="M290 196 V110 Q320 92 350 110 V196Z" fill="#9a958a" stroke="#6a655a" stroke-width="3"/>
      <text x="320" y="150" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">신정비</text></g></g>
    <g data-cue="0">${text(150, 50, '1464년 세조', 22, C, 'a-pop', .6)}</g>`);

  // 5. 사도세자의 회화나무 → 영괴대
  const S5 = svg('', `<rect width="400" height="240" fill="#f3f6ea"/><rect y="196" width="400" height="44" fill="#c9d4a8"/>
    <g data-cue="0">${king(70, 198, '#2f5d7a')}<path class="a-draw" style="--d:.8s;--dur:.6s" pathLength="1" d="M88 150 H170" stroke="#5a3a20" stroke-width="3" fill="none"/>
      <circle cx="184" cy="150" r="14" fill="#fff" stroke="#c0392b" stroke-width="4"/></g>
    <g data-cue="1">${tree(250, 198, .9, .1)}${tree(300, 198, 1, .4)}${tree(350, 198, .9, .7)}</g>
    <g data-cue="2"><rect class="a-pop" style="--d:.2s" x="226" y="186" width="148" height="14" fill="#9a958a"/>
      ${text(300, 40, '1795년 영괴대', 22, C, 'a-pop', .4)}</g>`);

  // 6. 지금은 — 호텔 안에 남은 두 흔적
  const S6 = svg('', `<rect width="400" height="240" fill="#eef1f6"/><rect y="200" width="400" height="40" fill="#cfd4dc"/>
    <g class="a-fade" style="--d:.2s"><rect x="40" y="80" width="150" height="120" fill="#e6e9ef" stroke="#9aa2b0" stroke-width="3"/>
      ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${54 + c * 34}" y="${94 + r * 32}" width="20" height="18" fill="#bcd6ea"/>`).join('')).join('')}
      <text x="115" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="#4a5a6a">온양관광호텔</text></g>
    <g data-cue="1">${tree(270, 200, .8, .2)}<rect class="a-pop" style="--d:.3s" x="236" y="190" width="70" height="12" fill="#9a958a"/>
      <g class="a-drop" style="--d:.6s"><path d="M330 200 V140 Q350 128 370 140 V200Z" fill="#9a958a" stroke="#6a655a" stroke-width="3"/></g></g>
    <g data-cue="2">${person(150, 228, '#6b4a3a', true)}${girl(180, 228, '#7a4a5a', true)}</g>`);

  window.TOUR_DATA = {
    id: 'asan-oncheon',
    name: '임금님의 온천, 온궁',
    theme: { main: C },
    level: '고학년',
    intro: '조선의 임금들은 병을 고치러 온양 온천을 찾았어요. 임금이 머문 궁 ‘온궁’과, 그곳에 남은 흔적을 찾아봐요.',
    think: '세종은 왜 백성이 쓸 탕까지 따로 지었을까요? 모두가 함께 쓰는 곳을 만들 때 무엇을 먼저 생각하면 좋을까요?',
    cover: S2,

    scenes: [
      { id: 1, title: '임금님도 온천에', sec: 24, art: S1,
        lines: ['조선의 임금들은 병을 고치려고', '온천을 찾아 먼 길을 갔어요.', '이것을 ‘온행’이라고 해요.'] },
      { id: 2, title: '세종이 지은 온궁', sec: 26, art: S2,
        lines: ['세종은 병을 고치러 온양에 왔어요.', '1433년, 임금이 머물 궁을 지었어요.', '온천의 궁이라서 ‘온궁’이에요.'] },
      { id: 3, title: '백성과 함께', sec: 28, art: S3,
        lines: ['세종은 궁 옆 빈터에', '백성들이 쓸 탕을 따로 지었어요.', '임금이 없을 때는 궁 안 탕도 열어 주었어요.'] },
      { id: 4, title: '세조와 맑은 샘', sec: 26, art: S4,
        lines: ['1464년 세조가 머물 때', '뜰의 옛 우물에서 맑은 샘물이 솟았어요.', '이 일을 새긴 비석이 ‘신정비’예요.'] },
      { id: 5, title: '사도세자의 회화나무', sec: 28, art: S5,
        lines: ['정조의 아버지 사도세자도 이곳에서 활을 쏘았어요.', '그늘이 없어 회화나무 세 그루를 심었지요.', '1795년, 나무 둘레에 대를 쌓았어요.', '바로 ‘영괴대’예요.'] },
      { id: 6, title: '지금은 어디에?', sec: 26, art: S6,
        lines: ['온궁은 세월이 흐르며 사라졌어요.', '지금 그 자리에는 온양관광호텔이 있고,', '영괴대와 신정비만 남아 옛날을 알려 줘요.'] }
    ],

    questions: [
      { id: 'ason-q1', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 1,
        text: '임금이 병을 고치러 온천에 가는 것을 무엇이라고 할까요?',
        options: ['온행', '과거', '격쟁', '원행'], answer: 0,
        explanation: '임금의 온천 나들이를 ‘온행’이라고 해요.' },
      { id: 'ason-q2', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 2,
        text: '온양에 임금이 머물 궁(온궁)을 지은 임금은?',
        options: ['태조', '연산군', '세종', '고종'], answer: 2,
        explanation: '세종이 1433년에 온궁을 지었어요.' },
      { id: 'ason-q3', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 3,
        text: '세종이 온궁 옆에 따로 지은 것은?',
        options: ['백성들이 쓸 탕', '임금의 놀이터', '감옥', '성벽'], answer: 0,
        explanation: '궁 옆 빈터에 백성들이 쓸 탕을 지었어요.' },
      { id: 'ason-q4', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 4,
        text: '맑은 샘물이 솟은 일을 새긴 비석은?',
        options: ['광개토대왕비', '신정비', '척화비', '독립문'], answer: 1,
        explanation: '세조 때 맑은 샘물 이야기를 새긴 비석이 신정비예요.' },
      { id: 'ason-q5', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 5,
        text: '사도세자가 활터에 회화나무를 심은 까닭은?',
        options: ['열매를 먹으려고', '집을 지으려고', '그늘이 없어서', '배를 만들려고'], answer: 2,
        explanation: '활터에 그늘이 없어서 회화나무 세 그루를 심었어요.' },
      { id: 'ason-q6', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 5,
        text: '회화나무 둘레에 쌓은 대의 이름은?',
        options: ['첨성대', '영괴대', '경회루', '연무대'], answer: 1,
        explanation: '1795년에 쌓은 ‘영괴대’예요.' },
      { id: 'ason-q7', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 2,
        text: '‘세종이 1433년에 온양에 온궁을 지었다’는 무엇일까요?',
        options: ['기록으로 확인된 사실', '전해지는 이야기'], answer: 0,
        explanation: '옛 기록에 남아 있는 사실이에요.' },
      { id: 'ason-q8', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 6,
        text: '지금도 온궁 건물이 옛 모습 그대로 모두 남아 있어요.',
        options: ['O', 'X'], answer: 1,
        explanation: '온궁은 사라지고, 호텔 안에 영괴대와 신정비만 남았어요.' }
    ],

    sources: [
      { title: '조선 왕실의 온천, 온양 행궁(1432~1433 건립, 백성 탕, 1464 신정비, 호텔 안 영괴대·신정비) — 세계일보', url: 'https://www.segye.com/newsView/20170407002023' },
      { title: '온양행궁(溫陽行宮) — 조선왕조실록사전', url: 'https://dh.aks.ac.kr/sillokwiki/index.php/온양행궁(溫陽行宮)' },
      { title: '고려·조선 왕들의 온천, 세종 때 온양 행궁 — 서울신문', url: 'https://www.seoul.co.kr/news/2018/01/27/20180127017001' },
      { title: '사도세자가 활터에 심은 회화나무 세 그루, 1795년 둘레에 대 — 아시아경제', url: 'https://www.asiae.co.kr/en/article/2021101718182098808' }
    ]
  };
})();
