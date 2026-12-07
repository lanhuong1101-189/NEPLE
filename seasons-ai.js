// ============================================================================
// NEPLE EXPANSION MODULE: 4 MÙA LỄ + ADD-ONS + DỊCH VỤ BÀY TRÍ + TRỢ LÝ AI
// ============================================================================
(function () {
  const SEASON_META = [
    {
      id: 'tet',
      label: '1. Tết Nguyên Đán',
      short: 'Tết Cổ Truyền',
      badge: 'MÙA CAO ĐIỂM • 7 SKU',
      desc: 'Đầy đủ 3 cột mốc Tiễn Táo (23 Chạp), Giao Thừa (Đêm 30) và Khai Xuân (Mùng 1) với 7 cấu hình hộp đơn và combo tiết kiệm.'
    },
    {
      id: 'ram-chua',
      label: '2. Rằm & Mùng 1 (+ Đi Chùa)',
      short: 'Định Kỳ & Đi Chùa',
      badge: 'QUANH NĂM • BÁN CHẠY',
      desc: 'Gói lễ thanh tịnh cho ngày Rằm, Mùng 1 tại gia và hộp lễ có quai xách mỹ thuật dành cho giới trẻ đi chùa, hành hương.'
    },
    {
      id: 'vu-lan',
      label: '3. Vu Lan & Trung Thu',
      short: 'Báo Hiếu & Đoàn Viên',
      badge: 'MÙA LỄ LỚN THÁNG 7-8',
      desc: 'Bộ lễ Vu Lan báo hiếu trang trọng và set Trông Trăng Đoàn Viên với trà hoa, trầm sạch và thiệp tri ân.'
    },
    {
      id: 'khai-truong',
      label: '4. Khai Trương & Tân Gia',
      short: 'Kinh Doanh & Nhà Mới',
      badge: 'B2C & DOANH NGHIỆP',
      desc: 'Bộ lễ kích tài lộc cho cửa hàng, văn phòng mới mở và gia đình chuyển về căn hộ mới, tối ưu cho không gian chung cư.'
    }
  ];

  function makeSvgCard(title, subtitle, accentHex, tag) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260">
      <rect width="420" height="260" rx="18" fill="#faf7f2"/>
      <rect x="18" y="18" width="384" height="224" rx="14" fill="#ffffff" stroke="${accentHex}" stroke-width="2.5"/>
      <rect x="18" y="18" width="384" height="58" rx="14" fill="${accentHex}"/>
      <rect x="18" y="54" width="384" height="22" fill="${accentHex}"/>
      <text x="210" y="53" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#f0b45b">${tag}</text>
      <text x="210" y="128" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="800" fill="#0d2931">${title}</text>
      <text x="210" y="156" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#555555">${subtitle}</text>
      <rect x="110" y="182" width="200" height="36" rx="18" fill="#faf7f2" stroke="${accentHex}" stroke-width="1.5"/>
      <text x="210" y="205" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="${accentHex}">100% Đồ Khô • Chuẩn Nếp Lễ</text>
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
      subtitle: 'Hành Hương & Xin Lộc Đầu Năm (Có Quai Xách Mỹ Thuật)',
      tier: 'single',
      tierLabel: 'Mùa 2 • Đi Chùa / Hành Hương',
      price: 99000,
      badge: 'TREND TIKTOK • CÓ QUAI XÁCH',
      shortDesc: 'Thiết kế hộp giấy mỹ thuật có quai xách gọn nhẹ, không túi nilon, kèm thiệp hướng dẫn nghi thức hạ lễ đúng chuẩn khi đi chùa.',
      items: [
        '01 Hộp nhang trầm không khói (15 nén)',
        '01 Cặp nến bơ thực vật cốc thủy tinh mini',
        '01 Bộ sớ cầu an giấy dó & Thiệp hướng dẫn lễ Tam Bảo',
        '01 Túi trà hoa cúc thanh lọc (25g)',
        'Túi hộp quai xách giấy mỹ thuật tiện chụp ảnh check-in'
      ],
      image: makeSvgCard('Hộp Lễ Đi Chùa', 'Nhỏ gọn • Quai xách mỹ thuật', '#0d2931', 'ĐI CHÙA & HÀNH HƯƠNG')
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
      shortDesc: 'Bộ lễ khô định lượng vừa đủ cho bàn thờ gia đình trẻ mỗi dịp mùng 1 và ngày Rằm hàng tháng.',
      items: [
        '01 Hộp nhang trầm quế ít khói (20 nén)',
        '01 Đôi nến bơ thực vật cháy êm',
        '01 Gói Trà Sen Cổ Thụ (30g) & Gói gạo muối lộc',
        '01 Thiệp Văn khấn Rằm / Mùng 1 hiện đại dễ đọc'
      ],
      image: makeSvgCard('Set Rằm & Mùng 1', 'Nghi lễ gia tiên định kỳ', '#691727', 'RẰM & MÙNG 1 HÀNG THÁNG')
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
      shortDesc: 'Bao gồm 02 Set Rằm & Mùng 1, tự động nhắc lịch âm trên Zalo và tặng thêm 01 túi thảo mộc xông nhà.',
      items: [
        '02 Set Rằm & Mùng 1 đầy đủ lễ vật khô',
        'Tặng 01 Túi thảo mộc Mùi Già xông phòng (45.000đ)',
        'Dịch vụ nhắc lịch ngày Rằm, Mùng 1 tự động trước 2 ngày',
        'Đạt ngưỡng Miễn phí vận chuyển toàn quốc'
      ],
      image: makeSvgCard('Combo Định Kỳ Tháng', 'Giao Mùng 1 & Rằm • Freeship', '#4A5D4E', 'GÓI ĐỊNH KỲ • TIẾT KIỆM 15%')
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
      shortDesc: 'Bộ lễ thanh tịnh dành cho gia đình cúng Rằm tháng 7 tại căn hộ, kèm hoa hồng cài áo thủ công và văn khấn Vu Lan.',
      items: [
        '01 Hộp nhang trầm hương sạch (25 nén) & 05 nụ trầm',
        '01 Đôi nến bơ hoa sen',
        '01 Hộp Trà Shan Tuyết & Táo đỏ hạt sen',
        '02 Bông hoa hồng vải lụa cài áo Vu Lan & Thiệp Văn khấn'
      ],
      image: makeSvgCard('Hộp Lễ Vu Lan', 'Báo hiếu trang nghiêm • Rằm tháng 7', '#691727', 'LỄ VU LAN BÁO HIẾU')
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
      shortDesc: 'Kết hợp lễ vật dâng hương Rằm tháng 8 với bộ trà hoa bưởi, mứt sen và đèn giấy thủ công ấm áp.',
      items: [
        '01 Hộp nhang trầm sạch & Đôi nến bơ vàng ấm',
        '01 Hộp Trà Ô Long ướp hoa bưởi (40g) & Mứt hạt sen',
        '01 Lồng đèn giấy dó gấp gọn trang trí góc gia đình',
        '01 Thiệp Văn khấn Tết Trung Thu & lời chúc đoàn viên'
      ],
      image: makeSvgCard('Set Trông Trăng', 'Đoàn viên Rằm tháng 8 • Freeship', '#7A5B2E', 'TẾT TRUNG THU ĐOÀN VIÊN')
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
      shortDesc: 'Chuẩn bị đầy đủ nghi thức xông nhà tẩy uế, hũ gạo muối, trà sen và văn khấn nhập trạch cho gia chủ chuyển vào căn hộ mới.',
      items: [
        '01 Bộ Trầm nụ xông nhà mới (15 nụ) & Lư đồng mini',
        '01 Hộp nhang trầm sạch & Đôi nến bơ hoa sen',
        '01 Bộ Hũ Gạo Nếp & Muối Hồng bọc giấy dó khai vận',
        '01 Gói Trà Sen Cổ Thụ & Thiệp Văn khấn Nhập trạch'
      ],
      image: makeSvgCard('Set Tân Gia An Cư', 'Nhập trạch chung cư • Freeship', '#0d2931', 'TÂN GIA & NHẬP TRẠCH')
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
      shortDesc: 'Bộ lễ khô trang trọng dành cho chủ shop, startup và văn phòng SMEs cúng khai trương, mở hàng đầu tháng hoặc đầu năm.',
      items: [
        '01 Hộp nhang trầm hương cao cấp & 10 nụ trầm chiêu tài',
        '02 Cặp nến bơ thực vật sắc đỏ vàng',
        '01 Hộp Trà Shan Tuyết & Bộ giấy sớ Khai Trương',
        '01 Thiệp Văn khấn Khai Trương & Sơ đồ đặt bàn cúng Thần Tài'
      ],
      image: makeSvgCard('Set Khai Trương', 'Hồng phát tài lộc • Freeship', '#691727', 'KHAI TRƯƠNG & THẦN TÀI')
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
      shortDesc: 'Phiên bản cao cấp cho doanh nghiệp, kèm Lư gốm Bát Tràng, khay gỗ bày lễ tối giản và hỗ trợ in thiệp logo công ty.',
      items: [
        'Trọn bộ vật phẩm Set Khai Trương Hồng Phát',
        '01 Lư cắm nhang Gốm Mộc Bát Tràng & Khay gỗ bày lễ',
        '01 Bộ Trà lễ thượng hạng & 10 Bao lì xì thiết kế riêng',
        'Hỗ trợ xuất hóa đơn và tư vấn giờ đẹp khai trương'
      ],
      image: makeSvgCard('Combo Doanh Nghiệp', 'Kèm Lư gốm & Khay gỗ • Freeship', '#4A5D4E', 'GÓI DOANH NGHIỆP B2B')
    },

    // Vật phẩm Add-on & Dịch vụ Bày trí tận nơi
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
      image: makeSvgCard('Lư Gốm Bát Tràng', 'Vật phẩm mua kèm • 85.000đ', '#7A5B2E', 'VẬT PHẨM BỔ SUNG')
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
      image: makeSvgCard('Khay Gỗ Bày Lễ', 'Vật phẩm mua kèm • 120.000đ', '#7A5B2E', 'VẬT PHẨM BỔ SUNG')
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
      image: makeSvgCard('Trà Hoa & Trầm Nụ', 'Vật phẩm mua kèm • 65.000đ', '#7A5B2E', 'VẬT PHẨM BỔ SUNG')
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
      shortDesc: 'Áp dụng tại các quận nội thành TP.HCM: nhân sự mang hộp lễ đến đúng giờ hoàng đạo và hỗ trợ bày trí gọn đẹp.',
      image: makeSvgCard('Dịch Vụ Bày Trí Tận Nơi', 'Nội thành TP.HCM • 99.000đ', '#691727', 'DỊCH VỤ BỔ SUNG')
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
      { title: 'QUẺ ĐỊNH TÂM • BỨT PHÁ', msg: 'Vững tay chèo giữa biến động, càng tối giản nghi thức rườm rà càng tập trung cho mục tiêu lớn.', packId: 'combo-van-nep', packName: 'Combo Vạn Nếp [1+2] (209.000đ)' }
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
    lastFortune: null
  };

  function injectExtraProducts() {
    if (!window.NepleApp || !NepleApp.state || !Array.isArray(NepleApp.state.products)) return;
    EXTRA_PRODUCTS.forEach(ep => {
      if (!NepleApp.state.products.some(p => p.id === ep.id)) {
        NepleApp.state.products.push(ep);
      }
    });
  }

  function renderSeasonTabsAndPanels() {
    const tabMount = document.getElementById('season-tabs-mount');
    const extraMount = document.getElementById('season-extra-products-mount');
    const tetLeft = document.getElementById('sku-selector-left-mount');
    const tetRight = document.getElementById('live-pack-stage-mount');
    const splitGrid = tetLeft ? tetLeft.parentElement : null;
    if (!tabMount || !extraMount || !splitGrid) return;

    tabMount.innerHTML = `
      <div class="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-4">
        ${SEASON_META.map(s => {
          const active = state.activeSeason === s.id;
          return `<button type="button" onclick="NepleSeasonAI.setSeason('${s.id}')"
            class="px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition border-2 ${
              active
                ? 'bg-[#0d2931] text-[#faf7f2] border-[#0d2931] shadow-md'
                : 'bg-white text-[#0d2931] border-[#ae9984]/50 hover:border-[#691727] hover:text-[#691727]'
            }">${s.label}</button>`;
        }).join('')}
      </div>
      <p class="text-xs sm:text-sm text-[#0d2931]/75 max-w-2xl mx-auto">
        ${SEASON_META.find(s => s.id === state.activeSeason)?.desc || ''}
      </p>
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
              <div class="p-4 bg-[#faf7f2] border-b border-[#ae9984]/30">
                <img src="${p.image}" alt="${p.name}" class="w-full h-44 object-contain rounded-xl" />
              </div>
              <div class="p-5 flex-1 flex flex-col">
                <span class="inline-block w-fit px-2.5 py-1 rounded-full bg-[#691727]/10 text-[#691727] text-[11px] font-bold mb-2">${p.badge}</span>
                <h3 class="text-lg font-extrabold text-[#0d2931]">${p.name}</h3>
                <p class="text-xs text-[#0d2931]/70 mt-1">${p.subtitle}</p>
                <div class="text-xl font-extrabold text-[#a94025] mt-3">${NepleApp.formatVND(p.price)}</div>
                <ul class="mt-3 space-y-1.5 text-xs text-[#0d2931]/85 flex-1">
                  ${p.items.map(it => `<li class="flex items-start gap-1.5"><span class="text-[#691727] font-bold">•</span><span>${it}</span></li>`).join('')}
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
    mount.innerHTML = `
      <div class="mt-10 p-5 sm:p-6 rounded-3xl bg-white border border-[#ae9984]/50 shadow-sm">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <span class="text-xs font-extrabold uppercase tracking-wider text-[#691727]">Mở Rộng Sản Phẩm & Dịch Vụ Bổ Sung</span>
            <h3 class="text-lg sm:text-xl font-bold text-[#0d2931] mt-0.5">Vật Phẩm Mua Kèm & Dịch Vụ Bày Trí Tận Nơi</h3>
          </div>
          <span class="text-xs text-[#0d2931]/70">Cộng dồn đạt 200.000đ để nhận Freeship toàn quốc</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          ${addons.map(a => `
            <div class="p-3.5 rounded-2xl border ${a.season === 'service' ? 'bg-[#fff7f5] border-[#691727]/40' : 'bg-[#faf7f2] border-[#ae9984]/40'} flex flex-col justify-between">
              <div>
                <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${a.season === 'service' ? 'bg-[#691727] text-white' : 'bg-[#0d2931]/10 text-[#0d2931]'}">
                  ${a.season === 'service' ? 'Dịch vụ tận nơi' : 'Add-on'}
                </span>
                <div class="text-sm font-bold text-[#0d2931] mt-2 leading-snug">${a.name}</div>
                <p class="text-[11px] text-[#0d2931]/70 mt-1">${a.shortDesc}</p>
              </div>
              <div class="flex items-center justify-between mt-3 pt-2.5 border-t border-[#ae9984]/30">
                <span class="text-sm font-extrabold text-[#a94025]">${NepleApp.formatVND(a.price)}</span>
                <button type="button" onclick="NepleApp.addToCart('${a.id}')" class="px-3 py-1.5 rounded-lg bg-[#0d2931] hover:bg-[#691727] text-white text-xs font-bold transition">
                  + Thêm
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
      { id: 'prayer', label: '1. Cá nhân hóa Văn Khấn & Giờ Đẹp' },
      { id: 'photo', label: '2. AI Check Bàn Thờ qua Ảnh' },
      { id: 'fortune', label: '3. Gieo Quẻ Xin Vía (Thẻ TikTok 9:16)' }
    ];

    let bodyHtml = '';
    if (state.activeAiTab === 'prayer') {
      bodyHtml = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-5 space-y-3.5 bg-[#faf7f2] p-5 rounded-2xl border border-[#ae9984]/40">
            <h4 class="text-base font-bold text-[#0d2931]">Thông tin gia chủ & Nghi lễ</h4>
            <div>
              <label class="block text-xs font-bold text-[#0d2931] mb-1">Mùa lễ / Dịp cúng</label>
              <select id="ai-season-select" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#ae9984] text-sm">
                <option value="Cúng Ông Công Ông Táo (23 tháng Chạp)">Tết: Cúng Ông Công Ông Táo (23 Chạp)</option>
                <option value="Cúng Giao Thừa (Đêm 30 Tết)">Tết: Cúng Giao Thừa (Đêm 30 Tết)</option>
                <option value="Cúng Khai Xuân (Sáng Mùng 1)">Tết: Cúng Khai Xuân (Mùng 1)</option>
                <option value="Cúng Rằm & Mùng 1 hàng tháng">Quanh năm: Rằm & Mùng 1 / Đi Chùa</option>
                <option value="Cúng Lễ Vu Lan Báo Hiếu">Mùa lễ: Vu Lan Báo Hiếu (Rằm tháng 7)</option>
                <option value="Cúng Khai Trương / Tân Gia">Kinh doanh & Nhà mới: Khai Trương / Tân Gia</option>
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
              Tạo Văn Khấn Cá Nhân Hóa & Gợi Ý Gói Lễ
            </button>
          </div>
          <div class="lg:col-span-7 bg-[#faf7f2] p-5 rounded-2xl border border-[#ae9984]/40 min-h-[320px]" id="ai-prayer-output">
            <div class="text-sm text-[#0d2931]/75">Nhấn nút <strong>Tạo Văn Khấn Cá Nhân Hóa</strong> bên trái để Trợ lý AI Nếp Lễ biên soạn bài khấn riêng có tên gia chủ, khung giờ hoàng đạo và đề xuất set lễ phù hợp nhất.</div>
          </div>
        </div>
      `;
    } else if (state.activeAiTab === 'photo') {
      bodyHtml = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-5 space-y-4 bg-[#faf7f2] p-5 rounded-2xl border border-[#ae9984]/40">
            <h4 class="text-base font-bold text-[#0d2931]">Tải ảnh bàn thờ / góc không gian</h4>
            <p class="text-xs text-[#0d2931]/75">Trợ lý AI sẽ phân tích diện tích, đề xuất kích thước hộp lễ, cách bố trí mâm cúng 3-5 phút và gợi ý dịch vụ bày trí tận nơi.</p>
            <input type="file" id="ai-photo-input" accept="image/*" onchange="NepleSeasonAI.onPhotoUpload(event)"
              class="block w-full text-xs text-[#0d2931] file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#0d2931] file:text-white hover:file:bg-[#691727] cursor-pointer" />
            ${state.uploadedImgUrl ? `<img src="${state.uploadedImgUrl}" alt="Preview" class="w-full max-h-52 object-cover rounded-xl border border-[#ae9984]" />` : ''}
            <div>
              <label class="block text-xs font-bold text-[#0d2931] mb-1">Ước lượng bề ngang mặt bàn thờ</label>
              <select id="ai-altar-size" class="w-full px-3 py-2 rounded-xl bg-white border border-[#ae9984] text-sm">
                <option value="small">Nhỏ gọn (dưới 60cm - Bàn thờ treo / Kệ nhỏ)</option>
                <option value="medium">Trung bình (60cm - 100cm - Bàn thờ căn hộ)</option>
                <option value="large">Rộng rãi (trên 100cm - Nhà phố / Văn phòng)</option>
              </select>
            </div>
            <button type="button" onclick="NepleSeasonAI.analyzePhoto()" class="w-full py-3 rounded-xl bg-[#0d2931] hover:bg-[#691727] text-white font-bold text-sm transition shadow">
              Phân Tích Không Gian & Gợi Ý Bày Trí
            </button>
          </div>
          <div class="lg:col-span-7 bg-[#faf7f2] p-5 rounded-2xl border border-[#ae9984]/40 min-h-[300px]" id="ai-photo-output">
            <div class="text-sm text-[#0d2931]/75">Tải lên ảnh góc bàn thờ (hoặc chọn kích thước ước lượng) rồi nhấn <strong>Phân Tích Không Gian</strong> để nhận sơ đồ gợi ý sắp xếp lễ vật.</div>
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
                <option value="binh-an">Bình an & Gia đạo êm ấm</option>
                <option value="tai-loc">Tài lộc & Khai trương hồng phát</option>
                <option value="su-nghiep">Sự nghiệp, Học hành thăng tiến</option>
                <option value="tinh-duyen">Tình duyên & Kết nối gia đình</option>
              </select>
            </div>
            <button type="button" onclick="NepleSeasonAI.drawFortune()" class="w-full py-3 rounded-xl bg-[#691727] hover:bg-[#52111e] text-white font-bold text-sm transition shadow">
              Lắc Ống Quẻ & Nhận Thẻ Xin Vía 9:16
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

  window.NepleSeasonAI = {
    setSeason(id) {
      state.activeSeason = id;
      renderSeasonTabsAndPanels();
    },
    setAiTab(id) {
      state.activeAiTab = id;
      renderAiAssistant();
    },
    generatePrayer() {
      const season = document.getElementById('ai-season-select')?.value || '';
      const name = document.getElementById('ai-owner-name')?.value || 'Gia chủ';
      const year = document.getElementById('ai-owner-year')?.value || '';
      const space = document.getElementById('ai-space-select')?.value || 'chung-cu';
      const addr = document.getElementById('ai-address')?.value || 'TP. Hồ Chí Minh';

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

      const out = document.getElementById('ai-prayer-output');
      if (!out) return;
      out.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="px-3 py-1 rounded-full bg-[#0d2931] text-white text-xs font-bold">Giờ đẹp gợi ý: ${goodHours}</span>
            <button type="button" onclick="navigator.clipboard?.writeText(document.getElementById('ai-prayer-text').innerText); NepleApp.showToast('Đã sao chép bài văn khấn!')"
              class="px-3 py-1.5 rounded-lg bg-white border border-[#ae9984] text-xs font-bold text-[#0d2931] hover:bg-[#0d2931] hover:text-white transition">
              Sao chép văn khấn
            </button>
          </div>
          <pre id="ai-prayer-text" class="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-[#0d2931] bg-white p-4 rounded-xl border border-[#ae9984]/40 max-h-60 overflow-y-auto">${prayerText}</pre>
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
      if (!out) return;
      let layout = 'Mặt bàn thờ nhỏ gọn (<60cm): Đặt Lư hương ở chính giữa lùi sát tường, 02 nến bơ đặt hai bên, Khay gỗ đựng chén trà và gạo muối đặt phía trước. Nên chọn Hộp Đơn (33x29x8cm) hoặc Hộp Lễ Đi Chùa.';
      let recId = 'pack-ram-mung-1';
      let recName = 'Set Rằm & Mùng 1 Tại Gia (119.000đ)';
      if (size === 'medium') {
        layout = 'Bàn thờ căn hộ tiêu chuẩn (60-100cm): Bố trí theo trục đối xứng 3 lớp (Hương - Trà/Hoa - Lễ khô). Rất phù hợp với Combo Vạn Nếp [1+2] kèm Khay gỗ bày lễ tối giản.';
        recId = 'combo-van-nep';
        recName = 'Combo Vạn Nếp [1+2] (209.000đ)';
      } else if (size === 'large') {
        layout = 'Không gian rộng rãi (>100cm): Có thể bày đồng thời mâm lễ chính và bộ trà trầm thưởng thức. Đề xuất Combo Trọn Tết hoặc Combo Doanh Nghiệp B2B kèm Dịch vụ bày trí tận nơi.';
        recId = 'combo-tron-tet';
        recName = 'Combo Trọn Tết 3 Ngày (289.000đ)';
      }
      out.innerHTML = `
        <div class="space-y-4">
          <div class="flex items-center gap-2">
            <span class="px-3 py-1 rounded-full bg-[#4A5D4E] text-white text-xs font-bold">Kết quả phân tích AI</span>
            ${state.uploadedImgName ? `<span class="text-xs text-[#0d2931]/70">Ảnh: ${state.uploadedImgName}</span>` : ''}
          </div>
          <div class="bg-white p-4 rounded-xl border border-[#ae9984]/40 text-xs sm:text-sm text-[#0d2931] leading-relaxed">
            <strong>Đề xuất sắp xếp 3-5 phút:</strong> ${layout}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button type="button" onclick="NepleApp.addToCart('${recId}')" class="px-4 py-2.5 rounded-xl bg-[#0d2931] hover:bg-[#691727] text-white text-xs font-bold transition">
              + Thêm ${recName}
            </button>
            <button type="button" onclick="NepleApp.addToCart('service-bay-tri-tan-noi'); NepleApp.openCheckoutModal();" class="px-4 py-2.5 rounded-xl bg-[#BA3820] hover:bg-[#9e2e19] text-white text-xs font-bold transition">
              + Đặt Dịch Vụ Bày Trí Tận Nơi (99k)
            </button>
          </div>
        </div>
      `;
    },
    drawFortune() {
      const name = document.getElementById('ai-fortune-name')?.value || 'Bạn';
      const wish = document.getElementById('ai-fortune-wish')?.value || 'binh-an';
      const pool = QUOTES[wish] || QUOTES['binh-an'];
      const picked = pool[Math.floor(Math.random() * pool.length)];
      state.lastFortune = { name, ...picked };

      const out = document.getElementById('ai-fortune-output');
      if (!out) return;
      out.innerHTML = `
        <div class="flex flex-col sm:flex-row items-center gap-5 w-full">
          <div class="w-56 aspect-[9/16] rounded-2xl bg-[#0d2931] text-[#faf7f2] p-5 flex flex-col justify-between border-2 border-[#f0b45b] shadow-xl shrink-0">
            <div class="text-center">
              <div class="text-[10px] tracking-widest uppercase text-[#f0b45b] font-bold">NEPLE • XIN VÍA NẾP LÀNH</div>
              <div class="mt-2 text-sm font-extrabold text-white">${picked.title}</div>
            </div>
            <div class="my-auto text-center px-1">
              <div class="text-xs text-[#f0b45b] mb-2">Gửi riêng: <strong>${name}</strong></div>
              <p class="text-xs leading-relaxed text-[#faf7f2]/90 italic">"${picked.msg}"</p>
            </div>
            <div class="pt-3 border-t border-[#faf7f2]/20 text-center">
              <div class="text-[10px] text-[#f0b45b] font-bold">Gợi ý hợp vía:</div>
              <div class="text-[11px] font-bold text-white mt-0.5">${picked.packName}</div>
            </div>
          </div>
          <div class="space-y-3 flex-1">
            <h5 class="text-base font-bold text-[#0d2931]">Thẻ Quẻ 9:16 của ${name} đã sẵn sàng!</h5>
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
    },
    downloadFortunePng() {
      if (!state.lastFortune) return;
      const f = state.lastFortune;
      const canvas = document.createElement('canvas');
      canvas.width = 720;
      canvas.height = 1280;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#0d2931';
      ctx.fillRect(0, 0, 720, 1280);
      ctx.strokeStyle = '#f0b45b';
      ctx.lineWidth = 8;
      ctx.strokeRect(36, 36, 648, 1208);
      ctx.fillStyle = '#f0b45b';
      ctx.font = 'bold 26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('NEPLE • NẾP LÀNH HÀNH LỄ', 360, 120);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText(f.title, 360, 220);
      ctx.fillStyle = '#f0b45b';
      ctx.font = 'bold 30px sans-serif';
      ctx.fillText('Gửi bạn: ' + f.name, 360, 340);

      ctx.fillStyle = '#faf7f2';
      ctx.font = 'italic 30px sans-serif';
      const words = f.msg.split(' ');
      let line = ''; let y = 470;
      for (const w of words) {
        const test = line + w + ' ';
        if (ctx.measureText(test).width > 540) {
          ctx.fillText(line.trim(), 360, y);
          line = w + ' '; y += 48;
        } else { line = test; }
      }
      if (line.trim()) ctx.fillText(line.trim(), 360, y);

      ctx.fillStyle = '#691727';
      ctx.fillRect(80, 960, 560, 160);
      ctx.fillStyle = '#f0b45b';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText('GỢI Ý HỢP VÍA:', 360, 1020);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(f.packName, 360, 1075);

      const link = document.createElement('a');
      link.download = 'neple-que-xin-via-9x16.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  function boot() {
    injectExtraProducts();
    renderSeasonTabsAndPanels();
    renderAiAssistant();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 80));
  } else {
    setTimeout(boot, 80);
  }
})();
