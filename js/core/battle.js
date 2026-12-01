window.spawnEntities = function () {
  const s = window.gameState;
  const sc = window.GAME_CONFIG.enemyScaling;
  const lvScale = s.mode === 'stage' ? s.stage : s.stage + 4;
  const baseHp = sc.baseHp * Math.pow(sc.hpGrowth, lvScale - 1);
  const baseAtk = sc.baseAtk * Math.pow(sc.atkGrowth, lvScale - 1);
  s.enemies = [];

  if (s.isBoss || s.mode !== 'stage') {
    s.bossTimeLeft = sc.bossTimeLimit;
    s.bossAtkTimer = 4.5;
    s.enemies.push({
      id: 'boss_main',
      name: s.mode === 'arena' ? 'Địch Thủ' : (s.mode === 'dungeon_hidden' ? 'Thủ Hộ Bí Cảnh' : `Boss Ải ${s.stage}`),
      isBoss: true,
      hp: Math.round(baseHp * sc.bossHpMult),
      maxHp: Math.round(baseHp * sc.bossHpMult),
      atk: Math.round(baseAtk * sc.bossAtkMult),
      x: 315, stunTimer: 0, vuln: 0, atkCd: 1.5
    });
    if (s.mode !== 'arena') {
      for (let i = 0; i < 2; i++) {
        s.enemies.push({
          id: 'guard_' + i, name: 'Hộ Vệ', isBoss: false,
          hp: Math.round(baseHp * 1.4), maxHp: Math.round(baseHp * 1.4),
          atk: Math.round(baseAtk * 0.9), x: 368, bottomOffset: 58 + i * 54,
          stunTimer: 0, vuln: 0, atkCd: 1.8 + i * 0.3
        });
      }
    }
  } else {
    const count = Math.floor(Math.random() * 3) + 3;
    const coords = [{ x: 265, b: 58 }, { x: 315, b: 58 }, { x: 365, b: 58 }, { x: 290, b: 112 }, { x: 345, b: 112 }];
    for (let i = 0; i < count; i++) {
      const pos = coords[i] || { x: 300, b: 58 };
      s.enemies.push({
        id: 'm_' + i + '_' + Math.random(), name: 'Quái', isBoss: false,
        hp: Math.round(baseHp), maxHp: Math.round(baseHp),
        atk: Math.round(baseAtk), x: pos.x, bottomOffset: pos.b,
        stunTimer: 0, vuln: 0, atkCd: 1.4 + i * 0.25
      });
    }
  }
  window.renderArenaStatic();
};

window.returnToStage = function () {
  const s = window.gameState;
  s.mode = 'stage'; s.isBoss = false; s.dungeonLabel = '';
  s.playerHp = window.getComputedStats().hp;
  window.spawnEntities();
};

function levelUpSkillIfReady(st) {
  while (st.owned && st.lv < 10 && st.battleXp >= st.lv * 100) {
    st.battleXp -= st.lv * 100;
    st.lv += 1;
  }
}

function gainBattleXp() {
  const s = window.gameState;
  s.equippedSkills.forEach(sid => {
    if (!sid) return;
    const st = s.skills[sid];
    if (!st || !st.owned || st.lv >= 10) return;
    st.battleXp += 25;
    const prevLv = st.lv;
    levelUpSkillIfReady(st);
    if (st.lv > prevLv) {
      const skName = window.SKILLS_DATA.skills.find(x => x.id === sid)?.baseName || sid;
      window.spawnDmgText(72, 165, `${skName} Lv.${st.lv}!`, '#38bdf8');
    }
  });
  const tst = s.talents[s.equippedTalent];
  if (tst?.owned) {
    tst.battleXp += 20;
    if (tst.battleXp >= tst.lv * 120) { tst.battleXp -= tst.lv * 120; tst.lv += 1; }
  }
}

function handleBossDrops(s, enemy) {
  // 1. Rớt ngẫu nhiên Kỹ năng
  const allSkills = window.SKILLS_DATA.skills;
  const pickedSkill = allSkills[Math.floor(Math.random() * allSkills.length)];
  const skState = s.skills[pickedSkill.id];
  if (skState) {
    if (!skState.owned) {
      skState.owned = true;
      skState.battleXp += 30;
      window.spawnDmgText(enemy.x, 95, `Rớt kỹ năng: ${pickedSkill.baseName}!`, '#38bdf8');
    } else {
      skState.battleXp += 60;
      levelUpSkillIfReady(skState);
      window.spawnDmgText(enemy.x, 95, `+EXP ${pickedSkill.baseName}`, '#38bdf8');
    }
  }

  // 2. Rớt ngẫu nhiên Trang bị
  const slots = window.ITEMS_DATA.equipSlots;
  const pickedSlot = slots[Math.floor(Math.random() * slots.length)];
  const roll = Math.random() * 100 + Math.min(35, s.stage * 2);
  const q = roll > 94 ? 5 : roll > 84 ? 4 : roll > 66 ? 3 : roll > 40 ? 2 : 1;
  const qName = window.ITEMS_DATA.qualities[q]?.name || 'Linh';
  s.gearBag.push({
    uid: 'boss_g_' + Date.now() + '_' + Math.random(),
    slot: pickedSlot.key,
    lv: Math.max(1, s.stage),
    q,
    star: 0
  });
  window.spawnDmgText(enemy.x, 118, `Rớt đồ [${qName}] ${pickedSlot.name}!`, window.ITEMS_DATA.qualities[q]?.color || '#4ade80');
  window.GameSound?.bossDrop();
}

function dealDamageToEnemy(enemy, rawDmg, stats, penBonus, critRateBonus, critDmgBonus, sureCritAboveHp, stunDur, vulnAdd) {
  const s = window.gameState;
  if (!enemy || enemy.hp <= 0) return;
  if (vulnAdd) enemy.vuln = Math.max(enemy.vuln, vulnAdd);
  if (stunDur) enemy.stunTimer = Math.max(enemy.stunTimer, stunDur);

  const effDef = Math.max(0, (s.stage * 2) * (1 - Math.min(0.95, stats.pen + (penBonus || 0))));
  const isCrit = (sureCritAboveHp && (enemy.hp / enemy.maxHp) >= sureCritAboveHp) ||
    (Math.random() < Math.min(1, stats.critRate + (critRateBonus || 0)));
  const finalDmg = Math.max(1, Math.round(rawDmg * (100 / (100 + effDef)) * (isCrit ? (stats.critDmg + (critDmgBonus || 0)) : 1) * (1 + (enemy.vuln || 0))));
  enemy.hp -= finalDmg;
const targetEl = document.querySelector(`[data-enemy-id="${enemy.id}"]`);
window.GameVisuals?.flashEntity(targetEl, 'hit-flash', 140);
  window.GameSound?.hit(Boolean(isCrit));


  window.spawnDmgText(enemy.x, enemy.isBoss ? 140 : (enemy.bottomOffset > 90 ? 130 : 185), (isCrit ? '💥' : '') + finalDmg, isCrit ? '#fde047' : '#fff');

  if (enemy.hp <= 0) {
    s.killsCount += 1;
    const resMult = s.mode === 'dungeon_res' ? 3 : 1;
    const oreMult = s.mode === 'dungeon_equip' ? 4 : 1;
    s.gold += Math.max(5, Math.round((enemy.isBoss ? 180 : 12) * Math.pow(1.12, s.stage - 1) * resMult));
    s.exp += Math.max(4, Math.round((enemy.isBoss ? 90 : 8) * Math.pow(1.10, s.stage - 1) * resMult));
    s.ore += (enemy.isBoss ? 18 : (Math.random() < 0.35 ? 3 : 0)) * oreMult;

    if (enemy.isBoss) {
      s.skillStone += 1;
      s.talentStone += 1;
      handleBossDrops(s, enemy);
      if (s.mode === 'dungeon_hidden') {
        const locked = window.SKILLS_DATA.skills.filter(sk => !s.skills[sk.id]?.owned);
        const targetSkill = locked.length ? locked[0] : window.SKILLS_DATA.skills[Math.floor(Math.random() * window.SKILLS_DATA.skills.length)];
        s.skills[targetSkill.id].owned = true;
        s.skills[targetSkill.id].battleXp += 80;
        levelUpSkillIfReady(s.skills[targetSkill.id]);
      }
      if (s.mode === 'dungeon_equip') {
        const slot = window.ITEMS_DATA.equipSlots[Math.floor(Math.random() * window.ITEMS_DATA.equipSlots.length)].key;
        const q = Math.min(5, Math.floor(s.stage / 6) + 1);
        s.gearBag.push({ uid: 'g_' + Date.now() + '_' + Math.random(), slot, lv: s.stage, q, star: 0 });
      }
    }

    while (s.exp >= s.level * 30) { s.exp -= s.level * 30; s.level += 1; }
    window.saveProgress();
  }
}

function castSkill(slotIdx, stats) {
  const s = window.gameState;
  const sid = s.equippedSkills[slotIdx];
  if (!sid) return;
  const data = window.getSkillEffectiveData(sid);
window.GameSound?.skillCast(data?.def?.elem);
  const baseAttack = stats.atk * (1 + (stats.elemAtkBonus[data.def.elem] || 0));

  const pEl = document.getElementById('playerEntity');
  if (pEl) { pEl.classList.add('lunge-right'); setTimeout(() => pEl.classList.remove('lunge-right'), 140); }

  if (data.healPct > 0) s.playerHp = Math.min(stats.hp, s.playerHp + Math.round(stats.hp * data.healPct));
  if (data.shieldPct > 0) s.playerShield = Math.min(stats.hp * 0.6, s.playerShield + Math.round(stats.hp * data.shieldPct));

  const alive = s.enemies.filter(e => e.hp > 0);
  if (!alive.length) return;
  const front = alive[0];
  window.spawnProjectile(92, 210, front.x, front.bottomOffset > 90 ? 155 : 210, window.SKILLS_DATA.elements[data.def.elem].color);

  for (let h = 0; h < data.hits; h++) {
    const dmg = baseAttack * data.mult;
    if (data.mode === 'aoe') {
      alive.forEach(e => dealDamageToEnemy(e, dmg, stats, data.pen, data.critRate, data.critDmg, data.sureCritAboveHp, data.stun, data.vuln));
    } else {
      dealDamageToEnemy(front, dmg, stats, data.pen, data.critRate, data.critDmg, data.sureCritAboveHp, data.stun, data.vuln);
      if (data.splash > 1) alive.slice(1, data.splash).forEach(e => dealDamageToEnemy(e, dmg * data.splashMult, stats, data.pen, data.critRate, data.critDmg, data.sureCritAboveHp, 0, data.vuln));
    }
    if (data.leach > 0) s.playerHp = Math.min(stats.hp, s.playerHp + Math.max(1, Math.round(dmg * data.leach)));
  }
  gainBattleXp();
}

function applyPlayerDamage(dmg) {
  const s = window.gameState;
  let rem = dmg;
  if (s.playerShield > 0) { const abs = Math.min(s.playerShield, rem); s.playerShield -= abs; rem -= abs; }
  s.playerHp -= rem;
const pEl = document.getElementById('playerEntity');
window.GameVisuals?.flashEntity(pEl, 'hurt-flash', 160);
window.GameSound?.hurt();
  if (s.playerHp <= 0) {
    s.playerHp = window.getComputedStats().hp; s.playerShield = 0;
    if (s.mode !== 'stage') window.returnToStage();
    else { s.isBoss = false; s.wave = 1; window.spawnEntities(); }
  }
}

let lastTime = performance.now();
window.gameLoop = function (now) {
  const dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  const s = window.gameState;
  const stats = window.getComputedStats();

  Object.keys(s.activeBuffs).forEach(k => { if (s.activeBuffs[k] > 0) s.activeBuffs[k] = Math.max(0, s.activeBuffs[k] - dt); });
  s.playerHp = Math.min(stats.hp, s.playerHp + stats.regen * dt);

  const slots = window.unlockedSkillSlots();
  for (let i = 0; i < 5; i++) {
    const sid = s.equippedSkills[i];
    if (!sid || i >= slots) continue;
    const data = window.getSkillEffectiveData(sid);
    s.skillCooldowns[i] += dt;
    if (s.skillCooldowns[i] >= Math.max(0.25, data.def.cd / stats.spd)) { s.skillCooldowns[i] = 0; castSkill(i, stats); }
  }

  if (s.isBoss || s.mode !== 'stage') {
    s.bossTimeLeft -= dt; s.bossAtkTimer -= dt;
    if (s.bossAtkTimer <= 0) {
      s.bossAtkTimer = 4.5;
      const boss = s.enemies.find(e => e.isBoss && e.hp > 0);
      if (boss) applyPlayerDamage(Math.max(1, Math.round((boss.atk * 2) * (100 / (100 + stats.def)))));
    }
    if (s.bossTimeLeft <= 0) {
      if (s.mode !== 'stage') window.returnToStage();
      else { s.isBoss = false; s.stage = Math.max(1, s.stage - 1); s.wave = 1; s.playerHp = stats.hp; window.spawnEntities(); }
    }
  }

  s.enemies.forEach(e => {
    if (e.hp <= 0) return;
    if (e.stunTimer > 0) { e.stunTimer -= dt; return; }
    e.atkCd = (e.atkCd || 1.5) - dt;
    if (e.atkCd <= 0) { e.atkCd = 1.5; applyPlayerDamage(Math.max(1, Math.round(e.atk * (100 / (100 + stats.def))))); }
  });

  s.enemies = s.enemies.filter(e => e.hp > 0);
  if (s.enemies.length === 0) {
    if (s.mode !== 'stage') {
      if (s.mode === 'dungeon_tower') s.stage += 1;
      window.returnToStage();
    } else if (s.isBoss) {
      s.isBoss = false;
      s.stage += 1;
      s.wave = 1;
      s.playerHp = stats.hp;
      window.spawnEntities();
    } else if (s.wave < window.GAME_CONFIG.enemyScaling.wavesPerStage) {
      s.wave += 1;
      window.spawnEntities();
    } else {
      // Hết đợt quái của ải: tự động bước vào đợt Boss của ải thay vì bắt bấm nút đánh Boss ải 10
      s.isBoss = true;
      s.playerHp = stats.hp;
      window.spawnEntities();
    }
    window.saveProgress();
  }

  window.renderHud(stats);
  requestAnimationFrame(window.gameLoop);
};
