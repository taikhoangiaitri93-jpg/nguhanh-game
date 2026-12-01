window.DEFAULT_PICS = (function () {
  function makeSvg(bg, label, emoji) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="18" fill="${bg}"/>
      <text x="48" y="48" text-anchor="middle" font-size="30">${emoji}</text>
      <text x="48" y="82" text-anchor="middle" fill="#fff" font-size="11" font-family="Arial,sans-serif" font-weight="bold">${label}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }
  return {
    player: makeSvg('#2563eb', 'PHÁP SƯ', '🧙'),
    mob:    makeSvg('#be123c', 'YÊU QUÁI', '👾'),
    boss:   makeSvg('#991b1b', 'MA BOSS', '👹')
  };
})();


window.gameState = {
  gold: 180, exp: 0, level: 1,
  skillStone: 2, talentStone: 2, ore: 50,
  stage: 1, wave: 1, isBoss: false, bossTimeLeft: 30,
  mode: 'stage', dungeonLabel: '', tier: 1,
  statLv: { hp: 1, atk: 1, def: 1, regen: 1, spd: 1, critRate: 1, critDmg: 1 },
  equippedGear: {
    weapon: { lv: 1, q: 0, star: 0 },
    armor:  { lv: 1, q: 0, star: 0 },
    ring:   { lv: 1, q: 0, star: 0 },
    boots:  { lv: 1, q: 0, star: 0 }
  },
  gearBag: [{ uid: 'g_init_1', slot: 'weapon', lv: 1, q: 1, star: 0 }],
  gearSummonXp: 0, gearSummonLv: 1,
  pets: {}, equippedPet: null,   selectedSkillId: null,
  pendingReplaceSkillId: null,
  selectedTalentId: null,
  selectedCompanionId: null,
petCdTimer: 0, petSummonXp: 0, petSummonLv: 1,
  skills: {}, equippedSkills: ['hoa_cau', null, null, null, null], skillCooldowns: [0, 0, 0, 0, 0],
  talents: {}, equippedTalent: 't_hoa_1',
  activeBuffs: {}, killsCount: 0, summonCount: 0, claimedQuests: {},
  customPics: { player: '', mob: '', boss: '' }, autoSave: true,  soundEnabled: true,
  playerHp: 500, playerShield: 0, enemies: [], bossAtkTimer: 5,
  mainTab: 'stats', skillSubTab: 'active', elemFilter: 'all', subtoolView: null, questSubTab: 'daily'
};


window.getPic = function (type) {
  return (window.gameState.customPics && window.gameState.customPics[type]) || window.DEFAULT_PICS[type];
};


window.saveProgress = function () {
  const s = window.gameState;
  if (!s.autoSave) return;
  try {
    localStorage.setItem('nguhanh_mod_save_v1', JSON.stringify({
      gold: s.gold, exp: s.exp, level: s.level,
      skillStone: s.skillStone, talentStone: s.talentStone, ore: s.ore,
      stage: s.stage, wave: s.wave, tier: s.tier, statLv: s.statLv,
      equippedGear: s.equippedGear, gearBag: s.gearBag,
      gearSummonXp: s.gearSummonXp, gearSummonLv: s.gearSummonLv,
      pets: s.pets, equippedPet: s.equippedPet, petSummonXp: s.petSummonXp, petSummonLv: s.petSummonLv,
      skills: s.skills, equippedSkills: s.equippedSkills,
      talents: s.talents, equippedTalent: s.equippedTalent,
      activeBuffs: s.activeBuffs, killsCount: s.killsCount, summonCount: s.summonCount,
      claimedQuests: s.claimedQuests, customPics: s.customPics, autoSave: s.autoSave, soundEnabled: s.soundEnabled
    }));
  } catch (e) {}
};


window.initGameState = function () {
  const s = window.gameState;
  window.SKILLS_DATA.skills.forEach(sk => {
    s.skills[sk.id] = { owned: sk.id === 'hoa_cau', lv: 1, battleXp: 0, evoStage: 0, branch: null };
  });
  window.SKILLS_DATA.talents.forEach(tl => {
    s.talents[tl.id] = { owned: tl.id === 't_hoa_1', lv: 1, battleXp: 0, evoTier: 1 };
  });
  window.ITEMS_DATA.pets.forEach(pt => {
    s.pets[pt.id] = { owned: false, lv: 1, q: 0, star: 0 };
  });
  try {
    const raw = localStorage.getItem('nguhanh_mod_save_v1');
    if (raw) Object.assign(s, JSON.parse(raw));
  } catch (e) {}
  s.playerHp = window.getComputedStats().hp;
};