// Voltar Energy · runtime calculator + mobile menu
(function () {
  // Lucide icon paths (ISC licence)
  const I = {
    laptop: '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
    fan: '<path d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"/><path d="M12 12v.01"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    phone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    router: '<rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6.01 18H6"/><path d="M10.01 18H10"/><path d="M15 10v4"/><path d="M17.84 7.17a4 4 0 0 0-5.66 0"/><path d="M20.66 4.34a8 8 0 0 0-11.31 0"/>',
    tv: '<rect width="20" height="15" x="2" y="7" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/>',
    bank: '<rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><line x1="22" x2="22" y1="11" y2="13"/><line x1="6" x2="6" y1="11" y2="13"/><line x1="10" x2="10" y1="11" y2="13"/>',
    standfan: '<circle cx="12" cy="8" r="6"/><path d="M12 14v7"/><path d="M8 21h8"/><path d="M12 8v.01"/>'
  };
  const devices = [
    { id: 'laptop', name: 'Laptop', w: 60, ic: 'laptop' },
    { id: 'rfan', name: 'Rechargeable fan', w: 20, ic: 'fan' },
    { id: 'sfan', name: 'Standing fan', w: 60, ic: 'standfan' },
    { id: 'bulb', name: 'LED bulb', w: 9, ic: 'bulb' },
    { id: 'phone', name: 'Phone charging', w: 10, ic: 'phone' },
    { id: 'router', name: 'Wi-Fi router', w: 12, ic: 'router' },
    { id: 'tv', name: 'TV (32")', w: 50, ic: 'tv' },
    { id: 'bank', name: 'Power bank', w: 15, ic: 'bank' }
  ];
  const USABLE_WH = 320 * 0.85, MAX_W = 220;
  const box = document.querySelector('.calc__devices');
  if (box) {
    const qty = {};
    box.innerHTML = devices.map(d => `
      <div class="dev" data-id="${d.id}" role="button" tabindex="0" aria-pressed="false">
        <span class="dev__ic"><svg viewBox="0 0 24 24" aria-hidden="true">${I[d.ic]}</svg></span>
        <span class="dev__name">${d.name}</span><span class="dev__w">${d.w} W</span>
        <span class="dev__qty"><button type="button" data-act="-" aria-label="Fewer ${d.name}">−</button><output>0</output><button type="button" data-act="+" aria-label="More ${d.name}">+</button></span>
      </div>`).join('');
    const timeEl = document.getElementById('calc-time'), bar = document.getElementById('calc-bar'),
          loadEl = document.getElementById('calc-load'), warn = document.getElementById('calc-warn');
    function update() {
      let load = 0;
      devices.forEach(d => { load += (qty[d.id] || 0) * d.w; });
      box.querySelectorAll('.dev').forEach(el => {
        const n = qty[el.dataset.id] || 0;
        el.classList.toggle('on', n > 0); el.setAttribute('aria-pressed', n > 0);
        el.querySelector('output').textContent = n;
      });
      loadEl.textContent = load;
      warn.hidden = load <= MAX_W;
      if (!load) { timeEl.textContent = 'Pick a device'; bar.style.width = '0'; return; }
      const hrs = USABLE_WH / load, h = Math.floor(hrs), m = Math.round((hrs - h) * 60);
      timeEl.textContent = load > MAX_W ? 'Too much load' : (h >= 24 ? '24 h +' : `${h} h${m ? ' ' + m + ' m' : ''}`);
      bar.style.width = load > MAX_W ? '100%' : Math.min(100, hrs / 12 * 100) + '%';
      bar.style.background = load > MAX_W ? '#FF8A8F' : '';
    }
    function change(id, delta) { qty[id] = Math.max(0, Math.min(9, (qty[id] || 0) + delta)); update(); }
    box.addEventListener('click', e => {
      const card = e.target.closest('.dev'); if (!card) return;
      const act = e.target.closest('button');
      if (act) change(card.dataset.id, act.dataset.act === '+' ? 1 : -1);
      else change(card.dataset.id, (qty[card.dataset.id] || 0) ? -qty[card.dataset.id] : 1);
    });
    box.addEventListener('keydown', e => {
      const card = e.target.closest('.dev');
      if (card && e.target === card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); card.click(); }
    });
    // sensible default: a typical study setup
    qty.laptop = 1; qty.bulb = 1; qty.phone = 1; update();
  }
  // mobile menu
  const btn = document.querySelector('.nav__menu'), menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', () => { const open = menu.hidden; menu.hidden = !open; btn.setAttribute('aria-expanded', open); });
    menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  }
})();
