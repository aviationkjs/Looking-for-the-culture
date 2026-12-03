/* 사당 · 여우고개가 남태령이 되었어요 (남태령 이름에 얽힌 전해 오는 이야기) — 장면 글, 그림, 퀴즈
 * 새 움직임: a-walk 여우·행렬 걸어오기, data-tap 표석 눌러 글자 보기, data-cue 자막 줄 맞추기 */
(() => {
  const { person, text, svg } = window.ART;
  const C = '#b0602a';

  const hill = `<rect width="400" height="240" fill="#e4eef2"/>
    <path d="M0 220 Q120 200 200 90 Q280 200 400 220 V240 H0Z" fill="#8fb07a"/>
    <path d="M40 232 Q130 215 200 112 Q270 215 360 232" stroke="#d9c7a8" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  // 여우 (얼굴 없는 실루엣)
  const fox = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#d9772e">
    <ellipse cx="0" cy="-14" rx="20" ry="11"/><path d="M16 -20 L34 -30 L30 -14Z"/><path d="M26 -28 L28 -38 L32 -28Z"/>
    <path d="M-18 -16 Q-42 -22 -40 -4 Q-30 -10 -18 -8Z"/><path d="M-40 -4 Q-38 -8 -34 -8" stroke="#fff" stroke-width="3" fill="none"/>
    <rect x="-12" y="-6" width="5" height="10"/><rect x="8" y="-6" width="5" height="10"/></g>`;
  // 임금 (얼굴 없는 실루엣 + 익선관)
  const king = (x, y) => `<g transform="translate(${x} ${y})"><g fill="#b23a2a">
    <circle cy="-34" r="8" fill="#3a2a2a"/><rect x="-7" y="-46" width="14" height="6" rx="2" fill="#222"/>
    <path d="M-14 0 L-11 -26 H11 L14 0Z"/><circle cy="-16" r="4" fill="#f2b705"/></g></g>`;
  const bubble = (x, y, w, t, d) => `<g class="a-pop" style="--d:${d}s"><rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="40" rx="12" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
    <text x="${x}" y="${y + 5}" text-anchor="middle" font-size="17" font-weight="800" fill="#5a3a20">${t}</text></g>`;

  // 1. 여우가 다니던 고개
  const S1 = svg('', `${hill}
    <g class="a-walk" style="--fx:160px;--fy:-20px;--dur:3s;--d:.4s">${fox(130, 196, 1.1)}</g>
    <g data-cue="2">${text(200, 50, '여우고개', 34, C, 'a-pop', .2)}</g>`);

  // 2. 임금님이 고개에서 쉬며 이름을 물어요
  const S2 = svg('', `${hill}
    <g class="a-walk" style="--fx:-150px;--fy:40px;--dur:3s;--d:.3s">${king(180, 140)}${person(150, 146, '#5a4a3a')}${person(214, 146, '#5a4a3a')}</g>
    <g data-cue="2">${bubble(220, 50, 220, '이 고개 이름이 뭐냐?', .2)}</g>`);

  // 3. 지혜로운 대답 — 서울 남쪽 첫째로 큰 고개
  const S3 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="196" width="400" height="44" fill="#c9b99a"/>
    ${king(70, 200)}${person(360, 200, '#3a5a8b')}
    <g data-cue="0"><g class="a-pop" style="--d:1s"><rect x="230" y="40" width="130" height="40" rx="12" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="295" y="66" text-anchor="middle" font-size="17" font-weight="800" fill="#999">여우…?</text>
      <path class="a-draw" style="--d:1.6s;--dur:.5s" pathLength="1" d="M248 48 L342 72" stroke="#c0392b" stroke-width="5" fill="none"/></g></g>
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="150" y="96" width="220" height="48" rx="12" fill="${C}"/>
      <text x="260" y="128" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">남 · 태 · 령</text></g></g>
    <g data-cue="2"><text class="a-fade" style="--d:.2s" x="260" y="172" text-anchor="middle" font-size="16" font-weight="700" fill="#5a3a20">서울 남쪽 첫째 큰 고개</text></g>`);

  // 4. 임금님이 좋아했어요 — 그 뒤로 '남태령'
  const S4 = svg('', `${hill}
    ${king(200, 106)}
    <g data-cue="0">${[0, 1, 2, 3].map(i => `<path class="a-rise" style="--d:${i * .5}s" d="M${150 + i * 34} 90 l4 -8 l4 8 l8 1 l-6 5 l2 8 l-8 -4 l-8 4 l2 -8 l-6 -5Z" fill="#f2b705"/>`).join('')}</g>
    <g data-cue="1">${text(200, 46, '남태령', 34, C, 'a-pop', .2)}</g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s"><rect x="250" y="160" width="130" height="34" rx="17" fill="#fff" stroke="${C}" stroke-width="2"/>
      <text x="315" y="183" text-anchor="middle" font-size="15" font-weight="800" fill="${C}">전해 오는 이야기</text></g></g>`);

  // 5. 지금의 남태령 — 표석을 눌러 봐요
  const S5 = svg('', `<rect width="400" height="240" fill="#e4eef2"/><rect y="186" width="400" height="54" fill="#bdb4a4"/>
    <rect x="0" y="196" width="400" height="10" fill="#e8e0d0"/>
    ${[0, 1, 2].map(i => `<g class="a-walk" style="--fx:-260px;--dur:${4 + i}s;--d:${i * .6}s"><rect x="${260 + i * 50}" y="200" width="40" height="18" rx="5" fill="${['#3a5a8b', '#c0392b', '#7a7a7a'][i]}"/></g>`).join('')}
    <g data-tap><circle class="tap-ring" cx="110" cy="140" r="52" fill="none" stroke="#f2b705" stroke-width="5"/>
      <path d="M80 186 V110 Q110 90 140 110 V186Z" fill="#9a958a" stroke="#6a655a" stroke-width="3"/>
      <text class="t-on" x="110" y="140" text-anchor="middle" font-size="19" font-weight="900" fill="#fff">남태령</text>
      <text class="t-on" style="--d:.3s" x="110" y="164" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">옛길</text></g>
    <g data-cue="1">${text(290, 70, '남태령역 근처', 22, C, 'a-pop', .2)}</g>`);

  window.TOUR_DATA = {
    id: 'sadang-namtae',
    name: '여우고개가 남태령이 되었어요',
    theme: { main: C },
    intro: '사당에서 남쪽으로 넘어가는 큰 고개, 남태령. 원래 이름은 ‘여우고개’였대요. 이름이 바뀐 이야기를 들어 봐요.',
    cover: S1,

    scenes: [
      { id: 1, title: '여우가 다니던 고개', sec: 20, art: S1,
        lines: ['사당 남쪽에 큰 고개가 있어요.', '옛날 이름은 무엇일까요?', '바로 ‘여우고개’였대요!'] },
      { id: 2, title: '임금님의 질문', sec: 22, art: S2,
        lines: ['정조 임금님이 아버지 무덤에 가다가', '이 고개에서 잠깐 쉬었어요.', '“이 고개 이름이 뭐냐?”'] },
      { id: 3, title: '지혜로운 대답', sec: 24, art: S3,
        lines: ['한 관리가 ‘여우’라는 말을', '임금님께 차마 못 하고', '“서울 남쪽 첫째 큰 고개, 남태령입니다.”'] },
      { id: 4, title: '이름이 바뀌었어요', sec: 22, art: S4,
        lines: ['임금님은 그 대답을 칭찬했어요.', '그 뒤로 ‘남태령’이 되었대요.', '옛날부터 전해 오는 이야기예요.'] },
      { id: 5, title: '지금의 남태령', sec: 22, art: S5,
        lines: ['지금은 차가 쌩쌩 다녀요.', '남태령역 근처에 옛길 표석이 있어요.', '표석을 눌러 봐요!'] }
    ],

    questions: [
      { id: 'sdnt-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '남태령의 옛날 이름은?',
        options: ['토끼고개', '여우고개', '호랑이고개'], answer: 1,
        explanation: '남태령의 옛날 이름은 ‘여우고개’였대요.' },
      { id: 'sdnt-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '고개 이름을 물어본 임금님은?',
        options: ['정조', '세종', '태조'], answer: 0,
        explanation: '아버지 무덤에 가던 정조 임금님이 물었다고 해요.' },
      { id: 'sdnt-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '‘남태령’은 어떤 뜻으로 대답했을까요?',
        options: ['여우가 많은 고개', '바다로 가는 고개', '서울 남쪽 첫째 큰 고개'], answer: 2,
        explanation: '서울 남쪽에서 첫째로 큰 고개라는 뜻으로 대답했대요.' },
      { id: 'sdnt-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '임금님은 관리의 대답을 듣고 어떻게 했을까요?',
        options: ['화를 냈어요', '칭찬했어요', '잠이 들었어요'], answer: 1,
        explanation: '임금님은 지혜로운 대답을 칭찬했대요.' },
      { id: 'sdnt-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '이 이야기는 옛날부터 전해 오는 이야기예요.',
        options: ['O', 'X'], answer: 0,
        explanation: '사람들 사이에 전해 오는 이야기예요.' },
      { id: 'sdnt-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '남태령 옛길 표석은 바닷속에 있어요.',
        options: ['O', 'X'], answer: 1,
        explanation: '남태령역 근처에서 옛길 표석을 찾아볼 수 있어요.' }
    ],

    sources: [
      { title: '정조의 숨은 이야기 속으로, 삼남길 한양관문길(남태령 이름 이야기, 남태령역 2번 출구 표석) — 경기도', url: 'https://www.gg.go.kr/myggd/vol174/sub3_1.html' },
      { title: '땅끝마을에서 한양까지 다시 걷는 옛길: 남태령 원래 이름은 여우고개 — 서울신문', url: 'https://m.seoul.co.kr/news/2007/12/31/20071231016003' },
      { title: '남태령옛길, 정조의 원행길 — 프레시안', url: 'https://www.pressian.com/pages/articles/2023061400321315134' }
    ]
  };
})();
