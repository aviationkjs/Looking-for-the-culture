/* 사당 · 땅속 토기 공장 (서울 남현동 요지, 사적) — 장면 글, 그림, 퀴즈
 * 새 움직임: a-zoom 카메라 다가가기, data-tap 눌러서 불 붙이기, data-cue 자막 줄 맞추기 */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#8a4a2a';

  // 회색 토기 병 (x 가운데, y 바닥, s 크기, bent 찌그러짐)
  const pot = (x, y, s = 1, bent) => `<g transform="translate(${x} ${y}) scale(${s}${bent ? ' .78' : ''})${bent ? ' skewX(-12)' : ''}">
    <path d="M-12 0 Q-30 -22 -16 -44 L-8 -56 V-66 H8 V-56 L16 -44 Q30 -22 12 0Z" fill="#8c8f92" stroke="#55585b" stroke-width="2"/>
    ${[-40, -30, -20].map(v => `<path d="M-18 ${v} H18" stroke="#6e7174" stroke-width="2"/>`).join('')}</g>`;

  // 비탈에 기댄 가마 (굴처럼 길쭉)
  const kiln = `<path d="M70 200 L330 110 L340 128 L84 218Z" fill="#a4473a"/>
    <path d="M70 200 Q60 176 90 172 L320 96 Q348 92 340 128" fill="#c76b4f" stroke="#7a3a24" stroke-width="3"/>
    <rect x="322" y="78" width="16" height="30" fill="#7a3a24"/>`;

  // 1. 사당초 뒤 언덕
  const S1 = svg('', `<rect width="400" height="240" fill="#e6f0f4"/>
    <path d="M0 160 Q120 70 260 110 Q330 130 400 100 V240 H0Z" fill="#9fbf86"/>
    <g class="a-drop" style="--d:.3s"><rect x="40" y="120" width="130" height="70" fill="#f3e6cf" stroke="#8a6a4a" stroke-width="2"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${52 + i * 30}" y="134" width="18" height="16" fill="#bfe0f0"/>`).join('')}
      <text x="105" y="178" text-anchor="middle" font-size="15" font-weight="800" fill="#5a3a20">사당초</text></g>
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="250" y="112" width="70" height="44" rx="4" fill="#5a4a3a"/>
      <rect x="282" y="156" width="6" height="30" fill="#5a4a3a"/><text x="285" y="140" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">가마터</text></g></g>
    <g data-cue="2">${pot(220, 214, .7)}${pot(350, 220, .6)}</g>
    ${text(200, 44, '언덕 위 가마터', 26, C, 'a-pop', 1)}`);

  // 2. 가마는 비탈에 기대어 — 눌러서 불을 붙여요 (카메라가 가마로 다가감)
  const fire = `${[0, 1, 2].map(i => `<path class="t-on" style="--d:${i * .15}s" d="M${110 + i * 16} 196 q-8 -16 4 -30 q2 14 10 6 q4 14 -6 24Z" fill="${['#f6c453', '#f39c3d', '#e0533a'][i]}"/>`).join('')}
    <g class="t-on" style="--d:.5s">${pot(210, 168, .6)}${pot(260, 150, .6)}</g>
    <g class="t-on" style="--d:.8s"><path class="a-rise" d="M330 74 q-8 -12 0 -24 q8 -12 0 -24" stroke="#999" stroke-width="4" fill="none"/></g>`;
  const S2 = svg('', `<rect width="400" height="240" fill="#f3ece2"/>
    <g class="a-zoom" style="--ox:120px;--oy:200px;--zs:1.25;--d:2.5s;--dur:2.5s">
      <path d="M0 240 L0 220 L400 90 V240Z" fill="#b99a74"/>${kiln}
      <g data-tap><circle class="tap-ring" cx="118" cy="190" r="30" fill="none" stroke="#f2b705" stroke-width="5"/>
        <rect x="80" y="160" width="80" height="60" fill="transparent"/>${fire}</g>
      <g data-cue="1"><path class="a-draw" style="--d:.2s" pathLength="1" d="M60 226 H200" stroke="#333" stroke-width="2" stroke-dasharray="1" fill="none"/>
        ${text(240, 222, '약 17도 비탈', 16, '#333', 'a-pop', .6)}</g></g>
    ${text(200, 40, '비탈에 기댄 가마', 24, C, 'a-pop', .4)}`);

  // 3. 1973년 발견 — 처음엔 백제 가마터인 줄 알았어요
  const S3 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="170" width="400" height="70" fill="#a98a66"/>
    ${person(120, 172, '#3a5a8b')}${person(160, 172, '#6b4a3a')}
    <g class="a-pop" style="--d:1s"><path d="M240 196 l14 -10 l18 6 l-4 14Z M288 200 l10 -12 l14 8 l-6 10Z" fill="#8c8f92" stroke="#55585b" stroke-width="2"/></g>
    ${text(200, 50, '1973년 발견!', 28, C, 'a-pop', .4)}
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="220" y="80" width="150" height="50" rx="12" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <path d="M240 130 l-10 14 l22 -14" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="295" y="112" text-anchor="middle" font-size="18" font-weight="800" fill="#5a3a20">백제 가마?</text></g></g>`);

  // 4. 다시 조사해 보니 통일신라 — 깨진 그릇을 버리던 곳
  const S4 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/>
    <g class="a-fade" style="--d:.2s"><rect x="40" y="70" width="140" height="50" rx="12" fill="#eee" stroke="#bbb" stroke-width="2"/>
      <text x="110" y="102" text-anchor="middle" font-size="18" font-weight="800" fill="#999">백제 가마?</text>
      <path class="a-draw" style="--d:1s;--dur:.6s" pathLength="1" d="M48 80 L172 110" stroke="#c0392b" stroke-width="5" fill="none"/></g>
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="210" y="66" width="160" height="58" rx="12" fill="${C}"/>
      <text x="290" y="102" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">통일신라!</text></g></g>
    <g data-cue="2"><path d="M60 220 Q200 150 340 220Z" fill="#b99a74"/>
      ${[[150, 196], [190, 186], [230, 192], [260, 202], [120, 208]].map(([x, y], i) =>
        `<path class="a-drop" style="--d:${.2 + i * .2}s" d="M${x} ${y} l12 -8 l14 6 l-4 10Z" fill="#8c8f92" stroke="#55585b"/>`).join('')}</g>
    ${text(200, 40, '2006년 다시 조사', 22, '#5a3a20', 'a-pop', .4)}`);

  // 5. 찌그러진 병이 알려 준 비밀 → 박물관으로
  const S5 = svg('', `<rect width="400" height="240" fill="#efe8f6"/>
    <g class="a-drop" style="--d:.3s"><rect x="70" y="60" width="140" height="150" rx="6" fill="#fff" stroke="#8a7aa6" stroke-width="3"/>
      <rect x="70" y="196" width="140" height="14" fill="#8a7aa6"/></g>
    <g class="a-pop" style="--d:1s">${pot(140, 196, 1.2, true)}</g>
    <g data-cue="1"><text class="a-pop" style="--d:.2s" x="290" y="110" text-anchor="middle" font-size="20" font-weight="800" fill="#5a3e8a">찌그러진</text>
      <text class="a-pop" style="--d:.5s" x="290" y="138" text-anchor="middle" font-size="20" font-weight="800" fill="#5a3e8a">주름무늬병</text></g>
    <g data-cue="2">${person(280, 222, '#6b4a3a')}${girl(320, 222, '#7a4a5a')}</g>`);

  window.TOUR_DATA = {
    id: 'sadang-gama',
    name: '땅속 토기 공장',
    theme: { main: C },
    intro: '사당초등학교 뒤 언덕에는 아주 옛날 흙그릇을 굽던 가마터가 있어요. 안내판을 찾아봐요!',
    cover: S1,

    scenes: [
      { id: 1, title: '언덕 위 가마터', sec: 22, art: S1,
        lines: ['사당초등학교 뒤 언덕에', '옛날 가마터가 있어요.', '흙그릇 ‘토기’를 굽던 곳이에요.'] },
      { id: 2, title: '비탈에 기댄 가마', sec: 24, art: S2,
        lines: ['가마는 큰 불가마예요.', '비탈에 기대어 길게 만들었어요.', '가마를 눌러 불을 붙여 봐요!'] },
      { id: 3, title: '1973년 발견!', sec: 22, art: S3,
        lines: ['1973년에 처음 발견되었어요.', '처음엔 백제 사람들의', '가마터인 줄 알았어요.'] },
      { id: 4, title: '다시 조사해 보니', sec: 24, art: S4,
        lines: ['2006년에 다시 살펴보니', '통일신라 때 가마터였어요.', '깨진 그릇을 버리던 곳이었지요.'] },
      { id: 5, title: '찌그러진 병의 비밀', sec: 22, art: S5,
        lines: ['굽다가 찌그러진 병이', '그 증거가 되었어요.', '지금은 박물관이 소중히 지켜요.'] }
    ],

    questions: [
      { id: 'sdgm-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '가마터는 무엇을 굽던 곳일까요?',
        options: ['빵', '흙그릇(토기)', '고구마'], answer: 1,
        explanation: '가마터는 흙그릇 토기를 굽던 곳이에요.' },
      { id: 'sdgm-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '사당의 가마터는 어디 뒤에 있을까요?',
        options: ['사당초등학교', '바닷가 모래밭', '놀이공원'], answer: 0,
        explanation: '사당초등학교 뒤 언덕에 있어요.' },
      { id: 'sdgm-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '이 가마는 어떻게 생겼을까요?',
        options: ['둥근 공 모양', '물에 떠 있어요', '비탈에 기대어 길쭉해요'], answer: 2,
        explanation: '비탈에 기대어 길게 만든 가마예요.' },
      { id: 'sdgm-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '다시 조사해 보니 언제 가마터였을까요?',
        options: ['백제', '통일신라', '오늘날'], answer: 1,
        explanation: '2006년 조사에서 통일신라 가마터로 밝혀졌어요.' },
      { id: 'sdgm-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '처음 생각과 다른 증거가 나오면 역사도 고쳐 써요.',
        options: ['O', 'X'], answer: 0,
        explanation: '백제로 알았다가, 새 증거로 통일신라라고 고쳤어요.' },
      { id: 'sdgm-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '찌그러진 병은 쓸모없어서 버렸어요.',
        options: ['O', 'X'], answer: 1,
        explanation: '찌그러진 병은 중요한 증거라서 박물관이 지켜요.' }
    ],

    sources: [
      { title: '서울 남현동 요지(1973 발견, 1976 사적, 통일신라 토기 가마터) — 한국민족문화대백과사전', url: 'https://encykorea.aks.ac.kr/Article/E0025444' },
      { title: '서울 남현동 요지 해설문(2006 시굴, 폐기장, 약 17도 경사) — 디지털 문화유산 위키', url: 'https://dh.aks.ac.kr/~heritage/wiki/index.php/서울_남현동_요지' },
      { title: '사당동 백제요지 출토 주름무늬병, 한성백제박물관 품으로 — 서울시 문화분야', url: 'https://news.seoul.go.kr/culture/archives/15651' }
    ]
  };
})();
