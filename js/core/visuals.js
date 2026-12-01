window.GameVisuals = (function () {
  const ELEM_PALETTE = {
    kim: { primary: '#facc15', secondary: '#fef08a', glow: 'rgba(250, 204, 21, 0.55)', label: 'Kim' },
    moc: { primary: '#22c55e', secondary: '#86efac', glow: 'rgba(34, 197, 94, 0.55)', label: 'Mộc' },
    thuy: { primary: '#38bdf8', secondary: '#bae6fd', glow: 'rgba(56, 189, 248, 0.55)', label: 'Thủy' },
    hoa: { primary: '#ef4444', secondary: '#fca5a5', glow: 'rgba(239, 68, 68, 0.55)', label: 'Hỏa' },
    tho: { primary: '#d97706', secondary: '#fcd34d', glow: 'rgba(217, 119, 6, 0.55)', label: 'Thổ' }
  };

  function getPalette(elem) {
    return ELEM_PALETTE[elem] || ELEM_PALETTE.thuy;
  }

  function elemSvg(elem = 'thuy', size = 24) {
    const p = getPalette(elem);
    const paths = {
      kim: `<polygon points="12,2 21,12 12,22 3,12" fill="${p.primary}" stroke="${p.secondary}" stroke-width="1.5"/><circle cx="12" cy="12" r="3" fill="#0f172a"/>`,
      moc: `<path d="M12 21V9M12 14C7 14 5 10 6 5c5 0 7 3 6 9zm0-2c5 0 7-3 6-8-4 0-6 2-6 8z" fill="${p.primary}" stroke="${p.secondary}" stroke-width="1.3" stroke-linecap="round"/>`,
      thuy: `<path d="M12 3C7.5 9.2 5.5 12.2 5.5 15a6.5 6.5 0 0 0 13 0c0-2.8-2-5.8-6.5-12z" fill="${p.primary}" stroke="${p.secondary}" stroke-width="1.4"/>`,
      hoa: `<path d="M12 2.5c1.5 4.2 5.5 5.6 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.4 1.2-4.2 2.5-5.5-.2 2 .8 3.2 2 3.2-.6-3.2.2-6 1-8.2z" fill="${p.primary}" stroke="${p.secondary}" stroke-width="1.3"/>`,
      tho: `<rect x="4" y="5" width="16" height="14" rx="3" fill="${p.primary}" stroke="${p.secondary}" stroke-width="1.4"/><path d="M7 13h10M9 17h6" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round"/>`
    };
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${paths[elem] || paths.thuy}</svg>`;
  }

  function entityBadgeSvg(role = 'mob', elem = 'hoa', size = 44) {
    const p = getPalette(elem);
    if (role === 'player') {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="21" fill="#0f172a" stroke="${p.primary}" stroke-width="2.5"/>
          <circle cx="24" cy="17" r="7" fill="#f8fafc"/>
          <path d="M11 39c2.5-6.5 7.5-10 13-10s10.5 3.5 13 10" fill="${p.primary}"/>
        </svg>
      `;
    }
    if (role === 'boss') {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <polygon points="24,3 43,14 38,39 10,39 5,14" fill="#1e1b4b" stroke="#fbbf24" stroke-width="2.5"/>
          <path d="M14 14l5 5M34 14l-5 5" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="18" cy="24" r="2.8" fill="#ef4444"/>
          <circle cx="30" cy="24" r="2.8" fill="#ef4444"/>
          <path d="M16 32c2.5 2.5 13.5 2.5 16 0" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      `;
    }
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="6" y="8" width="36" height="32" rx="11" fill="#1e293b" stroke="${p.primary}" stroke-width="2"/>
        <circle cx="18" cy="22" r="3" fill="${p.secondary}"/>
        <circle cx="30" cy="22" r="3" fill="${p.secondary}"/>
        <path d="M18 30h12" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  }

  function flashEntity(el, cls = 'hit-flash', ms = 150) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), ms);
  }

  return {
    getPalette,
    elemSvg,
    entityBadgeSvg,
    flashEntity
  };
})();
