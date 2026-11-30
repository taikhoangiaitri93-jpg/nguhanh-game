function canMergeGear(slotKey) {
  const eq = window.gameState.equippedGear[slotKey];
  if (!eq || (eq.star || 0) >= 5) return false;
  return window.gameState.gearBag.some(g => g.slot === slotKey && (g.q || 0) === (eq.q || 0) && (g.star || 0) === (eq.star || 0));
}


function hasBetterGear(slotKey) {
  const cur = window.gearPower(window.gameState.equippedGear[slotKey]);
  return window.gameState.gearBag.some(g => g.slot === slotKey && window.gearPower(g) > cur);
}


window.renderEquipTab = function (box) {
  const s = window.gameState;
  box.innerHTML = window.ITEMS_DATA.equipSlots.map(slot => {
    const g = s.equippedGear[slot.key];
    const qObj = window.ITEMS_DATA.qualities[g.q || 0];
    const mergeOk = canMergeGear(slot.key);
    const betterOk = hasBetterGear(slot.key);
    return `<div class="card" style="border-color:${qObj.color};"><div class="row">
      <div style="display:flex; align-items:center; gap:8px;">
        <div class="item-icon" style="border-color:${qObj.color};">${slot.icon}</div>
        <div>
          <b style="color:${qObj.color};">[${qObj.name}] ${slot.name}</b> <span class="muted">Lv.${g.lv}</span>
          <div style="font-size:10.5px; color:#fde047;">${'★'.repeat(g.star || 0) + '☆'.repeat(5 - (g.star || 0))}</div>
          <div class="muted">${slot.bonusLabel} • Lực: ${window.gearPower(g).toFixed(1)}</div>
        </div>
      </div>
      <div style="display:flex; flex-direction:column; gap:5px;">
        <button class="btn btn-primary ${betterOk ? 'btn-glow' : ''}" type="button" data-equip-best="${slot.key}">${betterOk ? '<span class="red-dot"></span>' : ''}Mặc tốt nhất</button>
        <button class="btn btn-gold ${mergeOk ? 'btn-glow' : ''}" type="button" ${(g.star || 0) >= 5 || !mergeOk ? 'disabled' : ''} data-merge-gear="${slot.key}">${mergeOk ? '<span class="red-dot"></span>' : ''}Ghép sao</button>
      </div>
    </div></div>`;
  }).join('');
};


window.renderSummonTab = function (box) {
  const s = window.gameState;
  const gNeed = s.gearSummonLv * 30;
  const pNeed = s.petSummonLv * 30;

  box.innerHTML = `
    <div class="card">
      <b>🛡️ Triệu Hồi Trang Bị (Lv.${s.gearSummonLv})</b>
      <div class="xp-bar"><div class="xp-fill" style="width:${Math.min(100, (s.gearSummonXp/gNeed)*100)}%;"></div></div>
      <div class="muted" style="margin-top:3px;">EXP triệu hồi: ${s.gearSummonXp}/${gNeed}</div>
      <div style="display:flex; gap:6px; margin-top:7px;">
        <button class="btn btn-gold" type="button" ${s.gold < 60 ? 'disabled' : ''} id="summonGear1">x1 (🪙60)</button>
        <button class="btn btn-gold" type="button" ${s.gold < 540 ? 'disabled' : ''} id="summonGear10">x10 (🪙540)</button>
      </div>
    </div>
    <div class="card">
      <b>🐾 Triệu Hồi Đồng Hành (Lv.${s.petSummonLv})</b>
      <div class="xp-bar"><div class="xp-fill" style="width:${Math.min(100, (s.petSummonXp/pNeed)*100)}%;"></div></div>
      <div class="muted" style="margin-top:3px;">EXP triệu hồi: ${s.petSummonXp}/${pNeed}</div>
      <button class="btn btn-evo" style="margin-top:7px;" type="button" ${s.gold < 80 ? 'disabled' : ''} id="summonPet1">Triệu hồi Đồng hành (🪙80)</button>
    </div>
  `;
};

window.renderCompanionTab = function (box) {
  const s = window.gameState;
  const companions = window.ITEMS_DATA.pets || [];

  const cardsHtml = companions.map(comp => {
    const st = s.pets[comp.id] || { owned: false, lv: 1, q: 0, star: 0 };
    const qObj = window.ITEMS_DATA.qualities[st.q || 0] || { name: 'Phàm', color: '#94a3b8' };
    const isEquipped = s.equippedPet === comp.id;
    const isSelected = s.selectedCompanionId === comp.id;
    return `
      <div class="skill-square-card ${!st.owned ? 'locked-skill' : ''} ${isSelected ? 'active-skill' : ''}" data-comp-id="${comp.id}">
        ${isEquipped ? '<span class="badge" style="position:absolute;top:6px;right:6px;background:#16a34a;color:#fff">Đang mang</span>' : ''}
        <div class="skill-square-icon" style="color:${qObj.color}">${comp.icon || '🐾'}</div>
        <div class="skill-square-name">${comp.name}</div>
        <div class="skill-square-lv">${st.owned ? `[${qObj.name}] ★${st.star}` : 'Chưa có'}</div>
      </div>
    `;
  }).join('');

  const curComp = companions.find(c => c.id === (s.selectedCompanionId || s.equippedPet));
  const curSt = curComp ? (s.pets[curComp.id] || { owned: false, lv: 1, q: 0, star: 0 }) : null;

  box.innerHTML = `
    <div class="card">
      <div class="row between">
        <div style="font-weight:700">Danh sách Đồng hành</div>
        <div class="small muted">${s.equippedPet ? 'Đã mang 1 đồng hành' : 'Chưa mang đồng hành'}</div>
      </div>
      <div class="companion-grid-square">${cardsHtml}</div>
      ${curComp ? `
        <div class="skill-tree-panel">
          <div class="row between">
            <div>
              <div style="font-weight:800">${curComp.icon || '🐾'} ${curComp.name} <span class="small muted">(Lv.${curSt.lv})</span></div>
              <div class="small muted">${curComp.desc || ''}</div>
            </div>
            <button class="btn small ${s.equippedPet === curComp.id ? 'danger' : 'primary'}" id="directEquipCompBtn" ${!curSt.owned ? 'disabled' : ''}>
              ${s.equippedPet === curComp.id ? 'Tháo' : 'Ra trận'}
            </button>
          </div>
        </div>
      ` : ''}
    </div>
  `;

  box.querySelectorAll('[data-comp-id]').forEach(el => {
    el.addEventListener('click', () => {
      const cid = el.dataset.compId;
      const st = s.pets[cid] || { owned: false };
      s.selectedCompanionId = cid;
      if (st.owned) {
        s.equippedPet = s.equippedPet === cid ? null : cid;
        window.saveProgress();
        if (typeof window.renderArenaStatic === 'function') window.renderArenaStatic();
      }
      window.renderCompanionTab(box);
    });
  });

  const directBtn = box.querySelector('#directEquipCompBtn');
  if (directBtn && curComp) {
    directBtn.addEventListener('click', () => {
      const st = s.pets[curComp.id] || { owned: false };
      if (!st.owned) return;
      s.equippedPet = s.equippedPet === curComp.id ? null : curComp.id;
      window.saveProgress();
      if (typeof window.renderArenaStatic === 'function') window.renderArenaStatic();
      window.renderCompanionTab(box);
    });
  }
};
