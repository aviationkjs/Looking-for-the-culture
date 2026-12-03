/* 홍성 · 홍주읍성과 조양문 — 들판 위의 성, 냇물과 땅 모양으로 지킴, 조양문, 의병의 성, 다시 쌓는 성벽
 * 움직임: a-draw 물길·성벽 그리기, a-pan, data-tap(돌 쌓기), data-cue */
(() => {
  const { person, girl, text, svg } = window.ART;
  const C = '#6a4a3a';

  const gate = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-60" y="-50" width="120" height="50" fill="#b9ad98" stroke="#7a6a56" stroke-width="2"/>
    <path d="M-16 0 V-26 Q0 -44 16 -26 V0Z" fill="#4a3a2a"/>
    <rect x="-44" y="-84" width="88" height="30" fill="#a4473a"/>${[-34, -14, 6, 26].map(v => `<rect x="${v}" y="-80" width="10" height="22" fill="#4a7a5a"/>`).join('')}
    <path d="M-62 -82 Q0 -102 62 -82 L52 -96 Q0 -116 -52 -96Z" fill="#3f4a4a"/></g>`;
  // 돌 성벽 한 줄
  const stones = (x, y, n, cls = '', d = 0) => [...Array(n)].map((_, i) =>
    `<rect class="${cls}" style="--d:${d + i * .08}s" x="${x + i * 30}" y="${y}" width="28" height="18" rx="4" fill="${['#b9ad98', '#a89c86', '#c4b8a2'][i % 3]}" stroke="#7a6a56"/>`).join('');

  // 1. 넓은 들판 위의 성
  const S1 = svg('', `<rect width="400" height="240" fill="#e8f1f6"/>
    <path d="M0 90 L60 60 L120 80 L180 50 L240 75 L320 55 L400 80 V240 H0Z" fill="#9fbf86" opacity=".5"/>
    <rect y="130" width="400" height="110" fill="#c9d9a8"/>
    <path class="a-draw" style="--d:.3s;--dur:2s" pathLength="1" d="M120 190 Q120 140 200 140 Q280 140 280 190 Q280 220 200 220 Q120 220 120 190Z" stroke="#8a7a66" stroke-width="10" fill="none"/>
    <g data-cue="1">${text(200, 188, '평지성', 22, C, 'a-pop', .2)}</g>
    <g data-cue="2">${text(330, 60, '들판에 쌓은 성', 18, '#2f4a20', 'a-pop', .2)}</g>`);

  // 2. 냇물이 성을 감싸요
  const S2 = svg('', `<rect width="400" height="240" fill="#eef3ea"/>
    <path d="M120 180 Q120 120 200 120 Q280 120 280 180 Q280 210 200 210 Q120 210 120 180Z" fill="#d9c7a8" stroke="#8a7a66" stroke-width="8"/>
    <g data-cue="1"><path class="a-draw" style="--dur:1.6s" pathLength="1" d="M40 20 Q70 120 100 180 Q130 236 200 236" stroke="#7fb3d5" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path class="a-draw" style="--d:.4s;--dur:1.6s" pathLength="1" d="M370 20 Q330 120 300 180 Q270 236 200 236" stroke="#7fb3d5" stroke-width="12" fill="none" stroke-linecap="round"/></g>
    <g data-cue="2">${text(200, 172, '물이 지켜 줘요', 18, C, 'a-pop', .2)}</g>`);

  // 3. 성문 조양문
  const S3 = svg('', `<rect width="400" height="240" fill="#fbf3e6"/><rect y="200" width="400" height="40" fill="#cfc6bd"/>
    <g class="a-drop" style="--d:.2s">${gate(200, 202, 1.5)}</g>
    <g data-cue="1"><circle class="a-rise" style="--d:.2s" cx="70" cy="70" r="24" fill="#f6c453"/></g>
    <g data-cue="1">${text(345, 50, '朝陽門', 24, C, 'a-pop', .4)}</g>
    <g data-cue="2">${text(345, 80, '아침 햇살 문', 15, '#5a3a20', 'a-pop', .2)}</g>`);

  // 4. 나라를 지키려던 의병의 성
  const S4 = svg('', `<rect width="400" height="240" fill="#f4eeee"/><rect y="196" width="400" height="44" fill="#cfc6bd"/>
    ${stones(20, 160, 12)}${stones(35, 142, 11)}
    <g data-cue="1"><g class="a-walk" style="--fx:-160px;--dur:2.6s">${person(170, 140, '#5a4a3a')}${person(210, 140, '#6a5a4a')}${person(250, 140, '#4a3a2a')}</g>
      <g class="a-pop" style="--d:2.4s"><rect x="268" y="80" width="3" height="60" fill="#5a3a20"/><path d="M271 80 h30 l-6 9 l6 9 h-30Z" fill="#fff" stroke="#c0392b" stroke-width="2"/></g></g>
    <g data-cue="2">${text(200, 50, '의병의 성', 26, C, 'a-pop', .2)}</g>`);

  // 5. 다시 쌓는 성벽 — 돌을 눌러 쌓아 봐요
  const S5 = svg('', `<rect width="400" height="240" fill="#eef1f6"/><rect y="200" width="400" height="40" fill="#cfc6bd"/>
    ${stones(50, 182, 10)}${stones(65, 164, 9)}
    <g data-tap><circle class="tap-ring" cx="200" cy="130" r="56" fill="none" stroke="#f2b705" stroke-width="5"/>
      <rect x="140" y="100" width="120" height="60" fill="transparent"/>
      ${stones(80, 146, 8, 't-on', 0)}${stones(95, 128, 7, 't-on', .6)}</g>
    <g data-cue="1"><g class="a-pop" style="--d:.2s"><rect x="250" y="30" width="130" height="44" rx="10" fill="${C}"/>
      <text x="315" y="58" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">둘레 1772m</text></g></g>
    <g data-cue="2">${person(40, 228, '#6b4a3a', true)}${girl(366, 228, '#7a4a5a', true)}</g>`);

  window.TOUR_DATA = {
    id: 'hongseong-eupseong',
    name: '홍주읍성과 조양문',
    theme: { main: C },
    intro: '홍성역에서 걸어가면 옛 홍주 고을을 지키던 성, 홍주읍성이 나와요. 성문 조양문을 찾아봐요!',
    cover: S3,

    scenes: [
      { id: 1, title: '들판 위의 성', sec: 22, art: S1,
        lines: ['홍주읍성은 고을을 지키던 성이에요.', '산이 아니라 평평한 들판에 쌓았어요.', '이런 성을 ‘평지성’이라고 해요.'] },
      { id: 2, title: '물이 지켜 줘요', sec: 22, art: S2,
        lines: ['들판에 있어도 걱정 없어요.', '주변 냇물과 땅 모양을 잘 이용해', '적이 쉽게 오지 못하게 했어요.'] },
      { id: 3, title: '성문 조양문', sec: 22, art: S3,
        lines: ['이 멋진 성문은 ‘조양문’이에요.', '‘아침 햇살’이라는 뜻이 담겨 있어요.', '홍성역도 이 문을 본떠 지었지요.'] },
      { id: 4, title: '의병의 성', sec: 22, art: S4,
        lines: ['나라가 어려울 때', '나라를 지키려던 의병들이', '이 성에서 힘을 모았어요.'] },
      { id: 5, title: '다시 쌓는 성벽', sec: 24, art: S5,
        lines: ['무너졌던 성벽을 다시 쌓고 있어요.', '성 둘레는 약 1772미터예요.', '성벽을 눌러 돌을 쌓아 봐요!'] }
    ],

    questions: [
      { id: 'hseu-q1', ageGroup: 'CHILD', difficulty: 'EASY', scene: 1,
        text: '홍주읍성은 어디에 쌓은 성일까요?',
        options: ['높은 산꼭대기', '평평한 들판', '바닷속'], answer: 1,
        explanation: '홍주읍성은 평평한 들판에 쌓은 평지성이에요.' },
      { id: 'hseu-q2', ageGroup: 'CHILD', difficulty: 'EASY', scene: 2,
        text: '들판의 성을 지키는 데 도움을 준 것은?',
        options: ['냇물과 땅 모양', '로봇', '풍선'], answer: 0,
        explanation: '주변 냇물과 땅 모양을 잘 이용했어요.' },
      { id: 'hseu-q3', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '홍주읍성의 성문 이름은?',
        options: ['남대문', '독립문', '조양문'], answer: 2,
        explanation: '홍주읍성의 성문은 ‘조양문’이에요.' },
      { id: 'hseu-q4', ageGroup: 'CHILD', difficulty: 'EASY', scene: 3,
        text: '‘조양문’에는 ‘아침 햇살’이라는 뜻이 담겨 있어요.',
        options: ['O', 'X'], answer: 0,
        explanation: '조양(朝陽)은 아침 햇살이라는 뜻이에요.' },
      { id: 'hseu-q5', ageGroup: 'CHILD', difficulty: 'EASY', scene: 4,
        text: '나라를 지키려고 이 성에서 힘을 모은 사람들은?',
        options: ['의병', '해적', '우주인'], answer: 0,
        explanation: '나라를 지키려던 의병들이 힘을 모았어요.' },
      { id: 'hseu-q6', ageGroup: 'CHILD', difficulty: 'EASY', scene: 5,
        text: '홍주읍성 성벽은 지금 하나도 남아 있지 않아요.',
        options: ['O', 'X'], answer: 1,
        explanation: '성벽이 남아 있고, 무너진 곳은 다시 쌓고 있어요.' }
    ],

    sources: [
      { title: '삼각주 내부에 쌓은 평지성, 홍주읍성(조양문) — 서울신문', url: 'https://seoul.co.kr/news/plan/seodc/2017/12/02/20171202016002' },
      { title: '백제 부흥의 깃발, 항일의 성벽 위에(둘레 1772m 성곽 재건) — 서울신문', url: 'https://m.seoul.co.kr/news/2026/07/23/20260723025001' },
      { title: '항일의병의 혼 서린 홍주읍성 — 오마이뉴스', url: 'https://v.daum.net/v/20230112102400929' }
    ]
  };
})();
