/* ==========================================================================
   QUÊ HƯƠNG ĐỊA ĐẠO — VIỄN PHƯƠNG | BÀI THUYẾT TRÌNH TƯƠNG TÁC 16:9
   Văn học hiện đại TP.HCM · Môn GDĐP Lớp 12
   Vanilla JS thuần 60fps • Persistent Morph Engine • Click chuyển slide PowerPoint
   ========================================================================== */

/* ==========================================================================
   1. CẤU HÌNH TOÀN BỘ 15 HÌNH ẢNH ĐỘC LẬP (THAY ẢNH CỤC BỘ CHỈ TRONG 5 GIÂY)
   Hướng dẫn: Tạo thư mục ./images/ cạnh file index.html, sau đó thay giá trị
   `url` bên dưới thành đường dẫn cục bộ, ví dụ: './images/bia-sach.jpg'.
   Mọi vị trí đều có sẵn `backupUrl` xác thực hoặc Áp-phích Tư liệu Bảo tàng
   tự động hiển thị nếu mất mạng — tuyệt đối không bao giờ hiện ảnh vỡ.
   ========================================================================== */
const IMAGE_CONFIG = {
  // [01] Slide 1 — Ảnh Hero chính (dọc 616x760): Không gian rừng cây & lối vào Khu di tích Địa đạo Củ Chi
  slide1Hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Cu_Chi_Tunnel_Vietnam_%2838647687955%29.jpg/1280px-Cu_Chi_Tunnel_Vietnam_%2838647687955%29.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/C%E1%BB%A7_Chi_Tunnels.jpg/1280px-C%E1%BB%A7_Chi_Tunnels.jpg',
    fallbackBadge: 'TƯ LIỆU CỦ CHI',
    fallbackTitle: 'Khu di tích Địa đạo Củ Chi',
    fallbackSubtitle: 'Rừng cây Đất Thép Thành Đồng — TP. Hồ Chí Minh',
    caption: 'Khu di tích Địa đạo Củ Chi — TP. Hồ Chí Minh',
    objectPosition: 'center 42%'
  },

  // [02] Slide 1 — Tem tư liệu góc trên phải: Đền Tưởng niệm Liệt sĩ Bến Dược · Củ Chi
  slide1Stamp: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/%C4%90%E1%BB%81n_B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_%E1%BB%9F_C%E1%BB%A7_Chi.jpg/960px-%C4%90%E1%BB%81n_B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_%E1%BB%9F_C%E1%BB%A7_Chi.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_temple.jpg/960px-B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_temple.jpg',
    fallbackTitle: 'Đền Bến Dược · Củ Chi'
  },

  // [03] Slide 1 — Ảnh lưu trữ nghiêng dán băng keo: Nắp hầm bí mật Củ Chi
  slide1Polaroid: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/20190925_Cu_Chi_tunnel_entrance.jpg/960px-20190925_Cu_Chi_tunnel_entrance.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Cu_Chi_Tunnel_Entry_%281%29.jpg/960px-Cu_Chi_Tunnel_Entry_%281%29.jpg',
    fallbackTitle: 'Nắp hầm bí mật Củ Chi'
  },

  // [04] Slide 2 — Ảnh Hero chính (ngang 696x320): Đền Tưởng niệm Liệt sĩ Bến Dược — Củ Chi
  slide2Hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Ben_Duoc_Temple_Cu_Chi_tunnel_%2839514032832%29.jpg/1280px-Ben_Duoc_Temple_Cu_Chi_tunnel_%2839514032832%29.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/%C4%90%E1%BB%81n_B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_%E1%BB%9F_C%E1%BB%A7_Chi.jpg/1280px-%C4%90%E1%BB%81n_B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_%E1%BB%9F_C%E1%BB%A7_Chi.jpg',
    fallbackBadge: 'TƯ LIỆU LỊCH SỬ',
    fallbackTitle: 'Đền Tưởng niệm Liệt sĩ Bến Dược',
    fallbackSubtitle: 'Củ Chi — Biểu tượng Đất Thép Thành Đồng',
    caption: 'Đền Tưởng niệm Liệt sĩ Bến Dược — Củ Chi',
    objectPosition: 'center 46%'
  },

  // [05] Slide 2 — Ảnh tư liệu nhỏ cạnh phần dẫn: Phù điêu gốm tư liệu Củ Chi 1948–1975
  slide2Doc: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Tranh_g%E1%BB%91m_B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_%28cropped%29.jpg/960px-Tranh_g%E1%BB%91m_B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_%28cropped%29.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Cu_Chi_Tunnels_Vietnam_war.jpg/960px-Cu_Chi_Tunnels_Vietnam_war.jpg',
    fallbackTitle: 'Tư liệu Củ Chi · 1948–1975'
  },

  // [06] Slide 3 — Chân dung tác giả Viễn Phương (dọc 540x832)
  slide3Author: {
    url: 'https://baotangvanhoc.vn/wp-content/uploads/2022/02/Nha-van-Vien-Phuong.png',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/vi/c/c9/Vienphuong2.jpg',
    fallbackBadge: 'CHÂN DUNG TÁC GIẢ',
    fallbackTitle: 'Nhà văn — Nhà thơ Viễn Phương',
    fallbackSubtitle: 'Phan Thanh Viễn (1928 – 2005) · Văn học Nam Bộ & TP.HCM',
    caption: 'Nhà văn — Nhà thơ Viễn Phương (1928 – 2005)',
    objectPosition: 'center 18%'
  },

  // [07] Slide 4 — Bìa sách Quê Hương Địa Đạo (dọc 350x526, chế độ bookMode)
  // Đã tải cục bộ từ Yandex Disk và nén chuẩn Retina 2x (740x1030, <150KB) để tải tức thì 0ms
  slide4BookCover: {
    url: './images/bia-sach-que-huong-dia-dao-1981.jpg',
    backupUrl: '',
    fallbackBadge: 'VIỄN PHƯƠNG · TRUYỆN KÝ',
    fallbackTitle: 'Quê Hương Địa Đạo',
    fallbackSubtitle: 'Ấn bản lưu trữ · NXB Văn hóa - Văn nghệ (1981)',
    caption: 'Quê Hương Địa Đạo (1981)',
    objectPosition: 'center center'
  },

  // [08] Slide 5 — Hình tượng con người Đất Thép (ngang 470x208): Tái hiện chiến sĩ du kích Củ Chi
  slide5Hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Co_Chi_Tunnels%2C_Ho_Chi_Minh_City%2C_Vietnam_%2849579810841%29.jpg/1280px-Co_Chi_Tunnels%2C_Ho_Chi_Minh_City%2C_Vietnam_%2849579810841%29.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Cu_Chi_Tunnel_Entry_%281%29.jpg/1280px-Cu_Chi_Tunnel_Entry_%281%29.jpg',
    fallbackBadge: 'TƯ LIỆU CỦ CHI',
    fallbackTitle: 'Chiến sĩ & Nhân dân Đất Thép',
    fallbackSubtitle: 'Tái hiện đời sống chiến đấu trong địa đạo Củ Chi',
    caption: 'Tái hiện chiến đấu địa đạo Củ Chi',
    objectPosition: 'center 38%'
  },

  // [09] Slide 6 — Cấu trúc & 4 chặng ký ức (ngang 470x208): Lối đi & không gian bên trong lòng hầm
  slide6Hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/A_Part_Of_Cu_Chi_Tunnels.jpg/1280px-A_Part_Of_Cu_Chi_Tunnels.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Cu_Chi_original_tunnel.jpg/1280px-Cu_Chi_original_tunnel.jpg',
    fallbackBadge: 'TƯ LIỆU CỦ CHI',
    fallbackTitle: 'Lối xuống lòng địa đạo Củ Chi',
    fallbackSubtitle: 'Đường hầm đất sét nhiều tầng sâu',
    caption: 'Lối đi bên trong lòng địa đạo Củ Chi',
    objectPosition: 'center 48%'
  },

  // [10] Slide 7 — Ảnh chính Hero Morph (592x620): Toàn cảnh rừng cây & lối vào Địa đạo Củ Chi
  slide7Hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/C%E1%BB%A7_Chi_Tunnels.jpg/1280px-C%E1%BB%A7_Chi_Tunnels.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Entrance_Cu_Chi_Tunnel_Vietnam_%2825673144018%29.jpg/1280px-Entrance_Cu_Chi_Tunnel_Vietnam_%2825673144018%29.jpg',
    fallbackBadge: 'TƯ LIỆU CỦ CHI',
    fallbackTitle: 'Rừng cây & Lối vào Địa đạo Củ Chi',
    fallbackSubtitle: 'Toàn cảnh không gian chiến khu miền Đông Nam Bộ',
    caption: 'Không gian rừng cây & lối vào Địa đạo Củ Chi',
    objectPosition: 'center 48%'
  },

  // [11] Slide 7 — Ảnh phụ 1 (dán băng keo lưu trữ): Bếp Hoàng Cầm & Hầm sinh hoạt lòng đất
  slide7Kitchen: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Hoang_Cam_cooker.jpg/960px-Hoang_Cam_cooker.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Lascar_Disguised_chimney_away_from_the_underground_kitchen_-_Cu_Chi_tunnels_%284607386303%29.jpg/960px-Lascar_Disguised_chimney_away_from_the_underground_kitchen_-_Cu_Chi_tunnels_%284607386303%29.jpg',
    fallbackTitle: 'Bếp Hoàng Cầm & Hầm sinh hoạt lòng đất'
  },

  // [12] Slide 7 — Ảnh phụ 2 (đóng dấu CỦ CHI · 60s–75): Hầm chiến đấu & Rừng đất sét pha sỏi ong
  slide7Trench: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Cu_Chi_original_tunnel.jpg/960px-Cu_Chi_original_tunnel.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Cu_Chi_Tunnels_35.jpg/960px-Cu_Chi_Tunnels_35.jpg',
    fallbackTitle: 'Hầm chiến đấu & Rừng đất sét pha sỏi ong'
  },

  // [13] Slide 8 — Giá trị nghệ thuật & Di sản (ngang 520x232): Khuôn viên Đền Tưởng niệm Bến Dược hôm nay
  slide8Heritage: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_temple.jpg/1280px-B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_temple.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Ben_Duoc_Temple_Cu_Chi_tunnel_%2839514032832%29.jpg/1280px-Ben_Duoc_Temple_Cu_Chi_tunnel_%2839514032832%29.jpg',
    fallbackBadge: 'DI SẢN TP.HCM',
    fallbackTitle: 'Đền Tưởng niệm Bến Dược hôm nay',
    fallbackSubtitle: 'Nơi tri ân thế hệ cha anh trên vùng Đất Thép',
    caption: 'Đền Tưởng niệm Bến Dược — Củ Chi',
    objectPosition: 'center 26%'
  },

  // [14] Slide 9 — Ảnh kỷ niệm góc trên trái: Văn bia Đền Bến Dược — Đất Thép anh hùng
  slide9MemoryLeft: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/V%C4%83n_bia_%C4%91%E1%BB%81n_B%E1%BA%BFn_D%C6%B0%E1%BB%A3c.jpg/960px-V%C4%83n_bia_%C4%91%E1%BB%81n_B%E1%BA%BFn_D%C6%B0%E1%BB%A3c.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_temple.jpg/960px-B%E1%BA%BFn_D%C6%B0%E1%BB%A3c_temple.jpg',
    fallbackTitle: 'Bến Dược — Đất Thép anh hùng'
  },

  // [15] Slide 9 — Ảnh kỷ niệm góc dưới phải: Sông Sài Gòn xanh mát tại Củ Chi hôm nay
  slide9MemoryRight: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Saigon_River_at_Cu_Chi_Tunnel_Vietnam_%2827767486249%29.jpg/960px-Saigon_River_at_Cu_Chi_Tunnel_Vietnam_%2827767486249%29.jpg',
    backupUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Domoj_%C4%89e_rivero_Sajgono_apud_la_C%E1%BB%A7-Chi-tuneloj.jpg/960px-Domoj_%C4%89e_rivero_Sajgono_apud_la_C%E1%BB%A7-Chi-tuneloj.jpg',
    fallbackTitle: 'Củ Chi xanh màu hòa bình'
  }
};

/* ==========================================================================
   2. CẤU HÌNH TRẠNG THÁI MORPH CHO 9 SLIDE (TỌA ĐỘ CHUẨN 1920x1080)
   - Slide 4 bìa sách 1981: x=1474, y=124, w=350, h=526 (khớp tỷ lệ 740x1030)
   - Slide 5 & Slide 6 đồng bộ tuyệt đối: x=1354, y=104, w=470, h=208 (mép phải 1824)
   - Slide 8 → Slide 9: kích hoạt thu mờ nhanh 220ms ngay tại t=0ms (fastHide)
   ========================================================================== */
const SLIDE_CONFIGS = [
  {
    index: '01',
    label: 'MỞ ĐẦU',
    folio: { x: 96, y: 80, earth: false, centered: false },
    hero: { x: 1172, y: 148, w: 616, h: 760, r: 8, opacity: 1, imgKey: 'slide1Hero', bookMode: false, fastHide: false },
    emblem: { x: 740, y: -120, scale: 1.06, rotate: 0, opacity: 0.24, spinMode: 'cover' },
    glowA: { x: -120, y: -110, w: 680, h: 680, color: 'rgba(179, 125, 54, 0.17)', opacity: 1 },
    glowB: { x: 1240, y: 560, w: 620, h: 620, color: 'rgba(142, 53, 36, 0.12)', opacity: 1 }
  },
  {
    index: '02',
    label: 'BỐI CẢNH LỊCH SỬ & VĂN HỌC',
    folio: { x: 96, y: 80, earth: false, centered: false },
    hero: { x: 1128, y: 112, w: 696, h: 320, r: 8, opacity: 1, imgKey: 'slide2Hero', bookMode: false, fastHide: false },
    emblem: { x: 1470, y: 700, scale: 0.76, rotate: 45, opacity: 0.14, spinMode: 'none' },
    glowA: { x: 1180, y: -80, w: 640, h: 640, color: 'rgba(179, 125, 54, 0.14)', opacity: 1 },
    glowB: { x: -100, y: 620, w: 560, h: 560, color: 'rgba(75, 88, 66, 0.11)', opacity: 1 }
  },
  {
    index: '03',
    label: 'CHÂN DUNG TÁC GIẢ',
    folio: { x: 684, y: 80, earth: true, centered: false },
    hero: { x: 96, y: 120, w: 540, h: 832, r: 8, opacity: 1, imgKey: 'slide3Author', bookMode: false, fastHide: false },
    emblem: { x: 1480, y: -170, scale: 0.86, rotate: 95, opacity: 0.16, spinMode: 'none' },
    glowA: { x: 40, y: 500, w: 600, h: 600, color: 'rgba(142, 53, 36, 0.13)', opacity: 1 },
    glowB: { x: 1320, y: 80, w: 540, h: 540, color: 'rgba(179, 125, 54, 0.14)', opacity: 1 }
  },
  {
    index: '04',
    label: 'TỔNG QUAN TÁC PHẨM',
    folio: { x: 96, y: 80, earth: false, centered: false },
    hero: { x: 1474, y: 124, w: 350, h: 526, r: 8, opacity: 1, imgKey: 'slide4BookCover', bookMode: true, fastHide: false },
    emblem: { x: -160, y: 540, scale: 0.90, rotate: 145, opacity: 0.15, spinMode: 'none' },
    glowA: { x: 1220, y: 120, w: 640, h: 640, color: 'rgba(179, 125, 54, 0.16)', opacity: 1 },
    glowB: { x: 240, y: 660, w: 540, h: 540, color: 'rgba(75, 88, 66, 0.10)', opacity: 1 }
  },
  {
    index: '05',
    label: 'HÌNH TƯỢNG CON NGƯỜI ĐẤT THÉP',
    folio: { x: 96, y: 80, earth: true, centered: false },
    hero: { x: 1354, y: 104, w: 470, h: 208, r: 8, opacity: 1, imgKey: 'slide5Hero', bookMode: false, fastHide: false },
    emblem: { x: 680, y: -220, scale: 0.82, rotate: 195, opacity: 0.13, spinMode: 'none' },
    glowA: { x: 620, y: 200, w: 680, h: 680, color: 'rgba(179, 125, 54, 0.12)', opacity: 1 },
    glowB: { x: 1380, y: 640, w: 520, h: 520, color: 'rgba(142, 53, 36, 0.11)', opacity: 1 }
  },
  {
    index: '06',
    label: 'CẤU TRÚC & 4 CHẶNG KÝ ỨC',
    folio: { x: 96, y: 80, earth: false, centered: false },
    hero: { x: 1354, y: 104, w: 470, h: 208, r: 8, opacity: 1, imgKey: 'slide6Hero', bookMode: false, fastHide: false },
    emblem: { x: -180, y: -150, scale: 0.84, rotate: 245, opacity: 0.13, spinMode: 'none' },
    glowA: { x: 960, y: 420, w: 720, h: 720, color: 'rgba(179, 125, 54, 0.13)', opacity: 1 },
    glowB: { x: 80, y: 120, w: 500, h: 500, color: 'rgba(75, 88, 66, 0.10)', opacity: 1 }
  },
  {
    index: '07',
    label: 'KHÔNG GIAN ĐẤT THÉP CỦ CHI',
    folio: { x: 96, y: 80, earth: true, centered: false },
    hero: { x: 96, y: 304, w: 592, h: 620, r: 8, opacity: 1, imgKey: 'slide7Hero', bookMode: false, fastHide: false },
    emblem: { x: 1480, y: -180, scale: 0.88, rotate: 295, opacity: 0.15, spinMode: 'none' },
    glowA: { x: 120, y: 400, w: 640, h: 640, color: 'rgba(142, 53, 36, 0.13)', opacity: 1 },
    glowB: { x: 1220, y: 580, w: 580, h: 580, color: 'rgba(179, 125, 54, 0.13)', opacity: 1 }
  },
  {
    index: '08',
    label: 'GIÁ TRỊ NGHỆ THUẬT & DI SẢN',
    folio: { x: 96, y: 80, earth: false, centered: false },
    hero: { x: 1304, y: 104, w: 520, h: 232, r: 8, opacity: 1, imgKey: 'slide8Heritage', bookMode: false, fastHide: false },
    emblem: { x: 680, y: 690, scale: 0.86, rotate: 335, opacity: 0.13, spinMode: 'none' },
    glowA: { x: 200, y: 260, w: 620, h: 620, color: 'rgba(179, 125, 54, 0.13)', opacity: 1 },
    glowB: { x: 1240, y: 260, w: 600, h: 600, color: 'rgba(142, 53, 36, 0.11)', opacity: 1 }
  },
  {
    index: '09',
    label: 'KẾT LUẬN & TRI ÂN',
    folio: { x: 960, y: 80, earth: true, centered: true },
    hero: { x: 1304, y: 104, w: 520, h: 232, r: 8, opacity: 0, imgKey: 'slide8Heritage', bookMode: false, fastHide: true },
    emblem: { x: 680, y: 260, scale: 1.48, rotate: 360, opacity: 0.25, spinMode: 'finale' },
    glowA: { x: 520, y: 140, w: 860, h: 860, color: 'rgba(179, 125, 54, 0.18)', opacity: 1 },
    glowB: { x: 660, y: 360, w: 640, h: 640, color: 'rgba(142, 53, 36, 0.12)', opacity: 1 }
  }
];

/* ==========================================================================
   3. DỮ LIỆU TƯƠNG TÁC SLIDE 5 (HÌNH TƯỢNG) & SLIDE 6 (4 HỒ SƠ KÝ ỨC)
   ========================================================================== */
const EPISODE_DATA = [
  {
    badge: 'HỒ SƠ 01 · KỲ QUAN ĐỊA ĐẠO',
    pillar: 'Kỳ quan địa đạo',
    title: 'Ba tầng lòng đất',
    // Icon 1: Mạng lưới hầm 3 tầng nối trục dọc
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="#782819" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="5" x2="21" y2="5"/><line x1="5" y1="10" x2="19" y2="10"/><line x1="12" y1="5" x2="12" y2="10"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="7" y1="10" x2="7" y2="15"/><line x1="6" y1="20" x2="18" y2="20"/><line x1="16" y1="15" x2="16" y2="20"/></svg>',
    summary: 'Mô tả hệ thống đường hầm ngoằn ngoèo nhiều tầng sâu trong lòng đất Củ Chi, kết nối liên hoàn hầm hội họp, kho lương thực, hào chiến đấu và các lỗ thông hơi ngụy trang tinh vi như ụ mối tự nhiên.',
    takeaway: 'Tôn vinh trí tuệ quân sự dân gian độc đáo, biến lòng đất thành pháo đài sống che chở cả một vùng căn cứ.'
  },
  {
    badge: 'HỒ SƠ 02 · ĐỜI SỐNG & NGHĨA TÌNH',
    pillar: 'Đời sống & Nghĩa tình',
    title: 'Ánh đèn dưới hầm',
    // Icon 2: Ngọn đèn dầu sinh hoạt
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="#80541B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 13C8 10 9 7 10.5 5h3C15 7 16 10 15 13Z"/><path d="M12 7.5c1.1 1.4 1.1 2.8 0 3.8-1.1-1-1.1-2.4 0-3.8Z" fill="#B37D36"/><path d="M7.5 19c0-2.6 1.8-4 4.5-4s4.5 1.4 4.5 4Z"/><line x1="5" y1="19" x2="19" y2="19"/></svg>',
    summary: 'Không gian sinh hoạt đầy nhân bản dưới lòng đất: trạm quân y chữa trị thương binh, bếp Hoàng Cầm tan khói vào đất, và những phút sẻ chia lạc quan ấm áp giữa lằn ranh sinh tử.',
    takeaway: 'Khẳng định sức sống bất diệt của tình người — dù ở nơi tối tăm nhất, ánh sáng niềm tin và nghĩa tình vẫn tỏa rạng.'
  },
  {
    badge: 'HỒ SƠ 03 · Ý CHÍ BÁM TRỤ',
    pillar: 'Ý chí bám trụ',
    title: 'Vành đai Đất Thép',
    // Icon 3: Khiên & Ngôi sao bám trụ
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="#782819" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3Z"/><polygon points="12,7.8 13.1,10.7 16.2,10.9 13.8,12.8 14.6,15.8 12,14.1 9.4,15.8 10.2,12.8 7.8,10.9 10.9,10.7" fill="#B37D36" stroke="#782819" stroke-width="1.1"/></svg>',
    summary: 'Khắc họa tinh thần bám đất, bám làng kiên cường trước những trận càn ác liệt; sự gắn bó máu thịt giữa quân và dân đã kết thành thành lũy không một vũ khí nào có thể lay chuyển.',
    takeaway: 'Làm sáng rõ cội nguồn danh hiệu “Đất Thép Thành Đồng” — sức mạnh sinh ra từ ý chí “một tấc không đi, một li không rời”.'
  },
  {
    badge: 'HỒ SƠ 04 · SỨC SỐNG QUÊ HƯƠNG',
    pillar: 'Sức sống quê hương',
    title: 'Mùa xuân hồi sinh',
    // Icon 4: Mầm xanh / Bông lúa hồi sinh
    iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="#35422D" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V11"/><path d="M12 13C12 8.5 8.5 6 4.5 6c0 4 2.5 7 7.5 7Z"/><path d="M12 11c0-4 3.5-6.5 7.5-6.5 0 4-2.5 6.5-7.5 6.5Z"/><path d="M7 21h10"/></svg>',
    summary: 'Khi hòa bình lập lại, hệ thống địa đạo trở thành chứng tích lịch sử thiêng liêng, còn vùng đất từng hằn sâu vết tích chiến tranh lại bừng lên xanh màu lúa mới và những vườn cây trĩu quả.',
    takeaway: 'Gửi gắm thông điệp nhân văn sâu sắc: chiến tranh lùi xa, chỉ còn khát vọng hòa bình và sức sống bất tận của quê hương ở lại.'
  }
];

const CHAR_SYNERGY_HTML = {
  dukich: '<strong>Chiến sĩ Du kích Củ Chi</strong> là mũi nhọn quả cảm — thông thuộc từng nhánh hầm, biến sự mưu trí dân gian thành lá chắn bảo vệ quê hương.',
  nguoime: '<strong>Người Mẹ &amp; Phụ nữ Đất Thép</strong> là ngọn lửa hậu phương — bền bỉ nuôi quân, đào hầm, sưởi ấm lòng đất chiến khu bằng trái tim bao dung.',
  nhandan: '<strong>Nhân dân vùng Củ Chi</strong> là cội rễ sức mạnh cộng đồng — đoàn kết biến lòng đất thành làng xã thu nhỏ, giữ vững nhịp sống lạc quan giữa bom đạn.'
};

/* ==========================================================================
   4. KHỞI TẠO & ĐIỀU PHỐI HỆ THỐNG (STAGE SCALER + MORPH ENGINE + CLICK NAV)
   ========================================================================== */
(() => {
  const stage = document.getElementById('stage');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;

  const morphGlowA = document.getElementById('morph-glow-a');
  const morphGlowB = document.getElementById('morph-glow-b');
  const glowBreathA = morphGlowA.querySelector('.glow-breath');
  const glowBreathB = morphGlowB.querySelector('.glow-breath');
  const morphEmblem = document.getElementById('morph-emblem');
  const morphBookBacksheet = document.getElementById('morph-book-backsheet');
  const morphHeroFrame = document.getElementById('morph-hero-frame');
  const heroMediaWrap = document.getElementById('hero-media-wrap');
  const heroImgA = document.getElementById('hero-img-a');
  const heroImgB = document.getElementById('hero-img-b');
  const heroFallbackBadge = morphHeroFrame.querySelector('.fallback-badge');
  const heroFallbackTitle = morphHeroFrame.querySelector('.fallback-title');
  const heroFallbackSubtitle = morphHeroFrame.querySelector('.fallback-subtitle');
  const morphHeroCaption = document.getElementById('morph-hero-caption');
  const morphSectionFolio = document.getElementById('morph-section-folio');
  const folioIndexEl = document.getElementById('folio-index');
  const folioLabelEl = document.getElementById('folio-label');

  const hudControls = document.getElementById('hud-controls');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const slideCounterEl = document.getElementById('slide-counter');
  const progressFillEl = document.getElementById('progress-fill');

  let currentIndex = 0;
  let transitionToken = 0;
  let pendingTimers = [];
  let isTransitionSettled = true;
  let activeImgSlot = 'a';
  let currentImgKey = null;
  let hudIdleTimer = null;

  /* ------------------------------------------------------------------------
     A. TỰ ĐỘNG SCALE STAGE 1920x1080 VỪA KHÍT MỌI MÀN HÌNH / TIVI
     ------------------------------------------------------------------------ */
  function updateStageScale() {
    const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = `scale(${scale})`;
  }

  /* ------------------------------------------------------------------------
     B. HỆ THỐNG TẢI ẢNH CÓ BACKUP URL & FALLBACK ÁP-PHÍCH BẢO TÀNG (0% ẢNH VỠ)
     ------------------------------------------------------------------------ */
  function loadImageWithBackup(imgEl, primaryUrl, backupUrl, onSuccess, onAllFailed) {
    if (!primaryUrl && !backupUrl) {
      onAllFailed();
      return;
    }

    let settled = false;
    let triedBackup = false;

    const trySource = (src) => {
      if (!src) {
        if (!settled) {
          settled = true;
          onAllFailed();
        }
        return;
      }

      imgEl.onload = () => {
        if (settled) return;
        settled = true;
        imgEl.onload = null;
        imgEl.onerror = null;
        onSuccess();
      };

      imgEl.onerror = () => {
        if (settled) return;
        imgEl.onload = null;
        imgEl.onerror = null;
        if (!triedBackup && backupUrl && backupUrl !== src) {
          triedBackup = true;
          trySource(backupUrl);
        } else {
          settled = true;
          onAllFailed();
        }
      };

      imgEl.src = src;
      if (imgEl.complete && imgEl.naturalWidth > 0) {
        imgEl.onload();
      }
    };

    trySource(primaryUrl || backupUrl);
  }

  function bindStaticImages() {
    const bindings = [
      { id: 's1-img-stamp', cfg: IMAGE_CONFIG.slide1Stamp },
      { id: 's1-img-polaroid', cfg: IMAGE_CONFIG.slide1Polaroid },
      { id: 's2-img-doc', cfg: IMAGE_CONFIG.slide2Doc },
      { id: 's7-img-kitchen', cfg: IMAGE_CONFIG.slide7Kitchen },
      { id: 's7-img-trench', cfg: IMAGE_CONFIG.slide7Trench },
      { id: 's9-img-left', cfg: IMAGE_CONFIG.slide9MemoryLeft },
      { id: 's9-img-right', cfg: IMAGE_CONFIG.slide9MemoryRight }
    ];

    bindings.forEach(({ id, cfg }) => {
      const img = document.getElementById(id);
      if (!img || !cfg) return;
      const wrap = img.closest('.collage-img-wrap, .mini-img-wrap');
      const fallbackText = wrap ? wrap.querySelector('.fallback-title') : null;
      if (fallbackText) fallbackText.textContent = cfg.fallbackTitle || '';

      loadImageWithBackup(
        img,
        cfg.url,
        cfg.backupUrl,
        () => {
          if (wrap) wrap.classList.remove('is-fallback');
        },
        () => {
          if (wrap) wrap.classList.add('is-fallback');
        }
      );
    });
  }

  const LENS_CLASSES = ['is-lens-in', 'is-lens-out', 'is-morph-settle', 'is-top-slot'];

  function clearTransitionEffects() {
    morphHeroFrame.classList.remove('is-lens-swap', 'is-morphing', 'is-rising-from-finale');
    morphSectionFolio.classList.remove('is-folio-swapping');
    heroImgA.classList.remove(...LENS_CLASSES);
    heroImgB.classList.remove(...LENS_CLASSES);
    morphHeroCaption.classList.remove('is-swapping-lens');

    // Khóa an toàn chống kẹt chồng 2 slot ảnh khi người dùng bấm nhanh liên tục
    if (!heroMediaWrap.classList.contains('is-fallback')) {
      heroImgA.classList.toggle('is-visible', activeImgSlot === 'a');
      heroImgB.classList.toggle('is-visible', activeImgSlot === 'b');
    }
  }

  function applyCaptionSynced(captionText) {
    if (captionText) {
      morphHeroCaption.textContent = captionText;
      morphHeroCaption.classList.remove('is-hidden', 'is-swapping', 'is-swapping-lens');
    } else {
      morphHeroCaption.classList.add('is-hidden');
      morphHeroCaption.classList.remove('is-swapping', 'is-swapping-lens');
    }
  }

  function updateHeroImage(imgKey, swapOptions = {}) {
    const { isLensSwap = false, isSpatialMorph = false, myToken = transitionToken } = swapOptions;
    const cfg = IMAGE_CONFIG[imgKey];
    if (!cfg) return;

    if (heroFallbackBadge) heroFallbackBadge.textContent = cfg.fallbackBadge || 'TƯ LIỆU CỦ CHI';
    if (heroFallbackTitle) heroFallbackTitle.textContent = cfg.fallbackTitle || 'Quê Hương Địa Đạo — Viễn Phương';
    if (heroFallbackSubtitle) heroFallbackSubtitle.textContent = cfg.fallbackSubtitle || '';

    if (currentImgKey === imgKey) {
      applyCaptionSynced(cfg.caption);
      return;
    }

    const isFirstLoad = currentImgKey === null;
    currentImgKey = imgKey;

    if (!isFirstLoad) {
      morphHeroCaption.classList.remove('is-swapping', 'is-swapping-lens');
      morphHeroCaption.classList.add(isLensSwap ? 'is-swapping-lens' : 'is-swapping');
    }

    const nextSlot = activeImgSlot === 'a' ? 'b' : 'a';
    const nextImg = nextSlot === 'a' ? heroImgA : heroImgB;
    const prevImg = activeImgSlot === 'a' ? heroImgA : heroImgB;
    const requestKey = imgKey;

    nextImg.style.objectPosition = cfg.objectPosition || 'center center';
    nextImg.alt = cfg.caption || cfg.fallbackTitle || '';

    if (!cfg.url && !cfg.backupUrl) {
      heroImgA.classList.remove('is-visible', ...LENS_CLASSES);
      heroImgB.classList.remove('is-visible', ...LENS_CLASSES);
      heroMediaWrap.classList.add('is-fallback');
      applyCaptionSynced(cfg.caption);
      return;
    }

    loadImageWithBackup(
      nextImg,
      cfg.url,
      cfg.backupUrl,
      () => {
        if (currentImgKey !== requestKey) return;
        heroMediaWrap.classList.remove('is-fallback');
        heroImgA.classList.remove(...LENS_CLASSES);
        heroImgB.classList.remove(...LENS_CLASSES);

        if (isLensSwap && !isFirstLoad) {
          // Cinematic Film Focus Dissolve (cô lập tuyệt đối Slide 5 ↔ Slide 6)
          nextImg.classList.add('is-visible', 'is-top-slot');
          prevImg.classList.add('is-visible');
          void nextImg.offsetWidth;
          nextImg.classList.add('is-lens-in');
          prevImg.classList.add('is-lens-out');
          activeImgSlot = nextSlot;

          scheduleTimer(() => {
            if (transitionToken !== myToken) return;
            applyCaptionSynced(cfg.caption);
          }, 160);

          scheduleTimer(() => {
            if (transitionToken !== myToken) return;
            prevImg.classList.remove('is-visible', ...LENS_CLASSES);
            nextImg.classList.remove(...LENS_CLASSES);
          }, 560);
        } else {
          // Spatial Morph Crossfade + Smooth Ken Burns Settle (tất cả cặp slide còn lại)
          nextImg.classList.add('is-visible');
          prevImg.classList.remove('is-visible');
          activeImgSlot = nextSlot;
          applyCaptionSynced(cfg.caption);

          if (isSpatialMorph && !isFirstLoad) {
            void nextImg.offsetWidth;
            nextImg.classList.add('is-morph-settle');
            scheduleTimer(() => {
              if (transitionToken !== myToken) return;
              nextImg.classList.remove('is-morph-settle');
            }, 800);
          }
        }
      },
      () => {
        if (currentImgKey !== requestKey) return;
        heroImgA.classList.remove('is-visible', ...LENS_CLASSES);
        heroImgB.classList.remove('is-visible', ...LENS_CLASSES);
        heroMediaWrap.classList.add('is-fallback');
        applyCaptionSynced(cfg.caption);
      }
    );
  }

  function preloadPresentationImages() {
    // Ưu tiên giải mã sẵn GPU (img.decode) cho các ảnh Hero chuyển cảnh then chốt
    const priorityKeys = [
      'slide4BookCover', 'slide5Hero', 'slide6Hero',
      'slide2Hero', 'slide3Author', 'slide7Hero', 'slide8Heritage', 'slide1Hero'
    ];
    const seen = new Set();

    const warmUrl = (url) => {
      if (!url || seen.has(url)) return;
      seen.add(url);
      const pre = new Image();
      pre.decoding = 'async';
      pre.src = url;
      if (typeof pre.decode === 'function') {
        pre.decode().catch(() => {});
      }
    };

    priorityKeys.forEach((key) => {
      if (IMAGE_CONFIG[key]) warmUrl(IMAGE_CONFIG[key].url);
    });
    Object.values(IMAGE_CONFIG).forEach((item) => {
      if (item && item.url) warmUrl(item.url);
    });
  }

  /* ------------------------------------------------------------------------
     C. CẬP NHẬT LỚP PERSISTENT MORPH LAYER
     ------------------------------------------------------------------------ */
  function replayCoverSettle() {
    heroMediaWrap.classList.remove('is-cover-settle');
    void heroMediaWrap.offsetWidth;
    heroMediaWrap.classList.add('is-cover-settle');
  }

  function applyHeroFastHide(heroCfg) {
    morphHeroFrame.classList.add('is-hiding-fast');
    morphHeroFrame.classList.remove('is-book-mode', 'is-morphing', 'is-lens-swap', 'is-rising-from-finale');
    if (morphBookBacksheet) morphBookBacksheet.classList.remove('is-visible');
    morphHeroFrame.style.transform = `translate3d(${heroCfg.x}px, ${heroCfg.y}px, 0) scale(0.93)`;
    morphHeroFrame.style.width = `${heroCfg.w}px`;
    morphHeroFrame.style.height = `${heroCfg.h}px`;
    morphHeroFrame.style.borderRadius = `${heroCfg.r}px`;
    morphHeroFrame.style.opacity = 0;
  }

  function updateMorphLayer(index, options = {}) {
    const {
      skipFastHideHero = false,
      isLensSwap = false,
      isSpatialMorph = false,
      isRisingFromFinale = false,
      initial = false,
      myToken = transitionToken
    } = options;
    const cfg = SLIDE_CONFIGS[index];
    if (!cfg) return;

    // 1. Hậu cảnh: 2 vầng sáng đèn dầu ấm (1150ms parallax nhẹ)
    morphGlowA.style.width = `${cfg.glowA.w}px`;
    morphGlowA.style.height = `${cfg.glowA.h}px`;
    morphGlowA.style.transform = `translate3d(${cfg.glowA.x}px, ${cfg.glowA.y}px, 0)`;
    morphGlowA.style.opacity = cfg.glowA.opacity;
    glowBreathA.style.setProperty('--glow-color', cfg.glowA.color);

    morphGlowB.style.width = `${cfg.glowB.w}px`;
    morphGlowB.style.height = `${cfg.glowB.h}px`;
    morphGlowB.style.transform = `translate3d(${cfg.glowB.x}px, ${cfg.glowB.y}px, 0)`;
    morphGlowB.style.opacity = cfg.glowB.opacity;
    glowBreathB.style.setProperty('--glow-color', cfg.glowB.color);

    stage.classList.toggle('is-cover-active', index === 0);

    // 2. Trung cảnh: La bàn Trắc địa & Địa đồ Địa đạo SVG (980ms quán tính sâu)
    morphEmblem.style.transform = `translate3d(${cfg.emblem.x}px, ${cfg.emblem.y}px, 0) rotate(${cfg.emblem.rotate}deg) scale(${cfg.emblem.scale})`;
    morphEmblem.style.opacity = cfg.emblem.opacity;
    morphEmblem.classList.toggle('is-cover-spin', cfg.emblem.spinMode === 'cover');
    morphEmblem.classList.toggle('is-finale-spin', cfg.emblem.spinMode === 'finale');

    // 3. Tiền cảnh: Khung ảnh Hero & giấy bìa hồ sơ kép Slide 4 (820ms Keynote Magic Move)
    if (!skipFastHideHero) {
      morphHeroFrame.classList.toggle('is-hiding-fast', Boolean(cfg.hero.fastHide));
      morphHeroFrame.classList.toggle('is-book-mode', Boolean(cfg.hero.bookMode));
      if (morphBookBacksheet) {
        morphBookBacksheet.classList.toggle('is-visible', Boolean(cfg.hero.bookMode));
      }

      if (cfg.hero.fastHide) {
        morphHeroFrame.style.transform = `translate3d(${cfg.hero.x}px, ${cfg.hero.y}px, 0) scale(0.93)`;
      } else {
        morphHeroFrame.style.transform = `translate3d(${cfg.hero.x}px, ${cfg.hero.y}px, 0)`;
      }
      morphHeroFrame.style.width = `${cfg.hero.w}px`;
      morphHeroFrame.style.height = `${cfg.hero.h}px`;
      morphHeroFrame.style.borderRadius = `${cfg.hero.r}px`;
      morphHeroFrame.style.opacity = cfg.hero.opacity;

      morphHeroFrame.classList.remove('is-lens-swap', 'is-morphing', 'is-rising-from-finale');

      if (isLensSwap && cfg.hero.opacity > 0) {
        // Nhịp thở chiều sâu êm dịu dành riêng cho cặp Slide 5 ↔ Slide 6
        void morphHeroFrame.offsetWidth;
        morphHeroFrame.classList.add('is-lens-swap');
        scheduleTimer(() => {
          if (transitionToken !== myToken) return;
          morphHeroFrame.classList.remove('is-lens-swap');
        }, 580);
      } else if (isRisingFromFinale && cfg.hero.opacity > 0) {
        // Quay ngược từ Slide 9 về Slide 8 (hoặc slide khác có Hero): trỗi dậy mượt từ scale 0.95 -> 1
        void morphHeroFrame.offsetWidth;
        morphHeroFrame.classList.add('is-rising-from-finale');
        scheduleTimer(() => {
          if (transitionToken !== myToken) return;
          morphHeroFrame.classList.remove('is-rising-from-finale');
        }, 460);
      } else if (isSpatialMorph && cfg.hero.opacity > 0) {
        // Nhấc nhẹ bóng đổ ấm giữa hành trình Morph không gian
        morphHeroFrame.classList.add('is-morphing');
        scheduleTimer(() => {
          if (transitionToken !== myToken) return;
          morphHeroFrame.classList.remove('is-morphing');
        }, 780);
      }

      if (cfg.hero.opacity > 0) {
        updateHeroImage(cfg.hero.imgKey, { isLensSwap, isSpatialMorph, myToken });
      }
    }

    if (index === 0) {
      replayCoverSettle();
    } else {
      heroMediaWrap.classList.remove('is-cover-settle');
    }

    // 4. Tiền cảnh: Running Folio lướt tọa độ kết hợp cross-slide chữ siêu gọn (150ms)
    morphSectionFolio.classList.toggle('is-earth', Boolean(cfg.folio.earth));
    if (cfg.folio.centered) {
      morphSectionFolio.style.transform = `translate3d(${cfg.folio.x}px, ${cfg.folio.y}px, 0) translateX(-50%)`;
    } else {
      morphSectionFolio.style.transform = `translate3d(${cfg.folio.x}px, ${cfg.folio.y}px, 0)`;
    }

    if (initial) {
      folioIndexEl.textContent = cfg.index;
      folioLabelEl.textContent = cfg.label;
      morphSectionFolio.classList.remove('is-folio-swapping');
    } else {
      morphSectionFolio.classList.add('is-folio-swapping');
      scheduleTimer(() => {
        if (transitionToken !== myToken) return;
        folioIndexEl.textContent = cfg.index;
        folioLabelEl.textContent = cfg.label;
        morphSectionFolio.classList.remove('is-folio-swapping');
      }, 120);
    }
  }

  /* ------------------------------------------------------------------------
     D. BIÊN ĐẠO CHUYỂN SLIDE KHÔNG KẸT & THU MỜ NHANH SLIDE 8 → 9 TẠI 0MS
     ------------------------------------------------------------------------ */
  function clearPendingTimers() {
    pendingTimers.forEach((id) => clearTimeout(id));
    pendingTimers = [];
  }

  function scheduleTimer(fn, delay) {
    const id = setTimeout(() => {
      pendingTimers = pendingTimers.filter((t) => t !== id);
      fn();
    }, delay);
    pendingTimers.push(id);
    return id;
  }

  function resetSlideClasses(slideEl) {
    slideEl.classList.remove('is-active', 'is-exiting', 'is-entering', 'is-revealed');
  }

  function updateHUD(index) {
    const numStr = String(index + 1).padStart(2, '0');
    const totalStr = String(totalSlides).padStart(2, '0');
    slideCounterEl.textContent = `${numStr} / ${totalStr}`;

    const pct = ((index + 1) / totalSlides) * 100;
    progressFillEl.style.width = `${pct}%`;

    btnPrev.disabled = index === 0;
    btnNext.disabled = index === totalSlides - 1;
  }

  function goToSlide(targetIndex, options = {}) {
    const { initial = false } = options;
    const clamped = Math.max(0, Math.min(totalSlides - 1, targetIndex));

    if (!initial && clamped === currentIndex) return;

    const myToken = ++transitionToken;
    clearPendingTimers();
    clearTransitionEffects();

    const prevIndex = currentIndex;
    const prevSlide = slides[prevIndex];
    const nextSlide = slides[clamped];
    const wasSettled = isTransitionSettled;
    const prevCfg = SLIDE_CONFIGS[prevIndex];
    const targetCfg = SLIDE_CONFIGS[clamped];
    const direction = clamped >= prevIndex ? 'forward' : 'backward';
    stage.dataset.navDir = direction;

    // Cô lập tuyệt đối: chỉ bật Cinematic Film Focus Dissolve đúng giữa Slide 5 ↔ Slide 6
    const isLensSwap = !initial && ((prevIndex === 4 && clamped === 5) || (prevIndex === 5 && clamped === 4));
    const isRisingFromFinale = !initial && prevCfg.hero.opacity === 0 && targetCfg.hero.opacity > 0;
    const isSpatialMorph = !initial && !isLensSwap && !isRisingFromFinale && prevCfg.hero.opacity > 0 && targetCfg.hero.opacity > 0;

    currentIndex = clamped;
    isTransitionSettled = false;

    // 1. Dọn sạch tuyệt đối mọi slide trung gian
    slides.forEach((s, idx) => {
      if (idx !== prevIndex && idx !== clamped) {
        resetSlideClasses(s);
      }
    });

    // Ẩn ngay giấy nền kép Slide 4 tại t=0ms khi rời Slide 4
    if (!targetCfg.hero.bookMode && morphBookBacksheet) {
      morphBookBacksheet.classList.remove('is-visible');
    }

    // 2. Slide cũ rút lui đồng bộ trong 180ms
    const shouldAnimateExit = !initial && wasSettled && prevSlide !== nextSlide;
    if (shouldAnimateExit) {
      prevSlide.classList.remove('is-active', 'is-entering', 'is-revealed');
      prevSlide.classList.add('is-exiting');

      scheduleTimer(() => {
        if (transitionToken !== myToken) return;
        resetSlideClasses(prevSlide);
      }, 195);
    } else if (!initial && prevSlide !== nextSlide) {
      resetSlideClasses(prevSlide);
    }

    updateHUD(clamped);

    // 3. Nếu đích là Slide 9 (fastHide): thu mờ khung Hero NGAY tại t=0ms trong 220ms
    const fastHideTriggered = Boolean(!initial && targetCfg.hero.fastHide);
    if (fastHideTriggered) {
      applyHeroFastHide(targetCfg.hero);
    }

    // 4. Kích hoạt Morph phân tầng 3 lớp (lùi 100ms khi chuyển slide tuần tự để tránh đè chữ cũ)
    const morphOpts = {
      skipFastHideHero: fastHideTriggered,
      isLensSwap,
      isSpatialMorph,
      isRisingFromFinale,
      initial,
      myToken
    };
    if (initial || !shouldAnimateExit) {
      updateMorphLayer(clamped, morphOpts);
    } else {
      scheduleTimer(() => {
        if (transitionToken !== myToken) return;
        updateMorphLayer(clamped, morphOpts);
      }, 100);
    }

    // 5. Chuẩn bị slide mới ẩn hoàn toàn rồi lộ diện mượt cùng nhịp đuổi stagger
    resetSlideClasses(nextSlide);
    nextSlide.classList.add('is-active', 'is-entering');
    void nextSlide.offsetWidth;

    const enterDelay = initial ? 60 : (shouldAnimateExit ? 245 : 95);
    scheduleTimer(() => {
      if (transitionToken !== myToken) return;
      nextSlide.classList.remove('is-entering');
      nextSlide.classList.add('is-revealed');
      isTransitionSettled = true;
    }, enterDelay);
  }

  function nextSlide() {
    if (currentIndex < totalSlides - 1) goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    if (currentIndex > 0) goToSlide(currentIndex - 1);
  }

  /* ------------------------------------------------------------------------
     E. TƯƠNG TÁC SLIDE 5 (3 HÌNH TƯỢNG) & SLIDE 6 (4 HỒ SƠ KÝ ỨC + RUY-BĂNG)
     ------------------------------------------------------------------------ */
  function initSlide5Interactions() {
    const charCards = Array.from(document.querySelectorAll('.char-plate'));
    const synergyText = document.getElementById('s5-synergy-text');
    let activeCharKey = 'dukich';
    let synergyTimer = null;

    charCards.forEach((card) => {
      const activate = (e) => {
        e.stopPropagation();
        const key = card.dataset.char;
        charCards.forEach((c) => {
          const isSelected = c === card;
          c.classList.toggle('is-highlighted', isSelected);
          c.setAttribute('aria-pressed', String(isSelected));
        });

        if (synergyText && CHAR_SYNERGY_HTML[key] && key !== activeCharKey) {
          activeCharKey = key;
          clearTimeout(synergyTimer);
          synergyText.classList.add('is-switching');
          synergyTimer = setTimeout(() => {
            synergyText.innerHTML = CHAR_SYNERGY_HTML[key];
            synergyText.classList.remove('is-switching');
          }, 140);
        }
      };

      card.addEventListener('click', activate);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          activate(e);
        }
      });
    });
  }

  function initSlide6Interactions() {
    const epButtons = Array.from(document.querySelectorAll('.ep-tab'));
    const detailCard = document.getElementById('ep-detail-card');
    const detailInner = document.getElementById('ep-detail-inner');
    const bookmarkEl = document.getElementById('sheet-bookmark');
    const motifIconEl = document.getElementById('ep-motif-icon');
    const badgeEl = document.getElementById('ep-badge');
    const pillarTagEl = document.getElementById('ep-pillar-tag');
    const titleEl = document.getElementById('ep-detail-title');
    const summaryEl = document.getElementById('ep-summary');
    const takeawayEl = document.getElementById('ep-takeaway');
    const interactiveZone = document.querySelector('.s6-interactive-zone');

    let activeEp = 0;
    let epTimer = null;

    if (motifIconEl && EPISODE_DATA[0]) {
      motifIconEl.innerHTML = EPISODE_DATA[0].iconSvg;
    }

    if (interactiveZone) {
      interactiveZone.addEventListener('click', (e) => e.stopPropagation());
    }

    function pulseBookmark() {
      if (!bookmarkEl) return;
      bookmarkEl.classList.remove('is-bookmark-pulse');
      void bookmarkEl.offsetWidth;
      bookmarkEl.classList.add('is-bookmark-pulse');
    }

    function selectEpisode(epIdx) {
      const data = EPISODE_DATA[epIdx];
      if (!data || epIdx === activeEp) return;
      activeEp = epIdx;

      epButtons.forEach((btn, idx) => {
        const isSelected = idx === epIdx;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-selected', String(isSelected));
      });

      if (detailCard && epButtons[epIdx]) {
        detailCard.setAttribute('aria-labelledby', epButtons[epIdx].id);
      }

      pulseBookmark();
      clearTimeout(epTimer);
      detailInner.classList.add('is-switching');

      epTimer = setTimeout(() => {
        if (motifIconEl) motifIconEl.innerHTML = data.iconSvg;
        badgeEl.textContent = data.badge;
        pillarTagEl.textContent = data.pillar;
        titleEl.textContent = data.title;
        summaryEl.textContent = data.summary;
        takeawayEl.textContent = data.takeaway;
        detailInner.classList.remove('is-switching');
      }, 155);
    }

    epButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectEpisode(Number(btn.dataset.ep));
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          selectEpisode(Number(btn.dataset.ep));
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     F. ĐIỀU KHIỂN THUYẾT TRÌNH CHUẨN POWERPOINT
     ------------------------------------------------------------------------ */
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      const root = document.documentElement;
      if (root.requestFullscreen) {
        root.requestFullscreen().catch(() => {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function wakeHUD() {
    hudControls.classList.remove('is-idle');
    clearTimeout(hudIdleTimer);
    hudIdleTimer = setTimeout(() => {
      hudControls.classList.add('is-idle');
    }, 2800);
  }

  function initEvents() {
    window.addEventListener('resize', updateStageScale);
    document.addEventListener('fullscreenchange', updateStageScale);

    ['mousemove', 'mousedown', 'touchstart', 'keydown'].forEach((evt) => {
      window.addEventListener(evt, wakeHUD, { passive: true });
    });

    hudControls.addEventListener('click', (e) => e.stopPropagation());
    btnPrev.addEventListener('click', (e) => { e.stopPropagation(); prevSlide(); });
    btnNext.addEventListener('click', (e) => { e.stopPropagation(); nextSlide(); });
    if (btnFullscreen) {
      btnFullscreen.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFullscreen();
      });
    }

    stage.addEventListener('click', (e) => {
      if (e.button !== 0) return;
      const blocked = e.target.closest('[data-interactive="true"], [data-interactive-zone="true"], button, a');
      if (blocked) return;
      nextSlide();
    });

    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key;
      const lower = key.toLowerCase();
      const targetInteractive = e.target && e.target.closest && e.target.closest('[data-interactive="true"]');

      // Phím số 1–9 nhảy thẳng tới slide tương ứng
      if (key >= '1' && key <= '9') {
        const idx = Number(key) - 1;
        if (idx >= 0 && idx < totalSlides) {
          e.preventDefault();
          goToSlide(idx);
          return;
        }
      }

      if (lower === 'f') {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (key === 'ArrowRight' || key === 'PageDown') {
        e.preventDefault();
        nextSlide();
        return;
      }

      if (key === 'ArrowLeft' || key === 'PageUp') {
        e.preventDefault();
        prevSlide();
        return;
      }

      if (key === 'Home') {
        e.preventDefault();
        goToSlide(0);
        return;
      }

      if (key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
        return;
      }

      if ((key === ' ' || key === 'Enter') && !targetInteractive) {
        e.preventDefault();
        nextSlide();
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    let touchValid = false;

    stage.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      if (e.target.closest('[data-interactive-zone="true"], [data-interactive="true"]')) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchValid = true;
    }, { passive: true });

    stage.addEventListener('touchend', (e) => {
      if (!touchValid) return;
      touchValid = false;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        if (dx < 0) nextSlide();
        else prevSlide();
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     G. KHỞI CHẠY ỨNG DỤNG
     ------------------------------------------------------------------------ */
  function init() {
    updateStageScale();
    bindStaticImages();
    initSlide5Interactions();
    initSlide6Interactions();
    initEvents();
    goToSlide(0, { initial: true });
    wakeHUD();
    preloadPresentationImages();
  }

  init();
})();
