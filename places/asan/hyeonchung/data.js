/* 아산 · 이순신이 자란 곳, 현충사 — 아산에서 자람, 옛집과 은행나무, 활터, 넘어져도 다시 도전, 현충사와 난중일기
 * 움직임: a-walk, a-draw, data-tap(과녁 맞히기), data-cue — 전쟁 장면 없이 '포기하지 않는 마음'에 집중 */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#2f5d7a';

  const ginkgo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="-60" width="14" height="60" fill="#7a5a3a"/>
    <path d="M0 -140 Q-60 -100 -46 -64 Q0 -48 46 -64 Q60 -100 0 -140Z" fill="#e3b83a"/></g>`;
  const giwa = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-8" width="80" height="8" fill="#c9b99a"/>
    <rect x="-34" y="-44" width="68" height="36" fill="#f1e3c8" stroke="#8a6a4a" stroke-width="2"/>
    <rect x="-8" y="-34" width="16" height="26" fill="#8a5a3a"/><path d="M-48 -42 Q0 -58 48 -42 L40 -54 Q0 -70 -40 -54Z" fill="#4a4a4a"/></g>`;
  const target = (x, y) => `<circle cx="${x}" cy="${y}" r="28" fill="#fff" stroke="#2f5d7a" stroke-width="5"/><circle cx="${x}" cy="${y}" r="16" fill="#fff" stroke="#c0392b" stroke-width="5"/><circle cx="${x}" cy="${y}" r="5" fill="#c0392b"/>`;
  // 활 쏘는 사람 (얼굴 없는 실루엣)
  const archer = (x, y) => `<g transform="translate(${x} ${y})" fill="${C}"><circle cy="-42" r="8"/><rect x="-7" y="-34" width="14" height="34" rx="6"/>
    <path d="M10 -58 Q26 -32 10 -6" stroke="#5a3a20" stroke-width="3" fill="none"/><path d="M4 -30 H22" stroke="${C}" stroke-width="5" stroke-linecap="round"/></g>`;
  const horse = (x, y) => `<g transform="translate(${x} ${y})" fill="#7a5a3a"><ellipse cx="0" cy="-28" rx="30" ry="14"/><path d="M24 -36 L40 -58 L48 -52 L34 -30Z"/>
    ${[-20, -8, 10, 22].map(v => `<rect x="${v}" y="-18" width="5" height="18"/>`).join('')}</g>`;

  // 1. 서울에서 태어나 아산으로
  const S1 = svg('', `<rect width="400" height="240" fill="#eef3f6"/><rect y="196" width="400" height="44" fill="#cfd8c0"/>
    ${text(80, 60, '서울', 22, '#555', 'a-pop', .2)}${text(320, 60, '아산', 26, C, 'a-pop', .8)}
    <path class="a-draw" style="--d:.5s;--dur:1.6s" pathLength="1" d="M100 80 Q200 20 300 80" stroke="${C}" stroke-width="4" fill="none" stroke-dasharray="1"/>
    <g data-cue="1"><g class="a-walk" style="--fx:-170px;--dur:3s">${person(250, 198, C, true)}</g></g>
    <g data-cue="2">${giwa(320, 198, 1)}</g>`);

  // 2. 옛집과 큰 은행나무
  const S2 = svg('', `<rect width="400" height="240" fill="#fbf3dc"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    <g class="a-drop" style="--d:.2s">${giwa(250, 198, 1.5)}</g>
    <g class="a-rise" style="--d:.8s">${ginkgo(80, 200, 1.2)}</g>
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="290" y="30" width="96" height="40" rx="10" fill="#fff" stroke="#c9b99a" stroke-width="2"/>
      <text x="338" y="57" text-anchor="middle" font-size="18" font-weight="800" fill="#5a3a20">옛집</text></g></g>`);

  // 3. 활터에서 연습 — 과녁을 눌러 화살을 맞혀요
  const S3 = svg('', `<rect width="400" height="240" fill="#eef3ea"/><rect y="190" width="400" height="50" fill="#b9c99a"/>
    ${archer(70, 192)}
    <g data-tap><circle class="tap-ring" cx="330" cy="140" r="44" fill="none" stroke="#f2b705" stroke-width="5"/>${target(330, 140)}
      <g class="t-on"><path d="M96 162 L318 142" stroke="#5a3a20" stroke-width="3"/><path d="M318 142 l-10 -6 m10 6 l-8 8" stroke="#5a3a20" stroke-width="3"/></g>
      <g class="t-on" style="--d:.4s">${text(330, 70, '명중!', 24, '#c0392b', '', 0)}</g></g>
    <g data-cue="1">${text(170, 50, '활터', 26, C, 'a-pop', .2)}</g>`);

  // 4. 넘어져도 다시 — 28세 낙방, 4년 뒤 1576년 합격
  const S4 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/><rect y="196" width="400" height="44" fill="#d9c7a8"/>
    <g data-cue="0"><g class="a-walk" style="--fx:-80px;--dur:1.2s">${horse(110, 198)}</g>
      <g class="a-drop" style="--d:1.2s"><g transform="rotate(70 150 190)">${person(150, 196, C)}</g></g></g>
    <g data-cue="1">${text(110, 60, '다리를 다쳤어요', 18, '#a4473a', 'a-pop', .2)}</g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s">${person(300, 196, C)}<rect x="250" y="40" width="110" height="46" rx="10" fill="${C}"/>
      <text x="305" y="71" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">1576 합격</text></g>
      ${[0, 1, 2].map(i => `<path class="a-rise" style="--d:${.4 + i * .3}s" d="M${270 + i * 30} 110 l4 -8 l4 8 l8 1 l-6 5 l2 8 l-8 -4 l-8 4 l2 -8 l-6 -5Z" fill="#f2b705"/>`).join('')}</g>`);

  // 5. 현충사와 난중일기
  const S5 = svg('', `<rect width="400" height="240" fill="#eef1f6"/><rect y="200" width="400" height="40" fill="#cfd4dc"/>
    <g class="a-drop" style="--d:.2s">${giwa(130, 202, 1.4)}</g>
    <g data-cue="0">${text(130, 46, '1706년 현충사', 20, C, 'a-pop', .6)}</g>
    <g data-cue="2"><g class="a-pop" style="--d:.2s"><rect x="260" y="80" width="100" height="120" rx="4" fill="#f6ecd2" stroke="#8a6a4a" stroke-width="3"/>
      ${[0, 1, 2, 3, 4].map(i => `<path class="a-draw" style="--d:${.4 + i * .2}s;--dur:.5s" pathLength="1" d="M${340 - i * 16} 96 V184" stroke="#555" stroke-width="3" fill="none"/>`).join('')}
      <text x="310" y="228" text-anchor="middle" font-size="16" font-weight="800" fill="#5a3a20">난중일기</text></g></g>`);

  window.TOUR_DATA = {
    id: 'asan-hyeonchung',
    name: '이순신이 자란 곳, 현충사',
    theme: { main: C },
    intro: '이순신 장군이 자라고 활쏘기를 익힌 곳이 아산에 있어요. 옛집과 활터, 큰 은행나무를 찾아봐요.',
    cover: S3,

    scenes: [
      { id: 1, title: '서울에서 아산으로', sec: 22, art: S1,
        lines: ['이순신은 1545년 서울에서 태어났어요.', '어린 시절 외가가 있는', '아산으로 와서 자랐어요.'] },
      { id: 2, title: '옛집과 은행나무', sec: 22, art: S2,
        lines: ['어른이 되어 결혼한 뒤에는', '이 옛집에서 살았어요.', '옆에는 커다란 은행나무가 있어요.'] },
      { id: 3, title: '활터에서 연습', sec: 22, art: S3,
        lines: ['청년 이순신은 이곳 활터에서', '활쏘기를 열심히 연습했어요.', '과녁을 눌러 화살을 쏘아 봐요!'] },
      { id: 4, title: '넘어져도 다시', sec: 26, art: S4,
        lines: ['28살에 시험을 보다가', '말에서 떨어져 다리를 다쳤어요.', '그래도 다시 연습해 4년 뒤 합격했어요!'] },
      { id: 5, title: '현충사와 난중일기', sec: 24, art: S5,
        lines: ['1706년 선비들이 사당을 세웠어요.', '다음 해 임금이 ‘현충사’라 이름 지었어요.', '기념관에서 ‘난중일기’를 볼 수 있어요.'] }
    ],

    questions: [
      { id: 'ashc-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '이순신이 어린 시절을 보낸 곳은?',
        options: ['부산', '아산', '제주'], answer: 1,
        explanation: '서울에서 태어나 외가가 있는 아산에서 자랐어요.' },
      { id: 'ashc-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '이순신 옛집 옆에 있는 커다란 나무는?',
        options: ['은행나무', '바나나 나무', '선인장'], answer: 0,
        explanation: '옛집 가까이에 커다란 은행나무가 있어요.' },
      { id: 'ashc-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '활터는 무엇을 연습하던 곳일까요?',
        options: ['수영', '피아노', '활쏘기'], answer: 2,
        explanation: '이순신은 활터에서 활쏘기를 연습했어요.' },
      { id: 'ashc-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '시험에서 다리를 다친 뒤 이순신은 어떻게 했을까요?',
        options: ['포기했어요', '다시 연습해 합격했어요', '바다로 여행 갔어요'], answer: 1,
        explanation: '포기하지 않고 다시 연습해 4년 뒤 합격했어요.' },
      { id: 'ashc-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '현충사는 이순신 장군을 기리는 곳이에요.',
        options: ['O', 'X'], answer: 0,
        explanation: '현충사는 이순신 장군을 기리는 사당이에요.' },
      { id: 'ashc-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '이순신 장군이 쓴 일기의 이름은?',
        options: ['그림일기', '난중일기', '안네의 일기'], answer: 1,
        explanation: '장군이 쓴 일기는 ‘난중일기’예요.' }
    ],

    sources: [
      { title: '이순신 — 한국민족문화대백과사전(28세 낙마, 1576 급제)', url: 'https://encykorea.aks.ac.kr/Article/E0044900' },
      { title: '현충사(1706 창건, 이듬해 사액) — 한국민족문화대백과사전', url: 'https://encykorea.aks.ac.kr/Article/E0063444' },
      { title: '아산 현충사 — 매일신문(혼인 후 살던 옛집)', url: 'https://www.imaeil.com/page/view/2026031813085875893' },
      { title: '불멸의 길을 걷다 충무공(외가 아산에서 성장, 21세부터 살던 고택, 은행나무, 난중일기) — 다음 카페 재수록 기사', url: 'https://m.cafe.daum.net/jeonchon42/MA8W/6169?svc=AXZ' },
      { title: '이순신 탄생지 서울 건천동 — 내 손안에 서울', url: 'https://mediahub.seoul.go.kr/archives/2009898' }
    ]
  };
})();
