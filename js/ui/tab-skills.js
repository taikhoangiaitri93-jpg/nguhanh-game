window.renderSkillsTab = function (box) {
  const s = window.gameState;
  const maxSlots = window.unlockedSkillSlots();
  const sub = s.skillSubTab || 'active';
  const elems = window.SKILLS_DATA.elements;
  const skills = window.SKILLS_DATA.skills;
  const talents = window.SKILLS_DATA.talents;

  const isEquippedActive = (id) => s.equippedSkills.includes(id);

  function equipActiveDirect(id) {
    const idx = s.equippedSkills.indexOf(id);
    if (idx !== -1) {
      s.equippedSkills[idx] = null;
      if (s.pendingReplaceSkillId === id) s.pendingReplaceSkillId = null;
      return;
    }
    const emptyIdx = s.equippedSkills.findIndex((x, i) => i < maxSlots && !x);
    if (emptyIdx !== -1) {
      s.equippedSkills[emptyIdx] = id;
      s.pendingReplaceSkillId = null;
      return;
    }
    // Đã đủ các chiêu thức ra trận -> bật chế độ chọn chiêu thức đang mang để thay
    s.pendingReplaceSkillId = id;
  }

  function replaceEquippedAt(slotIndex, newSkillId) {
    s.equippedSkills[slotIndex] = newSkillId;
    s.pendingReplaceSkillId = null;
  }

  function renderSkillTreeDetail() {
    if (!s.selectedSkillId) return '';
    const sk = skills.find(x => x.id === s.selectedSkillId);
    if (!sk) return '';
    const st = s.skills[sk.id] || { owned: false, lv: 1, battleXp: 0 };
    const eff = window.getSkillEffectiveData(sk.id);
    const elemInfo = elems[sk.elem] || { name: sk.elem, icon: '✦', color: '#38bdf8' };
    const equipped = isEquippedActive(sk.id);
    const actionLabel = equipped ? 'Tháo' : 'Ra trận';

    const canReplacePicker = !equipped && st.owned && s.pendingReplaceSkillId === sk.id;
    const activeListHtml = canReplacePicker
      ? `<div class="replace-picker-box">
           <div class="small" style="color:#fde047;font-weight:700;margin-bottom:6px">
             Đã đủ ô ra trận (${maxSlots}). Chọn 1 chiêu thức đang mang để thay thế:
           </div>
           <div class="row wrap" style="gap:6px">
             ${s.equippedSkills.slice(0, maxSlots).map((eid, idx) => {
               if (!eid) return '';
               const edef = skills.find(x => x.id === eid);
               return `<button class="btn small" data-replace-slot="${idx}" data-new-skill="${sk.id}">
                 Thay ${edef ? edef.baseName : eid}
               </button>`;
             }).join('')}
             <button class="btn small ghost" id="cancelReplaceBtn">Hủy</button>
           </div>
         </div>`
      : '';

    const branch1 = sk.evolutions?.[0] || sk.branchA || 'Nhánh Tầng 1';
    const branch2 = sk.evolutions?.[1] || sk.branchB || 'Nhánh Tầng 2';
    const synergyText = sk.synergy || sk.combo || 'Kết hợp Ngũ Hành tăng sát thương cộng hưởng';

    return `
      <div class="skill-tree-panel" id="skillTreePanel">
        <div class="skill-tree-top">
          <div>
            <div style="font-size:15px;font-weight:800;color:${elemInfo.color}">
              ${elemInfo.icon} ${sk.baseName} <span class="small" style="color:#cbd5e1">(Hệ ${elemInfo.name} • Lv.${st.lv})</span>
            </div>
            <div class="small muted" style="margin-top:3px">
              ${st.owned ? `Đã sở hữu • EXP trận: ${st.battleXp}/${st.lv * 100}` : 'Chưa sở hữu (rớt khi hạ Boss hoặc mở khóa)'}
            </div>
          </div>
          <button class="btn small ${equipped ? 'danger' : 'primary'}" id="toggleSkillEquipBtn" ${!st.owned ? 'disabled' : ''}>
            ${actionLabel}
          </button>
        </div>

        <div class="small" style="color:#e2e8f0;margin-bottom:8px">
          ${sk.desc || `Sát thương hiệu quả: ${(eff.mult * 100).toFixed(0)}% • Hồi chiêu: ${eff.cd}s`}
        </div>

        <div class="small" style="font-weight:700;color:#93c5fd">Cây kỹ năng</div>
        <div class="skill-tree-branches">
          <div class="tree-node-box ${st.lv >= 1 && st.owned ? 'unlocked' : ''}">
            <div style="font-weight:700">Tầng 0: Cơ bản</div>
            <div class="muted">${sk.baseName}</div>
          </div>
          <div class="tree-node-box ${st.lv >= 4 ? 'unlocked' : ''}">
            <div style="font-weight:700">Tầng 1 (Lv.4)</div>
            <div class="muted">${typeof branch1 === 'string' ? branch1 : (branch1.name || 'Tiến hóa 1')}</div>
          </div>
          <div class="tree-node-box ${st.lv >= 8 ? 'unlocked' : ''}">
            <div style="font-weight:700">Tầng 2 (Lv.8)</div>
            <div class="muted">${typeof branch2 === 'string' ? branch2 : (branch2.name || 'Tiến hóa 2')}</div>
          </div>
        </div>
        <div class="small muted" style="margin-top:8px">✦ Kết hợp: ${typeof synergyText === 'string' ? synergyText : (synergyText.name || synergyText)}</div>
        ${activeListHtml}
      </div>
    `;
  }

  function renderTalentDetail() {
    if (!s.selectedTalentId) return '';
    const tl = talents.find(x => x.id === s.selectedTalentId);
    if (!tl) return '';
    const tst = s.talents[tl.id] || { owned: false, lv: 1, battleXp: 0 };
    const equipped = s.equippedTalent === tl.id;
    return `
      <div class="skill-tree-panel">
        <div class="skill-tree-top">
          <div>
            <div style="font-size:15px;font-weight:800;color:#fbbf24">
              ✦ ${tl.name} <span class="small" style="color:#cbd5e1">(Lv.${tst.lv})</span>
            </div>
            <div class="small muted">${tst.owned ? `EXP trận: ${tst.battleXp}/${tst.lv * 120}` : 'Chưa sở hữu'}</div>
          </div>
          <button class="btn small ${equipped ? 'danger' : 'primary'}" id="toggleTalentEquipBtn" ${!tst.owned ? 'disabled' : ''}>
            ${equipped ? 'Tháo' : 'Ra trận'}
          </button>
        </div>
        <div class="small" style="color:#e2e8f0">${tl.desc || ''}</div>
      </div>
    `;
  }

  const activeSquares = skills.map(sk => {
    const st = s.skills[sk.id] || { owned: false, lv: 1 };
    const elemInfo = elems[sk.elem] || { icon: '✦', color: '#38bdf8' };
    const eq = isEquippedActive(sk.id);
    const sel = s.selectedSkillId === sk.id;
    return `
      <div class="skill-square-card ${!st.owned ? 'locked-skill' : ''} ${sel ? 'active-skill' : ''}" data-skill-id="${sk.id}">
        ${eq ? '<span class="badge" style="position:absolute;top:6px;right:6px;background:#0284c7;color:#fff">Đang mang</span>' : ''}
        <div class="skill-square-icon" style="color:${elemInfo.color}">${sk.icon || elemInfo.icon}</div>
        <div class="skill-square-name">${sk.baseName}</div>
        <div class="skill-square-lv">${st.owned ? `Lv.${st.lv}` : 'Chưa có'}</div>
      </div>
    `;
  }).join('');

  const talentSquares = talents.map(tl => {
    const tst = s.talents[tl.id] || { owned: false, lv: 1 };
    const eq = s.equippedTalent === tl.id;
    const sel = s.selectedTalentId === tl.id;
    return `
      <div class="skill-square-card ${!tst.owned ? 'locked-skill' : ''} ${sel ? 'active-skill' : ''}" data-talent-id="${tl.id}">
        ${eq ? '<span class="badge" style="position:absolute;top:6px;right:6px;background:#ca8a04;color:#fff">Đang mang</span>' : ''}
        <div class="skill-square-icon" style="color:#fbbf24">${tl.icon || '✦'}</div>
        <div class="skill-square-name">${tl.name}</div>
        <div class="skill-square-lv">${tst.owned ? `Lv.${tst.lv}` : 'Chưa có'}</div>
      </div>
    `;
  }).join('');

  box.innerHTML = `
    <div class="card">
      <div class="row between wrap" style="gap:8px">
        <div class="row" style="gap:6px">
          <button class="btn small ${sub === 'active' ? 'primary' : 'ghost'}" data-skill-sub="active">Chiêu thức</button>
          <button class="btn small ${sub === 'talent' ? 'primary' : 'ghost'}" data-skill-sub="talent">Thiên phú</button>
        </div>
        <div class="small muted">Ô ra trận: ${s.equippedSkills.filter(Boolean).length}/${maxSlots}</div>
      </div>
      ${sub === 'active'
        ? `<div class="skill-grid-square">${activeSquares}</div>${renderSkillTreeDetail()}`
        : `<div class="skill-grid-square">${talentSquares}</div>${renderTalentDetail()}`}
    </div>
  `;

  box.querySelectorAll('[data-skill-sub]').forEach(btn => {
    btn.addEventListener('click', () => {
      s.skillSubTab = btn.dataset.skillSub;
      s.pendingReplaceSkillId = null;
      window.renderSkillsTab(box);
    });
  });

  box.querySelectorAll('[data-skill-id]').forEach(card => {
    card.addEventListener('click', () => {
      s.selectedSkillId = card.dataset.skillId;
      s.pendingReplaceSkillId = null;
      window.renderSkillsTab(box);
    });
  });

  box.querySelectorAll('[data-talent-id]').forEach(card => {
    card.addEventListener('click', () => {
      s.selectedTalentId = card.dataset.talentId;
      window.renderSkillsTab(box);
    });
  });

  const toggleSkillBtn = box.querySelector('#toggleSkillEquipBtn');
  if (toggleSkillBtn) {
    toggleSkillBtn.addEventListener('click', () => {
      if (!s.selectedSkillId) return;
      equipActiveDirect(s.selectedSkillId);
      window.saveProgress();
      window.renderSkillsTab(box);
    });
  }

  box.querySelectorAll('[data-replace-slot]').forEach(btn => {
    btn.addEventListener('click', () => {
      const slotIdx = Number(btn.dataset.replaceSlot);
      const newId = btn.dataset.newSkill;
      replaceEquippedAt(slotIdx, newId);
      window.saveProgress();
      window.renderSkillsTab(box);
    });
  });

  const cancelReplaceBtn = box.querySelector('#cancelReplaceBtn');
  if (cancelReplaceBtn) {
    cancelReplaceBtn.addEventListener('click', () => {
      s.pendingReplaceSkillId = null;
      window.renderSkillsTab(box);
    });
  }

  const toggleTalentBtn = box.querySelector('#toggleTalentEquipBtn');
  if (toggleTalentBtn) {
    toggleTalentBtn.addEventListener('click', () => {
      if (!s.selectedTalentId) return;
      s.equippedTalent = s.equippedTalent === s.selectedTalentId ? null : s.selectedTalentId;
      window.saveProgress();
      window.renderSkillsTab(box);
    });
  }
};
