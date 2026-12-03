/* 문화탐방 움직임 더하기 (motion.css 와 함께) — tour.js 는 고치지 않고 옆에서 도와줍니다.
 * ① data-cue="n" : 자막 n번째 줄(0부터)을 읽을 때 그 그림의 움직임을 시작
 *    - 읽어 주기 켬: 목소리가 그 줄을 읽기 시작할 때 (단어 경계 알림이 없는 기기는 글자 수로 어림)
 *    - 읽어 주기 끔: 그 줄 자막이 나타날 때
 *    - 시작 화면 그림·결과 화면처럼 해설이 아닌 곳은 모두 바로 보여 줌
 * ② data-tap : 그림의 그 부분을 누르면 .tapped 를 붙임 (한 번만). 장면마다 '👆 눌러 봐요' 표시 */
(() => {
  'use strict';
  let timers = [], lineStarts = [], cueArt = null;

  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const voiceOn = () => {
    if (!('speechSynthesis' in window)) return false;
    try { return localStorage.getItem('lftc:voice') !== 'off'; } catch (e) { return true; }
  };

  function cue(art, n) {
    if (!art.isConnected) return;
    art.querySelectorAll('[data-cue]').forEach(el => { if (+el.dataset.cue <= n) el.classList.add('cue-on'); });
  }

  // 새 그림이 들어오면 줄마다 시작 시각을 잡아 둠
  function prepare(art) {
    clear();
    const app = document.getElementById('app');
    const inStory = app && app.classList.contains('story') && art.closest('.stage');
    if (!inStory || app.classList.contains('paused')) {
      if (!inStory) cue(art, 99);
      return;
    }
    cueArt = art;
    const lines = [...app.querySelectorAll('.cap p')].map(p => p.textContent);
    lineStarts = []; let pos = 0;
    lines.forEach(l => { lineStarts.push(pos); pos += l.length + 1; });
    const talk = voiceOn();
    cue(art, 0);
    lines.forEach((l, k) => {
      if (!k) return;
      // tour.js: 읽기는 0.8초 뒤 시작, 한 글자 약 0.2초 / 끄면 자막이 0.6+1.2k 초에 나타남
      const t = talk ? 800 + lineStarts[k] * 200 : (600 + k * 1200);
      timers.push(setTimeout(() => cue(art, k), t));
    });
    if (art.querySelector('[data-tap]') && !art.querySelector('.tap-tip')) {
      art.insertAdjacentHTML('beforeend', '<span class="tap-tip">👆 그림을 눌러 봐요</span>');
    }
  }

  // 단어 경계 알림이 오는 기기에서는 더 정확하게: 읽는 글자 위치로 줄을 찾음
  if ('speechSynthesis' in window) {
    const real = speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak = u => {
      const art = cueArt;
      u.addEventListener('boundary', e => {
        if (!art || art !== cueArt) return;
        clear();   // 정확한 알림이 오면 어림 시각은 버림
        let k = 0;
        lineStarts.forEach((s, i) => { if (e.charIndex >= s) k = i; });
        cue(art, k);
      });
      return real(u);
    };
  }

  function watch() {
    const app = document.getElementById('app');
    if (!app) return;
    new MutationObserver(() => {
      const art = app.querySelector('.art');
      // tour.js 는 같은 .art 에 innerHTML 만 바꿔 넣음 → svg 가 바뀌면 다시 준비
      if (art && art.firstElementChild && art.firstElementChild !== art._svg) { art._svg = art.firstElementChild; prepare(art); }
    }).observe(app, { childList: true, subtree: true });

    app.addEventListener('click', e => {
      const t = e.target.closest && e.target.closest('.art [data-tap]');
      if (!t || t.classList.contains('tapped')) return;
      t.classList.add('tapped');
      const tip = t.closest('.art').querySelector('.tap-tip');
      if (tip && !t.closest('.art').querySelector('[data-tap]:not(.tapped)')) tip.remove();
    });
    // 손가락으로 밀기와 겹치지 않게: 누를 곳에서 시작한 손짓은 넘기기로 보지 않음
    app.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('[data-tap]')) e.stopPropagation(); }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})();
