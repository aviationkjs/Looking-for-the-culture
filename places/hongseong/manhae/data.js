/* 홍성 · 시인이자 스님, 한용운 (고학년, 결성 한용운 선생 생가지) — 결성에서 태어남, 출가, 불교를 새롭게, 3·1운동, 님의 침묵, 심우장
 * 움직임: a-draw, a-pan, data-tap(시집 펼치기), data-cue — 서대문형무소 이야기와 이어져요(3년 옥살이) */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#5a4a7a';

  const choga = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-34" width="80" height="34" fill="#efe0c0" stroke="#8a6a4a" stroke-width="2"/>
    <rect x="-26" y="-24" width="14" height="24" fill="#8a5a3a"/><rect x="8" y="-24" width="20" height="14" fill="#cfe0ea"/>
    <path d="M-52 -30 Q0 -76 52 -30Z" fill="#c9a45a"/></g>`;
  const monk = (x, y) => `<g transform="translate(${x} ${y})"><circle cy="-40" r="8" fill="#d9b48a"/><path d="M-14 0 L-11 -32 H11 L14 0Z" fill="#8a8a8a"/>
    <path d="M-11 -32 L11 -8" stroke="#a4473a" stroke-width="5"/></g>`;
  const pine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-30" width="8" height="30" fill="#6a4a2a"/><path d="M0 -90 L-26 -30 H26Z" fill="#3f6a4a"/></g>`;

  // 1. 결성에서 태어났어요
  const S1 = svg('', `<rect width="400" height="240" fill="#eef0f6"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    <g class="a-drop" style="--d:.3s">${choga(200, 198, 1.6)}</g>
    <g data-cue="1">${text(200, 46, '결성 마을', 24, C, 'a-pop', .2)}</g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s"><rect x="296" y="66" width="90" height="40" rx="10" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="341" y="93" text-anchor="middle" font-size="18" font-weight="800" fill="#5a3a20">1879년</text></g></g>`);

  // 2. 산속 절로 — 스님이 되었어요
  const S2 = svg('', `<rect width="400" height="240" fill="#e6eef0"/>
    <path d="M0 200 L100 70 L180 130 L260 50 L400 180 V240 H0Z" fill="#8faa8a"/>${pine(60, 220)}${pine(340, 226, .9)}
    <path class="a-draw" style="--d:.2s;--dur:2s" pathLength="1" d="M20 236 Q120 200 180 160 Q230 120 260 90" stroke="#d9c7a8" stroke-width="6" fill="none"/>
    <g data-cue="1"><g class="a-walk" style="--fx:-140px;--fy:70px;--dur:3s">${monk(250, 96)}</g></g>
    <g data-cue="2">${text(120, 46, '만해 · 용운', 22, C, 'a-pop', .2)}</g>`);

  // 3. 불교를 새롭게 — 책을 썼어요
  const S3 = svg('', `<rect width="400" height="240" fill="#f4f1ea"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    ${monk(110, 198)}
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="210" y="80" width="120" height="110" rx="4" fill="#f6ecd2" stroke="#8a6a4a" stroke-width="3"/>
      ${[0, 1, 2, 3].map(i => `<path class="a-draw" style="--d:${.4 + i * .2}s;--dur:.5s" pathLength="1" d="M300 ${96 + 0} V176" transform="translate(${-i * 22} 0)" stroke="#555" stroke-width="3" fill="none"/>`).join('')}</g></g>
    <g data-cue="2">${text(200, 46, '새롭게 바꾸자!', 22, C, 'a-pop', .2)}</g>`);

  // 4. 1919년 3·1운동 — 민족대표 33인
  const S4 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    <g data-cue="0">${[...Array(11)].map((_, i) => `<g class="a-pop" style="--d:${i * .08}s">${person(30 + i * 34, 198, i === 5 ? '#8a8a8a' : '#3a3a4a', true)}</g>`).join('')}</g>
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="120" y="60" width="160" height="50" rx="10" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="200" y="93" text-anchor="middle" font-size="22" font-weight="900" fill="#c0392b">민족대표 33인</text></g></g>
    <g data-cue="2">${text(200, 36, '1919년 3월 1일', 20, C, 'a-pop', .2)}</g>`);

  // 5. 시집 ‘님의 침묵’ — 책을 눌러 펼쳐 봐요
  const S5 = svg('', `<rect width="400" height="240" fill="#efeaf6"/>
    <g data-tap><circle class="tap-ring" cx="200" cy="140" r="70" fill="none" stroke="#f2b705" stroke-width="5"/>
      <rect x="160" y="90" width="80" height="104" rx="4" fill="#5a4a7a"/><text x="200" y="146" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">님의 침묵</text>
      <g class="t-on"><path d="M120 90 H198 V194 H120Z" fill="#fbf6ea" stroke="#8a7aa6" stroke-width="2"/><path d="M202 90 H280 V194 H202Z" fill="#fbf6ea" stroke="#8a7aa6" stroke-width="2"/>
        ${[0, 1, 2, 3].map(i => `<path d="M${264 - i * 18} 104 V180" stroke="#888" stroke-width="2"/><path d="M${182 - i * 18} 104 V180" stroke="#888" stroke-width="2"/>`).join('')}</g>
      <g class="t-on" style="--d:.4s">${['나라', '부처', '사랑하는 이'].map((w, i) => `<g><rect x="${20 + i * 128}" y="206" width="104" height="28" rx="14" fill="#fff" stroke="${C}" stroke-width="2"/>
        <text x="${72 + i * 128}" y="225" text-anchor="middle" font-size="14" font-weight="800" fill="${C}">${w}?</text></g>`).join('')}</g></g>
    <g data-cue="1">${text(200, 46, '1926년', 22, C, 'a-pop', .2)}</g>`);

  // 6. 생가와 기념관 — 다시 지은 초가
  const S6 = svg('', `<rect width="400" height="240" fill="#eef3ea"/><rect y="196" width="400" height="44" fill="#c9d4a8"/>
    <g class="a-pan" style="--px:-120px;--dur:6s;--d:.3s">${choga(120, 198, 1.2)}${pine(240, 200)}${pine(280, 204, .8)}
      <g transform="translate(400 198)"><rect x="-60" y="-60" width="120" height="60" fill="#e6e2ee" stroke="#8a7aa6" stroke-width="3"/>
      <text x="0" y="-24" text-anchor="middle" font-size="14" font-weight="800" fill="${C}">만해 기념관</text></g></g>
    <g data-cue="1">${text(200, 46, '1992년 다시 지었어요', 20, C, 'a-pop', .2)}</g>
    <g data-cue="2">${person(60, 228, '#6b4a3a', true)}${girl(86, 228, '#7a4a5a', true)}</g>`);

  window.TOUR_DATA = {
    id: 'hongseong-manhae',
    name: '시인이자 스님, 한용운',
    theme: { main: C },
    level: '고학년',
    intro: '‘님의 침묵’을 쓴 시인이자 스님, 그리고 독립운동가였던 만해 한용운은 홍성 결성에서 태어났어요. 그가 태어난 초가집을 찾아가 봐요.',
    think: '한용운은 글로 사람들의 마음을 깨우려 했어요. 내가 많은 사람에게 글로 꼭 전하고 싶은 생각은 무엇인가요?',
    cover: S5,

    scenes: [
      { id: 1, title: '결성에서 태어났어요', sec: 24, art: S1,
        lines: ['한용운은 1879년 홍성 결성의', '작은 초가집에서 태어났어요.', '어려서부터 한문 공부를 열심히 했지요.'] },
      { id: 2, title: '스님이 되었어요', sec: 26, art: S2,
        lines: ['어지러운 세상을 보며 고민하던 그는', '집을 떠나 산속 절에서 스님이 되었어요.', '‘용운’은 스님 이름, ‘만해’는 호예요.'] },
      { id: 3, title: '불교를 새롭게', sec: 24, art: S3,
        lines: ['한용운은 불교도 시대에 맞게', '새롭게 바뀌어야 한다고 생각했어요.', '그 생각을 책으로 펴냈지요.'] },
      { id: 4, title: '민족대표 33인', sec: 28, art: S4,
        lines: ['1919년 3·1운동 때', '독립선언서에 이름을 올린', '민족대표 33인 중 한 사람이에요.', '붙잡혀 서대문형무소에서 3년을 지냈어요.'] },
      { id: 5, title: '시집 ‘님의 침묵’', sec: 28, art: S5,
        lines: ['1926년, 시집 ‘님의 침묵’을 펴냈어요.', '시 속의 ‘님’은 나라, 부처, 사랑하는 이 등', '여러 뜻으로 읽혀요.', '책을 눌러 봐요!'] },
      { id: 6, title: '다시 지은 생가', sec: 24, art: S6,
        lines: ['한용운은 1944년 세상을 떠났어요.', '터만 남았던 생가는 1992년 다시 지었고,', '옆에 기념관과 시비 공원도 있어요.'] }
    ],

    questions: [
      { id: 'hsmh-q1', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 1,
        text: '한용운이 태어난 곳은?',
        options: ['홍성 결성', '서울 성북동', '강원도 설악산', '부산'], answer: 0,
        explanation: '1879년 홍성 결성에서 태어났어요.' },
      { id: 'hsmh-q2', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 2,
        text: '‘만해’는 한용운의 무엇일까요?',
        options: ['본래 이름', '스님 이름', '호(별명처럼 부르는 이름)', '고향 이름'], answer: 2,
        explanation: '‘용운’은 스님 이름(법명), ‘만해’는 호예요.' },
      { id: 'hsmh-q3', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 3,
        text: '한용운이 불교에 대해 바란 것은?',
        options: ['절을 모두 없애기', '시대에 맞게 새롭게 바뀌기', '외국으로 옮기기', '아무것도 바꾸지 않기'], answer: 1,
        explanation: '불교도 시대에 맞게 새롭게 바뀌어야 한다고 생각했어요.' },
      { id: 'hsmh-q4', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 4,
        text: '1919년 3·1운동 때 한용운은 어떤 사람이었나요?',
        options: ['임금', '민족대표 33인 중 한 사람', '외국 기자', '군인'], answer: 1,
        explanation: '독립선언서에 이름을 올린 민족대표 33인 중 한 사람이에요.' },
      { id: 'hsmh-q5', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 4,
        text: '3·1운동 뒤 한용운이 3년을 지낸 곳은?',
        options: ['경복궁', '서대문형무소', '백담사', '홍주읍성'], answer: 1,
        explanation: '붙잡혀 서대문형무소에서 3년을 지냈어요.' },
      { id: 'hsmh-q6', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 5,
        text: '한용운이 1926년에 펴낸 시집은?',
        options: ['님의 침묵', '하늘과 바람과 별과 시', '진달래꽃', '청록집'], answer: 0,
        explanation: '1926년 시집 ‘님의 침묵’을 펴냈어요.' },
      { id: 'hsmh-q7', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 5,
        text: '‘님의 침묵’의 ‘님’은 한 가지 뜻으로만 읽어야 해요.',
        options: ['O', 'X'], answer: 1,
        explanation: '나라, 부처, 사랑하는 이 등 여러 뜻으로 읽혀요.' },
      { id: 'hsmh-q8', ageGroup: 'CHILD', difficulty: 'MEDIUM', scene: 6,
        text: '‘한용운 생가는 1992년에 다시 지었다’는 무엇일까요?',
        options: ['기록으로 확인된 사실', '전해지는 이야기'], answer: 0,
        explanation: '터만 남았던 생가를 1992년에 복원했어요.' }
    ],

    sources: [
      { title: '한용운 선생 생가지 해설문(1879~1944, 33인, 서대문형무소 3년, 1926 님의 침묵, 1992 복원) — 디지털 문화유산 위키', url: 'https://dh.aks.ac.kr/~heritage/wiki/index.php/한용운_선생_생가지' },
      { title: '님은 떠났지만…(결성면 교촌리 출생, 출가, 1905 백담사) — 서울신문', url: 'https://www.seoul.co.kr/news/2021/07/05/20210705022002' },
      { title: '3.1절에 만난 만해 한용운의 흔적 심우장(법명 용운, 호 만해, 조선불교유신론) — 내 손안에 서울', url: 'https://mediahub.seoul.go.kr/archives/2007152' },
      { title: '한용운 생가 옆 민족시비공원 — 대한민국 정책브리핑', url: 'https://www.korea.kr/briefing/policyBriefingView.do?newsId=148887804' }
    ]
  };
})();
