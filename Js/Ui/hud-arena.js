window.spawnDmgText = function (x, y, text, color) {
  const fx = document.getElementById('fxLayer');
  const el = document.createElement('div');
  el.className = 'dmg-pop';
  el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.color = color || '#fff';
  el.textContent = text;
  fx.appendChild(el);
  setTimeout(() => { if (el.parentNode) el.remove(); }, 700);
};


window.spawnProjectile = function (fromX, fromY, toX, toY, color) {
  const fx = document.getElementById('fxLayer');
  const el = document.createElement('div');
  el.className = 'proj';
  el.style.left = fromX + 'px'; el.style.top = fromY + 'px';
  el.style.background = color; el.style.color = color;
  fx.appendChild(el);
  let cx = fromX, cy = fromY;
  function step() {
    cx += (toX - cx) * 0.36; cy += (toY - cy) * 0.36;
    el.style.left = cx + 'px'; el.style.top = cy + 'px';
    if (Math.hypot(toX - cx, toY - cy) > 6) requestAnimationFrame(step);
    else if (el.parentNode) el.remove();
  }
  requestAnimationFrame(step);
};


window.renderArenaStatic = function () {
  const s = window.gameState;
  document.getElementById('cornerAvatarBtn').innerHTML = `<img src="${window.getPic('player')}" alt="Cài đặt" />`;
  document.getElementById('playerAvatarBox').innerHTML = `<img src="${window.getPic('player')}" alt="Nhân vật" />`;
  document.getElementById('arena').classList.toggle('boss-bg', s.isBoss && s.mode === 'stage');
  document.getElementById('arena').classList.toggle('dungeon-bg', s.mode !== 'stage');


  const pet = window.ITEMS_DATA.pets.find(p => p.id === s.equippedPet);
  const petEl = document.getElementById('petEntity');
  if (pet && s.pets[pet.id]?.owned) {
    petEl.style.display = 'flex';
    document.getElementById('petAvatarBox').textContent = pet.icon;
    document.getElementById('petNameLabel').textContent = pet.name;
  } else petEl.style.display = 'none';


  const layer = document.getElementById('enemiesLayer');
  layer.innerHTML = s.enemies.map(e => `
    <div class="fighter enemy ${e.isBoss ? 'boss' : ''}" id="ent_${e.id}" style="left:${e.x}px; bottom:${e.bottomOffset || 58}px;">
      <div class="hp-wrap"><div class="hp-fill" id="hp_${e.id}"></div></div>
      <div class="pic-box"><img src="${window.getPic(e.isBoss ? 'boss' : 'mob')}" alt="${e.name}" /></div>
      <span style="font-size:9px; font-weight:700;">${e.name}</span>
    </div>
  `).join('');
};


window.renderHud = function (stats) {
  const s = window.gameState;
  document.getElementById('resBar').innerHTML = `
    <div class="res-box c-gold">🪙 ${s.gold}</div>
    <div class="res-box c-exp">⭐ Lv.${s.level}</div>
    <div class="res-box c-ss">💎C ${s.skillStone}</div>
    <div class="res-box c-st">🔮P ${s.talentStone}</div>
    <div class="res-box c-ore">⛏️ ${s.ore}</div>
  `;
  document.getElementById('stageText').textContent = s.mode !== 'stage'
    ? `${s.dungeonLabel} • Ải ${s.stage}`
    : (s.isBoss ? `Ải ${s.stage} • BOSS` : `Ải ${s.stage} • Đợt ${s.wave}/10`);


  const timerEl = document.getElementById('bossTimer');
  const bossBtn = document.getElementById('bossActionBtn');
  if (s.isBoss || s.mode !== 'stage') {
    timerEl.style.display = 'inline-block';
    timerEl.textContent = `⏱ ${Math.max(0, s.bossTimeLeft).toFixed(1)}s`;
    bossBtn.style.display = s.mode !== 'stage' ? 'inline-block' : 'none';
    bossBtn.textContent = '↩ Về ải';
  } else {
    timerEl.style.display = 'none';
    bossBtn.style.display = 'inline-block';
    bossBtn.textContent = `⚔️ Boss (Ải ${Math.max(10, Math.ceil(s.stage / 10) * 10)})`;
  }


  const syns = window.getActiveSynergies().map(x => `<span class="syn-tag">✨ ${x.name}</span>`);
  const buffs = window.ITEMS_DATA.buffs.filter(b => (s.activeBuffs[b.id] || 0) > 0)
    .map(b => `<span class="buff-pill">${b.name} ${Math.ceil(s.activeBuffs[b.id])}s</span>`);
  document.getElementById('synergyBanner').innerHTML = syns.concat(buffs).join('');


  document.getElementById('playerHpBar').style.width = Math.max(0, Math.min(100, (s.playerHp / stats.hp) * 100)) + '%';
  document.getElementById('playerHpLabel').textContent = `${Math.ceil(s.playerHp)}/${stats.hp}` + (s.playerShield > 0 ? ` (+${Math.round(s.playerShield)})` : '');
  s.enemies.forEach(e => {
    const bar = document.getElementById('hp_' + e.id);
    if (bar) bar.style.width = Math.max(0, (e.hp / e.maxHp) * 100) + '%';
  });


  const unlocked = window.unlockedSkillSlots();
  let stripHtml = '';
  for (let i = 0; i < 5; i++) {
    const sid = s.equippedSkills[i];
    if (i >= unlocked) stripHtml += `<div class="slot-box locked">🔒<br>Lv.${[1,2,4,7,10][i]}</div>`;
    else if (!sid) stripHtml += `<div class="slot-box" data-goto-main="skills">+ Ô ${i+1}<br><span class="muted">Trống</span></div>`;
    else {
      const d = window.getSkillEffectiveData(sid);
      stripHtml += `<div class="slot-box" style="border-color:${window.SKILLS_DATA.elements[d.def.elem].color};" data-unequip="${i}">
        <span style="font-weight:700; white-space:nowrap; overflow:hidden; max-width:52px;">${d.name}</span><span class="muted">Lv.${d.st.lv}</span>
      </div>`;
    }
  }
  const tal = window.SKILLS_DATA.talents.find(t => t.id === s.equippedTalent);
  const pet = window.ITEMS_DATA.pets.find(p => p.id === s.equippedPet);
  stripHtml += `<div class="slot-box talent-slot" data-goto-talent="1"><span style="color:var(--st); font-weight:700;">${tal ? tal.name.slice(0,6) : 'T.Phú'}</span><span class="muted">Tầng ${s.talents[s.equippedTalent]?.evoTier || 1}</span></div>`;
  stripHtml += `<div class="slot-box pet-slot" data-goto-main="summon"><span style="color:var(--ore);">${pet ? pet.icon : '🐾'}</span><span class="muted">Đ.Hành</span></div>`;
  document.getElementById('loadoutStrip').innerHTML = stripHtml;
};