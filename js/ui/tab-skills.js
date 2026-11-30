window.renderSkillsTab = function (box) {
  const s = window.gameState;
  const maxSlots = window.unlockedSkillSlots();
  const sub = s.skillSubTab || 'active';
  const modalTab = s.skillModalTab || 'evo';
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
    s.pendingReplaceSkillId = id;
  }

  function replaceEquippedAt(slotIndex, newSkillId) {
    s.equippedSkills[slotIndex] = newSkillId;
    s.pendingReplaceSkillId = null;
  }

  function getLevelBonusText(sk, lv) {
    const baseMult = sk.baseMult || sk.mult || 1.2;
    const perLv = sk.multPerLv || sk.growth || 0.12;
    const totalMultPct = Math.round((baseMult + perLv * (lv - 1)) * 100);
    const bonusDmgPct = Math.round(perLv * (lv - 1) * 100);
    return `Sát thương ${totalMultPct}% (+${bonusDmgPct}% cộng thêm)`;
  }

  function renderSkillModal() {
    if (!s.selectedSkillId) return '';
    const sk = skills.find(x => x.id === s.selectedSkillId);
    if (!sk) return '';

    const st = s.skills[sk.id] || { owned: false, lv: 1, battleXp: 0, evoBranch: null, evoTier: 0 };
    const elemInfo = elems[sk.elem] || { name: sk.elem, icon: '✦', color: '#38bdf8' };
    const equipped = isEquippedActive(sk.id);
    const actionLabel = equipped ? 'Tháo' : 'Ra trận';

    const branchA1 = sk.branchA1 || sk.evolutions?.[0]?.name || `${sk.baseName} Nhánh A I`;
    const branchA1Desc = sk.branchA1Desc || sk.evolutions?.[0]?.desc || 'Tăng sát thương & lan tỏa mục tiêu';
    const branchA2 = sk.branchA2 || sk.evolutions?.[0]?.nextName || `${sk.baseName} Nhánh A II`;
    const branchA2Desc = sk.branchA2Desc || sk.evolutions?.[0]?.nextDesc || 'Bùng nổ sát thương diện rộng';

    const branchB1 = sk.branchB1 || sk.evolutions?.[1]?.name || `${sk.baseName} Nhánh B I`;
    const branchB1Desc = sk.branchB1Desc || sk.evolutions?.[1]?.desc || 'Tăng chí mạng & xuyên giáp';
    const branchB2 = sk.branchB2 || sk.evolutions?.[1]?.nextName || `${sk.baseName} Nhánh B II`;
    const branchB2Desc = sk.branchB2Desc || sk.evolutions?.[1]?.nextDesc || 'Dồn sát thương & khống chế';

    const canReplacePicker = !equipped && st.owned && s.pendingReplaceSkillId === sk.id;
    const replaceBoxHtml = canReplacePicker
      ? `<div class="replace-picker-box">
           <div class="small" style="color:#fde047;font-weight:700;margin-bottom:6px">
             Đã đủ ô ra trận (${maxSlots}). Chọn chiêu thức đang mang để thay:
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

    let bodyHtml = '';
    if (modalTab === 'level') {
      const rows = [];
      for (let lv = 1; lv <= 10; lv++) {
        const reached = st.owned && st.lv >= lv;
        rows.push(`
          <div class="level-row-item ${reached ? 'reached' : ''}">
            <b>Cấp ${lv}:</b> ${getLevelBonusText(sk, lv)}
          </div>
        `);
      }
      bodyHtml = `<div class="level-list-box">${rows.join('')}</div>`;
    } else {
      bodyHtml = `
        <div class="evo-header-box">
          <div class="evo-top-action">
            <button class="btn small ${equipped ? 'danger' : 'primary'}" id="toggleSkillEquipBtn" ${!st.owned ? 'disabled' : ''}>
              ${actionLabel}
            </button>
          </div>
          <div style="font-size:16px;font-weight:800;color:${elemInfo.color}">${sk.baseName}</div>
          <div class="small" style="color:#e2e8f0;margin-top:4px">${sk.desc || 'Gây sát thương nguyên tố lên mục tiêu.'}</div>
          <div class="small muted" style="margin-top:3px">Hệ ${elemInfo.name} • Lv.${st.lv} • Hồi chiêu ${sk.cd || 2.5}s</div>
        </div>

        <div class="evo-tree-grid">
          <div class="evo-branch-col">
            <div class="evo-node-card ${st.evoBranch === 'A' && st.evoTier >= 1 ? 'active-evo' : ''}">
              <div style="font-weight:700">${branchA1}</div>
              <div class="muted" style="margin-top:2px">${branchA1Desc}</div>
            </div>
            <button class="btn small" data-evo-branch="A" data-evo-tier="1" ${!st.owned || st.lv < 4 ? 'disabled' : ''}>
              Tiến hóa
            </button>
            <div class="evo-connector"></div>
            <div class="evo-node-card ${st.evoBranch === 'A' && st.evoTier >= 2 ? 'active-evo' : ''}">
              <div style="font-weight:700">${branchA2}</div>
              <div class="muted" style="margin-top:2px">${branchA2Desc}</div>
            </div>
          </div>

          <div class="evo-branch-col">
            <div class="evo-node-card ${st.evoBranch === 'B' && st.evoTier >= 1 ? 'active-evo' : ''}">
              <div style="font-weight:700">${branchB1}</div>
              <div class="muted" style="margin-top:2px">${branchB1Desc}</div>
            </div>
            <button class="btn small" data-evo-branch="B" data-evo-tier="1" ${!st.owned || st.lv < 4 ? 'disabled' : ''}>
              Tiến hóa
            </button>
            <div class="evo-connector"></div>
            <div class="evo-node-card ${st.evoBranch === 'B' && st.evoTier >= 2 ? 'active-evo' : ''}">
              <div style="font-weight:700">${branchB2}</div>
              <div class="muted" style="margin-top:2px">${branchB2Desc}</div>
            </div>
          </div>
        </div>
        ${replaceBoxHtml}
      `;
    }

    return `
      <div class="skill-modal-backdrop" id="skillDetailModal">
        <div class="skill-modal-box">
          <div class="row between">
            <div style="font-weight:800">Chi tiết kỹ năng</div>
            <button class="btn small ghost" id="closeSkillModalBtn">Đóng ✕</button>
          </div>
          <div class="skill-modal-tabs">
            <button class="btn small ${modalTab === 'level' ? 'primary' : 'ghost'}" data-modal-tab="level">Cấp độ</button>
            <button class="btn small ${modalTab === 'evo' ? 'primary' : 'ghost'}" data-modal-tab="evo">Tiến hóa</button>
          </div>
          ${bodyHtml}
        </div>
      </div>
    `;
  }

  function renderTalentModal() {
    if (!s.selectedTalentId) return '';
    const tl = talents.find(x => x.id === s.selectedTalentId);
    if (!tl) return '';
    const tst = s.talents[tl.id] || { owned: false, lv: 1 };
    const equipped = s.equippedTalent === tl.id;

    return `
      <div class="skill-modal-backdrop" id="talentDetailModal">
        <div class="skill-modal-box">
          <div class="row between" style="margin-bottom:10px">
            <div style="font-weight:800">✦ ${tl.name} (Lv.${tst.lv})</div>
            <button class="btn small ghost" id="closeTalentModalBtn">Đóng ✕</button>
          </div>
          <div class="row" style="margin-bottom:8px">
            <span class="small muted">${tst.owned ? 'Đã sở hữu' : 'Chưa sở hữu'}</span>
            <button class="btn small ${equipped ? 'danger' : 'primary'}" id="toggleTalentEquipBtn" ${!tst.owned ? 'disabled' : ''}>
              ${equipped ? 'Tháo' : 'Ra trận'}
            </button>
          </div>
          <div class="small" style="color:#e2e8f0">${tl.desc || ''}</div>
        </div>
      </div>
    `;
  }

  const activeSquares = skills.map(sk => {
    const st = s.skills[sk.id] || { owned: false, lv: 1 };
    const elemInfo = elems[sk.elem] || { icon: '✦', color: '#38bdf8' };
    const eq = isEquippedActive(sk.id);
    return `
      <div class="skill-square-card ${!st.owned ? 'locked-skill' : ''}" data-skill-id="${sk.id}">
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
    return `
      <div class="skill-square-card ${!tst.owned ? 'locked-skill' : ''}" data-talent-id="${tl.id}">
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
        ? `<div class="skill-grid-square">${activeSquares}</div>`
        : `<div class="skill-grid-square">${talentSquares}</div>`}
    </div>
    ${renderSkillModal()}
    ${renderTalentModal()}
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
      s.skillModalTab = 'evo';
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

  const closeSkillBtn = box.querySelector('#closeSkillModalBtn');
  if (closeSkillBtn) {
    closeSkillBtn.addEventListener('click', () => {
      s.selectedSkillId = null;
      s.pendingReplaceSkillId = null;
      window.renderSkillsTab(box);
    });
  }

  const closeTalentBtn = box.querySelector('#closeTalentModalBtn');
  if (closeTalentBtn) {
    closeTalentBtn.addEventListener('click', () => {
      s.selectedTalentId = null;
      window.renderSkillsTab(box);
    });
  }

  box.querySelectorAll('[data-modal-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      s.skillModalTab = btn.dataset.modalTab;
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

  box.querySelectorAll('[data-evo-branch]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!s.selectedSkillId) return;
      const st = s.skills[s.selectedSkillId];
      if (!st || !st.owned || st.lv < 4) return;
      const br = btn.dataset.evoBranch;
      if (st.evoBranch === br && st.evoTier === 1 && st.lv >= 8) {
        st.evoTier = 2;
      } else {
        st.evoBranch = br;
        st.evoTier = 1;
      }
      window.saveProgress();
      window.renderSkillsTab(box);
    });
  });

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
