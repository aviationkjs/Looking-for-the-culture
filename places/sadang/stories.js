/* 사당(동작구 사당동 · 관악구 남현동)의 이야기 목록 — 작은 대문(index.html)에 카드로 보여요.
 * 순서는 걷는 길 순서: 사당역 → 가마터(사당초 뒤) → 관음사 → 남태령 고개
 * 옛 '사당리'는 지금의 사당동과 남현동을 합친 곳이라 두 동네 유적을 함께 담았어요. */
window.STORIES = [
  { id: 'sadang', name: '사당이 있던 마을', sub: '처음이라면 여기부터! · 사당역 · 이수교차로', icon: '🏯',
    color: '#9a5a2e', path: 'main/index.html', ready: true },
  { id: 'sadang-gama', name: '땅속 토기 공장', sub: '찾아볼 곳: 사당초 뒤 남현동 요지 안내판', icon: '🔥',
    color: '#8a4a2a', path: 'gama/index.html', ready: true },
  { id: 'sadang-togi', name: '깨진 토기 붙이기', sub: '조각을 맞춰 토기를 되살려요 · 집에서도 OK', icon: '🏺',
    color: '#7a5a3a', path: 'togi/index.html', ready: true, tag: '🎮 체험' },
  { id: 'sadang-gwaneum', name: '관음사와 승방뜰', sub: '찾아볼 곳: 관음사 · 승방길 표지판', icon: '🪷',
    color: '#4a6a3a', path: 'gwaneum/index.html', ready: true },
  { id: 'sadang-namtae', name: '여우고개가 남태령이 되었어요', sub: '찾아볼 곳: 남태령 옛길 표석', icon: '🦊',
    color: '#b0602a', path: 'namtae/index.html', ready: true },
  { id: 'sadang-haengcha', name: '정조의 효도 행차', sub: '찾아볼 곳: 남태령 고갯길', icon: '🐎',
    color: '#5a3e8a', path: 'haengcha/index.html', ready: true, level: '고학년' },
  { id: 'sadang-chat', name: '정조와 대화', sub: '찾아볼 곳: 남태령 옛길 표석', icon: '💬',
    color: '#9a5a2e', path: 'chat/index.html', ready: true, tag: '💬 인물 대화' }
];
