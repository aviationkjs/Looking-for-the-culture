/* 홍성 · 천년 고을 홍주, 홍성 (홍성역, 홍주라는 이름, 1914년 홍성, 인물의 고장) — 장면 글, 그림, 퀴즈
 * 움직임: a-walk, a-draw, a-count, data-cue (common/motion.css) */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#8a3a4a';

  // 성문(누각) — 조양문 모양
  const gate = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-60" y="-50" width="120" height="50" fill="#b9ad98" stroke="#7a6a56" stroke-width="2"/>
    <path d="M-16 0 V-26 Q0 -44 16 -26 V0Z" fill="#4a3a2a"/>
    <rect x="-44" y="-84" width="88" height="30" fill="#a4473a"/>${[-34, -14, 6, 26].map(v => `<rect x="${v}" y="-80" width="10" height="22" fill="#4a7a5a"/>`).join('')}
    <path d="M-62 -82 Q0 -102 62 -82 L52 -96 Q0 -116 -52 -96Z" fill="#3f4a4a"/></g>`;
  const badge = (x, y, w, t, col, d) => `<g class="a-pop" style="--d:${d}s"><rect x="${x - w / 2}" y="${y - 24}" width="${w}" height="40" rx="10" fill="${col}"/>
    <text x="${x}" y="${y + 3}" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${t}</text></g>`;

  // 1. 홍성역 — 성문을 닮은 역
  const S1 = svg('', `<rect width="400" height="240" fill="#f4eeee"/><rect y="200" width="400" height="40" fill="#cfc6bd"/>
    <g class="a-drop" style="--d:.3s">${gate(200, 202, 1.3)}</g>
    <g data-cue="1"><g class="a-walk" style="--fx:-120px;--dur:2.4s">${person(70, 204, '#6b4a3a', true)}${girl(96, 204, '#7a4a5a', true)}</g></g>
    <g data-cue="2">${text(330, 60, '홍성역', 26, C, 'a-pop', .2)}</g>`);

  // 2. 천 년 넘은 이름 ‘홍주’
  const S2 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/>
    <g class="a-pop" style="--d:.3s"><rect x="110" y="50" width="180" height="110" rx="8" fill="#f6ecd2" stroke="#8a6a4a" stroke-width="4"/>
      <text x="200" y="125" text-anchor="middle" font-size="54" font-weight="900" fill="${C}">洪州</text></g>
    <g data-cue="1">${text(200, 200, '홍 주', 30, '#5a3a20', 'a-pop', .2)}</g>
    <g data-cue="2">${badge(330, 40, 110, '1012년~', '#5a3a20', .2)}</g>`);

  // 3. 1914년, 두 고을이 합쳐 ‘홍성’
  const S3 = svg('', `<rect width="400" height="240" fill="#f4eeee"/>
    <g class="a-walk" style="--fx:-70px;--dur:1.6s;--d:.4s"><circle cx="140" cy="120" r="60" fill="#e8c9c9" stroke="${C}" stroke-width="3"/>
      <text x="140" y="130" text-anchor="middle" font-size="26" font-weight="900" fill="${C}"><tspan fill="#c0392b">홍</tspan>주</text></g>
    <g class="a-walk" style="--fx:70px;--dur:1.6s;--d:.4s"><circle cx="260" cy="120" r="60" fill="#d8d0e8" stroke="#5a4a7a" stroke-width="3"/>
      <text x="260" y="130" text-anchor="middle" font-size="26" font-weight="900" fill="#5a4a7a">결<tspan fill="#c0392b">성</tspan></text></g>
    <g data-cue="1">${badge(200, 216, 150, '홍 + 성 = 홍성', C, .2)}</g>
    <g data-cue="2">${text(200, 40, '1914년', 24, '#5a3a20', 'a-pop', .2)}</g>`);

  // 4. 인물의 고장 — 세 사람
  const who = (x, n, y, col, d) => `<g class="a-rise" style="--d:${d}s">${person(x, 170, col)}
    <text x="${x}" y="196" text-anchor="middle" font-size="16" font-weight="800" fill="#333">${n}</text>
    <text x="${x}" y="216" text-anchor="middle" font-size="14" font-weight="700" fill="#777">${y}</text></g>`;
  const S4 = svg('', `<rect width="400" height="240" fill="#f6f1e8"/>
    <g data-cue="0">${who(80, '성삼문', '1418년', '#3a5a8a', .2)}</g>
    <g data-cue="1">${who(200, '한용운', '1879년', '#5a4a7a', .2)}</g>
    <g data-cue="2">${who(320, '김좌진', '1889년', C, .2)}</g>
    ${text(200, 50, '홍성에서 태어났어요', 22, C, 'a-pop', .4)}`);

  // 5. 차례로 만나요 — 지도
  const pin = (x, y, ic, label, d) => `<g class="a-pop" style="--d:${d}s"><circle cx="${x}" cy="${y}" r="20" fill="#fff" stroke="${C}" stroke-width="4"/>
    <text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20">${ic}</text>
    <text x="${x}" y="${y + 40}" text-anchor="middle" font-size="14" font-weight="800" fill="#3a2a2a">${label}</text></g>`;
  const S5 = svg('', `<rect width="400" height="240" fill="#eef2f0"/>
    <path class="a-draw" style="--d:.2s;--dur:3s" pathLength="1" d="M250 120 Q300 60 340 50 M250 120 Q150 110 90 70 M90 70 Q60 140 90 180" stroke="#c9b6b6" stroke-width="6" fill="none"/>
    ${pin(250, 120, '🏯', '홍주읍성', .3)}${pin(340, 50, '📜', '성삼문', 1)}${pin(90, 70, '🔥', '김좌진', 1.8)}${pin(90, 180, '🪷', '한용운', 2.6)}
    <g data-cue="2">${person(300, 214, '#6b4a3a', true)}${girl(326, 214, '#7a4a5a', true)}</g>`);

  window.TOUR_DATA = {
    id: 'hongseong',
    name: '천년 고을 홍주, 홍성',
    theme: { main: C },
    intro: '충청남도 홍성은 천 년 넘게 ‘홍주’라고 불린 큰 고을이에요. 성삼문, 한용운, 김좌진이 태어난 곳이기도 해요. 홍성역에서 출발해요!',
    cover: S1,

    scenes: [
      { id: 1, title: '홍성역에 왔어요', sec: 20, art: S1,
        lines: ['홍성역은 한옥처럼 생겼어요.', '옛 성문 ‘조양문’을 본떠 지었대요.', '여기서 홍성 탐방을 시작해요!'] },
      { id: 2, title: '천 년 넘은 이름', sec: 22, art: S2,
        lines: ['홍성의 옛 이름은 ‘홍주’예요.', '고려 때인 1012년 무렵부터', '천 년 넘게 불린 이름이에요.'] },
      { id: 3, title: '홍성이 된 날', sec: 24, art: S3,
        lines: ['1914년, 홍주와 결성 고을이', '하나로 합쳐졌어요.', '그래서 이름이 ‘홍성’이 되었대요.'] },
      { id: 4, title: '인물의 고장', sec: 24, art: S4,
        lines: ['한글을 도운 성삼문,', '시인이자 스님인 한용운,', '독립군 장군 김좌진이 태어났어요.'] },
      { id: 5, title: '차례로 만나요', sec: 20, art: S5,
        lines: ['홍주읍성은 걸어서,', '세 사람의 고향은 차로 가요.', '하나씩 만나러 가 볼까요?'] }
    ],

    questions: [
      { id: 'hs-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '홍성역은 무엇을 본떠 지었을까요?',
        options: ['옛 성문 조양문', '비행기', '피라미드'], answer: 0,
        explanation: '홍성역은 홍주읍성의 성문 조양문을 본떠 한옥처럼 지었어요.' },
      { id: 'hs-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '홍성의 옛 이름은?',
        options: ['한양', '홍주', '경주'], answer: 1,
        explanation: '홍성의 옛 이름은 ‘홍주’예요.' },
      { id: 'hs-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '‘홍주’라는 이름은 천 년 넘게 쓰였어요.',
        options: ['O', 'X'], answer: 0,
        explanation: '고려 때부터 천 년 넘게 불린 이름이에요.' },
      { id: 'hs-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '1914년 홍주와 합쳐진 고을은?',
        options: ['서울', '부산', '결성'], answer: 2,
        explanation: '홍주와 결성이 합쳐져 ‘홍성’이 되었어요.' },
      { id: 'hs-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '홍성에서 태어난 사람이 아닌 사람은?',
        options: ['성삼문', '김좌진', '이순신'], answer: 2,
        explanation: '이순신은 서울에서 태어났어요. 성삼문과 김좌진은 홍성에서 태어났어요.' },
      { id: 'hs-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '한글(훈민정음) 만들기를 도운 홍성 사람은?',
        options: ['성삼문', '한석봉', '홍길동'], answer: 0,
        explanation: '성삼문은 세종을 도와 훈민정음 만들기에 힘썼어요.' }
    ],

    sources: [
      { title: '홍주(1012년 이후 지명, 1914년 홍성군에 병합) — 한국민족문화대백과사전', url: 'https://encykorea.aks.ac.kr/Article/E0064403' },
      { title: '결성(1914년 홍성군에 병합) — 한국민족문화대백과사전', url: 'https://encykorea.aks.ac.kr/Article/E0002189' },
      { title: '홍성의 자존심을 느끼다(조양문을 본뜬 홍성역, 홍주군·결성군 통합) — 브런치', url: 'https://brunch.co.kr/@juyong97/66' },
      { title: '만해를 만날까, 백야를 만날까…천년의 역사 품은 홍성 — 아주경제', url: 'https://www.ajunews.com/view/20230710145307753' }
    ]
  };
})();
