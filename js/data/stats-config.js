window.GAME_CONFIG = {
  baseStats: {
    hp: 500, atk: 25, def: 10, regen: 5,
    spd: 1.0, critRate: 0.05, critDmg: 1.5
  },
  statUpgrades: [
    { key: 'hp',       label: 'Máu tối đa (HP)',             baseCost: 30, perLv: 60 },
    { key: 'atk',      label: 'Tấn công (ATK)',              baseCost: 35, perLv: 6 },
    { key: 'def',      label: 'Phòng thủ (DEF)',             baseCost: 30, perLv: 4 },
    { key: 'regen',    label: 'Hồi phục /s (REGEN)',         baseCost: 25, perLv: 2 },
    { key: 'spd',      label: 'Tốc độ (SPD)',                baseCost: 45, perLv: 0.04 },
    { key: 'critRate', label: 'Tỷ lệ chí mạng (CRIT RATE)',  baseCost: 40, perLv: 0.02 },
    { key: 'critDmg',  label: 'Sát thương chí mạng (CRIT DMG)',baseCost: 40, perLv: 0.12 }
  ],
  enemyScaling: {
    baseHp: 80, hpGrowth: 1.18,
    baseAtk: 8, atkGrowth: 1.14,
    bossHpMult: 18, bossAtkMult: 2.5,
    bossTimeLimit: 30, wavesPerStage: 10
  },
  tiers: [
    { tier: 1, name: 'Luyện Khí',  reqStage: 1,  reqLv: 1,  goldCost: 100,  stoneCost: 0, atk: 0,   hp: 0,    def: 0,  spd: 0 },
    { tier: 2, name: 'Trúc Cơ',    reqStage: 5,  reqLv: 4,  goldCost: 250,  stoneCost: 1, atk: 18,  hp: 220,  def: 12, spd: 0.05 },
    { tier: 3, name: 'Kim Đan',    reqStage: 12, reqLv: 8,  goldCost: 600,  stoneCost: 2, atk: 45,  hp: 520,  def: 28, spd: 0.10 },
    { tier: 4, name: 'Nguyên Anh', reqStage: 22, reqLv: 13, goldCost: 1400, stoneCost: 4, atk: 95,  hp: 1100, def: 55, spd: 0.16 },
    { tier: 5, name: 'Hóa Thần',   reqStage: 35, reqLv: 18, goldCost: 3000, stoneCost: 7, atk: 180, hp: 2200, def: 95, spd: 0.24 }
  ]
};