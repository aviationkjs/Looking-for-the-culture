/* 홍성의 이야기 목록 — 작은 대문(index.html)에 카드로 보여요.
 * 순서: 홍성역·홍주읍성(걸어서) → 성삼문 유허지(홍북) → 김좌진 생가(갈산) → 한용운 생가(결성) (차로 이동) */
window.STORIES = [
  { id: 'hongseong', name: '천년 고을 홍주, 홍성', sub: '처음이라면 여기부터! · 홍성역', icon: '🏯',
    color: '#8a3a4a', path: 'main/index.html', ready: true },
  { id: 'hongseong-eupseong', name: '홍주읍성과 조양문', sub: '찾아볼 곳: 조양문 · 성벽 돌', icon: '🧱',
    color: '#6a4a3a', path: 'eupseong/index.html', ready: true },
  { id: 'hongseong-sammun', name: '한글을 도운 성삼문', sub: '찾아볼 곳: 홍북 노은리 성삼문 유허비', icon: '📜',
    color: '#3a5a8a', path: 'sammun/index.html', ready: true },
  { id: 'hongseong-hangeul', name: '훈민정음 글자 만들기', sub: '자음과 모음을 모아 글자를 지어요 · 집에서도 OK', icon: '🔤',
    color: '#3a5a8a', path: 'hangeul/index.html', ready: true, tag: '🎮 체험' },
  { id: 'hongseong-chat', name: '성삼문과 대화', sub: '찾아볼 곳: 성삼문 유허지', icon: '💬',
    color: '#3a5a8a', path: 'chat/index.html', ready: true, tag: '💬 인물 대화' },
  { id: 'hongseong-jwajin', name: '노비 문서를 태운 김좌진', sub: '찾아볼 곳: 갈산 김좌진 장군 생가', icon: '🔥',
    color: '#8a3a4a', path: 'jwajin/index.html', ready: true },
  { id: 'hongseong-manhae', name: '시인이자 스님, 한용운', sub: '찾아볼 곳: 결성 만해 생가 초가', icon: '🪷',
    color: '#5a4a7a', path: 'manhae/index.html', ready: true, level: '고학년' }
];
