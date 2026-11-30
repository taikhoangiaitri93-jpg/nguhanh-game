window.ITEMS_DATA = {
  qualities: [
    { q: 0, name: 'Phàm',  color: '#cbd5e1', mult: 1.0 },
    { q: 1, name: 'Linh',  color: '#4ade80', mult: 1.45 },
    { q: 2, name: 'Huyền', color: '#60a5fa', mult: 2.05 },
    { q: 3, name: 'Địa',   color: '#c084fc', mult: 2.9 },
    { q: 4, name: 'Thiên', color: '#fb923c', mult: 4.1 },
    { q: 5, name: 'Thần',  color: '#f87171', mult: 5.8 }
  ],
  equipSlots: [
    { key: 'weapon', name: 'Pháp Khí',  icon: '🗡️', bonusLabel: 'ATK' },
    { key: 'armor',  name: 'Đạo Bào',   icon: '🧥', bonusLabel: 'HP + DEF' },
    { key: 'ring',   name: 'Nhẫn Linh', icon: '💍', bonusLabel: 'CRIT RATE' },
    { key: 'boots',  name: 'Hài Phong', icon: '👢', bonusLabel: 'SPD' }
  ],
  pets: [
    { id: 'pet_hoa',  elem: 'hoa',  name: 'Hỏa Kỳ Lân',  icon: '🐉', cd: 3.0, mult: 1.5, atkFlat: 10, hpFlat: 80,  skillName: 'Liệt Hỏa Trảo',   skillDesc: 'Bổ mục tiêu đầu gây 150% ATK.' },
    { id: 'pet_thuy', elem: 'thuy', name: 'Huyền Quy',   icon: '🐢', cd: 3.5, mult: 1.1, defFlat: 15, hpFlat: 140, skillName: 'Huyền Giáp Chấn',  skillDesc: 'Tạo khiên 8% HP & sát thương lan.' },
    { id: 'pet_moc',  elem: 'moc',  name: 'Linh Hồ Mộc', icon: '🦊', cd: 2.8, mult: 1.3, regenFlat: 6, atkFlat: 8,  skillName: 'Hồ Hỏa Linh Châu',skillDesc: 'Hồi 3% HP & gây sát thương.' },
    { id: 'pet_kim',  elem: 'kim',  name: 'Bạch Hổ Kim', icon: '🐯', cd: 2.6, mult: 1.6, critDmgBonus: 0.18, atkFlat: 12, skillName: 'Kim Phong Trảm', skillDesc: 'Vồ chí mạng mạnh.' },
    { id: 'pet_tho',  elem: 'tho',  name: 'Nham Ngưu',   icon: '🐃', cd: 3.2, mult: 1.35, defFlat: 18, stun: 0.7, skillName: 'Địa Ngưu Đụng',   skillDesc: 'Húc choáng mục tiêu 0.7s.' }
  ],
  buffs: [
    { id: 'b_atk', name: 'Thần Lực gia tăng', desc: '+30% ATK trong 60s', costGold: 120, dur: 60 },
    { id: 'b_spd', name: 'Thần Tốc gia tốc',  desc: '+25% SPD trong 60s', costGold: 120, dur: 60 },
    { id: 'b_def', name: 'Kim Thân hộ thể',   desc: '+40% DEF trong 60s', costGold: 120, dur: 60 }
  ],
  quests: [
    { id: 'q_kill_10', type: 'daily',   title: 'Hạ 10 quái vật',            target: 10, rewardGold: 120 },
    { id: 'q_sum_5',   type: 'daily',   title: 'Thực hiện 5 lần triệu hồi', target: 5,  rewardGold: 150 },
    { id: 'q_st_5',    type: 'weekly',  title: 'Vượt qua Ải 5',             target: 5,  rewardGold: 300 },
    { id: 'q_lv_5',    type: 'achieve', title: 'Thành tựu: Đạt Lv.5',       target: 5,  rewardGold: 400 }
  ]
};