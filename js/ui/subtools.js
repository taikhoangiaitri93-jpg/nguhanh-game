window.renderSubtoolView = function (box) {
  const s = window.gameState;
  const closeBtn = `<button class="btn" type="button" id="exitSubtoolBtn">Đóng</button>`;


  if (s.subtoolView === 'quest') {
    const curMap = { q_kill_10: s.killsCount, q_sum_5: s.summonCount, q_st_5: s.stage, q_lv_5: s.level };
    const list = window.ITEMS_DATA.quests.filter(q => q.type === s.questSubTab);
    box.innerHTML = `<div class="row"><div class="subtabs">
      <button class="btn ${s.questSubTab==='daily'?'btn-primary':''}" type="button" data-qtab="daily">Ngày</button>
      <button class="btn ${s.questSubTab==='weekly'?'btn-primary':''}" type="button" data-qtab="weekly">Tuần</button>
      <button class="btn ${s.questSubTab==='achieve'?'btn-primary':''}" type="button" data-qtab="achieve">Thành tựu</button>
    </div>${closeBtn}</div>` + list.map(q => {
      const cur = curMap[q.id] || 0;
      const done = cur >= q.target && !s.claimedQuests[q.id];
      return `<div class="card row"><div><b>${q.title}</b> (${Math.min(cur, q.target)}/${q.target})<div class="muted" style="color:var(--gold);">Thưởng: 🪙${q.rewardGold}</div></div>
      <button class="btn btn-gold" type="button" ${!done ? 'disabled' : ''} data-claim-q="${q.id}" data-qgold="${q.rewardGold}">${s.claimedQuests[q.id] ? 'Đã nhận' : 'Nhận'}</button></div>`;
    }).join('');
  } else if (s.subtoolView === 'dungeon') {
    box.innerHTML = `<div class="row"><b>🏰 Phó Bản</b>${closeBtn}</div>
      <div class="card row"><div><b>🗼 Tháp Thí Luyện</b><div class="muted">Khiêu chiến & tăng ải.</div></div><button class="btn btn-danger" type="button" data-start-dg="dungeon_tower" data-dg-name="Tháp">Vào</button></div>
      <div class="card row"><div><b>💰 PB Tài Nguyên</b><div class="muted">x3 Vàng & EXP.</div></div><button class="btn btn-gold" type="button" data-start-dg="dungeon_res" data-dg-name="PB Tài Nguyên">Vào</button></div>
      <div class="card row"><div><b>🛡️ PB Trang Bị</b><div class="muted">x4 Tinh Thiết & rơi đồ.</div></div><button class="btn btn-primary" type="button" data-start-dg="dungeon_equip" data-dg-name="PB Trang Bị">Vào</button></div>
      <div class="card row"><div><b>🌀 Bí Cảnh Kỹ Năng Ẩn</b><div class="muted">Mở khóa kỹ năng chưa có.</div></div><button class="btn btn-evo" type="button" data-start-dg="dungeon_hidden" data-dg-name="Bí Cảnh">Vào</button></div>`;
  } else if (s.subtoolView === 'arena') {
    box.innerHTML = `<div class="row"><b>⚔️ Đấu Trường</b>${closeBtn}</div><div class="card row"><div><b>Khiêu chiến đối thủ</b></div><button class="btn btn-danger" type="button" data-start-dg="arena" data-dg-name="Đấu Trường">Đấu</button></div>`;
  } else if (s.subtoolView === 'rank') {
    const myScore = s.stage * 100 + s.level * 25;
    const ranks = [{ name: 'Kiếm Tiên', score: Math.max(2000, myScore + 700) }, { name: 'Bạn', score: myScore }, { name: 'Linh Sư', score: Math.max(100, myScore - 150) }].sort((a,b) => b.score - a.score);
    box.innerHTML = `<div class="row"><b>🏆 Bảng Xếp Hạng</b>${closeBtn}</div>` + ranks.map((r, i) => `<div class="card row"><b>#${i+1} ${r.name}</b><span style="color:var(--gold);">${r.score}</span></div>`).join('');
  } else if (s.subtoolView === 'buff') {
    box.innerHTML = `<div class="row"><b>✨ Buff Hỗ Trợ</b>${closeBtn}</div>` + window.ITEMS_DATA.buffs.map(b => {
      const rem = Math.ceil(s.activeBuffs[b.id] || 0);
      return `<div class="card row"><div><b>${b.name}</b> ${rem > 0 ? `<span style="color:var(--ok);">(${rem}s)</span>` : ''}<div class="muted">${b.desc}</div></div>
      <button class="btn btn-gold" type="button" ${s.gold < b.costGold ? 'disabled' : ''} data-buy-buff="${b.id}" data-bcost="${b.costGold}" data-bdur="${b.dur}">🪙${b.costGold}</button></div>`;
    }).join('');
  }
};


window.openSettingsModal = function () {
  const s = window.gameState;
  document.getElementById('modalBox').innerHTML = `
    <h3 style="margin:0 0 8px;">⚙️ Cài Đặt</h3>
    <div class="card" style="margin-bottom:8px;">
      <b>🖼️ Ảnh Nhân Vật & Quái</b>
      <div class="muted" style="margin-top:4px;">Ảnh Nhân Vật:</div><input type="file" accept="image/*" data-pic="player" style="font-size:11px; max-width:100%;" />
      <div class="muted" style="margin-top:6px;">Ảnh Quái:</div><input type="file" accept="image/*" data-pic="mob" style="font-size:11px; max-width:100%;" />
      <div class="muted" style="margin-top:6px;">Ảnh Boss:</div><input type="file" accept="image/*" data-pic="boss" style="font-size:11px; max-width:100%;" />
    </div>
    <div class="card" style="margin-bottom:8px;">
      <div class="row"><span>Tự động lưu</span><button class="btn ${s.autoSave ? 'btn-primary' : ''}" type="button" id="toggleSaveBtn">${s.autoSave ? 'BẬT' : 'TẮT'}</button></div>
      <div style="display:flex; gap:6px; margin-top:8px;">
        <button class="btn btn-primary" type="button" id="saveNowBtn">Lưu ngay</button>
        <button class="btn btn-danger" type="button" id="wipeSaveBtn">Xóa dữ liệu</button>
      </div>
    </div>
    <button class="btn" type="button" id="closeModalBtn">Đóng</button>
  `;
  document.getElementById('modalBackdrop').classList.add('open');
};