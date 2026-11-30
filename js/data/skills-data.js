window.SKILLS_DATA = {
  elements: {
    hoa:  { name: 'Hỏa',  cls: 'e-hoa',  color: '#ef4444' },
    thuy: { name: 'Thủy', cls: 'e-thuy', color: '#0ea5e9' },
    moc:  { name: 'Mộc',  cls: 'e-moc',  color: '#22c55e' },
    kim:  { name: 'Kim',  cls: 'e-kim',  color: '#eab308' },
    tho:  { name: 'Thổ',  cls: 'e-tho',  color: '#b45309' }
  },
  skills: [
    { id: 'hoa_cau', elem: 'hoa', baseName: 'Hỏa Cầu Thuật', cd: 1.5, mult: 1.4, mode: 'single', desc: 'Cầu lửa đơn mục tiêu, tăng chí mạng riêng.', perLv: { critRate: 0.02, critDmg: 0.05 },
      evo1: { A: { name: 'Viêm Long Đạn', desc: 'Xuyên 30% giáp', pen: 0.3, multBonus: 0.25 }, B: { name: 'Bạo Liệt Hỏa Cầu', desc: 'Nổ lan 3 quái', splash: 3, splashMult: 0.65 } },
      evo2: { A: { name: 'Thái Dương Thần Pháo', desc: 'Chí mạng nếu HP >70%', sureCritAboveHp: 0.7, multBonus: 0.6 }, B: { name: 'Thiên Thạch Hủy Diệt', desc: 'Nổ toàn đợt quái', splash: 99, splashMult: 0.9, multBonus: 0.5 } }
    },
    { id: 'hoa_tuong', elem: 'hoa', baseName: 'Hỏa Tường', cd: 2.6, mult: 1.1, mode: 'aoe', desc: 'Tường lửa thiêu đốt hàng quái.', perLv: { critDmg: 0.06 },
      evo1: { A: { name: 'Lò Luyện Ngục', desc: 'Dồn 1 mục tiêu', mode: 'single', multBonus: 0.45 }, B: { name: 'Biển Lửa Lan Tràn', desc: 'Tăng sát thương lan', multBonus: 0.35 } },
      evo2: { A: { name: 'Hỏa Ngục Tỏa Hồn', desc: 'Đốt thêm 4% HP tối đa', hpPctDmg: 0.04 }, B: { name: 'Phần Thiên Chi Hỏa', desc: 'Bùng nổ toàn sân', multBonus: 0.85 } }
    },
    { id: 'bao_viem_tram', elem: 'hoa', baseName: 'Bạo Viêm Trảm', cd: 2.0, mult: 1.5, mode: 'single', desc: 'Chém sóng lửa chí mạng.', perLv: { critRate: 0.025 },
      evo1: { A: { name: 'Trảm Viêm Kiếm', desc: '+25% CRIT DMG chiêu', critDmgBonus: 0.25 }, B: { name: 'Sóng Nhiệt Xung Kích', desc: 'Chém lan 3 quái', splash: 3, splashMult: 0.6 } },
      evo2: { A: { name: 'Phượng Hoàng Niết Bàn', desc: 'Hồi 6% HP + sát thương lớn', healPct: 0.06, multBonus: 0.65 }, B: { name: 'Hỏa Long Bạo Phát', desc: 'Quét toàn bộ + choáng 0.8s', splash: 99, splashMult: 0.85, stun: 0.8 } }
    },
    { id: 'thuy_tien', elem: 'thuy', baseName: 'Thủy Tiễn', cd: 1.1, mult: 1.15, mode: 'single', desc: 'Tên nước tốc độ cao.', perLv: { mult: 0.06 },
      evo1: { A: { name: 'Xuyên Tâm Thủy Tiễn', desc: 'Bắn 2 mũi vào 1 quái', hits: 2, pen: 0.25 }, B: { name: 'Mưa Tên Băng', desc: 'Bắn lan toàn đợt', splash: 99, splashMult: 0.6 } },
      evo2: { A: { name: 'Thủy Thần Chi Mâu', desc: '3 mũi xuyên 50% giáp', hits: 3, pen: 0.5, multBonus: 0.3 }, B: { name: 'Vạn Tiễn Quy Hải', desc: 'Quét toàn đợt quái', splash: 99, splashMult: 0.95, multBonus: 0.4 } }
    },
    { id: 'han_bang_chuong', elem: 'thuy', baseName: 'Hàn Băng Chưởng', cd: 2.2, mult: 1.25, mode: 'aoe', desc: 'Chưởng băng làm chậm & sát thương.', perLv: { mult: 0.07 },
      evo1: { A: { name: 'Băng Phong Tỏa', desc: 'Đóng băng 1 quái 1.2s', mode: 'single', stun: 1.2, multBonus: 0.35 }, B: { name: 'Bão Tuyết', desc: 'Sát thương lan toàn bộ', multBonus: 0.3 } },
      evo2: { A: { name: 'Tuyệt Đối Linh Độ', desc: 'Đóng băng 1.8s + dễ tổn thương', stun: 1.8, vuln: 0.25, multBonus: 0.5 }, B: { name: 'Kỷ Băng Hà', desc: 'Đóng băng toàn bộ + phá giáp', stun: 1.2, pen: 0.35, multBonus: 0.6 } }
    },
    { id: 'thuy_trieu', elem: 'thuy', baseName: 'Thủy Triều', cd: 2.5, mult: 1.35, mode: 'aoe', desc: 'Sóng nước cuốn trôi đợt quái.', perLv: { mult: 0.08 },
      evo1: { A: { name: 'Xoáy Nước Hấp Tinh', desc: 'Hút máu 8% sát thương', mode: 'single', leach: 0.08, multBonus: 0.3 }, B: { name: 'Sóng Thần', desc: 'Sóng lớn toàn đợt', multBonus: 0.35 } },
      evo2: { A: { name: 'Hắc Thủy Thâm Uyên', desc: 'Hút 15% + khiên 8% HP', leach: 0.15, shieldPct: 0.08, multBonus: 0.55 }, B: { name: 'Nộ Hải Cuồng Đào', desc: 'Sóng thần sát thương lớn', multBonus: 0.85 } }
    },
    { id: 'doc_dang', elem: 'moc', baseName: 'Độc Đằng', cd: 2.0, mult: 1.2, mode: 'single', desc: 'Dây leo độc tấn công mục tiêu.', perLv: { mult: 0.07 },
      evo1: { A: { name: 'Ký Sinh Độc Đằng', desc: 'Sát thương đơn mạnh', multBonus: 0.35 }, B: { name: 'Rừng Gai Độc', desc: 'Lan 3 quái', splash: 3, splashMult: 0.65 } },
      evo2: { A: { name: 'Vạn Độc Phệ Tâm', desc: 'Sát thương mục tiêu đầu cực cao', multBonus: 0.75 }, B: { name: 'Thiên La Địa Võng', desc: 'Quét toàn bộ đợt quái', splash: 99, splashMult: 0.8, multBonus: 0.45 } }
    },
    { id: 'phi_diep_tram', elem: 'moc', baseName: 'Phi Diệp Trảm', cd: 1.4, mult: 1.2, mode: 'single', desc: 'Phóng phi diệp hút máu.', perLv: { leach: 0.01 },
      evo1: { A: { name: 'Huyết Diệp Tiễn', desc: 'Hút máu +10%', leach: 0.1, multBonus: 0.25 }, B: { name: 'Bão Lá Sắc', desc: '2 đợt lan 3 quái', hits: 2, splash: 3, splashMult: 0.5 } },
      evo2: { A: { name: 'Thần Mộc Hấp Huyết', desc: 'Hút 20% + hồi 4% HP', leach: 0.2, healPct: 0.04, multBonus: 0.55 }, B: { name: 'Vạn Diệp Phi Hoa', desc: 'Quét toàn bộ đợt quái', splash: 99, splashMult: 0.9, multBonus: 0.5 } }
    },
    { id: 'chuong_khi', elem: 'moc', baseName: 'Chướng Khí', cd: 2.4, mult: 1.1, mode: 'aoe', desc: 'Chướng khí độc diện rộng.', perLv: { mult: 0.07 },
      evo1: { A: { name: 'Ăn Mòn Giáp', desc: 'Xuyên 30% giáp mục tiêu đầu', pen: 0.3, multBonus: 0.25 }, B: { name: 'Ôn Dịch Lan Truyền', desc: 'Mở rộng sát thương toàn bộ', multBonus: 0.35 } },
      evo2: { A: { name: 'Hủ Cốt Độc Vụ', desc: 'Xuyên 55% giáp + sát thương cao', pen: 0.55, multBonus: 0.65 }, B: { name: 'Tử Vong Chi Vụ', desc: 'Bùng nổ toàn bộ đợt quái', multBonus: 0.85 } }
    },
    { id: 'phi_kiem_thuat', elem: 'kim', baseName: 'Phi Kiếm Thuật', cd: 1.2, mult: 1.35, mode: 'single', desc: 'Phóng kiếm xuyên giáp.', perLv: { pen: 0.02 },
      evo1: { A: { name: 'Phá Giáp Kiếm', desc: 'Xuyên thêm 35% giáp', pen: 0.35, multBonus: 0.25 }, B: { name: 'Vạn Kiếm Quy Tông', desc: 'Phóng 2 kiếm', hits: 2, multBonus: 0.2 } },
      evo2: { A: { name: 'Trảm Tiên Phi Đao', desc: 'Xuyên 75% giáp + 35% CRIT DMG', pen: 0.75, critDmgBonus: 0.35, multBonus: 0.5 }, B: { name: 'Kiếm Vũ Cửu Thiên', desc: 'Mưa kiếm toàn bộ quái', splash: 99, splashMult: 0.9, multBonus: 0.55 } }
    },
    { id: 'kim_cang_trao', elem: 'kim', baseName: 'Kim Cang Tráo', cd: 2.8, mult: 1.15, mode: 'aoe', desc: 'Khiên kim loại & chấn động.', perLv: { shieldPct: 0.01 },
      evo1: { A: { name: 'Bất Hoại Kim Thân', desc: 'Khiên 10% HP + tăng sát thương', shieldPct: 0.1, multBonus: 0.35 }, B: { name: 'Gai Kim Loại', desc: 'Khiên 8% HP + sát thương lan', shieldPct: 0.08, multBonus: 0.3 } },
      evo2: { A: { name: 'Chiến Thần Hộ Thể', desc: 'Khiên 20% HP + bạo kích mạnh', shieldPct: 0.2, critDmgBonus: 0.4, multBonus: 0.6 }, B: { name: 'Phản Chấn Cực Hạn', desc: 'Khiên 18% HP + sát thương lớn', shieldPct: 0.18, multBonus: 0.8 } }
    },
    { id: 'loi_kim_tram', elem: 'kim', baseName: 'Lôi Kim Trảm', cd: 1.3, mult: 1.3, mode: 'single', desc: 'Trảm tia kim lôi chí mạng.', perLv: { critRate: 0.025 },
      evo1: { A: { name: 'Nhất Kích Tất Sát', desc: '+15% CRIT RATE chiêu', critRateBonus: 0.15, multBonus: 0.25 }, B: { name: 'Bão Kim Loại', desc: 'Chém lan 3 quái', splash: 3, splashMult: 0.7 } },
      evo2: { A: { name: 'Quang Tốc Trảm', desc: '+30% CRIT RATE & +40% CRIT DMG', critRateBonus: 0.3, critDmgBonus: 0.4, multBonus: 0.5 }, B: { name: 'Thiên La Kiếm Trận', desc: 'Quét toàn bộ đợt quái', splash: 99, splashMult: 0.95, multBonus: 0.6 } }
    },
    { id: 'nham_thach_kich', elem: 'tho', baseName: 'Nham Thạch Kích', cd: 2.1, mult: 1.45, mode: 'single', desc: 'Ném nham thạch gây choáng.', perLv: { mult: 0.08 },
      evo1: { A: { name: 'Thiên Thạch Trọng Kích', desc: 'Choáng 1.0s + sát thương', stun: 1.0, multBonus: 0.35 }, B: { name: 'Mưa Đá', desc: 'Sát thương lan 3 quái', splash: 3, splashMult: 0.75 } },
      evo2: { A: { name: 'Sơn Băng Địa Liệt', desc: 'Choáng 1.6s + sát thương cực lớn', stun: 1.6, multBonus: 0.75 }, B: { name: 'Vẫn Thạch Trận', desc: 'Mưa đá toàn bộ + choáng 0.8s', splash: 99, splashMult: 0.9, stun: 0.8, multBonus: 0.5 } }
    },
    { id: 'dia_chan', elem: 'tho', baseName: 'Địa Chấn', cd: 2.5, mult: 1.3, mode: 'aoe', desc: 'Chấn động đại địa diện rộng.', perLv: { mult: 0.07 },
      evo1: { A: { name: 'Trọng Lực Áp Chế', desc: 'Mục tiêu đầu + choáng 0.8s', mode: 'single', stun: 0.8, multBonus: 0.45 }, B: { name: 'Nứt Toác Mặt Đất', desc: 'Chấn động toàn bộ đợt quái', multBonus: 0.35 } },
      evo2: { A: { name: 'Hố Đen Trọng Lực', desc: 'Choáng 1.4s + sát thương rất lớn', stun: 1.4, multBonus: 0.85 }, B: { name: 'Đại Địa Phẫn Nộ', desc: 'Địa chấn toàn màn hình', multBonus: 0.95 } }
    },
    { id: 'thach_giap', elem: 'tho', baseName: 'Thạch Giáp', cd: 2.7, mult: 1.1, mode: 'aoe', desc: 'Thạch giáp phòng thủ & chấn động.', perLv: { shieldPct: 0.015 },
      evo1: { A: { name: 'Nham Thạch Hộ Thuẫn', desc: 'Khiên 12% HP + tăng sát thương', shieldPct: 0.12, multBonus: 0.3 }, B: { name: 'Nổ Khiên Đá', desc: 'Khiên 10% HP + sát thương lan', shieldPct: 0.1, multBonus: 0.35 } },
      evo2: { A: { name: 'Bất Động Minh Vương', desc: 'Khiên 22% HP + sát thương cao', shieldPct: 0.22, multBonus: 0.65 }, B: { name: 'Địa Tâm Bạo Phát', desc: 'Khiên 15% HP + nổ toàn quái', shieldPct: 0.15, multBonus: 0.9 } }
    }
  ],
  synergies: [
    { a: 'hoa_cau', b: 'hoa_tuong', name: 'Cộng Hưởng Nhiệt (Hỏa)', bonusDmg: 0.35, bonusCritDmg: 0.25 },
    { a: 'thuy_tien', b: 'han_bang_chuong', name: 'Mũi Tên Băng Giá (Thủy)', bonusDmg: 0.30, bonusStun: 0.4 },
    { a: 'doc_dang', b: 'chuong_khi', name: 'Ký Sinh Bùng Nổ (Mộc)', bonusDmg: 0.35 },
    { a: 'phi_kiem_thuat', b: 'loi_kim_tram', name: 'Kiếm Khí Cộng Hưởng (Kim)', bonusDmg: 0.35, bonusPen: 0.2 },
    { a: 'dia_chan', b: 'thach_giap', name: 'Giáp Gai Địa Chấn (Thổ)', bonusDmg: 0.35, bonusShield: 0.06 },
    { a: 'chuong_khi', b: 'hoa_cau', name: 'Bạo Lửa Khí Độc (Mộc + Hỏa)', bonusDmg: 0.40, bonusCritDmg: 0.2 },
    { a: 'hoa_tuong', b: 'nham_thach_kich', name: 'Dung Nham Phun Trào (Hỏa + Thổ)', bonusDmg: 0.40 },
    { a: 'dia_chan', b: 'phi_kiem_thuat', name: 'Từ Trường Kim Loại (Thổ + Kim)', bonusDmg: 0.40, bonusPen: 0.2 },
    { a: 'kim_cang_trao', b: 'thuy_trieu', name: 'Thủy Ngân Hộ Thể (Kim + Thủy)', bonusDmg: 0.35, bonusShield: 0.08 },
    { a: 'thuy_trieu', b: 'doc_dang', name: 'Rừng Rậm Sinh Trưởng (Thủy + Mộc)', bonusDmg: 0.35, bonusHeal: 0.03 }
  ],
  talents: [
    { id: 't_hoa_1', elem: 'hoa', name: 'Huyết Mạch Cuồng Viêm', desc: 'Tăng ATK Hỏa & Tốc độ', elemAtk: 0.22, spdBonus: 0.06 },
    { id: 't_hoa_2', elem: 'hoa', name: 'Thân Thể Bất Diệt', desc: 'Tăng ATK Hỏa & Phòng thủ', elemAtk: 0.20, defBonus: 18 },
    { id: 't_hoa_3', elem: 'hoa', name: 'Lò Luyện Hồn', desc: 'Tăng ATK Hỏa & CRIT DMG', elemAtk: 0.24, critDmgBonus: 0.20 },
    { id: 't_thuy_1', elem: 'thuy', name: 'Hàn Băng Sát Ý', desc: 'Tăng ATK Thủy & CRIT RATE', elemAtk: 0.22, critRateBonus: 0.05 },
    { id: 't_thuy_2', elem: 'thuy', name: 'Thủy Thần Hộ Mệnh', desc: 'Tăng ATK Thủy & Hồi phục', elemAtk: 0.20, regenBonus: 8 },
    { id: 't_thuy_3', elem: 'thuy', name: 'Dòng Chảy Bất Tận', desc: 'Tăng ATK Thủy & Tốc độ', elemAtk: 0.22, spdBonus: 0.10 },
    { id: 't_moc_1', elem: 'moc', name: 'Độc Tố Chết Chóc', desc: 'Tăng ATK Mộc & CRIT DMG', elemAtk: 0.24, critDmgBonus: 0.18 },
    { id: 't_moc_2', elem: 'moc', name: 'Trường Sinh Bất Lão', desc: 'Tăng ATK Mộc & HP tối đa', elemAtk: 0.20, hpBonus: 120 },
    { id: 't_moc_3', elem: 'moc', name: 'Lan Truyền Dịch Bệnh', desc: 'Tăng ATK Mộc & Hồi phục', elemAtk: 0.22, regenBonus: 10 },
    { id: 't_kim_1', elem: 'kim', name: 'Kiếm Tâm Thông Minh', desc: 'Tăng ATK Kim & Xuyên giáp', elemAtk: 0.24, penBonus: 0.12 },
    { id: 't_kim_2', elem: 'kim', name: 'Bất Hoại Kim Cương', desc: 'Tăng ATK Kim & Phòng thủ', elemAtk: 0.20, defBonus: 22 },
    { id: 't_kim_3', elem: 'kim', name: 'Vô Ảnh Thần Tốc', desc: 'Tăng ATK Kim & Tốc độ', elemAtk: 0.22, spdBonus: 0.09 },
    { id: 't_tho_1', elem: 'tho', name: 'Thiên Thạch Trọng Lực', desc: 'Tăng ATK Thổ & Tấn công', elemAtk: 0.24, atkBonus: 6 },
    { id: 't_tho_2', elem: 'tho', name: 'Đại Địa Vững Chãi', desc: 'Tăng ATK Thổ, HP & DEF', elemAtk: 0.20, hpBonus: 100, defBonus: 15 },
    { id: 't_tho_3', elem: 'tho', name: 'Dư Chấn Liên Hoàn', desc: 'Tăng ATK Thổ & Hồi phục', elemAtk: 0.22, regenBonus: 9 }
  ]
};