window.renderStatsTab = function (box) {
  const s = window.gameState;
  const st = window.getComputedStats();
  const tierInfo = window.GAME_CONFIG.tiers.find(t => t.tier === s.tier) || window.GAME_CONFIG.tiers[0];
  const valMap = { hp: st.hp, atk: st.atk, def: st.def, regen: st.regen, spd: st.spd, critRate: (st.critRate * 100).toFixed(1) + '%', critDmg: (st.critDmg * 100).toFixed(0) + '%' };


  const head = `<div class="card"><b>🧙 Lv.${s.level}</b> • Bậc: <span style="color:#fde047;">${tierInfo.name} (${s.tier})</span> • EXP: ${s.exp}/${s.level * 30}</div>`;
  const rows = window.GAME_CONFIG.statUpgrades.map(u => {
    const lv = s.statLv[u.key];
    const cost = Math.round(u.baseCost * Math.pow(1.22, lv - 1));
    return `<div class="card row">
      <div><b>${u.label}</b>: <span style="color:var(--exp);">${valMap[u.key]}</span><div class="muted">Cấp nâng: Lv.${lv}</div></div>
      <button class="btn btn-gold" type="button" ${s.gold < cost ? 'disabled' : ''} data-up-stat="${u.key}" data-cost="${cost}">+${lv} (🪙${cost})</button>
    </div>`;
  }).join('');
  box.innerHTML = head + rows;
};


window.renderTierTab = function (box) {
  const s = window.gameState;
  const cur = window.GAME_CONFIG.tiers.find(t => t.tier === s.tier) || window.GAME_CONFIG.tiers[0];
  const next = window.GAME_CONFIG.tiers.find(t => t.tier === s.tier + 1);
  const head = `<div class="card"><b>🎖️ Bậc hiện tại: ${cur.name} (Bậc ${cur.tier})</b><div class="muted">+${cur.atk} ATK • +${cur.hp} HP • +${cur.def} DEF • +${cur.spd} SPD</div></div>`;
  if (!next) { box.innerHTML = head + `<div class="card" style="color:var(--ok);"><b>★ Đã đạt bậc tối đa!</b></div>`; return; }


  const can = s.stage >= next.reqStage && s.level >= next.reqLv && s.gold >= next.goldCost && s.skillStone >= next.stoneCost;
  box.innerHTML = head + `<div class="card">
    <b>Đột phá: ${next.name} (Bậc ${next.tier})</b>
    <div class="muted" style="margin-top:4px;">Ải ${s.stage}/${next.reqStage} • Lv.${s.level}/${next.reqLv} • 🪙${next.goldCost} • 💎C ${next.stoneCost}</div>
    <div class="muted" style="color:#fde047; margin-top:4px;">Tăng: +${next.atk} ATK, +${next.hp} HP, +${next.def} DEF, +${next.spd} SPD</div>
    <button class="btn btn-evo" style="margin-top:8px;" type="button" ${!can ? 'disabled' : ''} id="breakTierBtn">⚡ Tăng Bậc</button>
  </div>`;
};