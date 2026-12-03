/* 사당 · 정조의 효도 행차 (고학년) — 남태령 과천길, 시흥길, 1795년 을묘년 원행, 격쟁, 의궤와 재현
 * 새 움직임: a-draw 길 그리기, a-walk 행렬, a-pan 반차도 두루마리, data-tap 꽹과리 치기, data-cue */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#5a3e8a';

  // 행렬 한 줄 (깃발·말·가마) — x 시작, y 바닥, n 사람 수
  const march = (x, y, n, gap = 26) => [...Array(n)].map((_, i) => {
    const px = x + i * gap;
    if (i === Math.floor(n / 2)) return `<g transform="translate(${px} ${y})"><rect x="-14" y="-30" width="28" height="22" rx="4" fill="#b23a2a"/>
      <path d="M-18 -30 Q0 -42 18 -30Z" fill="#f2b705"/><rect x="-22" y="-10" width="44" height="4" fill="#5a3a20"/></g>`;
    return i % 3 === 0 ? `<g transform="translate(${px} ${y})"><rect x="-1" y="-46" width="3" height="46" fill="#5a3a20"/>
      <path d="M2 -46 h16 l-4 7 l4 7 h-16Z" fill="${['#c0392b', '#2f5d9a', '#f2b705'][i % 3 === 0 ? (i / 3) % 3 : 0]}"/>${'<circle cy="-30" r="6" fill="#3a2a2a"/><rect x="-6" y="-24" width="12" height="22" rx="5" fill="#3a2a2a"/>'}</g>`
      : `<g transform="translate(${px} ${y})"><circle cy="-30" r="6" fill="#3a2a2a"/><rect x="-6" y="-24" width="12" height="22" rx="5" fill="${i % 2 ? '#2f5d9a' : '#3a2a2a'}"/></g>`;
  }).join('');
  const king = (x, y) => `<g transform="translate(${x} ${y})" fill="#b23a2a"><circle cy="-34" r="8" fill="#3a2a2a"/><rect x="-7" y="-46" width="14" height="6" rx="2" fill="#222"/>
    <path d="M-14 0 L-11 -26 H11 L14 0Z"/><circle cy="-16" r="4" fill="#f2b705"/></g>`;

  // 1. 아버지를 그리워한 임금 — 무덤을 화성으로 옮기고 열세 번 찾아감
  const S1 = svg('', `<rect width="400" height="240" fill="#efe8f6"/><rect y="196" width="400" height="44" fill="#c9b99a"/>
    ${king(90, 198)}
    <g class="a-fade" style="--d:.6s"><path d="M240 196 Q300 120 360 196Z" fill="#8fb07a"/><rect x="292" y="150" width="16" height="10" fill="#c9b99a"/></g>
    <path class="a-draw" style="--d:1s;--dur:1.6s" pathLength="1" d="M120 160 Q200 100 280 150" stroke="#f2b705" stroke-width="5" fill="none" stroke-dasharray="1"/>
    <g data-cue="2">${[...Array(13)].map((_, i) => `<circle class="a-count" style="--d:${i * .12}s" cx="${70 + i * 22}" cy="40" r="8" fill="${C}"/>`).join('')}
      ${text(200, 78, '11년 동안 13번', 22, C, 'a-pop', 1.6)}</g>`);

  // 2. 처음엔 남태령을 넘었어요 (과천길)
  const S2 = svg('', `<rect width="400" height="240" fill="#e4eef2"/>
    <path d="M0 230 Q140 210 200 70 Q260 210 400 230 V240 H0Z" fill="#8fb07a"/>
    <path class="a-draw" style="--d:.3s;--dur:2.4s" pathLength="1" d="M20 232 Q140 214 200 96 Q260 214 380 232" stroke="#a4473a" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${text(200, 56, '남태령', 22, '#2f4a20', 'a-pop', 1)}
    <g data-cue="1"><g class="a-walk" style="--fx:-110px;--fy:60px;--dur:3.4s">${march(110, 176, 4, 18)}</g></g>
    <g data-cue="2">${text(90, 50, '1790년 과천길', 18, C, 'a-pop', .2)}</g>`);

  // 3. 1795년부터 평평한 시흥길 — 두 길 견주기
  const S3 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/>
    <circle cx="40" cy="120" r="14" fill="${C}"/><circle cx="360" cy="120" r="14" fill="${C}"/>
    ${text(40, 156, '한양', 16, '#333', 'a-fade', 0)}${text(360, 156, '화성', 16, '#333', 'a-fade', 0)}
    <path class="a-draw" style="--d:.3s;--dur:1.6s" pathLength="1" d="M54 112 Q200 -10 346 112" stroke="#a4473a" stroke-width="6" fill="none"/>
    ${text(200, 40, '과천길: 높은 고개', 16, '#a4473a', 'a-pop', 1.4)}
    <g data-cue="1"><path class="a-draw" style="--d:.2s;--dur:2.2s" pathLength="1" d="M54 128 Q120 190 200 190 Q280 190 346 128" stroke="#2f7d4a" stroke-width="8" fill="none"/>
      ${text(200, 226, '시흥길: 평평한 새 길', 18, '#2f7d4a', 'a-pop', 1.6)}</g>
    <g data-cue="2">${text(200, 118, '조금 멀어도 편하게!', 20, C, 'a-pop', .2)}</g>`);

  // 4. 1795년, 어머니 회갑 행차 — 한강을 배다리로
  const S4 = svg('', `<rect width="400" height="240" fill="#dfeef5"/><rect y="120" width="400" height="80" fill="#7fb3d5"/>
    <rect y="200" width="400" height="40" fill="#c9b99a"/><rect y="96" width="400" height="24" fill="#c9b99a"/>
    ${[...Array(10)].map((_, i) => `<path class="a-pop" style="--d:${.2 + i * .1}s" d="M${8 + i * 40} 150 h36 l-6 14 h-24Z" fill="#8a6a4a"/>`).join('')}
    <rect class="a-fade" style="--d:1.4s" x="0" y="144" width="400" height="8" fill="#b99a74"/>
    <g data-cue="1"><g class="a-walk" style="--fx:-300px;--dur:6s">${march(90, 146, 9, 30)}</g></g>
    <g data-cue="0">${girl(60, 112, '#7a4a5a', false, 2)}${king(30, 112)}</g>
    <g data-cue="2">${text(200, 40, '8일 동안, 6천여 명', 22, C, 'a-pop', .2)}</g>`);

  // 5. 길에서 백성의 목소리를 — 꽹과리를 눌러 봐요 (격쟁)
  const S5 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="196" width="400" height="44" fill="#c9b99a"/>
    ${king(300, 198)}${person(340, 198, '#5a4a3a')}
    <g data-tap>${person(100, 198, '#6b4a3a')}
      <circle class="tap-ring" cx="134" cy="150" r="26" fill="none" stroke="#f2b705" stroke-width="5"/>
      <circle cx="134" cy="150" r="14" fill="#d9a441" stroke="#8a6a2a" stroke-width="3"/>
      <g class="t-on">${[18, 30, 42].map((r, i) => `<path d="M${150 + r * .2} ${150 - r} A${r} ${r} 0 0 1 ${150 + r * .2} ${150 + r}" stroke="#c0392b" stroke-width="3" fill="none" opacity="${1 - i * .25}"/>`).join('')}</g>
      <g class="t-on" style="--d:.4s"><rect x="160" y="60" width="140" height="44" rx="12" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
        <text x="230" y="88" text-anchor="middle" font-size="16" font-weight="800" fill="#5a3a20">억울해요, 들어 주세요!</text></g></g>
    <g data-cue="1">${text(200, 36, '격쟁', 26, C, 'a-pop', .2)}</g>`);

  // 6. 그림과 글로 남긴 기록 → 지금도 해마다 재현 (두루마리가 지나감)
  const S6 = svg('', `<rect width="400" height="240" fill="#efe8f6"/>
    <rect x="0" y="60" width="400" height="110" fill="#f6ecd2" stroke="#c9a37a" stroke-width="3"/>
    <g class="a-pan" style="--px:-260px;--dur:8s;--d:.4s">${march(30, 150, 22, 28)}</g>
    <rect x="0" y="54" width="14" height="122" rx="6" fill="#8a6a4a"/><rect x="386" y="54" width="14" height="122" rx="6" fill="#8a6a4a"/>
    <g data-cue="1">${text(200, 40, '원행을묘정리의궤', 22, C, 'a-pop', .2)}</g>
    <g data-cue="3">${person(140, 226, '#6b4a3a', true)}${girl(200, 226, '#7a4a5a', true)}${person(260, 226, '#3a5a8b', true)}</g>`);

  window.TOUR_DATA = {
    id: 'sadang-haengcha',
    name: '정조의 효도 행차',
    theme: { main: C },
    level: '고학년',
    intro: '정조는 아버지 사도세자의 무덤을 찾아 여러 번 먼 길을 떠났어요. 처음엔 남태령 고개를 넘었지요. 행차 길에 숨은 이야기를 알아봐요.',
    think: '정조는 왜 조금 더 먼 시흥길을 새로 닦았을까요? 길을 고를 때 무엇을 먼저 생각하면 좋을까요?',
    cover: S2,

    scenes: [
      { id: 1, title: '아버지를 그리워한 임금', sec: 26, art: S1,
        lines: ['조선 22대 임금 정조는', '아버지 사도세자의 무덤을 화성으로 옮겼어요.', '그 뒤 11년 동안 13번이나 찾아갔어요.'] },
      { id: 2, title: '남태령을 넘던 길', sec: 24, art: S2,
        lines: ['1790년 첫 행차부터 정조는', '과천을 지나 남태령을 넘었어요.', '사당 바로 옆 그 고개예요.'] },
      { id: 3, title: '평평한 새 길', sec: 26, art: S3,
        lines: ['1795년부터는 시흥길을 새로 닦았어요.', '조금 더 멀지만 평평해서', '높은 고개를 넘지 않아도 됐어요.'] },
      { id: 4, title: '1795년 가장 큰 행차', sec: 28, art: S4,
        lines: ['1795년, 어머니 혜경궁 홍씨의 회갑을 맞아', '8일 동안 큰 행차를 했어요.', '6천여 명이 배다리로 한강을 건넜어요.'] },
      { id: 5, title: '백성의 목소리', sec: 26, art: S5,
        lines: ['행차 길에서 백성들은 징이나 꽹과리를 쳐서', '억울한 일을 임금께 알렸어요.', '이것을 ‘격쟁’이라고 해요.'] },
      { id: 6, title: '기록이 남아 다시 걸어요', sec: 28, art: S6,
        lines: ['이 행차는 그림과 글로 자세히 남겼어요.', '바로 ‘원행을묘정리의궤’예요.', '덕분에 지금도 해마다', '시민들이 행렬을 다시 재현해요.'] }
    ],

    questions: [
      { id: 'sdhc-q1', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 1,
        text: '정조가 자주 찾아간 무덤은 누구의 무덤일까요?',
        options: ['아버지 사도세자', '세종대왕', '할아버지 태조', '이순신 장군'], answer: 0,
        explanation: '정조는 아버지 사도세자의 무덤을 화성으로 옮기고 여러 번 찾아갔어요.' },
      { id: 'sdhc-q2', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 1,
        text: '정조는 11년 동안 몇 번 아버지 무덤을 찾아갔을까요?',
        options: ['1번', '3번', '13번', '100번'], answer: 2,
        explanation: '11년 동안 13번이나 찾아갔어요.' },
      { id: 'sdhc-q3', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 2,
        text: '1790년 첫 행차 때 넘은 고개는?',
        options: ['대관령', '남태령', '추풍령', '문경새재'], answer: 1,
        explanation: '처음에는 과천을 지나 남태령을 넘었어요.' },
      { id: 'sdhc-q4', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 3,
        text: '1795년부터 새로 닦은 시흥길의 좋은 점은?',
        options: ['가장 짧은 길이에요', '바닷길이에요', '산속 지름길이에요', '평평해서 높은 고개가 없어요'], answer: 3,
        explanation: '조금 더 멀지만 평평해서 높은 고개를 넘지 않아도 됐어요.' },
      { id: 'sdhc-q5', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 4,
        text: '1795년 큰 행차는 누구의 회갑을 맞아 열렸을까요?',
        options: ['정조의 아내', '어머니 혜경궁 홍씨', '신하 정약용', '할머니'], answer: 1,
        explanation: '어머니 혜경궁 홍씨의 회갑을 맞아 8일 동안 행차했어요.' },
      { id: 'sdhc-q6', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 5,
        text: '백성이 징이나 꽹과리를 쳐서 임금께 억울함을 알리는 것은?',
        options: ['격쟁', '과거', '씨름', '농악'], answer: 0,
        explanation: '이것을 ‘격쟁’이라고 해요.' },
      { id: 'sdhc-q7', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 4,
        text: '‘1795년 정조가 8일 동안 큰 행차를 했다’는 무엇일까요?',
        options: ['기록으로 확인된 사실', '전해지는 이야기'], answer: 0,
        explanation: '의궤에 날짜와 행렬이 자세히 적혀 있는 사실이에요.' },
      { id: 'sdhc-q8', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 6,
        text: '이 행차는 기록이 없어서 지금은 아무도 모른다.',
        options: ['O', 'X'], answer: 1,
        explanation: '‘원행을묘정리의궤’에 그림과 글로 남아, 지금도 해마다 재현해요.' }
    ],

    sources: [
      { title: '정조대왕 능행차를 시연하는 수원화성문화제(1790 과천길, 1795 시흥길, 평지) — 지역문화', url: 'https://ncms.nculture.org/local-festival/tag/byid/4023' },
      { title: '미디어배다리 행렬 체험(11년간 13번 원행, 원행을묘정리의궤) — 내 손안에 서울', url: 'https://mediahub.seoul.go.kr/archives/2005840' },
      { title: '3년 만에 돌아온 왕의 행렬(1795 윤2월 9~16일, 혜경궁 회갑, 격쟁) — 내 손안에 서울', url: 'https://mediahub.seoul.go.kr/archives/2005864' },
      { title: '2025 정조대왕 능행차 공동재현(6천여 명의 백성, 22대 임금) — 서울시 문화분야', url: 'https://news.seoul.go.kr/culture/archives/530044' },
      { title: '222년 만에 정조대왕 능행차 전 구간 재현(한강 배다리) — 내 손안에 서울', url: 'https://mediahub.seoul.go.kr/archives/1114607' },
      { title: '2026 정조대왕 능행차 재현(10월 4일, 경복궁~융릉) — 내 손안에 서울', url: 'https://mediahub.seoul.go.kr/archives/2019539' }
    ]
  };
})();
