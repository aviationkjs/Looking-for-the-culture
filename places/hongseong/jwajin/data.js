/* 홍성 · 노비 문서를 태운 김좌진 (갈산 김좌진 장군 생가지·백야기념관) — 태어남, 씩씩한 어린 시절, 노비 해방, 호명학교, 독립군
 * 움직임: data-tap(문서 태우기), a-walk, a-draw, data-cue — 전투 장면 없이 '나누는 용기'에 집중 */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#8a3a4a';

  const giwa = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-8" width="80" height="8" fill="#c9b99a"/>
    <rect x="-34" y="-44" width="68" height="36" fill="#f1e3c8" stroke="#8a6a4a" stroke-width="2"/>
    <rect x="-8" y="-34" width="16" height="26" fill="#8a5a3a"/><path d="M-48 -42 Q0 -58 48 -42 L40 -54 Q0 -70 -40 -54Z" fill="#4a4a4a"/></g>`;
  const paper = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-16" y="-20" width="32" height="40" fill="#f6ecd2" stroke="#8a6a4a"/>
    ${[-10, -2, 6].map(v => `<path d="M-10 ${v} H10" stroke="#888" stroke-width="2"/>`).join('')}</g>`;

  // 1. 갈산에서 태어났어요
  const S1 = svg('', `<rect width="400" height="240" fill="#f4eeee"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    <g class="a-drop" style="--d:.3s">${giwa(140, 198, 1.2)}${giwa(270, 198, 1.4)}</g>
    <g data-cue="1">${text(200, 50, '갈산 행산리', 24, C, 'a-pop', .2)}</g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s"><rect x="300" y="70" width="90" height="40" rx="10" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="345" y="97" text-anchor="middle" font-size="18" font-weight="800" fill="#5a3a20">1889년</text></g></g>`);

  // 2. 씩씩하게 자랐어요
  const S2 = svg('', `<rect width="400" height="240" fill="#eef3ea"/><rect y="196" width="400" height="44" fill="#c9d4a8"/>
    <g class="a-rise" style="--d:.2s"><rect x="290" y="96" width="16" height="104" fill="#6a4a2a"/><circle cx="298" cy="80" r="48" fill="#6a9a4a"/></g>
    <g data-cue="1"><g class="a-walk" style="--fx:-120px;--dur:2.4s">${person(200, 198, C)}</g></g>
    <g data-cue="2">${text(130, 50, '씩씩한 아이', 24, C, 'a-pop', .2)}</g>`);

  // 3. 노비 문서를 불태웠어요 — 문서를 눌러 봐요
  const S3 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    ${person(70, 198, C)}
    <g data-tap><circle class="tap-ring" cx="200" cy="150" r="54" fill="none" stroke="#f2b705" stroke-width="5"/>
      ${paper(180, 160, -10)}${paper(205, 150, 6)}${paper(225, 166, 16)}
      ${[0, 1, 2].map(i => `<path class="t-on" style="--d:${i * .15}s" d="M${180 + i * 22} 190 q-12 -26 6 -48 q2 22 14 10 q6 22 -8 38Z" fill="${['#f6c453', '#f39c3d', '#e0533a'][i]}"/>`).join('')}
      <g class="t-on" style="--d:.6s">${person(300, 198, '#6b4a3a')}${girl(330, 198, '#7a4a5a')}${person(360, 198, '#5a4a3a')}</g></g>
    <g data-cue="2">${text(260, 50, '이제 자유예요!', 22, C, 'a-pop', .2)}</g>`);

  // 4. 집에 학교를 세웠어요 — 호명학교
  const S4 = svg('', `<rect width="400" height="240" fill="#f4f1ea"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    <g class="a-drop" style="--d:.2s">${giwa(200, 198, 1.7)}</g>
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="148" y="66" width="104" height="30" rx="4" fill="#fff" stroke="#8a6a4a" stroke-width="2"/>
      <text x="200" y="88" text-anchor="middle" font-size="17" font-weight="900" fill="#5a3a20">호명학교</text></g></g>
    <g data-cue="2"><g class="a-walk" style="--fx:-130px;--dur:2.4s">${person(60, 220, '#3a5a8b', true)}${girl(86, 220, '#7a4a5a', true)}${person(112, 220, '#6b4a3a', true)}</g></g>`);

  // 5. 나라를 되찾으려 — 독립군 장군
  const S5 = svg('', `<rect width="400" height="240" fill="#e8eef0"/>
    <path d="M0 150 L60 110 L120 140 L200 80 L280 130 L340 100 L400 130 V240 H0Z" fill="#7a9a7a"/>
    ${[40, 110, 300, 360].map((x, i) => `<path d="M${x} 200 l14 -40 l14 40Z" fill="#3f6a4a"/>`).join('')}
    <g data-cue="0"><path class="a-draw" style="--dur:1.6s" pathLength="1" d="M30 230 Q150 200 200 170" stroke="#c9b99a" stroke-width="6" fill="none"/></g>
    <g data-cue="1"><g class="a-walk" style="--fx:-120px;--fy:40px;--dur:2.6s">${person(200, 172, C)}
      <g transform="translate(220 172)"><rect x="-1" y="-60" width="3" height="60" fill="#5a3a20"/><path d="M2 -60 h26 l-5 8 l5 8 h-26Z" fill="#fff" stroke="#2f5d9a" stroke-width="2"/></g></g></g>
    <g data-cue="2">${text(200, 40, '청산리', 26, C, 'a-pop', .2)}</g>`);

  window.TOUR_DATA = {
    id: 'hongseong-jwajin',
    name: '노비 문서를 태운 김좌진',
    theme: { main: C },
    intro: '갈산면에는 독립군 장군 김좌진이 태어난 집이 있어요. 어린 나이에 아주 큰 결심을 한 이야기를 들어 봐요.',
    cover: S3,

    scenes: [
      { id: 1, title: '갈산에서 태어났어요', sec: 20, art: S1,
        lines: ['김좌진은 1889년', '홍성 갈산 행산리에서 태어났어요.', '지금 그 집이 다시 지어져 있어요.'] },
      { id: 2, title: '씩씩하게 자랐어요', sec: 20, art: S2,
        lines: ['어려서 아버지를 잃었지만', '어머니 곁에서', '용감하고 씩씩하게 자랐어요.'] },
      { id: 3, title: '노비 문서를 태웠어요', sec: 26, art: S3,
        lines: ['열다섯 살 때 김좌진은', '집에서 일하던 노비들의 문서를 불태우고', '땅도 나누어 주었어요.', '문서를 눌러 봐요!'] },
      { id: 4, title: '학교를 세웠어요', sec: 22, art: S4,
        lines: ['얼마 뒤에는 자기 집에', '‘호명학교’를 세워', '새로운 공부를 가르쳤어요.'] },
      { id: 5, title: '나라를 되찾으려', sec: 24, art: S5,
        lines: ['나라를 빼앗기자 만주로 가서', '독립군을 이끌었어요.', '1920년 청산리에서 큰 승리를 거두었지요.'] }
    ],

    questions: [
      { id: 'hsjj-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '김좌진이 태어난 곳은?',
        options: ['홍성 갈산', '서울 종로', '강원도 속초'], answer: 0,
        explanation: '홍성 갈산 행산리에서 태어났어요.' },
      { id: 'hsjj-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '열다섯 살 김좌진이 불태운 것은?',
        options: ['교과서', '노비 문서', '편지'], answer: 1,
        explanation: '노비들의 문서를 태워 자유롭게 해 주었어요.' },
      { id: 'hsjj-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '김좌진은 노비들에게 땅도 나누어 주었어요.',
        options: ['O', 'X'], answer: 0,
        explanation: '문서를 태우고 땅도 나누어 주었어요.' },
      { id: 'hsjj-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '김좌진이 집에 세운 학교 이름은?',
        options: ['서당', '성균관', '호명학교'], answer: 2,
        explanation: '집에 ‘호명학교’를 세웠어요.' },
      { id: 'hsjj-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '나라를 되찾으려고 김좌진이 이끈 사람들은?',
        options: ['독립군', '해적', '농구팀'], answer: 0,
        explanation: '만주에서 독립군을 이끌었어요.' },
      { id: 'hsjj-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '김좌진이 큰 승리를 거둔 곳은?',
        options: ['한산도', '청산리', '행주산성'], answer: 1,
        explanation: '1920년 청산리에서 큰 승리를 거두었어요.' }
    ],

    sources: [
      { title: '김좌진 장군 생가지(15세 가노 해방·토지 분배, 호명학교) — 한국민족문화대백과사전', url: 'https://encykorea.aks.ac.kr/Article/E0010530' },
      { title: '김좌진 장군 생가지 해설문(1889 출생, 자택에 호명학교) — 디지털 문화유산 위키', url: 'https://dh.aks.ac.kr/~heritage/wiki/index.php/김좌진_장군_생가지' },
      { title: '백야기념관(15세 노비문서를 불사름, 청산리 전투) — 한국관광 정보', url: 'https://www.ktriptips.com/kor/culture/229913' },
      { title: '김좌진 장군 생가 복원(1889 출생, 3세 때 아버지 여읨) — 서울신문', url: 'https://www.seoul.co.kr/news/1992/05/27/19920527017001' }
    ]
  };
})();
