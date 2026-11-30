window.unlockedSkillSlots = function () {
  const lv = window.gameState.level;
  if (lv >= 10) return 5;
  if (lv >= 7) return 4;
  if (lv >= 4) return 3;
  if (lv >= 2) return 2;
  return 1;
};


window.gearPower = function (item) {
  if (!item) return 0;
  const qMult = window.ITEMS_DATA.qualities[item.q || 0].mult;
  return (item.lv || 1) * qMult * (1 + (item.star || 0) * 0.25);
};


window.getComputedStats = function () {
  const s = window.gameState;
  const base = window.GAME_CONFIG.baseStats;
  const tierInfo = window.GAME_CONFIG.tiers.find(t => t.tier === s.tier) || window.GAME_CONFIG.tiers[0];


  let gearAtk = 0, gearHp = 0, gearDef = 0, gearCrit = 0, gearSpd = 0;
  window.ITEMS_DATA.equipSlots.forEach(slot => {
    const pwr = window.gearPower(s.equippedGear[slot.key]);
    if (slot.key === 'weapon') gearAtk += pwr * 4;
    if (slot.key === 'armor') { gearHp += pwr * 35; gearDef += pwr * 2.5; }
    if (slot.key === 'ring') gearCrit += pwr * 0.012;
    if (slot.key === 'boots') gearSpd += pwr * 0.025;
  });


  const pet = window.ITEMS_DATA.pets.find(p => p.id === s.equippedPet);
  const petSt = pet ? s.pets[pet.id] : null;
  const petMult = (pet && petSt?.owned)
    ? (1 + (petSt.lv - 1) * 0.1) * window.ITEMS_DATA.qualities[petSt.q || 0].mult * (1 + (petSt.star || 0) * 0.2)
    : 0;


  const tal = window.SKILLS_DATA.talents.find(t => t.id === s.equippedTalent);
  const talSt = tal ? s.talents[tal.id] : null;
  const talTierMult = (tal && talSt?.owned) ? (1 + (talSt.evoTier - 1) * 0.4 + (talSt.lv - 1) * 0.05) : 1;


  const buffAtk = (s.activeBuffs.b_atk || 0) > 0 ? 0.30 : 0;
  const buffSpd = (s.activeBuffs.b_spd || 0) > 0 ? 0.25 : 0;
  const buffDef = (s.activeBuffs.b_def || 0) > 0 ? 0.40 : 0;


  const hp = base.hp + (s.statLv.hp - 1) * 60 + tierInfo.hp + gearHp +
    ((pet && petSt?.owned && pet.hpFlat) ? pet.hpFlat * petMult : 0) +
    ((tal && talSt?.owned && tal.hpBonus) ? tal.hpBonus * talSt.evoTier : 0);


  const atk = base.atk + (s.statLv.atk - 1) * 6 + tierInfo.atk + gearAtk +
    ((pet && petSt?.owned && pet.atkFlat) ? pet.atkFlat * petMult : 0) +
    ((tal && talSt?.owned && tal.atkBonus) ? tal.atkBonus * talSt.evoTier : 0);


  const def = base.def + (s.statLv.def - 1) * 4 + tierInfo.def + gearDef +
    ((pet && petSt?.owned && pet.defFlat) ? pet.defFlat * petMult : 0) +
    ((tal && talSt?.owned && tal.defBonus) ? tal.defBonus * talSt.evoTier : 0);


  const regen = +(base.regen + (s.statLv.regen - 1) * 2 +
    ((pet && petSt?.owned && pet.regenFlat) ? pet.regenFlat * petMult : 0) +
    ((tal && talSt?.owned && tal.regenBonus) ? tal.regenBonus * talSt.evoTier : 0)).toFixed(1);


  const spd = +((base.spd + (s.statLv.spd - 1) * 0.04 + tierInfo.spd + gearSpd +
    ((tal && talSt?.owned && tal.spdBonus) ? tal.spdBonus * talSt.evoTier : 0)) * (1 + buffSpd)).toFixed(2);


  const critRate = Math.min(0.95, +(base.critRate + (s.statLv.critRate - 1) * 0.02 + gearCrit +
    ((tal && talSt?.owned && tal.critRateBonus) ? tal.critRateBonus * talSt.evoTier : 0)).toFixed(3));


  const critDmg = +(base.critDmg + (s.statLv.critDmg - 1) * 0.12 +
    ((pet && petSt?.owned && pet.critDmgBonus) ? pet.critDmgBonus * petMult : 0) +
    ((tal && talSt?.owned && tal.critDmgBonus) ? tal.critDmgBonus * talSt.evoTier : 0)).toFixed(2);


  const elemAtkBonus = { hoa: 0, thuy: 0, moc: 0, kim: 0, tho: 0 };
  if (tal && talSt?.owned) elemAtkBonus[tal.elem] += (tal.elemAtk || 0) * talTierMult;


  return {
    hp: Math.round(hp), atk: Math.round(atk * (1 + buffAtk)), def: Math.round(def * (1 + buffDef)),
    regen, spd, critRate, critDmg,
    pen: (tal && talSt?.owned && tal.penBonus) ? Math.min(0.95, tal.penBonus * talSt.evoTier) : 0,
    elemAtkBonus
  };
};


window.getActiveSynergies = function () {
  const eq = window.gameState.equippedSkills.filter(Boolean);
  return window.SKILLS_DATA.synergies.filter(syn => eq.includes(syn.a) && eq.includes(syn.b));
};


window.getSkillEffectiveData = function (skillId) {
  const def = window.SKILLS_DATA.skills.find(x => x.id === skillId);
  const st = window.gameState.skills[skillId] || { owned: false, lv: 1, battleXp: 0, evoStage: 0, branch: null };
  let name = def.baseName, mult = def.mult + (st.lv - 1) * (def.perLv.mult || 0.07);
  let mode = def.mode, splash = 1, splashMult = 0.65, hits = 1;
  let pen = (def.perLv.pen || 0) * (st.lv - 1), stun = 0, leach = (def.perLv.leach || 0) * (st.lv - 1);
  let shieldPct = (def.perLv.shieldPct || 0) * (st.lv - 1), healPct = 0;
  let critRate = (def.perLv.critRate || 0) * (st.lv - 1), critDmg = (def.perLv.critDmg || 0) * (st.lv - 1);
  let sureCritAboveHp = 0, vuln = 0;


  [def.evo1?.[st.branch], def.evo2?.[st.branch]].forEach((evo, idx) => {
    const reqStage = idx + 1;
    if (st.evoStage >= reqStage && evo) {
      name = evo.name; mult += evo.multBonus || 0;
      if (evo.mode) mode = evo.mode;
      if (evo.splash) splash = evo.splash;
      if (evo.splashMult) splashMult = evo.splashMult;
      if (evo.hits) hits = evo.hits;
      if (evo.pen) pen += evo.pen;
      if (evo.stun) stun += evo.stun;
      if (evo.leach) leach += evo.leach;
      if (evo.shieldPct) shieldPct += evo.shieldPct;
      if (evo.healPct) healPct += evo.healPct;
      if (evo.critDmgBonus) critDmg += evo.critDmgBonus;
      if (evo.critRateBonus) critRate += evo.critRateBonus;
      if (evo.sureCritAboveHp) sureCritAboveHp = evo.sureCritAboveHp;
      if (evo.vuln) vuln = evo.vuln;
    }
  });


  window.getActiveSynergies().forEach(syn => {
    if (syn.a === skillId || syn.b === skillId) {
      mult += syn.bonusDmg || 0; critDmg += syn.bonusCritDmg || 0;
      stun += syn.bonusStun || 0; pen += syn.bonusPen || 0;
      shieldPct += syn.bonusShield || 0; healPct += syn.bonusHeal || 0;
    }
  });


  return { def, st, name, mult, mode, splash, splashMult, hits, pen, stun, leach, shieldPct, healPct, critRate, critDmg, sureCritAboveHp, vuln };
};