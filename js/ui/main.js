(function () {
  const s = window.gameState;


  function renderAll() {
    const box = document.getElementById('tabContent');
    if (s.subtoolView) { window.renderSubtoolView(box); return; }
    if (s.mainTab === 'stats') window.renderStatsTab(box);
    else if (s.mainTab === 'skills') window.renderSkillsTab(box);
    else if (s.mainTab === 'equip') window.renderEquipTab(box);
    else if (s.mainTab === 'summon') window.renderSummonTab(box);
    else if (s.mainTab === 'tier') window.renderTierTab(box);
  }


  document.getElementById('cornerAvatarBtn').addEventListener('click', window.openSettingsModal);
  document.getElementById('bossActionBtn').addEventListener('click', () => {
    if (s.mode !== 'stage') window.returnToStage();
    else if (!s.isBoss) { s.isBoss = true; s.playerHp = window.getComputedStats().hp; window.spawnEntities(); }
  });


  document.getElementById('subtoolBar').addEventListener('click', e => {
    const b = e.target.closest('[data-sub]');
    if (!b) return;
    s.subtoolView = s.subtoolView === b.dataset.sub ? null : b.dataset.sub;
    document.querySelectorAll('#subtoolBar .subtool-btn').forEach(x => x.classList.toggle('active', x.dataset.sub === s.subtoolView));
    renderAll();
  });


  document.getElementById('mainTabsBar').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    s.subtoolView = null;
    document.querySelectorAll('#subtoolBar .subtool-btn').forEach(x => x.classList.remove('active'));
    s.mainTab = b.dataset.tab;
    document.querySelectorAll('#mainTabsBar .tab-btn').forEach(x => x.classList.toggle('active', x.dataset.tab === s.mainTab));
    renderAll();
  });


  document.getElementById('loadoutStrip').addEventListener('click', e => {
    const gm = e.target.closest('[data-goto-main]');
    if (gm) { s.subtoolView = null; s.mainTab = gm.dataset.gotoMain; renderAll(); return; }
    const gt = e.target.closest('[data-goto-talent]');
    if (gt) { s.subtoolView = null; s.mainTab = 'skills'; s.skillSubTab = 'talent'; renderAll(); return; }
    const un = e.target.closest('[data-unequip]');
    if (un) { s.equippedSkills[Number(un.dataset.unequip)] = null; window.saveProgress(); renderAll(); }
  });


  document.getElementById('tabContent').addEventListener('click', e => {
    if (e.target.closest('#exitSubtoolBtn')) { s.subtoolView = null; renderAll(); return; }
    const qt = e.target.closest('[data-qtab]');
    if (qt) { s.questSubTab = qt.dataset.qtab; renderAll(); return; }
    const cq = e.target.closest('[data-claim-q]');
    if (cq && !s.claimedQuests[cq.dataset.claimQ]) { s.claimedQuests[cq.dataset.claimQ] = true; s.gold += Number(cq.dataset.qgold); window.saveProgress(); renderAll(); return; }
    const dg = e.target.closest('[data-start-dg]');
    if (dg) { s.mode = dg.dataset.startDg; s.dungeonLabel = dg.dataset.dgName; s.isBoss = true; s.subtoolView = null; s.playerHp = window.getComputedStats().hp; window.spawnEntities(); renderAll(); return; }
    const bb = e.target.closest('[data-buy-buff]');
    if (bb && s.gold >= Number(bb.dataset.bcost)) { s.gold -= Number(bb.dataset.bcost); s.activeBuffs[bb.dataset.buyBuff] = Number(bb.dataset.bdur); window.saveProgress(); renderAll(); return; }
    const us = e.target.closest('[data-up-stat]');
    if (us && s.gold >= Number(us.dataset.cost)) { s.gold -= Number(us.dataset.cost); s.statLv[us.dataset.upStat] += 1; window.saveProgress(); renderAll(); return; }
    const ss = e.target.closest('[data-skill-sub]');
    if (ss) { s.skillSubTab = ss.dataset.skillSub; renderAll(); return; }
    const fl = e.target.closest('[data-filter]');
    if (fl) { s.elemFilter = fl.dataset.filter; renderAll(); return; }
    const ds = e.target.closest('[data-detail-skill]');
    if (ds) { window.openSkillDetailModal(ds.dataset.detailSkill); return; }
    const es = e.target.closest('[data-equip-skill]');
    if (es) { const idx = s.equippedSkills.findIndex((x, i) => i < window.unlockedSkillSlots() && !x); if (idx !== -1) { s.equippedSkills[idx] = es.dataset.equipSkill; window.saveProgress(); renderAll(); } return; }
    const evs = e.target.closest('[data-evo-skill]');
    if (evs) {
      const id = evs.dataset.evoSkill, stg = Number(evs.dataset.evoStage), def = window.SKILLS_DATA.skills.find(x => x.id === id), st = s.skills[id];
      document.getElementById('modalBox').innerHTML = stg === 1
        ? `<h3>Tiến hóa L1: ${def.baseName}</h3><div class="card"><b>Nhánh A:</b> ${def.evo1.A.name}<br><button class="btn btn-evo" data-confirm-evo="${id}" data-stage="1" data-branch="A">Chọn A</button></div><div class="card" style="margin-top:6px;"><b>Nhánh B:</b> ${def.evo1.B.name}<br><button class="btn btn-evo" data-confirm-evo="${id}" data-stage="1" data-branch="B">Chọn B</button></div><button class="btn" style="margin-top:8px;" id="closeModalBtn">Hủy</button>`
        : `<h3>Tiến hóa L2 (Nhánh ${st.branch})</h3><div class="card"><b>${def.evo2[st.branch].name}</b><br><button class="btn btn-evo" data-confirm-evo="${id}" data-stage="2" data-branch="${st.branch}">Xác nhận</button></div><button class="btn" style="margin-top:8px;" id="closeModalBtn">Hủy</button>`;
      document.getElementById('modalBackdrop').classList.add('open'); return;
    }
    const eqt = e.target.closest('[data-equip-talent]');
    if (eqt) { s.equippedTalent = eqt.dataset.equipTalent; window.saveProgress(); renderAll(); return; }
    const evt = e.target.closest('[data-evo-talent]');
    if (evt && s.talentStone >= 1 && s.talents[evt.dataset.evoTalent].evoTier < 5) { s.talentStone -= 1; s.talents[evt.dataset.evoTalent].evoTier += 1; window.saveProgress(); renderAll(); return; }
    const eb = e.target.closest('[data-equip-best]');
    if (eb) {
      const slot = eb.dataset.equipBest, cur = s.equippedGear[slot];
      let bestIdx = -1, bestP = window.gearPower(cur);
      s.gearBag.forEach((g, idx) => { if (g.slot === slot && window.gearPower(g) > bestP) { bestP = window.gearPower(g); bestIdx = idx; } });
      if (bestIdx !== -1) { const pick = s.gearBag.splice(bestIdx, 1)[0]; s.gearBag.push({ uid: 'g_' + Date.now(), slot, lv: cur.lv, q: cur.q || 0, star: cur.star || 0 }); s.equippedGear[slot] = { lv: pick.lv, q: pick.q || 0, star: pick.star || 0 }; window.saveProgress(); renderAll(); }
      return;
    }
    const mg = e.target.closest('[data-merge-gear]');
    if (mg) {
      const slot = mg.dataset.mergeGear, eq = s.equippedGear[slot];
      const idx = s.gearBag.findIndex(g => g.slot === slot && (g.q || 0) === (eq.q || 0) && (g.star || 0) === (eq.star || 0));
      if (idx !== -1 && (eq.star || 0) < 5) { s.gearBag.splice(idx, 1); eq.star = (eq.star || 0) + 1; eq.lv += 1; window.saveProgress(); renderAll(); }
      return;
    }
    if (e.target.closest('#summonGear1') || e.target.closest('#summonGear10')) {
      const times = e.target.closest('#summonGear10') ? 10 : 1, cost = times === 10 ? 540 : 60;
      if (s.gold < cost) return;
      s.gold -= cost;
      for (let i = 0; i < times; i++) {
        s.summonCount += 1; s.gearSummonXp += 10;
        const r = Math.random() * 100 + (s.gearSummonLv - 1) * 3;
        const q = r > 96 ? 5 : r > 88 ? 4 : r > 72 ? 3 : r > 45 ? 2 : r > 20 ? 1 : 0;
        const slot = window.ITEMS_DATA.equipSlots[Math.floor(Math.random() * 4)].key;
        s.gearBag.push({ uid: 'g_' + Date.now() + '_' + i, slot, lv: Math.max(1, s.stage), q, star: 0 });
        while (s.gearSummonXp >= s.gearSummonLv * 30) { s.gearSummonXp -= s.gearSummonLv * 30; s.gearSummonLv += 1; }
      }
      window.saveProgress(); renderAll(); return;
    }
    if (e.target.closest('#summonPet1')) {
      if (s.gold < 80) return;
      s.gold -= 80; s.summonCount += 1; s.petSummonXp += 15;
      const pet = window.ITEMS_DATA.pets[Math.floor(Math.random() * window.ITEMS_DATA.pets.length)], st = s.pets[pet.id];
      const r = Math.random() * 100 + (s.petSummonLv - 1) * 4;
      const q = r > 92 ? 4 : r > 75 ? 3 : r > 45 ? 2 : 1;
      if (!st.owned) { st.owned = true; st.q = q; if (!s.equippedPet) s.equippedPet = pet.id; }
      else { if (q > st.q) st.q = q; if (st.star < 5) st.star += 1; st.lv += 1; }
      while (s.petSummonXp >= s.petSummonLv * 30) { s.petSummonXp -= s.petSummonLv * 30; s.petSummonLv += 1; }
      window.renderArenaStatic(); window.saveProgress(); renderAll(); return;
    }
    if (e.target.closest('#breakTierBtn')) {
      const next = window.GAME_CONFIG.tiers.find(t => t.tier === s.tier + 1);
      if (next && s.stage >= next.reqStage && s.level >= next.reqLv && s.gold >= next.goldCost && s.skillStone >= next.stoneCost) {
        s.gold -= next.goldCost; s.skillStone -= next.stoneCost; s.tier = next.tier; s.playerHp = window.getComputedStats().hp; window.saveProgress(); renderAll();
      }
    }
  });


  document.getElementById('tabContent').addEventListener('change', e => {
    const inp = e.target.closest('input[type="file"][data-pic]');
    if (!inp || !inp.files?.[0]) return;
    const type = inp.dataset.pic, reader = new FileReader();
    reader.onload = ev => { s.customPics[type] = ev.target.result; window.renderArenaStatic(); window.saveProgress(); };
    reader.readAsDataURL(inp.files[0]);
  });


  document.getElementById('modalBox').addEventListener('click', e => {
    if (e.target.closest('#closeModalBtn')) { document.getElementById('modalBackdrop').classList.remove('open'); return; }
    const ce = e.target.closest('[data-confirm-evo]');
    if (ce) {
      const cost = Number(ce.dataset.stage) === 1 ? 1 : 2;
      if (s.skillStone >= cost) { s.skillStone -= cost; s.skills[ce.dataset.confirmEvo].evoStage = Number(ce.dataset.stage); s.skills[ce.dataset.confirmEvo].branch = ce.dataset.branch; window.saveProgress(); }
      document.getElementById('modalBackdrop').classList.remove('open'); renderAll(); return;
    }
    if (e.target.closest('#toggleSaveBtn')) { s.autoSave = !s.autoSave; window.saveProgress(); window.openSettingsModal(); }
    if (e.target.closest('#saveNowBtn')) { const prev = s.autoSave; s.autoSave = true; window.saveProgress(); s.autoSave = prev; window.spawnDmgText(180, 120, 'Đã lưu!', '#4ade80'); }
    if (e.target.closest('#wipeSaveBtn')) { try { localStorage.removeItem('nguhanh_mod_save_v1'); } catch (err) {} location.reload(); }
  });


  window.initGameState();
  window.spawnEntities();
  renderAll();
  requestAnimationFrame(window.gameLoop);
})();