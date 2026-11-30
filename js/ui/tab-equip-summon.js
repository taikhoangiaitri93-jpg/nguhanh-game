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


  const petCards = window.ITEMS_DATA.pets.map(p => {
    const st = s.pets[p.id];
    const qObj = window.ITEMS_DATA.qualities[st.q || 0];
    return `<div class="card" style="border-color:${st.owned ? qObj.color : 'var(--border)'};"><div class="row">
      <div style="display:flex; align-items:center; gap:8px;">
        <div class="item-icon" style="border-color:${qObj.color};">${p.icon}</div>
        <div>
          <b>${p.name}</b> <span class="elem-badge ${window.SKILLS_DATA.elements[p.elem].cls}">${window.SKILLS_DATA.elements[p.elem].name}</span>
          <span class="muted">${st.owned ? `[${qObj.name}] ★${st.star}` : '(Chưa có)'}</span>
          <div class="muted">Kỹ năng: <b>${p.skillName}</b> — ${p.skillDesc}</div>
        </div>
      </div>
      ${!st.owned ? `<span class="muted">Khóa</span>` : (s.equippedPet === p.id ? `<span style="color:var(--ok); font-size:10.5px; font-weight:700;">Ra trận</span>` : `<button class="btn btn-primary" type="button" data-equip-pet="${p.id}">Mang theo</button>`)}
    </div></div>`;
  }).join('');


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
    ${petCards}
  `;
};