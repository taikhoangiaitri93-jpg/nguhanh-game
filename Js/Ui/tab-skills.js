window.renderSkillsTab = function (box) {
  const s = window.gameState;
  const sub = `<div class="subtabs">
    <button class="btn ${s.skillSubTab === 'active' ? 'btn-primary' : ''}" type="button" data-skill-sub="active">⚔️ Chiêu thức (15)</button>
    <button class="btn ${s.skillSubTab === 'talent' ? 'btn-evo' : ''}" type="button" data-skill-sub="talent">🔮 Thiên phú (15)</button>
  </div>`;


  if (s.skillSubTab === 'active') {
    const elems = ['all', 'hoa', 'thuy', 'moc', 'kim', 'tho'];
    const fBar = `<div class="subtabs">` + elems.map(e => `<button class="btn ${s.elemFilter === e ? 'btn-primary' : ''}" type="button" data-filter="${e}">${e === 'all' ? 'Tất cả' : window.SKILLS_DATA.elements[e].name}</button>`).join('') + `</div>`;
    const cards = window.SKILLS_DATA.skills.filter(x => s.elemFilter === 'all' || x.elem === s.elemFilter).map(def => {
      const data = window.getSkillEffectiveData(def.id);
      const el = window.SKILLS_DATA.elements[def.elem];
      const needXp = data.st.lv * 100;
      const canE1 = data.st.owned && data.st.evoStage === 0 && data.st.lv >= 5 && s.skillStone >= 1;
      const canE2 = data.st.owned && data.st.evoStage === 1 && data.st.lv >= 10 && s.skillStone >= 2;
      return `<div class="card"><div class="row">
        <div style="flex:1; cursor:pointer;" data-detail-skill="${def.id}">
          <span class="elem-badge ${el.cls}">${el.name}</span><b>${data.name}</b> <span class="muted">(Lv.${data.st.lv}/10)</span>
          <div class="muted">Bấm xem chi tiết • ${data.mult.toFixed(2)}x</div>
          ${data.st.owned && data.st.lv < 10 ? `<div class="xp-bar"><div class="xp-fill" style="width:${Math.min(100, (data.st.battleXp/needXp)*100)}%;"></div></div><div class="muted">EXP trận: ${data.st.battleXp}/${needXp}</div>` : ''}
        </div>
        <div style="display:flex; flex-direction:column; gap:4px; align-items:flex-end;">
          ${!data.st.owned ? `<span class="muted">Khóa</span>` : (s.equippedSkills.includes(def.id) ? `<span style="color:var(--ok); font-size:10.5px; font-weight:700;">Ra trận</span>` : `<button class="btn btn-primary" type="button" data-equip-skill="${def.id}">Mang</button>`)}
          ${data.st.evoStage === 0 ? `<button class="btn btn-evo" type="button" ${!canE1 ? 'disabled' : ''} data-evo-skill="${def.id}" data-evo-stage="1">Tiến hóa L1</button>` : ''}
          ${data.st.evoStage === 1 ? `<button class="btn btn-evo" type="button" ${!canE2 ? 'disabled' : ''} data-evo-skill="${def.id}" data-evo-stage="2">Tiến hóa L2</button>` : ''}
          ${data.st.evoStage === 2 ? `<span style="color:#c084fc; font-size:10px; font-weight:700;">★ Nhánh ${data.st.branch}</span>` : ''}
        </div>
      </div></div>`;
    }).join('');
    box.innerHTML = sub + fBar + cards;
  } else {
    const tCards = window.SKILLS_DATA.talents.map(t => {
      const st = s.talents[t.id];
      const el = window.SKILLS_DATA.elements[t.elem];
      const needXp = st.lv * 120;
      return `<div class="card"><div class="row">
        <div style="flex:1; cursor:pointer;" data-detail-talent="${t.id}">
          <span class="elem-badge ${el.cls}">${el.name}</span><b>${t.name}</b> <span class="muted">(Lv.${st.lv} • Tầng ${st.evoTier}/5)</span>
          <div class="muted">${t.desc}</div>
          ${st.owned ? `<div class="xp-bar"><div class="xp-fill" style="width:${Math.min(100, (st.battleXp/needXp)*100)}%;"></div></div>` : ''}
        </div>
        <div style="display:flex; flex-direction:column; gap:4px; align-items:flex-end;">
          ${!st.owned ? `<span class="muted">Khóa</span>` : (s.equippedTalent === t.id ? `<span style="color:var(--ok); font-size:10.5px; font-weight:700;">Đang dùng</span>` : `<button class="btn btn-primary" type="button" data-equip-talent="${t.id}">Dùng</button>`)}
          <button class="btn btn-evo" type="button" ${!(st.owned && st.evoTier < 5 && s.talentStone >= 1) ? 'disabled' : ''} data-evo-talent="${t.id}">Tầng ${st.evoTier+1} (1🔮P)</button>
        </div>
      </div></div>`;
    }).join('');
    box.innerHTML = sub + tCards;
  }
};


window.openSkillDetailModal = function (skillId) {
  const d = window.getSkillEffectiveData(skillId);
  const el = window.SKILLS_DATA.elements[d.def.elem];
  document.getElementById('modalBox').innerHTML = `
    <h3 style="margin:0 0 6px;"><span class="elem-badge ${el.cls}">${el.name}</span>${d.name}</h3>
    <div class="muted">Gốc: ${d.def.baseName} • Lv.${d.st.lv}/10 • Tiến hóa: ${d.st.evoStage}/2</div>
    <p style="margin:8px 0; font-size:12px;">${d.def.desc}</p>
    <div class="card" style="margin-bottom:8px;"><b>Chỉ số chiêu:</b> ${d.mult.toFixed(2)}x ATK • CD ${d.def.cd}s • Xuyên ${Math.round(d.pen*100)}% • Khiên ${Math.round(d.shieldPct*100)}% HP</div>
    <div class="card" style="margin-bottom:8px;"><b>Nhánh A:</b> ${d.def.evo1.A.name} $\rightarrow$ ${d.def.evo2.A.name}<br><b>Nhánh B:</b> ${d.def.evo1.B.name} $\rightarrow$ ${d.def.evo2.B.name}</div>
    <button class="btn btn-primary" type="button" id="closeModalBtn">Đóng</button>
  `;
  document.getElementById('modalBackdrop').classList.add('open');
};