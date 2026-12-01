window.renderSkillsTab = function (box) {
  const s = window.gameState;
  const maxSlots = window.unlockedSkillSlots();
  const sub = s.skillSubTab || 'active';
  const elemFilter = s.skillElemFilter || 'all';
  const modalTab = s.skillModalTab || 'evo';
  const elems = window.SKILLS_DATA.elements || {};
  const skills = window.SKILLS_DATA.skills || [];
  const talents = window.SKILLS_DATA.talents || [];

  const isEquippedActive = (id) => s.equippedSkills.includes(id);

  function getElemMeta(elemKey) {
    const raw = elems[elemKey] || {};
    return {
      key: elemKey || 'hoa',
      name: raw.name || (elemKey ? elemKey.toUpperCase() : 'Ngũ Hành'),
      icon: raw.icon || '✦',
      color: raw.color || '#38bdf8',
      cls: raw.cls || (elemKey ? `e-${elemKey}` : 'e-hoa')
    };
  }

  function getSkillAffinities(sk) {
    const e = sk.elem || 'hoa';
    if (e === 'hoa') {
      return {
        p1: 'Sát thương Hỏa +14%',
        p2: 'Tỷ lệ Bạo kích +4%',
        p3: 'Thiêu đốt & Sát thương Bạo kích +18%'
      };
    }
    if (e === 'thuy') {
      return {
        p1: 'Sát thương Thủy +14%',
        p2: 'Tốc độ đánh & Hồi chiêu +5%',
        p3: 'Làm chậm địch & Sát thương Thủy +18%'
      };
    }
    if (e === 'moc') {
      return {
        p1: 'Sát thương Mộc +14%',
        p2: 'Hồi phục sinh lực +4%',
        p3: 'Sinh sôi & Hút/Hồi phục +18%'
      };
    }
    if (e === 'kim') {
      return {
        p1: 'Sát thương Kim +14%',
        p2: 'Xuyên giáp +6%',
        p3: 'Phá giáp & Sát thương chuẩn +18%'
      };
    }
    return {
      p1: 'Sát thương Thổ +14%',
      p2: 'Phòng thủ & Hộ thuẫn +6%',
      p3: 'Trấn địa & Hộ thuẫn/Phòng thủ +18%'
    };
  }

  function buildAlternatingLevelLines(sk, st, maxLv = 10) {
    const aff = getSkillAffinities(sk);
    const lines = [];
    for (let lv = 1; lv <= maxLv; lv++) {
      const reached = Boolean(st.owned && st.lv >= lv);
      let text = '';
      if (lv === maxLv) {
        const val = Math.round(18 + (lv - 1) * 2);
        text = `${aff.p3} (Đỉnh cấp +${val}%)`;
      } else {
        const useFirst = lv % 2 === 1;
        const step = Math.ceil(lv / 2);
        if (useFirst) {
          const val = 14 + (step - 1) * 4;
          text = `${aff.p1} (tổng +${val}%)`;
        } else {
          const val = 5 + (step - 1) * 3;
          text = `${aff.p2} (tổng +${val}%)`;
        }
      }
      lines.push(`
        <div class="level-row-item ${reached ? 'reached' : ''}">
          <b>Cấp ${lv}:</b> ${text}
        </div>
      `);
    }
    return `<div class="level-list-box">${lines.join('')}</div>`;
  }

  function getEvolutionTreeData(sk, isTalent) {
    if (sk.tree && typeof sk.tree === 'object') {
      return sk.tree;
    }
    const base = sk.baseName || sk.name || 'Kỹ năng';
    const elemName = getElemMeta(sk.elem).name;
    if (isTalent) {
      return {
        desc: sk.desc || `Thiên phú hệ ${elemName} hỗ trợ toàn trận.`,
        attr: sk.statHint || `Tăng chỉ số nền tảng hệ ${elemName}`,
        a1Name: `${base} • Khởi Nguyên`,
        a1Desc: `Tăng hiệu quả cơ bản của ${base} thêm 15%`,
        a1ReqLv: 2,
        a1ReqText: 'Yêu cầu: Sở hữu & đạt Cấp 2',
        a2Name: `${base} • Viên Mãn`,
        a2Desc: `Cộng hưởng mạnh mẽ, tăng thêm 25% hiệu quả`,
        a2ReqLv: 5,
        a2ReqText: 'Yêu cầu: Đã tiến hóa Bậc 1 & đạt Cấp 5',
        b1Name: `${base} • Đột Phá`,
        b1Desc: `Mở rộng tầm ảnh hưởng & cộng thêm 15% chỉ số`,
        b1ReqLv: 2,
        b1ReqText: 'Yêu cầu: Sở hữu & đạt Cấp 2',
        b2Name: `${base} • Chí Tôn`,
        b2Desc: `Kích hoạt uy lực tối đa, tăng thêm 25% chỉ số`,
        b2ReqLv: 5,
        b2ReqText: 'Yêu cầu: Đã tiến hóa Bậc 1 & đạt Cấp 5'
      };
    }

    const evo0 = sk.evolutions?.[0] || {};
    const evo1 = sk.evolutions?.[1] || {};
    return {
      desc: sk.desc || `Chiêu thức hệ ${elemName} tấn công mục tiêu.`,
      attr: sk.attrText || `Hệ ${elemName} • Sát thương & hiệu ứng đặc trưng`,
      a1Name: sk.branchA1 || evo0.name || `${base} - Liệt Phá`,
      a1Desc: sk.branchA1Desc || evo0.desc || 'Tăng sát thương trực tiếp & thêm đòn đánh',
      a1ReqLv: 3,
      a1ReqText: 'Yêu cầu: Sở hữu & đạt Cấp 3',
      a2Name: sk.branchA2 || evo0.nextName || `${base} - Diệt Tuyệt`,
      a2Desc: sk.branchA2Desc || evo0.nextDesc || 'Bùng nổ sát thương lớn & tăng chí mạng',
      a2ReqLv: 7,
      a2ReqText: 'Yêu cầu: Đã tiến hóa Bậc 1 & đạt Cấp 7',
      b1Name: sk.branchB1 || evo1.name || `${base} - Tỏa Lan`,
      b1Desc: sk.branchB1Desc || evo1.desc || 'Lan sát thương ra mục tiêu lân cận',
      b1ReqLv: 3,
      b1ReqText: 'Yêu cầu: Sở hữu & đạt Cấp 3',
      b2Name: sk.branchB2 || evo1.nextName || `${base} - Vạn Tượng`,
      b2Desc: sk.branchB2Desc || evo1.nextDesc || 'Phủ diện rộng & kèm hiệu ứng khống chế/suy yếu',
      b2ReqLv: 7,
      b2ReqText: 'Yêu cầu: Đã tiến hóa Bậc 1 & đạt Cấp 7'
    };
  }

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

  function renderDetailModal() {
    const isTalentMode = Boolean(s.selectedTalentId);
    const targetId = isTalentMode ? s.selectedTalentId : s.selectedSkillId;
    if (!targetId) return '';

    const item = isTalentMode
      ? talents.find(x => x.id === targetId)
      : skills.find(x => x.id === targetId);
    if (!item) return '';

    const st = isTalentMode
      ? (s.talents[item.id] || { owned: false, lv: 1, evoBranch: null, evoTier: 0 })
      : (s.skills[item.id] || { owned: false, lv: 1, evoBranch: null, evoTier: 0 });

    const elemMeta = getElemMeta(item.elem);
    const equipped = isTalentMode
      ? s.equippedTalent === item.id
      : isEquippedActive(item.id);
    const titleName = item.baseName || item.name || item.id;
    const tree = getEvolutionTreeData(item, isTalentMode);

    const canEvoTier1 = Boolean(st.owned && st.lv >= tree.a1ReqLv);
    const canEvoTier2A = Boolean(st.owned && st.evoBranch === 'A' && st.evoTier >= 1 && st.lv >= tree.a2ReqLv);
    const canEvoTier2B = Boolean(st.owned && st.evoBranch === 'B' && st.evoTier >= 1 && st.lv >= tree.b2ReqLv);

    const canReplacePicker = !isTalentMode && !equipped && st.owned && s.pendingReplaceSkillId === item.id;
    const replaceBoxHtml = canReplacePicker
      ? `<div class="replace-picker-box">
           <div class="small" style="color:#fde047;font-weight:700;margin-bottom:6px">
             Đã đủ ô ra trận (${maxSlots}). Chọn chiêu thức đang mang để thay:
           </div>
           <div class="row wrap" style="gap:6px">
             ${s.equippedSkills.slice(0, maxSlots).map((eid, idx) => {
               if (!eid) return '';
               const edef = skills.find(x => x.id === eid);
               return `<button class="btn small" data-replace-slot="${idx}" data-new-skill="${item.id}">
                 Thay ${edef ? (edef.baseName || edef.name) : eid}
               </button>`;
             }).join('')}
             <button class="btn small btn-close-modal" id="cancelReplaceBtn">Hủy</button>
           </div>
         </div>`
      : '';

    let contentHtml = '';
    if (modalTab === 'level') {
      contentHtml = buildAlternatingLevelLines(item, st, 10);
    } else {
      contentHtml = `
        <div class="evo-header-box">
          <div class="evo-top-action">
            <button
              class="btn small ${equipped ? 'btn-unequip-highlight' : 'btn-primary'}"
              id="toggleEquipInModalBtn"
              ${!st.owned ? 'disabled' : ''}
            >
              ${equipped ? 'Tháo' : 'Ra trận'}
            </button>
          </div>
          <div style="font-size:16px;font-weight:800;color:${elemMeta.color}">
            ${titleName}
          </div>
          <div class="small" style="color:#e2e8f0;margin-top:4px">${tree.desc}</div>
          <div class="small" style="color:#93c5fd;margin-top:4px;font-weight:600">${tree.attr}</div>
          <div class="small muted" style="margin-top:3px">
            Hệ ${elemMeta.name} • Lv.${st.lv} • ${st.owned ? 'Đã sở hữu' : 'Chưa sở hữu'}
          </div>
        </div>

        <div class="evo-tree-grid">
          <div class="evo-branch-col">
            <div class="evo-node-card ${st.evoBranch === 'A' && st.evoTier >= 1 ? 'active-evo' : ''}">
              <div style="font-weight:700">${tree.a1Name}</div>
              <div class="muted" style="margin-top:2px">${tree.a1Desc}</div>
            </div>
            <button
              class="btn small ${canEvoTier1 ? 'evo-ready-btn' : ''}"
              data-evo-branch="A"
              data-evo-target-tier="1"
              ${!canEvoTier1 ? 'disabled' : ''}
            >
              Tiến hóa
            </button>
            <div class="small muted" style="text-align:center;font-size:10px">${tree.a1ReqText}</div>
            <div class="evo-connector"></div>
            <div class="evo-node-card ${st.evoBranch === 'A' && st.evoTier >= 2 ? 'active-evo' : ''}">
              <div style="font-weight:700">${tree.a2Name}</div>
              <div class="muted" style="margin-top:2px">${tree.a2Desc}</div>
            </div>
            <button
              class="btn small ${canEvoTier2A ? 'evo-ready-btn' : ''}"
              data-evo-branch="A"
              data-evo-target-tier="2"
              ${!canEvoTier2A ? 'disabled' : ''}
            >
              Tiến hóa
            </button>
            <div class="small muted" style="text-align:center;font-size:10px">${tree.a2ReqText}</div>
          </div>

          <div class="evo-branch-col">
            <div class="evo-node-card ${st.evoBranch === 'B' && st.evoTier >= 1 ? 'active-evo' : ''}">
              <div style="font-weight:700">${tree.b1Name}</div>
              <div class="muted" style="margin-top:2px">${tree.b1Desc}</div>
            </div>
            <button
              class="btn small ${canEvoTier1 ? 'evo-ready-btn' : ''}"
              data-evo-branch="B"
              data-evo-target-tier="1"
              ${!canEvoTier1 ? 'disabled' : ''}
            >
              Tiến hóa
            </button>
            <div class="small muted" style="text-align:center;font-size:10px">${tree.b1ReqText}</div>
            <div class="evo-connector"></div>
            <div class="evo-node-card ${st.evoBranch === 'B' && st.evoTier >= 2 ? 'active-evo' : ''}">
              <div style="font-weight:700">${tree.b2Name}</div>
              <div class="muted" style="margin-top:2px">${tree.b2Desc}</div>
            </div>
            <button
              class="btn small ${canEvoTier2B ? 'evo-ready-btn' : ''}"
              data-evo-branch="B"
              data-evo-target-tier="2"
              ${!canEvoTier2B ? 'disabled' : ''}
            >
              Tiến hóa
            </button>
            <div class="small muted" style="text-align:center;font-size:10px">${tree.b2ReqText}</div>
          </div>
        </div>
        ${replaceBoxHtml}
      `;
    }

    return `
      <div class="skill-modal-backdrop" id="skillDetailModal">
        <div class="skill-modal-box">
          <div class="row between">
            <div style="font-weight:800">${isTalentMode ? 'Chi tiết thiên phú' : 'Chi tiết kỹ năng'}</div>
            <button class="btn small btn-close-modal" id="closeDetailModalBtn">Đóng ✕</button>
          </div>
          <div class="skill-modal-tabs">
            <button class="btn small ${modalTab === 'level' ? 'btn-primary' : ''}" data-modal-tab="level">Cấp độ</button>
            <button class="btn small ${modalTab === 'evo' ? 'btn-primary' : ''}" data-modal-tab="evo">Tiến hóa</button>
          </div>
          ${contentHtml}
        </div>
      </div>
    `;
  }

  const filterOptions = [
    { key: 'all', label: 'Tất cả' },
    { key: 'hoa', label: 'Hỏa' },
    { key: 'thuy', label: 'Thủy' },
    { key: 'moc', label: 'Mộc' },
    { key: 'kim', label: 'Kim' },
    { key: 'tho', label: 'Thổ' }
  ];

  const filterBarHtml = `
    <div class="elem-filter-bar">
      ${filterOptions.map(f => `
        <button
          class="btn small ${elemFilter === f.key ? 'btn-primary' : ''}"
          data-elem-filter="${f.key}"
        >
          ${f.label}
        </button>
      `).join('')}
    </div>
  `;

  const filteredSkills = elemFilter === 'all'
    ? skills
    : skills.filter(sk => sk.elem === elemFilter);

  const filteredTalents = elemFilter === 'all'
    ? talents
    : talents.filter(tl => tl.elem === elemFilter);

  const activeSquares = filteredSkills.map(sk => {
    const st = s.skills[sk.id] || { owned: false, lv: 1 };
    const elemMeta = getElemMeta(sk.elem);
    const eq = isEquippedActive(sk.id);
    return `
      <div class="skill-square-card ${!st.owned ? 'locked-skill' : ''}" data-skill-id="${sk.id}">
        <span class="elem-chip-mini ${elemMeta.cls}" style="position:absolute;top:6px;left:6px">${elemMeta.name}</span>
        ${eq ? '<span class="badge" style="position:absolute;top:6px;right:6px;background:#0284c7;color:#fff">Đang mang</span>' : ''}
        <div class="skill-square-icon" style="color:${elemMeta.color}">${sk.icon || elemMeta.icon}</div>
        <div class="skill-square-name">${sk.baseName || sk.name}</div>
        <div class="skill-square-lv">${st.owned ? `Lv.${st.lv}` : 'Chưa có'}</div>
      </div>
    `;
  }).join('');

  const talentSquares = filteredTalents.map(tl => {
    const tst = s.talents[tl.id] || { owned: false, lv: 1 };
    const elemMeta = getElemMeta(tl.elem);
    const eq = s.equippedTalent === tl.id;
    return `
      <div class="skill-square-card ${!tst.owned ? 'locked-skill' : ''}" data-talent-id="${tl.id}">
        <span class="elem-chip-mini ${elemMeta.cls}" style="position:absolute;top:6px;left:6px">${elemMeta.name}</span>
        ${eq ? '<span class="badge" style="position:absolute;top:6px;right:6px;background:#ca8a04;color:#fff">Đang mang</span>' : ''}
        <div class="skill-square-icon" style="color:${elemMeta.color}">${tl.icon || elemMeta.icon}</div>
        <div class="skill-square-name">${tl.name || tl.baseName}</div>
        <div class="skill-square-lv">${tst.owned ? `Lv.${tst.lv}` : 'Chưa có'}</div>
      </div>
    `;
  }).join('');

  box.innerHTML = `
    <div class="card">
      <div class="row between wrap" style="gap:8px">
        <div class="row" style="gap:6px">
          <button class="btn small ${sub === 'active' ? 'btn-primary' : ''}" data-skill-sub="active">Chiêu thức</button>
          <button class="btn small ${sub === 'talent' ? 'btn-primary' : ''}" data-skill-sub="talent">Thiên phú</button>
        </div>
        <div class="small muted">Ô ra trận: ${s.equippedSkills.filter(Boolean).length}/${maxSlots}</div>
      </div>
      ${filterBarHtml}
      ${sub === 'active'
        ? `<div class="skill-grid-square">${activeSquares || '<div class="small muted">Không có chiêu thức hệ này.</div>'}</div>`
        : `<div class="skill-grid-square">${talentSquares || '<div class="small muted">Không có thiên phú hệ này.</div>'}</div>`}
    </div>
    ${renderDetailModal()}
  `;

  box.querySelectorAll('[data-skill-sub]').forEach(btn => {
    btn.addEventListener('click', () => {
      s.skillSubTab = btn.dataset.skillSub;
      s.selectedSkillId = null;
      s.selectedTalentId = null;
      s.pendingReplaceSkillId = null;
      window.renderSkillsTab(box);
    });
  });

  box.querySelectorAll('[data-elem-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      s.skillElemFilter = btn.dataset.elemFilter;
      window.renderSkillsTab(box);
    });
  });

  box.querySelectorAll('[data-skill-id]').forEach(card => {
    card.addEventListener('click', () => {
      s.selectedSkillId = card.dataset.skillId;
      s.selectedTalentId = null;
      s.skillModalTab = 'evo';
      s.pendingReplaceSkillId = null;
      window.renderSkillsTab(box);
    });
  });

  box.querySelectorAll('[data-talent-id]').forEach(card => {
    card.addEventListener('click', () => {
      s.selectedTalentId = card.dataset.talentId;
      s.selectedSkillId = null;
      s.skillModalTab = 'evo';
      s.pendingReplaceSkillId = null;
      window.renderSkillsTab(box);
    });
  });

  const closeBtn = box.querySelector('#closeDetailModalBtn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      s.selectedSkillId = null;
      s.selectedTalentId = null;
      s.pendingReplaceSkillId = null;
      window.renderSkillsTab(box);
    });
  }

  box.querySelectorAll('[data-modal-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      s.skillModalTab = btn.dataset.modalTab;
      window.renderSkillsTab(box);
    });
  });

  const toggleEquipBtn = box.querySelector('#toggleEquipInModalBtn');
  if (toggleEquipBtn) {
    toggleEquipBtn.addEventListener('click', () => {
      if (s.selectedTalentId) {
        s.equippedTalent = s.equippedTalent === s.selectedTalentId ? null : s.selectedTalentId;
      } else if (s.selectedSkillId) {
        equipActiveDirect(s.selectedSkillId);
      }
      window.saveProgress();
      window.renderSkillsTab(box);
    });
  }

  box.querySelectorAll('[data-evo-branch]').forEach(btn => {
    btn.addEventListener('click', () => {
      const isTalentMode = Boolean(s.selectedTalentId);
      const id = isTalentMode ? s.selectedTalentId : s.selectedSkillId;
      if (!id) return;
      const store = isTalentMode ? s.talents[id] : s.skills[id];
      const item = isTalentMode
        ? talents.find(x => x.id === id)
        : skills.find(x => x.id === id);
      if (!store || !store.owned || !item) return;

      const tree = getEvolutionTreeData(item, isTalentMode);
      const br = btn.dataset.evoBranch;
      const targetTier = Number(btn.dataset.evoTargetTier);

            let evolved = false;
      if (targetTier === 1 && store.lv >= tree.a1ReqLv) {
        store.evoBranch = br;
        store.evoTier = Math.max(store.evoTier || 0, 1);
        evolved = true;
      } else if (targetTier === 2 && store.evoBranch === br && (store.evoTier || 0) >= 1 && store.lv >= tree.a2ReqLv) {
        store.evoTier = 2;
        evolved = true;
      }

      if (evolved) {
        window.GameSound?.evolve();
      }
      window.saveProgress();
      window.renderSkillsTab(box);
    });
  });

  box.querySelectorAll('[data-replace-slot]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.GameSound?.click();
      const slotIdx = Number(btn.dataset.replaceSlot);
      const newId = btn.dataset.newSkill;
      replaceEquippedAt(slotIdx, newId);
      window.saveProgress();
      window.renderSkillsTab(box);
    });
  });

  const cancelReplaceBtn = box.querySelector('#cancelReplaceBtn');
  if (cancelReplaceBtn) {
    cancelReplaceBtn.addEventListener('click', () => { window.GameSound?.click();
      s.pendingReplaceSkillId = null;
      window.renderSkillsTab(box);
    });
  }
};
