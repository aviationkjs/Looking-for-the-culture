/* 📍 현장 도장첩 — 실제로 그 장소에 가야 찍히는 도장 (README 「13-1. 현장 도장첩」)
 *  places.js 의 장소마다 geo: [[위도, 경도, 반지름m], …] 를 적어 둡니다 (여러 곳이면 여러 개).
 *  대문      : Stamp.book(window.PLACES)   → #stamps 상자에 장소별 도장 모음
 *  작은 대문  : Stamp.place('장소id')        → #stamp 상자에 [도장 찍기] (위치 확인)
 *  위치가 안 잡히면(실내, 권한 거절, 파일로 열기) 보호자가 버튼을 2초 꾹 눌러 찍을 수 있어요.
 *  저장: localStorage 'lftc:stamp:<장소id>' = {"d":"2026-12-03","how":"gps"|"ok"} — 서버로 보내지 않음 */
window.Stamp = (() => {
  'use strict';
  const KEY = 'lftc:stamp:';
  const get = id => { try { return JSON.parse(localStorage.getItem(KEY + id) || 'null'); } catch (e) { return null; } };
  const put = (id, how) => {
    const t = new Date(), d = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    try { localStorage.setItem(KEY + id, JSON.stringify({ d, how })); } catch (e) { /* 저장 못 해도 계속 */ }
    return { d, how };
  };
  const CSS = `
  .stp{display:flex;align-items:center;gap:var(--sp-2);padding:var(--sp-2) var(--sp-3);margin-bottom:var(--sp-3)}
  .stp .tx{flex:1;min-width:0}.stp .tx b{display:block;font-size:var(--fs-1)}
  .stp small{display:block;font-size:13px;color:var(--text-2);line-height:1.4}
  .stp .btn{flex:none}
  .seal{flex:none;width:64px;height:64px}
  .seal.new{animation:stamp .7s cubic-bezier(.3,1.5,.6,1) both}
  @keyframes stamp{from{transform:scale(2.4) rotate(-25deg);opacity:0}to{transform:rotate(-8deg);opacity:1}}
  .stp-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
  .stp-row .seal{width:44px;height:44px}
  .stp-hold{position:relative;overflow:hidden}
  .stp-hold i{position:absolute;left:0;top:0;bottom:0;width:0;background:rgba(0,0,0,.12)}
  .stp-hold.on i{width:100%;transition:width 2s linear}`;
  function css() {
    if (document.getElementById('stp-css')) return;
    const s = document.createElement('style'); s.id = 'stp-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  // 도장 그림: 찍힌 곳은 붉은 인주, 아직이면 점선 동그라미
  function seal(p, st, cls) {
    const name = p.name.length > 5 ? p.name.slice(0, 5) : p.name;
    if (!st) return `<svg class="seal" viewBox="0 0 64 64" aria-label="${p.name} 도장 아직"><circle cx="32" cy="32" r="28" fill="none" stroke="var(--border)" stroke-width="3" stroke-dasharray="6 5"/>
      <text x="32" y="39" text-anchor="middle" font-size="20" opacity=".35">${p.icon}</text></svg>`;
    return `<svg class="seal ${cls || ''}" viewBox="0 0 64 64" aria-label="${p.name} 도장 ${st.d}" style="transform:rotate(-8deg)">
      <circle cx="32" cy="32" r="28" fill="rgba(192,57,43,.08)" stroke="#c0392b" stroke-width="3.5"/>
      <circle cx="32" cy="32" r="23" fill="none" stroke="#c0392b" stroke-width="1.2"/>
      <text x="32" y="28" text-anchor="middle" font-size="16">${p.icon}</text>
      <text x="32" y="43" text-anchor="middle" font-size="${name.length > 3 ? 8.5 : 11}" font-weight="900" fill="#c0392b">${name}</text>
      <text x="32" y="52" text-anchor="middle" font-size="6.5" font-weight="700" fill="#c0392b">${st.d.slice(2).replace(/-/g, '.')}</text></svg>`;
  }

  // 두 점 사이 거리(m)
  function dist(a, b, c, d) {
    const R = 6371000, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
    const h = Math.sin(x / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  const km = m => m < 1000 ? Math.round(m / 10) * 10 + 'm' : (m / 1000).toFixed(1) + 'km';

  /* ---------- 대문: 도장첩 ---------- */
  function book(list) {
    css();
    const box = document.getElementById('stamps');
    if (!box) return;
    const ready = list.filter(p => p.ready && p.geo);
    const n = ready.filter(p => get(p.id)).length;
    box.className = 'card stp';
    box.innerHTML = `<div class="tx"><b>📍 현장 도장첩 ${n} / ${ready.length}</b>
      <small>그 장소에 직접 가서 작은 대문의 [도장 찍기]를 눌러요.</small>
      <div class="stp-row">${ready.map(p => `<a href="${p.path}">${seal(p, get(p.id))}</a>`).join('')}</div></div>`;
  }

  /* ---------- 작은 대문: 도장 찍기 ---------- */
  function place(id) {
    css();
    const box = document.getElementById('stamp');
    const p = (window.PLACES || []).find(x => x.id === id);
    if (!box || !p || !p.geo) return;
    box.className = 'card stp';
    const done = (st, fresh) => {
      box.innerHTML = `${seal(p, st, fresh ? 'new' : '')}<div class="tx"><b>${fresh ? '쾅! 도장을 찍었어요' : '다녀왔어요!'}</b>
        <small>${st.d.replace(/-/g, '. ')} · ${st.how === 'gps' ? '위치로 확인했어요' : '보호자가 확인했어요'}</small></div>`;
    };
    const st = get(id);
    if (st) { done(st); return; }

    const ask = msg => {
      box.innerHTML = `${seal(p, null)}<div class="tx"><b>📍 현장 도장</b><small>${msg}</small></div>
        <button class="btn small go">도장 찍기</button>`;
      box.querySelector('.go').onclick = check;
    };
    const hold = msg => {
      box.innerHTML = `${seal(p, null)}<div class="tx"><b>📍 현장 도장</b><small>${msg}</small></div>
        <button class="btn small stp-hold"><i></i><span>보호자 2초 꾹</span></button>`;
      const b = box.querySelector('.stp-hold');
      let t = null;
      const stop = () => { clearTimeout(t); b.classList.remove('on'); };
      b.addEventListener('pointerdown', e => {
        e.preventDefault(); b.classList.add('on');
        t = setTimeout(() => done(put(id, 'ok'), true), 2000);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, stop));
      b.oncontextmenu = e => e.preventDefault();
    };
    function check() {
      if (!('geolocation' in navigator)) { hold('이 기기는 위치를 못 찾아요. 현장이라면 보호자가 확인해 주세요.'); return; }
      box.querySelector('small').textContent = '위치를 찾는 중이에요…';
      navigator.geolocation.getCurrentPosition(pos => {
        const { latitude: a, longitude: b, accuracy } = pos.coords;
        const near = Math.min(...p.geo.map(([c, d, r]) => dist(a, b, c, d) - r - Math.min(accuracy || 0, 300)));
        if (near <= 0) done(put(id, 'gps'), true);
        else ask(`아직 ${p.name}에서 약 ${km(near)} 떨어져 있어요. 도착하면 다시 눌러요!`);
      }, () => hold('위치를 찾지 못했어요(실내·권한 꺼짐). 현장이라면 보호자가 확인해 주세요.'),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
    }
    ask(`${p.name}에 도착하면 눌러요. 위치로 확인해요.`);
  }

  return { book, place, get };
})();
