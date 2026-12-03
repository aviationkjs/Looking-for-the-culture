/* 아산의 이야기 목록 — 작은 대문(index.html)에 카드로 보여요.
 * 순서는 다니기 좋은 순서: 온양온천 → 현충사 → 맹씨행단 → 외암마을 (차로 이동) */
window.STORIES = [
  { id: 'asan', name: '온천과 장군의 고장 아산', sub: '처음이라면 여기부터! · 온양온천역', icon: '♨️',
    color: '#2f5d7a', path: 'main/index.html', ready: true },
  { id: 'asan-oncheon', name: '임금님의 온천, 온궁', sub: '찾아볼 곳: 온양관광호텔 안 영괴대·신정비', icon: '👑',
    color: '#8a4a6a', path: 'oncheon/index.html', ready: true, level: '고학년' },
  { id: 'asan-hyeonchung', name: '이순신이 자란 곳, 현충사', sub: '찾아볼 곳: 옛집 · 활터 · 은행나무', icon: '🏹',
    color: '#2f5d7a', path: 'hyeonchung/index.html', ready: true },
  { id: 'asan-chat', name: '이순신과 대화', sub: '찾아볼 곳: 현충사 활터', icon: '💬',
    color: '#2f5d7a', path: 'chat/index.html', ready: true, tag: '💬 인물 대화' },
  { id: 'asan-maeng', name: '맹사성 집과 은행나무', sub: '찾아볼 곳: 맹씨행단 은행나무 두 그루', icon: '🌳',
    color: '#5a7a2a', path: 'maeng/index.html', ready: true },
  { id: 'asan-oeam', name: '돌담길 외암마을', sub: '찾아볼 곳: 마을 돌담 · 물길 · 초가', icon: '🪨',
    color: '#7a6a4a', path: 'oeam/index.html', ready: true },
  { id: 'asan-dolgil', name: '돌담길 탐험', sub: '돌담 골목에서 길을 찾아요 · 집에서도 OK', icon: '🧭',
    color: '#6a5a3a', path: 'dolgil/index.html', ready: true, tag: '🎮 체험' }
];
