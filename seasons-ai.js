// ============================================================================
// NEPLE EXPANSION MODULE v2: 4 MÙA LỄ 3D + AUTO-SUGGEST + CHECKOUT HOOK + AI
// (Cô lập hoàn toàn, KHÔNG chỉnh sửa app.js / data.js / styles.css)
// ============================================================================
(function () {
  const SEASON_META = [
    {
      id: 'tet',
      label: 'Tết Nguyên Đán',
      short: 'Tết Cổ Truyền',
      badge: 'MÙA CAO ĐIỂM • 7 SKU',
      desc: 'Đầy đủ 3 cột mốc Tiễn Táo (23 Chạp), Giao Thừa (Đêm 30) và Khai Xuân (Mùng 1) với 7 cấu hình hộp đơn và combo tiết kiệm.'
    },
    {
      id: 'ram-chua',
      label: 'Rằm & Mùng 1',
      short: 'Định Kỳ & Đi Chùa',
      badge: 'QUANH NĂM • BÁN CHẠY',
      desc: 'Gói lễ thanh tịnh cho ngày Rằm, Mùng 1 tại gia kèm thẻ hướng dẫn mã QR và hộp lễ có quai xách mỹ thuật dành cho giới trẻ đi chùa.'
    },
    {
      id: 'vu-lan',
      label: 'Vu Lan & Trung Thu',
      short: 'Báo Hiếu & Đoàn Viên',
      badge: 'MÙA LỄ LỚN THÁNG 7-8',
      desc: 'Bộ lễ Vu Lan báo hiếu trang trọng và set Trông Trăng Đoàn Viên với trà hoa, trầm sạch và thẻ văn khấn mã QR.'
    },
    {
      id: 'khai-truong',
      label: 'Khai Trương & Tân Gia',
      short: 'Kinh Doanh & Nhà Mới',
      badge: 'B2C & DOANH NGHIỆP',
      desc: 'Bộ lễ kích tài lộc cho cửa hàng, văn phòng mới mở và gia đình chuyển về căn hộ mới, tối ưu cho không gian đô thị.'
    }
  ];

  function escSvg(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function escHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Mục 1: Hộp bao diêm 3D họa tiết sóng mây đồng bộ 100% với hộp Tết gốc
  function make3DBoxSvg(title, subtitle, accentHex, tag, isCombo) {
    if (typeof window.generatePackagingSVG === 'function' && (isCombo === 'single' || isCombo === 'combo')) {
      return window.generatePackagingSVG(isCombo, title.toUpperCase(), subtitle, accentHex, tag, [title]);
    }
    const t = escSvg(title), sub = escSvg(subtitle), tg = escSvg(tag);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 280">
      <defs>
        <linearGradient id="bg3d" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#faf7f2"/>
          <stop offset="100%" stop-color="#efe7da"/>
        </linearGradient>
        <linearGradient id="boxTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fffdf9"/>
          <stop offset="100%" stop-color="#f3eadb"/>
        </linearGradient>
      </defs>
      <rect width="460" height="280" rx="18" fill="url(#bg3d)"/>
      <ellipse cx="230" cy="238" rx="165" ry="18" fill="#0d2931" opacity="0.12"/>
      <polygon points="64,84 96,56 396,56 396,204 364,232 64,232" fill="#dfd2be" stroke="${accentHex}" stroke-width="1.5"/>
      <rect x="64" y="84" width="300" height="148" rx="8" fill="url(#boxTop)" stroke="${accentHex}" stroke-width="2"/>
      <path d="M64,198 Q104,176 144,198 T224,198 T304,198 T364,198 L364,232 L64,232 Z" fill="${accentHex}" opacity="0.12"/>
      <rect x="150" y="84" width="128" height="148" fill="${accentHex}"/>
      <rect x="156" y="84" width="116" height="148" fill="none" stroke="#f0b45b" stroke-width="1.2" stroke-dasharray="4,3"/>
      <circle cx="214" cy="116" r="16" fill="#f0b45b" opacity="0.22" stroke="#f0b45b" stroke-width="1.5"/>
      <text x="214" y="121" text-anchor="middle" font-family="serif" font-size="12" font-weight="700" fill="#f0b45b">NẾP</text>
      <text x="214" y="156" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="800" fill="#ffffff">${t}</text>
      <text x="214" y="176" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#f0e6d2">${sub}</text>
      <rect x="168" y="196" width="92" height="20" rx="10" fill="#f0b45b"/>
      <text x="214" y="210" text-anchor="middle" font-family="sans-serif" font-size="8.5" font-weight="800" fill="#0d2931">KÈM MÃ QR</text>
      <rect x="82" y="22" width="296" height="28" rx="14" fill="${accentHex}"/>
      <text x="230" y="40" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#f0b45b">${tg}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  const EXTRA_PRODUCTS = [
    // Mùa 2: Rằm & Mùng 1 (+ Đi Chùa)
    {
      id: 'pack-di-chua-tinh-gon',
      season: 'ram-chua',
      sku: 'NEPLE-CHUA-01',
      name: 'Hộp Lễ Đi Chùa Tinh Gọn',
      subtitle: 'Hành Hương & Xin Lộc Đầu Năm (Quai Xách Mỹ Thuật)',
      tier: 'single',
      tierLabel: 'Mùa 2 • Đi Chùa / Hành Hương',
      price: 99000,
      badge: 'TREND TIKTOK • QUAI XÁCH',
      suitableFor: 'Người trẻ đi chùa đầu tháng, lễ cầu an muốn mang lễ gọn đẹp, không túi nilon và chụp ảnh check-in tinh tế.',
      shortDesc: 'Thiết kế hộp giấy mỹ thuật có quai xách gọn nhẹ, kèm thẻ hướng dẫn nghi thức hạ lễ và mã QR văn khấn khi đi chùa.',
      items: [
        '01 Hộp nhang trầm hương sạch ít khói (15 nén)',
        '01 Cặp nến bơ thực vật cốc thủy tinh chịu nhiệt mini',
        '01 Bộ sớ cầu an giấy dó & Túi trà hoa cúc thanh lọc (25g)',
        '01 Thẻ hướng dẫn nghi thức lễ Tam Bảo kèm mã QR Văn khấn số hóa',
        'Hộp quai xách giấy mỹ thuật họa tiết sóng mây tiện mang đi chùa'
      ],
      image: make3DBoxSvg('HỘP ĐI CHÙA', 'Quai xách mỹ thuật', '#0d2931', 'ĐI CHÙA & HÀNH HƯƠNG', '3d')
    },
    {
      id: 'pack-ram-mung-1',
      season: 'ram-chua',
      sku: 'NEPLE-RAM-01',
      name: 'Set Rằm & Mùng 1 Tại Gia',
      subtitle: 'Cúng Gia Tiên & Thổ Công Định Kỳ Hàng Tháng',
      tier: 'single',
      tierLabel: 'Mùa 2 • Rằm & Mùng 1',
      price: 119000,
      badge: 'ĐỊNH KỲ • CHUẨN CĂN HỘ',
      suitableFor: 'Gia đình trẻ và người sống tại căn hộ chung cư duy trì nếp cúng ngày Rằm và Mùng 1 hàng tháng.',
      shortDesc: 'Bộ lễ khô định lượng vừa đủ cho bàn thờ nhỏ mỗi dịp Mùng 1 và ngày Rằm, kèm thẻ hướng dẫn mã QR.',
      items: [
        '01 Hộp nhang trầm hương ít khói (20 nén)',
        '01 Đôi nến bơ thực vật cháy êm không muội than',
        '01 Gói Trà Sen Cổ Thụ (30g) & Gói gạo muối lộc bọc giấy dó',
        '01 Thẻ hướng dẫn bày lễ & mã QR bài Văn khấn Rằm / Mùng 1'
      ],
      image: make3DBoxSvg('RẰM & MÙNG 1', 'Gia tiên định kỳ', '#691727', 'RẰM & MÙNG 1 HÀNG THÁNG', '3d')
    },
    {
      id: 'combo-dinh-ky-thang',
      season: 'ram-chua',
      sku: 'NEPLE-SUB-01',
      name: 'Combo Định Kỳ 2 Kỳ / Tháng',
      subtitle: 'Tự Động Nhắc Lịch & Giao Mùng 1 + Rằm (Tiết Kiệm 15%)',
      tier: 'combo',
      tierLabel: 'Gói Định Kỳ (Subscription)',
      price: 199000,
      badge: 'FREESHIP • TIẾT KIỆM 15%',
      suitableFor: 'Khách hàng bận rộn muốn tự động nhận nhắc lịch âm và giao hộp lễ định kỳ hàng tháng.',
      shortDesc: 'Gồm 02 Set Rằm & Mùng 1, tự động nhắc lịch trước 2 ngày qua Zalo và tặng kèm túi thảo mộc xông nhà.',
      items: [
        '02 Set Rằm & Mùng 1 đầy đủ lễ vật khô chuẩn hóa',
        'Tặng 01 Túi thảo mộc Mùi Già xông phòng (45.000đ)',
        'Tự động nhắc lịch ngày Rằm, Mùng 1 và thẻ hướng dẫn mã QR',
        'Miễn phí vận chuyển toàn quốc (đạt ưu đãi gói định kỳ)'
      ],
      image: make3DBoxSvg('GÓI ĐỊNH KỲ', '2 kỳ/tháng • Tiết kiệm 15%', '#4A5D4E', 'SUBSCRIPTION • NHẮC LỊCH ÂM', '3d')
    },

    // Mùa 3: Vu Lan & Trung Thu
    {
      id: 'pack-vu-lan',
      season: 'vu-lan',
      sku: 'NEPLE-VULAN-01',
      name: 'Hộp Lễ Vu Lan Báo Hiếu',
      subtitle: 'Lễ Cúng Rằm Tháng 7 Trang Nghiêm & Tri Ân Cha Mẹ',
      tier: 'single',
      tierLabel: 'Mùa 3 • Lễ Vu Lan',
      price: 169000,
      badge: 'MÙA VU LAN • BÁO HIẾU',
      suitableFor: 'Gia đình cúng Rằm tháng 7 tại nhà và con cái gửi hộp lễ tri ân dịp mùa Vu Lan báo hiếu.',
      shortDesc: 'Bộ lễ thanh tịnh kèm hoa hồng lụa cài áo thủ công và thẻ văn khấn Vu Lan tích hợp mã QR.',
      items: [
        '01 Hộp nhang trầm hương sạch (25 nén) & 05 nụ trầm xông nhà',
        '01 Đôi nến bơ hoa sen cháy êm',
        '01 Hộp Trà Shan Tuyết & Táo đỏ hạt sen',
        '02 Bông hoa hồng vải lụa cài áo Vu Lan & Thẻ hướng dẫn mã QR'
      ],
      image: make3DBoxSvg('LỄ VU LAN', 'Báo hiếu Rằm tháng 7', '#691727', 'MÙA VU LAN BÁO HIẾU', '3d')
    },
    {
      id: 'pack-trung-thu',
      season: 'vu-lan',
      sku: 'NEPLE-TRUNGTHU-01',
      name: 'Set Trông Trăng Đoàn Viên',
      subtitle: 'Lễ Cúng Gia Tiên Rằm Tháng 8 & Thưởng Trà',
      tier: 'single',
      tierLabel: 'Mùa 3 • Tết Trung Thu',
      price: 209000,
      badge: 'FREESHIP • ĐOÀN VIÊN',
      suitableFor: 'Gia đình trẻ cúng gia tiên Rằm tháng 8 và quây quần thưởng trà cùng người thân.',
      shortDesc: 'Kết hợp lễ vật dâng hương Rằm tháng 8 với trà Ô Long hoa bưởi, mứt sen và đèn giấy thủ công.',
      items: [
        '01 Hộp nhang trầm sạch & Đôi nến bơ vàng ấm',
        '01 Hộp Trà Ô Long ướp hoa bưởi (40g) & Mứt hạt sen sấy',
        '01 Lồng đèn giấy dó gấp gọn trang trí góc gia đình',
        '01 Thẻ Văn khấn Trung Thu kèm mã QR Cẩm nang đoàn viên'
      ],
      image: make3DBoxSvg('TRÔNG TRĂNG', 'Đoàn viên Rằm tháng 8', '#7A5B2E', 'TẾT TRUNG THU • FREESHIP', '3d')
    },

    // Mùa 4: Khai Trương & Tân Gia
    {
      id: 'pack-tan-gia',
      season: 'khai-truong',
      sku: 'NEPLE-TANGIA-01',
      name: 'Set Tân Gia An Cư',
      subtitle: 'Lễ Nhập Trạch Căn Hộ Chung Cư & Nhà Mới',
      tier: 'combo',
      tierLabel: 'Mùa 4 • Tân Gia / Nhập Trạch',
      price: 229000,
      badge: 'FREESHIP • NHẬP TRẠCH',
      suitableFor: 'Gia đình trẻ nhận bàn giao căn hộ mới hoặc chuyển phòng trọ mới cần làm lễ nhập trạch gọn gàng.',
      shortDesc: 'Đầy đủ trầm nụ xông nhà mới, hũ gạo muối lộc, trà sen và thẻ hướng dẫn mã QR nghi thức nhập trạch.',
      items: [
        '01 Bộ Trầm nụ xông nhà mới (15 nụ) & Lư đồng mini',
        '01 Hộp nhang trầm sạch & Đôi nến bơ hoa sen',
        '01 Bộ Hũ Gạo Nếp & Muối Hồng bọc giấy dó khai vận',
        '01 Gói Trà Sen Cổ Thụ & Thẻ hướng dẫn mã QR Văn khấn Nhập trạch'
      ],
      image: make3DBoxSvg('TÂN GIA AN CƯ', 'Nhập trạch căn hộ mới', '#0d2931', 'TÂN GIA & NHẬP TRẠCH', '3d')
    },
    {
      id: 'pack-khai-truong',
      season: 'khai-truong',
      sku: 'NEPLE-KHAITRUONG-01',
      name: 'Set Khai Trương Hồng Phát',
      subtitle: 'Lễ Cúng Thần Tài & Mở Hàng Văn Phòng / Cửa Hàng',
      tier: 'combo',
      tierLabel: 'Mùa 4 • Khai Trương',
      price: 249000,
      badge: 'FREESHIP • TÀI LỘC',
      suitableFor: 'Chủ cửa hàng, startup và văn phòng SMEs cúng khai trương, cúng vía Thần Tài hoặc mở hàng đầu năm.',
      shortDesc: 'Bộ lễ khô trang trọng giúp cửa hàng và văn phòng chuẩn bị lễ khai trương chuẩn mực chỉ trong 5 phút.',
      items: [
        '01 Hộp nhang trầm hương cao cấp & 10 nụ trầm chiêu tài',
        '02 Cặp nến bơ thực vật sắc đỏ vàng',
        '01 Hộp Trà Shan Tuyết & Bộ giấy sớ Khai Trương tối giản',
        '01 Thẻ Văn khấn Khai Trương kèm mã QR sơ đồ đặt bàn cúng'
      ],
      image: make3DBoxSvg('KHAI TRƯƠNG', 'Hồng phát tài lộc', '#691727', 'KHAI TRƯƠNG & THẦN TÀI', '3d')
    },
    {
      id: 'combo-doanh-nghiep-b2b',
      season: 'khai-truong',
      sku: 'NEPLE-B2B-01',
      name: 'Combo Doanh Nghiệp (Kèm Lư Gốm)',
      subtitle: 'Trọn Bộ Cúng Văn Phòng & Quà Tặng Đối Tác B2B',
      tier: 'combo',
      tierLabel: 'Mùa 4 • Doanh Nghiệp B2B',
      price: 399000,
      badge: 'FREESHIP • HỖ TRỢ IN LOGO',
      suitableFor: 'Doanh nghiệp SMEs, Agency đặt theo lô làm quà tặng nhân sự/đối tác hoặc cúng khai xuân văn phòng.',
      shortDesc: 'Phiên bản cao cấp kèm Lư gốm Bát Tràng, khay gỗ bày lễ tối giản và hỗ trợ in thiệp logo công ty.',
      items: [
        'Trọn bộ vật phẩm Set Khai Trương Hồng Phát',
        '01 Lư cắm nhang Gốm Mộc Bát Tràng & Khay gỗ bày lễ tối giản',
        '01 Bộ Trà lễ thượng hạng & 10 Bao lì xì giấy dó',
        'Thẻ hướng dẫn mã QR in logo doanh nghiệp & tư vấn giờ đẹp'
      ],
      image: make3DBoxSvg('COMBO B2B', 'Kèm Lư gốm & Khay gỗ', '#4A5D4E', 'GÓI DOANH NGHIỆP B2B', '3d')
    },

    // Add-ons & Dịch vụ Bày trí tận nơi (dùng ảnh minh họa riêng)
    {
      id: 'addon-lu-gom',
      season: 'addon',
      sku: 'NEPLE-ADD-01',
      name: 'Lư Cắm Nhang Gốm Mộc Bát Tràng',
      subtitle: 'Vật phẩm bổ sung • Gốm thủ công men trầm',
      tier: 'addon',
      tierLabel: 'Vật phẩm Add-on',
      price: 85000,
      shortDesc: 'Lư cắm nhang gốm mộc Bát Tràng kích thước gọn cho bàn thờ chung cư.',
      items: ['01 Lư cắm nhang gốm mộc Bát Tràng đường kính 8cm, lót cát sạch'],
      image: 'addon-lu-gom.jpg'
    },
    {
      id: 'addon-khay-go',
      season: 'addon',
      sku: 'NEPLE-ADD-02',
      name: 'Khay Gỗ Bày Lễ Tối Giản',
      subtitle: 'Vật phẩm bổ sung • Gỗ thông tự nhiên 28x18cm',
      tier: 'addon',
      tierLabel: 'Vật phẩm Add-on',
      price: 120000,
      shortDesc: 'Khay gỗ tối giản giúp sắp xếp gọn gàng chén trà, nến và hộp lễ trên bàn thờ nhỏ.',
      items: ['01 Khay gỗ tự nhiên phủ dầu bảo vệ kích thước 28x18cm'],
      image: 'addon-khay-go.jpg'
    },
    {
      id: 'addon-tra-tram',
      season: 'addon',
      sku: 'NEPLE-ADD-03',
      name: 'Bộ Trà Hoa & Trầm Nụ Xông Nhà',
      subtitle: 'Vật phẩm bổ sung • 10 nụ trầm + Trà hoa cúc',
      tier: 'addon',
      tierLabel: 'Vật phẩm Add-on',
      price: 65000,
      shortDesc: 'Bộ xông hương thanh tẩy không gian căn hộ và thưởng trà dịp lễ.',
      items: ['10 Nụ trầm hương sạch & 01 Gói Trà hoa cúc tiến vua (25g)'],
      image: 'addon-tra-tram.jpg'
    },
    {
      id: 'service-bay-tri-tan-noi',
      season: 'service',
      sku: 'NEPLE-SVC-01',
      name: 'Dịch Vụ Giao & Bày Trí Mâm Cúng Tận Nơi (TP.HCM)',
      subtitle: 'Nhân sự NEPLE giao đúng giờ đẹp và sắp xếp hoàn chỉnh trong 15 phút',
      tier: 'service',
      tierLabel: 'Dịch vụ Bổ sung',
      price: 99000,
      shortDesc: 'Áp dụng tại các quận nội thành TP.HCM: giao đúng giờ hoàng đạo và hỗ trợ sắp xếp bàn thờ gọn đẹp.',
      items: ['Giao hỏa tốc đúng khung giờ đẹp tại TP.HCM', 'Nhân sự hỗ trợ bày trí bàn thờ chuẩn mực trong 15 phút'],
      image: 'service-bay-tri.webp'
    }
  ];

  const QUOTES = {
    'binh-an': [
      { title: 'QUẺ BÌNH AN • TÂM TĨNH', msg: 'Gia đạo êm ấm, lòng nhẹ như mây. Chú trọng dọn gọn góc thờ và thắp nén trầm sạch để giữ sinh khí an lành.', packId: 'pack-ram-mung-1', packName: 'Set Rằm & Mùng 1 Tại Gia (119.000đ)' },
      { title: 'QUẺ AN NHIÊN • NẾP LÀNH', msg: 'Mọi lo âu cuối năm dần tan biến. Một chuyến đi chùa đầu tháng cùng hộp lễ tinh gọn sẽ giúp tâm trí sáng tỏ.', packId: 'pack-di-chua-tinh-gon', packName: 'Hộp Lễ Đi Chùa Tinh Gọn (99.000đ)' }
    ],
    'tai-loc': [
      { title: 'QUẺ KHAI VẬN • HỒNG PHÁT', msg: 'Vượng khí đang tụ ở hướng Đông Nam. Thích hợp mở hàng, nhận dự án mới hoặc chuẩn bị mâm lễ khai xuân chỉn chu.', packId: 'pack-khai-truong', packName: 'Set Khai Trương Hồng Phát (249.000đ)' },
      { title: 'QUẺ ĐẮC LỘC • TRỌN VẸN', msg: 'Cơ hội tài chính gõ cửa từ sự chuẩn bị chu đáo. Giữ nếp nhà đủ đầy sẽ đón lộc bền lâu suốt bốn mùa.', packId: 'combo-tron-tet', packName: 'Combo Trọn Tết 3 Ngày (289.000đ)' }
    ],
    'su-nghiep': [
      { title: 'QUẺ THĂNG TIẾN • VỮNG BƯỚC', msg: 'Quý nhân phù trợ trong công việc, kế hoạch ấp ủ sắp đến ngày hái quả. Khai bút đầu xuân vào khung giờ sáng sớm rất cát lành.', packId: 'pack-khai-xuan', packName: 'Hộp Lễ Khai Xuân (129.000đ)' },
      { title: 'QUẺ ĐỊNH TÂM • BỨT PHÁ', msg: 'Vững tay chèo giữa biến động, càng tối giản nghi thức rườm rà càng tập trung cho mục tiêu lớn.', packId: 'combo-van-nep', packName: 'Combo Vạn Nếp (209.000đ)' }
    ],
    'tinh-duyen': [
      { title: 'QUẺ DUYÊN LÀNH • HÒA HỢP', msg: 'Nhân duyên tốt đẹp đến từ sự chân thành và bình tĩnh. Hương trầm hoa bưởi ấm áp giúp gắn kết tình cảm gia đình và lứa đôi.', packId: 'pack-trung-thu', packName: 'Set Trông Trăng Đoàn Viên (209.000đ)' },
      { title: 'QUẺ ĐOÀN VIÊN • ẤM ÁP', msg: 'Dù ở xa nhà, giữ một góc nếp lễ tinh tươm giúp sợi dây yêu thương với người thân luôn bền chặt.', packId: 'pack-vu-lan', packName: 'Hộp Lễ Vu Lan Báo Hiếu (169.000đ)' }
    ]
  };

  const state = {
    activeSeason: 'tet',
    activeAiTab: 'prayer',
    uploadedImgUrl: '',
    uploadedImgName: '',
    cameraStream: null,
    cameraActive: false,
    measurePoints: [],
    measuredWidthCm: 68,
    measuredDepthCm: 42,
    cameraDistanceCm: 70,
    lastFortune: null,
    selectedDeliverySlot: 'Giờ Thìn (07:00 - 09:00) • Giờ Đẹp',
    selectedSubReminder: 'Trước 2 ngày (Mùng 1 & Rằm)'
  };

  function getAutoSuggestedSeason() {
    const m = new Date().getMonth() + 1;
    if (m === 12 || m === 1) {
      return {
        seasonId: 'tet',
        title: 'Gợi ý theo mùa hiện tại (Tháng 12 - Cận Tết): Mở đặt sớm Combo Trọn Tết & Hộp Lễ Đi Chùa',
        ctaLabel: 'Xem Combo Trọn Tết',
        altSeasonId: 'ram-chua',
        altLabel: 'Xem Hộp Đi Chùa 99k'
      };
    }
    if (m === 7 || m === 8) {
      return {
        seasonId: 'vu-lan',
        title: 'Gợi ý theo mùa hiện tại: Mùa Lễ Vu Lan Báo Hiếu & Tết Trung Thu Đoàn Viên',
        ctaLabel: 'Xem Set Vu Lan & Trung Thu',
        altSeasonId: 'ram-chua',
        altLabel: 'Xem Set Rằm & Mùng 1'
      };
    }
    return {
      seasonId: 'ram-chua',
      title: 'Gợi ý theo mùa hiện tại: Sắp đến kỳ Rằm / Mùng 1 & Dịp Khai Trương đầu tháng',
      ctaLabel: 'Xem Set Rằm & Đi Chùa',
      altSeasonId: 'khai-truong',
      altLabel: 'Xem Set Khai Trương'
    };
  }

  function injectExtraProducts() {
    if (!window.NepleApp || !NepleApp.state || !Array.isArray(NepleApp.state.products)) return;
    EXTRA_PRODUCTS.forEach(ep => {
      const idx = NepleApp.state.products.findIndex(p => p.id === ep.id);
      if (idx === -1) NepleApp.state.products.push(ep);
      else NepleApp.state.products[idx] = ep;
    });
  }

  // Mục 3: Hook KHÔNG xâm lấn vào Checkout Modal (không đụng app.js)
  function installCheckoutHook() {
    if (!window.NepleApp || typeof NepleApp.renderCheckoutModalContent !== 'function' || NepleApp._seasonHookInstalled) return;
    const origRender = NepleApp.renderCheckoutModalContent.bind(NepleApp);
    NepleApp.renderCheckoutModalContent = function () {
      origRender();
      injectCheckoutExtras();
    };
    NepleApp._seasonHookInstalled = true;
  }

  function injectCheckoutExtras() {
    const form = document.getElementById('neple-checkout-form');
    if (!form || document.getElementById('neple-checkout-extras')) return;
    const hasService = NepleApp.state.cart.some(i => i.id === 'service-bay-tri-tan-noi');
    const hasSub = NepleApp.state.cart.some(i => i.id === 'combo-dinh-ky-thang');

    const box = document.createElement('div');
    box.id = 'neple-checkout-extras';
    box.className = 'p-3.5 rounded-2xl bg-[#fff8f5] border border-[#691727]/30 space-y-3';
    box.innerHTML = `
      <div class="text-xs font-extrabold uppercase tracking-wider text-[#691727]">Tùy Chọn Nghi Lễ &amp; Dịch Vụ Bổ Sung</div>
      <div>
        <label class="block text-xs font-semibold text-[#0d2931] mb-1">Khung giờ giao / Giờ hoàng đạo mong muốn</label>
        <select id="chk-delivery-slot" onchange="NepleSeasonAI.onSlotChange(this.value)"
          class="w-full px-3 py-2 rounded-xl bg-white border border-[#ae9984] text-xs sm:text-sm text-[#0d2931]">
          <option ${state.selectedDeliverySlot.includes('07:00') ? 'selected' : ''}>Giờ Thìn (07:00 - 09:00) • Giờ Đẹp</option>
          <option ${state.selectedDeliverySlot.includes('09:00') ? 'selected' : ''}>Giờ Tỵ (09:00 - 11:00) • Khai Trương / Tiễn Táo</option>
          <option ${state.selectedDeliverySlot.includes('13:00') ? 'selected' : ''}>Giờ Mùi (13:00 - 15:00) • Giao Chiều</option>
          <option ${state.selectedDeliverySlot.includes('17:00') ? 'selected' : ''}>Sau giờ hành chính (17:30 - 20:00) • Tiện Căn Hộ</option>
        </select>
      </div>
      ${hasSub ? `
      <div>
        <label class="block text-xs font-semibold text-[#0d2931] mb-1">Lịch nhắc ngày Rằm / Mùng 1 (Gói Định Kỳ)</label>
        <select onchange="NepleSeasonAI.onSubReminderChange(this.value)" class="w-full px-3 py-2 rounded-xl bg-white border border-[#ae9984] text-xs text-[#0d2931]">
          <option ${state.selectedSubReminder.includes('2 ngày') ? 'selected' : ''}>Trước 2 ngày (Mùng 1 &amp; Rằm) qua Zalo</option>
          <option ${state.selectedSubReminder.includes('3 ngày') ? 'selected' : ''}>Trước 3 ngày (Mùng 1 &amp; Rằm) qua Zalo</option>
        </select>
      </div>` : ''}
      <label class="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border ${hasService ? 'border-[#691727] bg-[#fff2ef]' : 'border-[#ae9984]/50'} cursor-pointer">
        <input type="checkbox" ${hasService ? 'checked' : ''} onchange="NepleSeasonAI.toggleOnSiteService(this.checked)" class="mt-0.5 accent-[#691727] w-4 h-4" />
        <div class="text-xs leading-snug">
          <div class="font-bold text-[#0d2931]">+ Thêm Dịch vụ Giao &amp; Bày trí mâm cúng tận nơi TP.HCM <span class="text-[#a94025]">(+99.000đ)</span></div>
          <div class="text-[11px] text-[#0d2931]/70 mt-0.5">Nhân sự giao đúng khung giờ đẹp và hỗ trợ sắp xếp bàn thờ trong 15 phút. Tự cộng vào tổng tiền &amp; mã VietQR.</div>
        </div>
      </label>
    `;
    // Chèn ngay trước ô Ghi chú hoặc cuối form
    const noteEl = form.querySelector('#chk-note')?.closest('div');
    if (noteEl && noteEl.parentElement === form) {
      form.insertBefore(box, noteEl);
    } else {
      form.appendChild(box);
    }
    syncSlotToNote();
  }

  function syncSlotToNote() {
    const noteInput = document.getElementById('chk-note');
    if (!noteInput) return;
    const prefix = `[Khung giờ: ${state.selectedDeliverySlot}]`;
    const cleaned = (noteInput.value || '').replace(/^\[Khung giờ:[^\]]*\]\s*/g, '').trim();
    noteInput.value = cleaned ? `${prefix} ${cleaned}` : prefix;
  }

  function ensureDetailModal() {
    if (document.getElementById('neple-extra-detail-modal')) return;
    const div = document.createElement('div');
    div.id = 'neple-extra-detail-modal';
    div.className = 'hidden fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4';
    div.onclick = function (e) { if (e.target === div) div.classList.add('hidden'); };
    div.innerHTML = `<div id="neple-extra-detail-box" class="bg-[#fffdf9] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#ae9984] shadow-2xl p-6"></div>`;
    document.body.appendChild(div);
  }

  function getMeasurementRecommendation(widthCm) {
    if (widthCm < 60) {
      return {
        tier: 'small',
        spaceLabel: 'Nhỏ gọn (Bàn thờ treo / Kệ studio)',
        boxFit: 'Vừa khít 1 Hộp Đơn (33×29cm)',
        recId: 'pack-ram-mung-1',
        recName: 'Set Rằm & Mùng 1 Tại Gia',
        recPrice: 119000,
        altId: 'pack-di-chua-tinh-gon',
        altName: 'Hộp Lễ Đi Chùa (99k)',
        layout: 'Ưu tiên bố trí tối giản tối đa 3 nhóm vật phẩm để giữ mặt bàn thờ thoáng và an toàn.',
        steps: [
          'Chính giữa (lùi sát tường): Đặt 01 Lư hương gốm nhỏ gọn.',
          'Hai bên đối xứng: Đặt cặp Nến bơ thực vật cốc chịu nhiệt chống tràn.',
          'Phía trước trung tâm: Đặt chén trà lễ và gói gạo muối lộc bọc giấy dó.',
          'Lưu ý an toàn: Dùng nhang trầm sạch ít khói (1-3 nén) để tránh kích hoạt báo cháy.'
        ]
      };
    }
    if (widthCm <= 95) {
      return {
        tier: 'medium',
        spaceLabel: 'Tiêu chuẩn (Bàn thờ căn hộ chung cư)',
        boxFit: 'Phù hợp Hộp Đôi Combo + Khay gỗ 28cm',
        recId: 'combo-van-nep',
        recName: 'Combo Vạn Nếp',
        recPrice: 209000,
        altId: 'addon-khay-go',
        altName: 'Khay Gỗ Bày Lễ (120k)',
        layout: 'Bố trí chuẩn trục đối xứng 3 lớp gọn gàng, đạt ngưỡng Miễn phí vận chuyển toàn quốc.',
        steps: [
          'Hàng sau trung tâm: Đặt Lư cắm nhang Gốm Mộc Bát Tràng.',
          'Hai bên hàng sau: Đặt đôi Nến bơ thực vật và bình hoa/lễ giấy tối giản.',
          'Hàng trước trung tâm: Đặt Khay gỗ bày lễ (28×18cm) gồm 3 chén trà và hũ gạo muối.',
          'Cạnh bên: Đặt Thẻ hướng dẫn kèm mã QR để mở nhanh bài Văn khấn hiện đại.'
        ]
      };
    }
    return {
      tier: 'large',
      spaceLabel: 'Rộng rãi (Nhà phố / Văn phòng SMEs)',
      boxFit: 'Đủ bày Combo Trọn Tết 3 Ngày + Bộ Trà',
      recId: 'combo-tron-tet',
      recName: 'Combo Trọn Tết 3 Ngày',
      recPrice: 289000,
      altId: 'combo-doanh-nghiep-b2b',
      altName: 'Combo Doanh Nghiệp (399k)',
      layout: 'Không gian đủ rộng để bày trọn mâm lễ chính và bộ trà trầm thưởng thức, phù hợp đặt kèm Dịch vụ bày trí tận nơi.',
      steps: [
        'Hàng sau trung tâm: Đặt Lư cắm nhang Gốm Mộc Bát Tràng và bát trầm nụ xông hương.',
        'Hai bên đối xứng: Đặt cặp Nến bơ hoa sen và lọ hoa tươi theo mùa lễ.',
        'Hàng trước trung tâm: Đặt Khay gỗ đựng bộ trà lễ, kẹo lạc/mứt gừng và hũ gạo muối giữ lộc.',
        'Góc phải bàn lễ: Đặt Sổ tay Cẩm nang Nếp Lễ & bộ sớ văn khấn trang nghiêm.'
      ]
    };
  }

  function renderMeasureResultHtml() {
    const w = Math.round(state.measuredWidthCm);
    const d = Math.round(state.measuredDepthCm);
    const rec = getMeasurementRecommendation(w);
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="px-3 py-1 rounded-full bg-[#0d2931] text-[#f0b45b] text-[11px] font-extrabold uppercase tracking-wide">Thông số đo trực tiếp</span>
          <span class="text-xs font-semibold text-[#4A5D4E]">${rec.spaceLabel}</span>
        </div>

        <!-- 3 Live Metric Tiles -->
        <div class="grid grid-cols-3 gap-2.5">
          <div class="bg-white p-3 rounded-xl border border-[#ae9984]/40 text-center">
            <div class="text-[11px] text-[#0d2931]/65 font-semibold">Bề ngang đo được</div>
            <div class="text-xl font-extrabold text-[#691727] mt-0.5">${w} <span class="text-xs font-bold">cm</span></div>
          </div>
          <div class="bg-white p-3 rounded-xl border border-[#ae9984]/40 text-center">
            <div class="text-[11px] text-[#0d2931]/65 font-semibold">Chiều sâu ước tính</div>
            <div class="text-xl font-extrabold text-[#0d2931] mt-0.5">${d} <span class="text-xs font-bold">cm</span></div>
          </div>
          <div class="bg-white p-3 rounded-xl border border-[#ae9984]/40 text-center">
            <div class="text-[11px] text-[#0d2931]/65 font-semibold">Độ vừa vặn</div>
            <div class="text-xs font-extrabold text-[#4A5D4E] mt-1.5 leading-tight">${rec.boxFit}</div>
          </div>
        </div>

        <!-- Clean Text Checklist for Altar Arrangement -->
        <div class="bg-white p-4 rounded-2xl border border-[#ae9984]/40 space-y-2">
          <div class="text-xs font-extrabold uppercase tracking-wider text-[#0d2931]">Gợi ý thứ tự bày trí cho mặt bàn ${w}cm</div>
          <ul class="space-y-1.5 text-xs sm:text-sm text-[#0d2931]/90 leading-relaxed">
            ${rec.steps.map((st, idx) => `<li class="flex items-start gap-2"><span class="w-5 h-5 rounded-full bg-[#faf7f2] border border-[#ae9984]/60 text-[#691727] text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span><span>${st}</span></li>`).join('')}
          </ul>
        </div>

        <!-- Live Recommended Product Card -->
        <div class="bg-white p-4 rounded-2xl border-2 border-[#691727]/30 space-y-3">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#691727]">Đề xuất gói lễ tối ưu cho ${w}cm</span>
              <h5 class="text-base font-extrabold text-[#0d2931] mt-0.5">${rec.recName}</h5>
              <p class="text-xs text-[#0d2931]/75 mt-1 leading-relaxed">${rec.layout}</p>
            </div>
            <div class="text-lg font-extrabold text-[#a94025] shrink-0">${NepleApp.formatVND(rec.recPrice)}</div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#ae9984]/30">
            <button type="button" onclick="NepleApp.buyNow('${rec.recId}')" class="px-4 py-2.5 rounded-xl bg-[#BA3820] hover:bg-[#9e2e19] text-white text-xs font-bold transition">
              Đặt ngay ${rec.recName}
            </button>
            <button type="button" onclick="NepleApp.addToCart('service-bay-tri-tan-noi', false); NepleApp.openCheckoutModal();" class="px-4 py-2.5 rounded-xl bg-[#0d2931] hover:bg-[#691727] text-white text-xs font-bold transition">
              + Dịch vụ Bày trí tận nơi (99k)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderMeasureOverlaySvg() {
    const pts = state.measurePoints;
    if (pts.length === 0) {
      return `
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 w-full h-full">
          <circle cx="50" cy="50" r="3" fill="none" stroke="#f0b45b" stroke-width="0.7"/>
          <circle cx="50" cy="50" r="0.8" fill="#ffffff"/>
        </svg>
      `;
    }
    if (pts.length === 1) {
      const p1 = pts[0];
      return `
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 w-full h-full">
          <circle cx="${p1.x}" cy="${p1.y}" r="2.2" fill="#f0b45b" stroke="#ffffff" stroke-width="0.7"/>
        </svg>
      `;
    }
    const p1 = pts[0], p2 = pts[1];
    const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
    return `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="pointer-events-none absolute inset-0 w-full h-full">
        <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#f0b45b" stroke-width="1.2" stroke-dasharray="2.5,1.5"/>
        <circle cx="${p1.x}" cy="${p1.y}" r="2.2" fill="#f0b45b" stroke="#ffffff" stroke-width="0.7"/>
        <circle cx="${p2.x}" cy="${p2.y}" r="2.2" fill="#f0b45b" stroke="#ffffff" stroke-width="0.7"/>
      </svg>
      <div style="left:${mx}%; top:${Math.max(12, my - 10)}%;" class="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-0.5 rounded-full bg-[#f0b45b] text-[#0d2931] text-xs font-extrabold shadow-lg whitespace-nowrap">
        ${Math.round(state.measuredWidthCm)} cm
      </div>
    `;
  }

  function buildAltarDiagramSvg(size) {
    const widthLabel = size === 'small' ? '< 60cm (Bàn thờ treo / Kệ nhỏ)' : size === 'medium' ? '60 - 100cm (Bàn thờ căn hộ)' : '> 100cm (Nhà phố / Văn phòng)';
    const extraTray = size === 'large'
      ? `<rect x="330" y="135" width="90" height="44" rx="8" fill="#4A5D4E"/><text x="375" y="161" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#fff">Bộ Trà Lễ</text>`
      : '';
    return `<svg viewBox="0 0 460 210" class="w-full h-auto rounded-xl border border-[#ae9984]/50 bg-[#faf7f2]">
      <rect x="20" y="16" width="420" height="178" rx="12" fill="#fffdf9" stroke="#0d2931" stroke-width="1.8"/>
      <text x="230" y="38" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="#0d2931">SƠ ĐỒ BỐ TRÍ MẶT BÀN THỜ: ${widthLabel}</text>
      <!-- Back row: Lu Huong & Nen Bo -->
      <circle cx="230" cy="86" r="28" fill="#691727"/>
      <text x="230" y="90" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#f0b45b">Lư Hương</text>
      <circle cx="135" cy="86" r="18" fill="#f0b45b" stroke="#691727" stroke-width="1.5"/>
      <text x="135" y="90" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#0d2931">Nến Bơ</text>
      <circle cx="325" cy="86" r="18" fill="#f0b45b" stroke="#691727" stroke-width="1.5"/>
      <text x="325" y="90" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#0d2931">Nến Bơ</text>
      <!-- Front row: Gao Muoi, Khay Tra, Thiep QR -->
      <rect x="44" y="135" width="95" height="44" rx="8" fill="#0d2931"/>
      <text x="91" y="161" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#fff">Gạo &amp; Muối</text>
      <rect x="160" y="135" width="145" height="44" rx="8" fill="#7A5B2E"/>
      <text x="232" y="161" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#fff">Khay Trà &amp; Lễ Khô</text>
      ${extraTray}
    </svg>`;
  }

  function renderSeasonTabsAndPanels() {
    const tabMount = document.getElementById('season-tabs-mount');
    const extraMount = document.getElementById('season-extra-products-mount');
    const tetLeft = document.getElementById('sku-selector-left-mount');
    const splitGrid = tetLeft ? tetLeft.parentElement : null;
    if (!tabMount || !extraMount || !splitGrid) return;

    const autoSug = getAutoSuggestedSeason();
    tabMount.innerHTML = `
      <!-- Thanh gợi ý tối giản 1 dòng (tối ưu UI/UX nhẹ mắt, không viền) -->
      <div class="mb-4 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 py-1.5 rounded-full bg-[#faf7f2] shadow-sm text-xs text-[#0d2931]">
        <span class="w-2 h-2 rounded-full bg-[#691727] shrink-0"></span>
        <span><strong>Gợi ý dịp này:</strong> Combo Trọn Tết &amp; Hộp Lễ Đi Chùa</span>
        <button type="button" onclick="NepleSeasonAI.setSeason('${autoSug.altSeasonId}')" class="font-bold text-[#691727] hover:underline ml-1">Xem Hộp Đi Chùa →</button>
      </div>

      <!-- Segmented Bar dịp lễ trên 1 hàng gọn gàng, không viền -->
      <div class="mb-3">
        <div class="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-2xl bg-[#f2ebe0] shadow-sm">
          ${SEASON_META.map(s => {
            const active = state.activeSeason === s.id;
            return `<button type="button" onclick="NepleSeasonAI.setSeason('${s.id}')"
              class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
                active
                  ? 'bg-[#0d2931] text-[#faf7f2] shadow-sm'
                  : 'text-[#0d2931]/80 hover:text-[#691727] hover:bg-white/60'
              }">${s.label}</button>`;
          }).join('')}
        </div>
      </div>
    `;

    if (state.activeSeason === 'tet') {
      splitGrid.classList.remove('hidden');
      extraMount.classList.add('hidden');
    } else {
      splitGrid.classList.add('hidden');
      extraMount.classList.remove('hidden');
      const list = EXTRA_PRODUCTS.filter(p => p.season === state.activeSeason);
      extraMount.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${list.map(p => `
            <div class="bg-white rounded-3xl border border-[#ae9984]/50 shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col">
              <div onclick="NepleSeasonAI.openProductDetail('${p.id}')" class="p-4 bg-[#faf7f2] border-b border-[#ae9984]/30 cursor-pointer group">
                <img src="${p.image}" alt="${p.name}" class="w-full h-48 object-contain rounded-xl group-hover:scale-[1.02] transition" />
              </div>
              <div class="p-5 flex-1 flex flex-col">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="inline-block px-2.5 py-1 rounded-full bg-[#691727]/10 text-[#691727] text-[11px] font-bold">${p.badge}</span>
                  <button type="button" onclick="NepleSeasonAI.openProductDetail('${p.id}')" class="text-xs font-bold text-[#0d2931] underline hover:text-[#691727]">Xem chi tiết</button>
                </div>
                <h3 class="text-lg font-extrabold text-[#0d2931]">${p.name}</h3>
                <p class="text-xs text-[#0d2931]/70 mt-1">${p.subtitle}</p>
                <div class="text-xl font-extrabold text-[#a94025] mt-3">${NepleApp.formatVND(p.price)}</div>
                <ul class="mt-3 space-y-1.5 text-xs text-[#0d2931]/85 flex-1">
                  ${p.items.slice(0, 4).map(it => `<li class="flex items-start gap-1.5"><span class="text-[#691727] font-bold">•</span><span>${it}</span></li>`).join('')}
                </ul>
                <div class="grid grid-cols-2 gap-2.5 mt-5 pt-4 border-t border-[#ae9984]/30">
                  <button type="button" onclick="NepleApp.addToCart('${p.id}')" class="px-3 py-2.5 rounded-xl bg-[#efe9e0] hover:bg-[#0d2931] hover:text-white text-[#0d2931] text-xs font-bold transition">
                    + Thêm giỏ lễ
                  </button>
                  <button type="button" onclick="NepleApp.buyNow('${p.id}')" class="px-3 py-2.5 rounded-xl bg-[#BA3820] hover:bg-[#9e2e19] text-white text-xs font-bold transition">
                    Đặt ngay
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }
    renderAddonsBar();
  }

  function renderAddonsBar() {
    const mount = document.getElementById('addons-services-mount');
    if (!mount) return;
    const addons = EXTRA_PRODUCTS.filter(p => p.season === 'addon' || p.season === 'service');
    const reviewCounts = {
      'addon-lu-gom': 128,
      'addon-khay-go': 94,
      'addon-tra-tram': 156,
      'service-bay-tri-tan-noi': 62
    };
    const starSvg = '<svg class="w-3.5 h-3.5 text-[#f0b45b] shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.176 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.075 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"/></svg>';
    const starsHtml = starSvg.repeat(5);

    mount.innerHTML = `
      <div class="mt-10 p-5 sm:p-7 rounded-3xl bg-[#fffdf9] shadow-[0_18px_40px_-14px_rgba(13,41,49,0.12)]">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <span class="text-xs font-extrabold uppercase tracking-wider text-[#691727]">Mở Rộng Sản Phẩm &amp; Dịch Vụ Bổ Sung</span>
            <h3 class="text-lg sm:text-xl font-bold text-[#0d2931] mt-0.5">Vật Phẩm Mua Kèm &amp; Dịch Vụ Bày Trí Tận Nơi</h3>
          </div>
          <span class="text-xs text-[#0d2931]/70">Đơn 200k trở lên Freeship toàn quốc</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${addons.map(a => `
            <div class="p-3.5 rounded-2xl bg-[#faf7f2] nm-lift flex flex-col justify-between">
              <div>
                <div class="nm-zoom w-full h-40 rounded-xl overflow-hidden mb-3.5 bg-white">
                  <img src="${a.image}" alt="${a.name}" class="w-full h-full object-cover" />
                </div>
                <div class="text-sm sm:text-[15px] font-bold text-[#0d2931] leading-snug">${a.name}</div>
                <p class="text-xs text-[#0d2931]/70 mt-1 leading-relaxed">${a.shortDesc}</p>
                <div class="flex items-center gap-1 mt-2.5">
                  ${starsHtml}
                  <span class="text-xs font-medium text-[#0d2931]/55 ml-1">(${reviewCounts[a.id] || 85})</span>
                </div>
              </div>
              <div class="flex items-center justify-between gap-3 mt-4">
                <span class="text-base sm:text-lg font-extrabold text-[#a94025]">${NepleApp.formatVND(a.price)}</span>
                <button
                  type="button"
                  onclick="NepleApp.addToCart('${a.id}')"
                  title="Thêm vào giỏ lễ"
                  aria-label="Thêm ${a.name} vào giỏ lễ"
                  class="w-10 h-10 rounded-xl bg-[#f4ebd0] hover:bg-[#691727] text-[#0d2931] hover:text-[#f4ebd0] shadow-sm flex items-center justify-center shrink-0 transition cursor-pointer"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.85" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 8h12l1 12H5L6 8z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 8V6a3 3 0 016 0v2" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 11.5v5m-2.5-2.5h5" />
                  </svg>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderAiAssistant() {
    const mount = document.getElementById('ai-assistant-mount');
    if (!mount) return;
    const tabs = [
      { id: 'prayer', label: 'Cá nhân hóa Văn Khấn & Giờ Đẹp' },
      { id: 'photo', label: 'AI Scan Bàn Thờ qua Camera' },
      { id: 'fortune', label: 'Gieo Quẻ Xin Vía' }
    ];

    let bodyHtml = '';
    if (state.activeAiTab === 'prayer') {
      bodyHtml = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-5 space-y-3.5 bg-[#faf7f2] p-5 rounded-2xl border border-[#ae9984]/40">
            <h4 class="text-base font-bold text-[#0d2931]">Thông tin gia chủ &amp; Nghi lễ</h4>
            <div>
              <label class="block text-xs font-bold text-[#0d2931] mb-1">Mùa lễ / Dịp cúng</label>
              <select id="ai-season-select" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#ae9984] text-sm">
                <option value="Cúng Ông Công Ông Táo (23 tháng Chạp)">Tết: Cúng Ông Công Ông Táo (23 Chạp)</option>
                <option value="Cúng Giao Thừa (Đêm 30 Tết)">Tết: Cúng Giao Thừa (Đêm 30 Tết)</option>
                <option value="Cúng Khai Xuân (Sáng Mùng 1)">Tết: Cúng Khai Xuân (Mùng 1)</option>
                <option value="Cúng Rằm & Mùng 1 hàng tháng">Quanh năm: Rằm &amp; Mùng 1 / Đi Chùa</option>
                <option value="Cúng Lễ Vu Lan Báo Hiếu">Mùa lễ: Vu Lan Báo Hiếu (Rằm tháng 7)</option>
                <option value="Cúng Khai Trương / Tân Gia">Kinh doanh &amp; Nhà mới: Khai Trương / Tân Gia</option>
              </select>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-[#0d2931] mb-1">Tên gia chủ</label>
                <input id="ai-owner-name" type="text" value="Nguyễn Lan Hương" class="w-full px-3 py-2 rounded-xl bg-white border border-[#ae9984] text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#0d2931] mb-1">Năm sinh / Tuổi</label>
                <input id="ai-owner-year" type="text" value="2005" class="w-full px-3 py-2 rounded-xl bg-white border border-[#ae9984] text-sm" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-[#0d2931] mb-1">Không gian hành lễ</label>
              <select id="ai-space-select" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#ae9984] text-sm">
                <option value="chung-cu">Căn hộ chung cư / Phòng trọ kín (ưu tiên ít khói)</option>
                <option value="nha-pho">Nhà phố / Gia đình đa thế hệ</option>
                <option value="van-phong">Văn phòng công ty / Cửa hàng kinh doanh</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-[#0d2931] mb-1">Địa chỉ nơi cúng (tùy chọn)</label>
              <input id="ai-address" type="text" value="Quận 7, TP. Hồ Chí Minh" class="w-full px-3 py-2 rounded-xl bg-white border border-[#ae9984] text-sm" />
            </div>
            <button type="button" onclick="NepleSeasonAI.generatePrayer()" class="w-full py-3 rounded-xl bg-[#691727] hover:bg-[#52111e] text-white font-bold text-sm transition shadow">
              Tạo Văn Khấn Cá Nhân Hóa &amp; Gợi Ý Gói Lễ
            </button>
          </div>
          <div class="lg:col-span-7 bg-[#faf7f2] p-5 rounded-2xl border border-[#ae9984]/40 min-h-[320px]" id="ai-prayer-output">
            <div class="text-sm text-[#0d2931]/75">Nhấn nút <strong>Tạo Văn Khấn Cá Nhân Hóa</strong> bên trái để Trợ lý AI Nếp Lễ biên soạn bài khấn riêng có tên gia chủ, khung giờ hoàng đạo và đề xuất set lễ phù hợp nhất.</div>
          </div>
        </div>
      `;
    } else if (state.activeAiTab === 'photo') {
      bodyHtml = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div class="lg:col-span-5 flex flex-col">
            <!-- Full-height Borderless Camera / Upload Measure Stage -->
            <div id="ai-measure-stage" onclick="NepleSeasonAI.onMeasureTap(event)"
              class="relative flex-1 min-h-[380px] w-full rounded-2xl overflow-hidden bg-[#0d2931] cursor-crosshair select-none">
              <video id="ai-camera-video" autoplay playsinline muted class="${state.cameraActive ? '' : 'hidden'} absolute inset-0 w-full h-full object-cover"></video>
              ${(!state.cameraActive && state.uploadedImgUrl) ? `<img src="${state.uploadedImgUrl}" alt="Bàn thờ" class="absolute inset-0 w-full h-full object-cover" />` : ''}
              ${(!state.cameraActive && !state.uploadedImgUrl) ? `
                <div class="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
                  <button type="button" onclick="event.stopPropagation(); NepleSeasonAI.startCamera()" class="px-6 py-2.5 rounded-xl bg-[#f0b45b] hover:bg-[#e0a447] text-[#0d2931] text-sm font-extrabold shadow transition">
                    Mở Camera
                  </button>
                  <label onclick="event.stopPropagation()" class="px-6 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold cursor-pointer transition">
                    Tải ảnh lên
                    <input type="file" id="ai-photo-input-inline" accept="image/*" capture="environment" onchange="NepleSeasonAI.onPhotoUpload(event)" class="hidden" />
                  </label>
                </div>
              ` : `<div id="ai-measure-overlay">${renderMeasureOverlaySvg()}</div>`}
              ${state.cameraActive ? `
                <div class="absolute bottom-3 inset-x-3 flex items-center justify-center gap-2 z-10">
                  <button type="button" onclick="event.stopPropagation(); NepleSeasonAI.captureAndScan()" class="px-4 py-2 rounded-xl bg-[#f0b45b] hover:bg-[#e0a447] text-[#0d2931] text-xs font-extrabold shadow">Chụp</button>
                  <button type="button" onclick="event.stopPropagation(); NepleSeasonAI.resetMeasure()" class="px-3.5 py-2 rounded-xl bg-black/65 hover:bg-black/80 text-white text-xs font-bold">Đo lại</button>
                  <button type="button" onclick="event.stopPropagation(); NepleSeasonAI.stopCamera()" class="px-3.5 py-2 rounded-xl bg-black/65 hover:bg-black/80 text-white text-xs font-bold">Tắt Cam</button>
                </div>
              ` : (state.uploadedImgUrl ? `
                <div class="absolute bottom-3 inset-x-3 flex items-center justify-center gap-2 z-10">
                  <button type="button" onclick="event.stopPropagation(); NepleSeasonAI.startCamera()" class="px-3.5 py-2 rounded-xl bg-[#f0b45b] hover:bg-[#e0a447] text-[#0d2931] text-xs font-extrabold shadow">Camera</button>
                  <label onclick="event.stopPropagation()" class="px-3.5 py-2 rounded-xl bg-black/65 hover:bg-black/80 text-white text-xs font-bold cursor-pointer">
                    Đổi ảnh
                    <input type="file" id="ai-photo-input" accept="image/*" capture="environment" onchange="NepleSeasonAI.onPhotoUpload(event)" class="hidden" />
                  </label>
                  <button type="button" onclick="event.stopPropagation(); NepleSeasonAI.resetMeasure()" class="px-3.5 py-2 rounded-xl bg-black/65 hover:bg-black/80 text-white text-xs font-bold">Đo lại</button>
                </div>
              ` : '')}
            </div>
            <div id="ai-camera-error" class="hidden mt-2 text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-xl p-2"></div>
          </div>
          <!-- RIGHT PANEL: Always-On Live Measurements & Product Recommendation -->
          <div class="lg:col-span-7 bg-[#faf7f2] p-5 rounded-2xl border border-[#ae9984]/40" id="ai-photo-output">
            ${renderMeasureResultHtml()}
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-5 space-y-4 bg-[#faf7f2] p-5 rounded-2xl border border-[#ae9984]/40">
            <h4 class="text-base font-bold text-[#0d2931]">Gieo Quẻ Đầu Năm / Xin Vía Theo Mệnh</h4>
            <p class="text-xs text-[#0d2931]/75">Tạo thẻ quẻ dọc chuẩn 9:16 để lưu ảnh chia sẻ TikTok hoặc Instagram Story kèm gợi ý set lễ hợp vía.</p>
            <div>
              <label class="block text-xs font-bold text-[#0d2931] mb-1">Tên hoặc Biệt danh của bạn</label>
              <input id="ai-fortune-name" type="text" value="Lan Hương" class="w-full px-3 py-2 rounded-xl bg-white border border-[#ae9984] text-sm" />
            </div>
            <div>
              <label class="block text-xs font-bold text-[#0d2931] mb-1">Điều bạn mong cầu nhất</label>
              <select id="ai-fortune-wish" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#ae9984] text-sm">
                <option value="binh-an">Bình an &amp; Gia đạo êm ấm</option>
                <option value="tai-loc">Tài lộc &amp; Khai trương hồng phát</option>
                <option value="su-nghiep">Sự nghiệp, Học hành thăng tiến</option>
                <option value="tinh-duyen">Tình duyên &amp; Kết nối gia đình</option>
              </select>
            </div>
            <button type="button" onclick="NepleSeasonAI.drawFortune()" class="w-full py-3 rounded-xl bg-[#691727] hover:bg-[#52111e] text-white font-bold text-sm transition shadow">
              Lắc Ống Quẻ &amp; Nhận Thẻ Xin Vía 9:16
            </button>
          </div>
          <div class="lg:col-span-7 flex flex-col items-center justify-center bg-[#faf7f2] p-5 rounded-2xl border border-[#ae9984]/40 min-h-[340px]" id="ai-fortune-output">
            <div class="text-sm text-[#0d2931]/75 text-center">Nhấn <strong>Lắc Ống Quẻ</strong> để nhận thông điệp và tải ảnh thẻ 9:16 chia sẻ TikTok!</div>
          </div>
        </div>
      `;
    }

    mount.innerHTML = `
      <div class="bg-white rounded-3xl border border-[#ae9984]/50 shadow-lg p-5 sm:p-8">
        <div class="flex flex-wrap justify-center gap-2.5 mb-6">
          ${tabs.map(t => `
            <button type="button" onclick="NepleSeasonAI.setAiTab('${t.id}')"
              class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                state.activeAiTab === t.id
                  ? 'bg-[#691727] text-white shadow'
                  : 'bg-[#faf7f2] text-[#0d2931] border border-[#ae9984]/50 hover:border-[#691727]'
              }">${t.label}</button>
          `).join('')}
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  function showAiLoading(el, message, cb) {
    if (!el) return;
    el.innerHTML = `
      <div class="flex flex-col items-center justify-center py-12 gap-3 text-center">
        <div class="w-9 h-9 rounded-full border-4 border-[#0d2931]/20 border-t-[#691727] animate-spin"></div>
        <div class="text-sm font-bold text-[#0d2931]">${message}</div>
        <div class="text-xs text-[#0d2931]/65">Trợ lý AI Nếp Lễ đang đối chiếu quy chuẩn nghi lễ và danh mục 4 mùa...</div>
      </div>
    `;
    setTimeout(cb, 750);
  }

  window.NepleSeasonAI = {
    setSeason(id) {
      state.activeSeason = id;
      renderSeasonTabsAndPanels();
    },
    setAiTab(id) {
      this.stopCamera(false);
      state.activeAiTab = id;
      renderAiAssistant();
      if (id === 'photo' && !state.uploadedImgUrl) {
        this.startCamera(true);
      }
    },
    async startCamera(silent = false) {
      const errEl = document.getElementById('ai-camera-error');
      if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (!silent && errEl) {
          errEl.textContent = 'Cần mở trang qua HTTPS để bật Camera. Bạn hãy bấm "Tải ảnh lên".';
          errEl.classList.remove('hidden');
        }
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false
        });
        state.cameraStream = stream;
        state.cameraActive = true;
        renderAiAssistant();
        const video = document.getElementById('ai-camera-video');
        if (video) {
          video.srcObject = stream;
          await video.play().catch(() => {});
        }
      } catch (e) {
        if (!silent && errEl) {
          errEl.textContent = 'Chưa cấp quyền Camera hoặc không tìm thấy Camera. Bạn có thể bấm "Tải ảnh lên".';
          errEl.classList.remove('hidden');
        }
      }
    },
    stopCamera(rerender = true) {
      if (state.cameraStream) {
        state.cameraStream.getTracks().forEach(t => t.stop());
        state.cameraStream = null;
      }
      if (state.cameraActive) {
        state.cameraActive = false;
        if (rerender) renderAiAssistant();
      }
    },
    onMeasureTap(evt) {
      const stage = document.getElementById('ai-measure-stage');
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const x = Math.max(2, Math.min(98, ((evt.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(5, Math.min(95, ((evt.clientY - rect.top) / rect.height) * 100));
      if (state.measurePoints.length >= 2) {
        state.measurePoints = [{ x, y }];
      } else {
        state.measurePoints.push({ x, y });
      }
      if (state.measurePoints.length === 2) {
        const dx = state.measurePoints[1].x - state.measurePoints[0].x;
        const dy = state.measurePoints[1].y - state.measurePoints[0].y;
        const distPct = Math.sqrt(dx * dx + dy * dy);
        // Quy đổi tỷ lệ khung hình chuẩn ở khoảng cách ~70cm (100% khung ngang ~ 135cm)
        state.measuredWidthCm = Math.max(35, Math.min(150, Math.round(distPct * 1.35)));
        state.measuredDepthCm = Math.max(25, Math.min(75, Math.round(state.measuredWidthCm * 0.58)));
      }
      const ov = document.getElementById('ai-measure-overlay');
      if (ov) ov.innerHTML = renderMeasureOverlaySvg();
      const out = document.getElementById('ai-photo-output');
      if (out) out.innerHTML = renderMeasureResultHtml();
      const sl = document.querySelector('#ai-assistant-mount input[type="range"]');
      if (sl) sl.value = Math.round(state.measuredWidthCm);
      const sv = document.getElementById('ai-slider-val');
      if (sv) sv.textContent = Math.round(state.measuredWidthCm) + ' cm';
    },
    resetMeasure() {
      state.measurePoints = [];
      const ov = document.getElementById('ai-measure-overlay');
      if (ov) ov.innerHTML = renderMeasureOverlaySvg();
    },
    onWidthSlider(val) {
      state.measuredWidthCm = Number(val) || 68;
      state.measuredDepthCm = Math.max(25, Math.min(75, Math.round(state.measuredWidthCm * 0.58)));
      const sv = document.getElementById('ai-slider-val');
      if (sv) sv.textContent = Math.round(state.measuredWidthCm) + ' cm';
      const out = document.getElementById('ai-photo-output');
      if (out) out.innerHTML = renderMeasureResultHtml();
    },
    captureAndScan() {
      const video = document.getElementById('ai-camera-video');
      if (!video || !video.videoWidth) return;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
      state.uploadedImgUrl = canvas.toDataURL('image/jpeg', 0.85);
      state.uploadedImgName = 'Quét trực tiếp từ Camera';
      this.stopCamera(false);
      renderAiAssistant();
    },
    onSlotChange(val) {
      state.selectedDeliverySlot = val;
      syncSlotToNote();
    },
    onSubReminderChange(val) {
      state.selectedSubReminder = val;
    },
    toggleOnSiteService(checked) {
      if (checked) {
        if (!NepleApp.state.cart.some(i => i.id === 'service-bay-tri-tan-noi')) {
          NepleApp.addToCart('service-bay-tri-tan-noi', false);
        }
      } else {
        NepleApp.removeCartItem('service-bay-tri-tan-noi');
      }
      NepleApp.renderCheckoutModalContent();
    },
    openProductDetail(productId) {
      ensureDetailModal();
      const p = EXTRA_PRODUCTS.find(x => x.id === productId);
      if (!p) return;
      const modal = document.getElementById('neple-extra-detail-modal');
      const box = document.getElementById('neple-extra-detail-box');
      box.innerHTML = `
        <div class="flex items-start justify-between gap-4 mb-4">
          <div>
            <span class="px-2.5 py-1 rounded-full bg-[#691727]/10 text-[#691727] text-[11px] font-bold">${p.badge || p.tierLabel}</span>
            <h3 class="text-xl font-extrabold text-[#0d2931] mt-2">${p.name}</h3>
            <p class="text-xs text-[#0d2931]/70 mt-0.5">${p.subtitle}</p>
          </div>
          <button type="button" onclick="document.getElementById('neple-extra-detail-modal').classList.add('hidden')" class="w-9 h-9 rounded-xl bg-[#efe9e0] hover:bg-[#0d2931] hover:text-white font-bold text-sm transition">✕</button>
        </div>
        <img src="${p.image}" alt="${p.name}" class="w-full h-56 object-contain rounded-2xl bg-[#faf7f2] p-3 border border-[#ae9984]/40 mb-4" />
        <div class="text-2xl font-extrabold text-[#a94025] mb-3">${NepleApp.formatVND(p.price)}</div>
        ${p.suitableFor ? `<p class="text-xs text-[#0d2931]/80 bg-[#faf7f2] p-3 rounded-xl border border-[#ae9984]/30 mb-3"><strong>Phù hợp cho:</strong> ${p.suitableFor}</p>` : ''}
        <div class="text-xs font-bold uppercase tracking-wider text-[#0d2931] mb-2">Thành phần chi tiết bên trong hộp:</div>
        <ul class="space-y-1.5 text-xs sm:text-sm text-[#0d2931]/90 mb-5">
          ${(p.items || []).map(it => `<li class="flex items-start gap-2"><span class="text-[#691727] font-bold">•</span><span>${it}</span></li>`).join('')}
        </ul>
        <div class="grid grid-cols-2 gap-3">
          <button type="button" onclick="NepleApp.addToCart('${p.id}'); document.getElementById('neple-extra-detail-modal').classList.add('hidden');" class="py-3 rounded-xl bg-[#efe9e0] hover:bg-[#0d2931] hover:text-white text-[#0d2931] text-xs font-bold transition">+ Thêm vào giỏ lễ</button>
          <button type="button" onclick="document.getElementById('neple-extra-detail-modal').classList.add('hidden'); NepleApp.buyNow('${p.id}');" class="py-3 rounded-xl bg-[#BA3820] hover:bg-[#9e2e19] text-white text-xs font-bold transition">Đặt mua ngay</button>
        </div>
      `;
      modal.classList.remove('hidden');
    },
    generatePrayer() {
      const season = document.getElementById('ai-season-select')?.value || '';
      const name = document.getElementById('ai-owner-name')?.value || 'Gia chủ';
      const year = document.getElementById('ai-owner-year')?.value || '';
      const space = document.getElementById('ai-space-select')?.value || 'chung-cu';
      const addr = document.getElementById('ai-address')?.value || 'TP. Hồ Chí Minh';
      const out = document.getElementById('ai-prayer-output');

      showAiLoading(out, 'AI đang cá nhân hóa bài văn khấn & khung giờ đẹp...', () => {
        let recId = 'combo-tron-tet';
        let recName = 'Combo Trọn Tết 3 Ngày (289.000đ)';
        let goodHours = 'Giờ Thìn (07:00 - 09:00) hoặc Giờ Ngọ (11:00 - 13:00)';
        let spaceNote = 'Ưu tiên nhang trầm ít khói và nến bơ thực vật để bảo đảm an toàn PCCC chung cư.';

        if (season.includes('Rằm')) {
          recId = 'pack-ram-mung-1'; recName = 'Set Rằm & Mùng 1 Tại Gia (119.000đ)';
          goodHours = 'Giờ Mão (05:00 - 07:00) hoặc Giờ Tỵ (09:00 - 11:00)';
        } else if (season.includes('Vu Lan')) {
          recId = 'pack-vu-lan'; recName = 'Hộp Lễ Vu Lan Báo Hiếu (169.000đ)';
          goodHours = 'Giờ Thìn (07:00 - 09:00) hoặc Giờ Mùi (13:00 - 15:00)';
        } else if (season.includes('Khai Trương')) {
          recId = space === 'van-phong' ? 'combo-doanh-nghiep-b2b' : 'pack-khai-truong';
          recName = space === 'van-phong' ? 'Combo Doanh Nghiệp B2B (399.000đ)' : 'Set Khai Trương Hồng Phát (249.000đ)';
          goodHours = 'Giờ Thìn (07:30 - 09:00) hoặc Giờ Tỵ (09:30 - 10:30)';
        }
        if (space === 'van-phong') {
          spaceNote = 'Không gian văn phòng/cửa hàng nên kết hợp thêm Lư gốm Bát Tràng và Dịch vụ bày trí tận nơi.';
        }

        const prayerText = `Nam mô A Di Đà Phật! (3 lần)\nCon kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.\nCon kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần, ngài Bản cảnh Thành hoàng, ngài Bản gia Thổ địa, cùng Gia tiên nội ngoại họ hàng.\n\nHôm nay là ngày lành tháng tốt, nhân dịp ${season}.\nTín chủ con là: ${name}${year ? ' (sinh năm ' + year + ')' : ''}.\nNgụ tại: ${addr}.\n\nThành tâm sửa biện hương hoa, trà quả, lễ vật tinh gọn thanh khiết dâng lên trước án. Kính xin chư vị Tôn thần và Gia tiên chứng giám lòng thành, phù hộ độ trì cho tín chủ cùng gia đình sức khỏe dồi dào, tâm trí an nhiên, công việc hanh thông, vạn sự cát lành.\n\nTín chủ lễ bạc tâm thành, cúi xin chứng giám!\nNam mô A Di Đà Phật! (3 lần)`;

        out.innerHTML = `
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full bg-[#0d2931] text-white text-xs font-bold">Giờ đẹp gợi ý: ${goodHours}</span>
              <button type="button" onclick="navigator.clipboard?.writeText(document.getElementById('ai-prayer-text').innerText); NepleApp.showToast('Đã sao chép bài văn khấn!')"
                class="px-3 py-1.5 rounded-lg bg-white border border-[#ae9984] text-xs font-bold text-[#0d2931] hover:bg-[#0d2931] hover:text-white transition">
                Sao chép văn khấn
              </button>
            </div>
            <pre id="ai-prayer-text" class="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-[#0d2931] bg-white p-4 rounded-xl border border-[#ae9984]/40 max-h-60 overflow-y-auto">${escHtml(prayerText)}</pre>
            <div class="p-3.5 rounded-xl bg-white border border-[#691727]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div class="text-xs font-bold text-[#691727]">Gợi ý từ Trợ lý AI: ${recName}</div>
                <div class="text-[11px] text-[#0d2931]/75 mt-0.5">${spaceNote}</div>
              </div>
              <button type="button" onclick="NepleApp.buyNow('${recId}')" class="shrink-0 px-4 py-2 rounded-xl bg-[#BA3820] hover:bg-[#9e2e19] text-white text-xs font-bold transition">
                Đặt gói này ngay
              </button>
            </div>
          </div>
        `;
      });
    },
    onPhotoUpload(evt) {
      const file = evt.target.files && evt.target.files[0];
      if (!file) return;
      state.uploadedImgName = file.name;
      const reader = new FileReader();
      reader.onload = function (e) {
        state.uploadedImgUrl = e.target.result;
        renderAiAssistant();
        setTimeout(() => NepleSeasonAI.analyzePhoto(), 50);
      };
      reader.readAsDataURL(file);
    },
    analyzePhoto() {
      const size = document.getElementById('ai-altar-size')?.value || 'small';
      const out = document.getElementById('ai-photo-output');
      showAiLoading(out, 'AI đang đo tỷ lệ bàn thờ & dựng sơ đồ bày trí...', () => {
        let layout = 'Mặt bàn thờ nhỏ gọn (<60cm): Đặt Lư hương ở chính giữa lùi sát tường, 02 nến bơ đặt hai bên, Khay trà và gạo muối đặt phía trước. Nên chọn Hộp Đơn hoặc Hộp Lễ Đi Chùa.';
        let recId = 'pack-ram-mung-1';
        let recName = 'Set Rằm & Mùng 1 (119k)';
        if (size === 'medium') {
          layout = 'Bàn thờ căn hộ tiêu chuẩn (60-100cm): Bố trí trục đối xứng 3 lớp (Hương - Nến - Khay lễ khô). Rất phù hợp với Combo Vạn Nếp kèm Khay gỗ bày lễ.';
          recId = 'combo-van-nep';
          recName = 'Combo Vạn Nếp (209k)';
        } else if (size === 'large') {
          layout = 'Không gian rộng rãi (>100cm): Có thể bày đồng thời mâm lễ chính và bộ trà trầm thưởng thức. Đề xuất Combo Trọn Tết hoặc Combo B2B kèm Dịch vụ bày trí tận nơi.';
          recId = 'combo-tron-tet';
          recName = 'Combo Trọn Tết (289k)';
        }
        out.innerHTML = `
          <div class="space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full bg-[#4A5D4E] text-white text-xs font-bold">Kết quả phân tích không gian AI</span>
              ${state.uploadedImgName ? `<span class="text-xs text-[#0d2931]/70">Ảnh: ${escHtml(state.uploadedImgName)}</span>` : ''}
            </div>
            ${buildAltarDiagramSvg(size)}
            <div class="bg-white p-3.5 rounded-xl border border-[#ae9984]/40 text-xs sm:text-sm text-[#0d2931] leading-relaxed">
              <strong>Hướng dẫn bày trí 3-5 phút:</strong> ${layout}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button type="button" onclick="NepleApp.addToCart('${recId}')" class="px-4 py-2.5 rounded-xl bg-[#0d2931] hover:bg-[#691727] text-white text-xs font-bold transition">
                + Thêm ${recName}
              </button>
              <button type="button" onclick="NepleApp.addToCart('service-bay-tri-tan-noi', false); NepleApp.openCheckoutModal();" class="px-4 py-2.5 rounded-xl bg-[#BA3820] hover:bg-[#9e2e19] text-white text-xs font-bold transition">
                + Đặt Dịch Vụ Bày Trí Tận Nơi (99k)
              </button>
            </div>
          </div>
        `;
      });
    },
    drawFortune() {
      const name = document.getElementById('ai-fortune-name')?.value || 'Bạn';
      const wish = document.getElementById('ai-fortune-wish')?.value || 'binh-an';
      const out = document.getElementById('ai-fortune-output');
      showAiLoading(out, 'Đang lắc ống quẻ & tạo thẻ 9:16...', () => {
        const pool = QUOTES[wish] || QUOTES['binh-an'];
        const picked = pool[Math.floor(Math.random() * pool.length)];
        state.lastFortune = { name, ...picked };

        out.innerHTML = `
          <div class="flex flex-col sm:flex-row items-center gap-5 w-full">
            <div class="w-56 aspect-[9/16] rounded-2xl bg-[#0d2931] text-[#faf7f2] p-5 flex flex-col justify-between border-2 border-[#f0b45b] shadow-xl shrink-0">
              <div class="text-center">
                <div class="text-[10px] tracking-widest uppercase text-[#f0b45b] font-bold">NEPLE • XIN VÍA NẾP LÀNH</div>
                <div class="mt-2 text-sm font-extrabold text-white">${picked.title}</div>
              </div>
              <div class="my-auto text-center px-1">
                <div class="text-xs text-[#f0b45b] mb-2">Gửi riêng: <strong>${escHtml(name)}</strong></div>
                <p class="text-xs leading-relaxed text-[#faf7f2]/90 italic">"${escHtml(picked.msg)}"</p>
              </div>
              <div class="pt-3 border-t border-[#faf7f2]/20 text-center">
                <div class="text-[10px] text-[#f0b45b] font-bold">Gợi ý hợp vía:</div>
                <div class="text-[11px] font-bold text-white mt-0.5">${escHtml(picked.packName)}</div>
              </div>
            </div>
            <div class="space-y-3 flex-1">
              <h5 class="text-base font-bold text-[#0d2931]">Thẻ Quẻ 9:16 của ${escHtml(name)} đã sẵn sàng!</h5>
              <p class="text-xs text-[#0d2931]/75">Bạn có thể tải ảnh thẻ dọc chuẩn 9:16 để đăng TikTok / Story kèm hashtag #Neple #NepLanhHanhLe.</p>
              <div class="flex flex-wrap gap-2.5">
                <button type="button" onclick="NepleSeasonAI.downloadFortunePng()" class="px-4 py-2.5 rounded-xl bg-[#0d2931] hover:bg-[#234852] text-white text-xs font-bold transition">
                  Tải Ảnh Thẻ 9:16 (PNG)
                </button>
                <button type="button" onclick="NepleApp.buyNow('${picked.packId}')" class="px-4 py-2.5 rounded-xl bg-[#BA3820] hover:bg-[#9e2e19] text-white text-xs font-bold transition">
                  Đặt Set Hợp Vía Ngay
                </button>
              </div>
            </div>
          </div>
        `;
      });
    },
    downloadFortunePng() {
      if (!state.lastFortune) return;
      const f = state.lastFortune;
      const canvas = document.createElement('canvas');
      canvas.width = 720; canvas.height = 1280;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#0d2931'; ctx.fillRect(0, 0, 720, 1280);
      ctx.strokeStyle = '#f0b45b'; ctx.lineWidth = 8; ctx.strokeRect(36, 36, 648, 1208);
      ctx.fillStyle = '#f0b45b'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('NEPLE • NẾP LÀNH HÀNH LỄ', 360, 120);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 42px sans-serif'; ctx.fillText(f.title, 360, 220);
      ctx.fillStyle = '#f0b45b'; ctx.font = 'bold 30px sans-serif'; ctx.fillText('Gửi bạn: ' + f.name, 360, 340);
      ctx.fillStyle = '#faf7f2'; ctx.font = 'italic 30px sans-serif';
      const words = f.msg.split(' '); let line = ''; let y = 470;
      for (const w of words) {
        const test = line + w + ' ';
        if (ctx.measureText(test).width > 540) { ctx.fillText(line.trim(), 360, y); line = w + ' '; y += 48; }
        else { line = test; }
      }
      if (line.trim()) ctx.fillText(line.trim(), 360, y);
      ctx.fillStyle = '#691727'; ctx.fillRect(80, 960, 560, 160);
      ctx.fillStyle = '#f0b45b'; ctx.font = 'bold 24px sans-serif'; ctx.fillText('GỢI Ý HỢP VÍA:', 360, 1020);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 28px sans-serif'; ctx.fillText(f.packName, 360, 1075);
      const link = document.createElement('a');
      link.download = 'neple-que-xin-via-9x16.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  function boot() {
    injectExtraProducts();
    installCheckoutHook();
    renderSeasonTabsAndPanels();
    renderAiAssistant();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 100));
  } else {
    setTimeout(boot, 100);
  }
})();
