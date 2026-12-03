/* 대문에 보이는 장소 목록 — 새 장소를 만들면 여기에 한 줄 추가하세요.
 * path    : 장소의 작은 대문 (places/<장소>/index.html)
 * stories : 그 장소의 이야기 id 목록 (각 이야기 data.js 의 id) → 대문 카드에 별 합계 표시
 * ready: false 면 '준비 중' 회색 카드
 * geo     : 현장 도장을 찍을 수 있는 곳 [[위도, 경도, 반지름m], …] (common/stamp.js) */
window.PLACES = [
  { id: 'seodaemun', name: '서대문형무소', sub: '서울 서대문구', icon: '🧱', color: '#8b3a2b',
    path: 'places/seodaemun/index.html', ready: true,
    stories: ['seodaemun', 'seodaemun-gate', 'seodaemun-history', 'seodaemun-cards', 'seodaemun-building', 'seodaemun-people',
      'seodaemun-daily', 'seodaemun-hansen', 'seodaemun-tree', 'seodaemun-women8', 'seodaemun-chat', 'seodaemun-remember'],
    geo: [[37.5743, 126.9561, 450], [37.5724, 126.9595, 250]] },
  { id: 'insadong', name: '인사동', sub: '서울 종로구', icon: '🏮', color: '#2f6f6a',
    path: 'places/insadong/index.html', ready: true,
    stories: ['insadong', 'insadong-type', 'insadong-typeset', 'insadong-taehwa', 'insadong-chat', 'insadong-sign', 'insadong-munbang'],
    geo: [[37.5743, 126.9849, 700]] },
  { id: 'yulgok', name: '파주 율곡 이이 유적', sub: '경기 파주시', icon: '📜', color: '#6a4c93',
    path: 'places/yulgok/index.html', ready: true,
    stories: ['yulgok', 'yulgok-jangwon', 'yulgok-gwageo', 'yulgok-hwaseok', 'yulgok-seowon', 'yulgok-chat'],
    geo: [[37.8645, 126.8689, 700], [37.8879, 126.8053, 400]] },
  { id: 'yangnyeong', name: '양녕대군 묘역·지덕사', sub: '서울 동작구', icon: '👑', color: '#8a6400',
    path: 'places/yangnyeong/index.html', ready: true, level: '고학년',
    stories: ['yangnyeong', 'yangnyeong-hyeonpan', 'yangnyeong-jideok', 'yangnyeong-debate', 'yangnyeong-mission', 'yangnyeong-chat'],
    geo: [[37.4967, 126.9426, 450]] },
  { id: 'sadang', name: '사당', sub: '서울 동작구 · 관악구', icon: '🏺', color: '#9a5a2e',
    path: 'places/sadang/index.html', ready: true,
    stories: ['sadang', 'sadang-gama', 'sadang-togi', 'sadang-gwaneum', 'sadang-namtae', 'sadang-haengcha', 'sadang-chat'],
    geo: [[37.4766, 126.9816, 700], [37.4676, 126.9765, 400], [37.4642, 126.9891, 500], [37.4578, 126.9888, 400]] },
  { id: 'asan', name: '아산', sub: '충청남도 아산 · 온양온천 · 현충사', icon: '♨️', color: '#2f5d7a',
    path: 'places/asan/index.html', ready: true,
    stories: ['asan', 'asan-oncheon', 'asan-hyeonchung', 'asan-chat', 'asan-maeng', 'asan-oeam', 'asan-dolgil'],
    geo: [[36.8113, 127.0323, 600], [36.7833, 126.9995, 400], [36.7465, 127.0421, 400], [36.7300, 127.0165, 600], [36.8574, 127.0118, 300]] },
  { id: 'hongseong', name: '홍성', sub: '충청남도 홍성 · 홍주읍성 · 인물의 고장', icon: '🏯', color: '#8a3a4a',
    path: 'places/hongseong/index.html', ready: true,
    stories: ['hongseong', 'hongseong-eupseong', 'hongseong-sammun', 'hongseong-hangeul', 'hongseong-chat', 'hongseong-jwajin', 'hongseong-manhae'],
    geo: [[36.6021, 126.6636, 600], [36.5995, 126.6811, 300], [36.6453, 126.7304, 400], [36.5976, 126.5469, 500], [36.5622, 126.5529, 400]] }
];
