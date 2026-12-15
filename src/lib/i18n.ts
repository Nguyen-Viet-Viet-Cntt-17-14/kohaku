import type { LanguagePreference } from "@/lib/preferences";

export const UI_COPY = {
  vi: {
    nav: {
      home: "Trang chủ",
      skills: "Thư viện kỹ năng",
      tools: "Công cụ",
      guide: "Hướng dẫn",
      settings: "Tùy chọn",
      mainAria: "Điều hướng chính",
      mobileAria: "Điều hướng di động",
      openMenu: "Mở menu",
      closeMenu: "Đóng menu",
      switchToLight: "Chuyển sang giao diện sáng",
      switchToDark: "Chuyển sang giao diện tối",
      switchLangAria: "Chuyển ngôn ngữ sang tiếng Anh",
    },
    footer: {
      tagline:
        "Cổng công cụ số và thư viện kỹ năng AI đóng gói sẵn dành cho người dùng.",
    },
    common: {
      downloadZip: "Tải .zip",
      details: "Chi tiết",
      copy: "Sao chép",
      copied: "Đã sao chép",
      filesUnit: "tệp",
      webAiBadge: "AI Web",
      antigravityBuiltinBadge: "Có sẵn trong Antigravity",
      antigravityInstallBadge: "Cài cho Antigravity",
    },
    home: {
      heroTitle:
        "Kohaku — Không gian công cụ số và thư viện kỹ năng AI đóng gói sẵn.",
      heroSubtitle:
        "Tải về các gói kỹ năng đa nền tảng kèm phiên bản cho AI Web, tra cứu tài liệu các kỹ năng tích hợp sẵn của Antigravity, cài đặt máy chủ MCP tự xây dựng và sử dụng xưởng công cụ ngay trên trình duyệt.",
      ctaSkills: "Khám phá Thư viện kỹ năng",
      ctaTools: "Mở Xưởng Công cụ",
      ctaGuide: "Xem hướng dẫn cài đặt",
      sectionsTitle: "Các phân khu trên Kohaku",
      sectionsSubtitle:
        "Mỗi phân khu phục vụ một nhu cầu rõ ràng để bạn đi thẳng tới tài nguyên mình cần.",
      portalSkillsTitle: "Thư viện kỹ năng AI, Antigravity & MCP tự xây dựng",
      portalSkillsSummary:
        "{portableCount} gói kỹ năng đa nền tảng tải .zip ({webAiCount} hỗ trợ AI Web), {antigravityOnlyCount} mục chuyên biệt Antigravity, {totalStacks} bộ quy trình phối hợp và {totalMcps} máy chủ MCP tự xây dựng đóng gói kèm tệp cấu hình.",
      portalSkillsAction: "Mở Thư viện",
      portalToolsTitle: "Xưởng Công cụ Trình duyệt",
      portalToolsSummary:
        "Tự đóng gói kỹ năng thành tệp .zip và bản AI Web (.md), tạo nhanh cấu hình mcp_config.json và đo dung lượng nội dung ngay trên máy.",
      portalToolsAction: "Mở Xưởng Công cụ",
      portalGuideTitle: "Hướng dẫn Cài đặt & Sử dụng",
      portalGuideSummary:
        "Phân biệt rõ gói cài đa nền tảng, bản dán vào AI Web, kỹ năng có sẵn trong Antigravity và quy trình cài đặt máy chủ MCP tự xây dựng.",
      portalGuideAction: "Đọc Hướng dẫn",
      starterTitle: "Gói kỹ năng khởi đầu khuyên dùng",
      starterSubtitle:
        "Tải trực tiếp tệp .zip hoặc mở chi tiết để lấy bản sao chép cho ChatGPT, Claude và Gemini Web.",
      starterViewAll: "Xem toàn bộ {count} gói kỹ năng",
      starterActionDetail: "Xem hướng dẫn",
      developingTitle: "Các chuyên mục đang phát triển thêm",
      developingSubtitle:
        "Bên cạnh thư viện kỹ năng AI và xưởng công cụ, Kohaku sẽ tiếp tục mở rộng thêm các mảng nội dung phục vụ công việc sáng tạo và kỹ thuật.",
      upcoming1Title: "Bài viết & Sổ tay thực chiến",
      upcoming1Summary:
        "Tổng hợp ghi chép thực hành, mẫu quy trình làm việc với AI và kinh nghiệm xây dựng sản phẩm số.",
      upcoming2Title: "Kho mẫu dự án",
      upcoming2Summary:
        "Các bộ khung khởi tạo nhanh cho trang web tĩnh, trang giới thiệu và tiện ích trình duyệt gọn nhẹ.",
    },
    skills: {
      pageTitle: "Thư viện kỹ năng AI, Quy trình & MCP",
      pageSubtitle:
        "Tách bạch {portableCount} gói kỹ năng đa nền tảng có thể tải về ({webAiCount} bản dùng ngay trên AI Web), {antigravityOnlyCount} kỹ năng chuyên biệt Antigravity và {totalMcps} máy chủ MCP tự xây dựng kèm mã nguồn.",
      tabsAria: "Phân khu thư viện",
      tabSkills: "Kỹ năng cài đặt & AI Web",
      tabAntigravity: "Dành riêng Antigravity",
      tabStacks: "Bộ quy trình phối hợp",
      tabPlugins: "Tiện ích mở rộng",
      tabMcps: "MCP tự xây dựng",
      searchSkillsLabel: "Tìm kiếm gói kỹ năng AI",
      searchSkillsPlaceholder:
        "Tìm theo tên, mã lệnh, mô tả (ví dụ: prompt, frontend, godot, pdf)...",
      clearSearch: "Xóa từ khóa",
      filterModeAria: "Lọc theo nhóm gói",
      filterCollectionAria: "Lọc theo bộ sưu tập",
      filterDomainAria: "Lọc theo lĩnh vực",
      filterAll: "Tất cả",
      filterWebAi: "Hỗ trợ AI Web",
      filterOriginals: "Bộ sưu tập gốc",
      filterCommunity: "Gói cộng đồng",
      allDomains: "Mọi lĩnh vực",
      showingCount: "Đang hiển thị {shown} / {matched} gói (tổng {total})",
      clearFilters: "Xóa bộ lọc",
      emptyTitle: "Không tìm thấy gói kỹ năng phù hợp",
      emptySubtitle:
        "Thử đổi từ khóa hoặc chọn lại bộ lọc khác.",
      resetEmpty: "Xem lại tất cả ({total})",
      loadMore: "Xem thêm (+{count} gói kỹ năng)",
      agBannerTitle: "Nhóm kỹ năng chuyên biệt cho hệ sinh thái Antigravity",
      agBannerDesc:
        "Các kỹ năng tích hợp sẵn trong Antigravity hoặc gói Marketplace chính thức không cần tải về thủ công — bạn chỉ cần xem tác dụng, cơ chế hoạt động và cách gọi lệnh. Riêng gói công cụ tự xây dựng cho Antigravity vẫn có nút tải .zip để cài đặt.",
      agFilterAll: "Tất cả",
      agFilterBuiltin: "Có sẵn (chỉ xem hướng dẫn)",
      agFilterInstallable: "Tải cài cho Antigravity",
      agBuiltinCardMeta: "Tích hợp sẵn · Không cần tải về",
      agViewGuideBtn: "Xem hướng dẫn & cơ chế",
      stackCountLabel: "{count} kỹ năng",
      stackWhenLabel: "Khi nào nên dùng:",
      stackOrderTitle: "Thứ tự triển khai gợi ý",
      stackSkillsHeading: "Các gói kỹ năng trong bộ quy trình:",
      searchPluginsLabel: "Tìm kiếm tiện ích mở rộng",
      searchPluginsPlaceholder:
        "Tìm tiện ích theo tên, danh mục hoặc mô tả...",
      filterPluginScopeAria: "Lọc theo phạm vi sử dụng",
      pluginScopeAll: "Tất cả",
      pluginScopePortable: "Gói tải về đa nền tảng",
      pluginScopeAntigravity: "Tích hợp sẵn Antigravity",
      pluginBadgePortable: "Tải gói kỹ năng",
      pluginBadgeAntigravity: "Có sẵn Antigravity",
      pluginSummaryStats: "Gồm {skills} kỹ năng · {mcps} máy chủ MCP",
      pluginMoreSkills: "+{count} gói khác",
      mcpIntroBanner:
        "Khu vực này bỏ qua các máy chủ MCP đã có sẵn trong trợ lý AI, chỉ giữ lại các máy chủ MCP tự xây dựng kèm mã nguồn, tệp cấu hình mẫu và hướng dẫn cài đặt chi tiết.",
      mcpStdioBadge: "Chạy cục bộ qua STDIO",
      mcpToolsCount: "{count} công cụ",
      mcpDownloadZipBtn: "Tải gói MCP (.zip)",
      mcpDownloadConfigBtn: "Tải mcp_config.json",
      mcpInstallStepsTitle: "Hướng dẫn cài đặt chi tiết",
      mcpVerifyTitle: "Kiểm tra sau khi cài:",
      mcpToolsTitle: "Danh sách công cụ đi kèm",
      mcpFilesTitle: "Tệp trong gói ({count} tệp · {size} KB)",
      mcpConfigTitle: "Mẫu cấu hình mcp_config.json",
      copyJson: "Sao chép JSON",
      copiedJson: "Đã sao chép JSON",
    },
    skillDetail: {
      backToLibrary: "Quay lại Thư viện kỹ năng",
      pluginPrefix: "Thuộc tiện ích:",
      builtinNoticeTitle: "Kỹ năng tích hợp sẵn trong Antigravity",
      builtinNoticeDesc:
        "Kỹ năng này đã đi kèm sẵn trong bộ chạy hoặc tiện ích chính thức của Antigravity nên bạn không cần tải tệp hay giải nén thủ công. Hãy xem tác dụng, cơ chế hoạt động và cách gọi ở bên dưới.",
      antigravityInstallNotice:
        "Kỹ năng này được thiết kế riêng cho cấu trúc thư mục và chỉ mục của Antigravity.",
      downloadPackageBtn: "Tải gói cài đặt .zip ({size} KB)",
      copySkillMd: "Sao chép SKILL.md",
      copiedSkillMd: "Đã sao chép SKILL.md",
      downloadRawMd: "Tải lẻ SKILL.md",
      benefitsHeading: "Tác dụng của kỹ năng",
      mechanismHeading: "Cơ chế hoạt động",
      modeTabAria: "Chọn hình thức sử dụng",
      modeAgentTab: "Bản cài cho Trợ lý / IDE",
      modeWebAiTab: "Bản dùng cho AI Web",
      usageHeading: "Hướng dẫn sử dụng & Ngữ cảnh kích hoạt",
      whenToUseLabel: "Khi nào nên dùng:",
      scopeNotesLabel: "Lưu ý phạm vi:",
      chatInvokeHeading: "Cách gọi trong khung chat AI",
      copyInvokeCmd: "Sao chép lệnh gọi",
      invokeTemplate:
        "/{slug} Hãy áp dụng quy trình chuẩn của kỹ năng này cho bài toán của tôi: [mô tả yêu cầu]",
      installHeading: "Hướng dẫn cài đặt chi tiết",
      platformTabsAria: "Chọn nền tảng cài đặt",
      installStep1Prefix: "Tải gói",
      installStep1Suffix: "ở nút bên trên về thư mục Tải xuống trên máy.",
      installStep2Prefix: "Giải nén để thư mục chứa",
      installStep2Middle: "nằm đúng vị trí:",
      projectScope: "Theo dự án",
      orWord: "hoặc",
      globalScope: "Toàn cục",
      installStep3Prefix: "Mở lại cuộc trò chuyện với trợ lý AI và gõ",
      installStep3Suffix: "để kích hoạt ngay.",
      psCmdLabel: "Lệnh nhanh · Windows PowerShell",
      unixCmdLabel: "Lệnh nhanh · macOS / Linux",
      copyCmd: "Sao chép lệnh",
      manifestHeading: "Cấu trúc gói tải về ({count} tệp)",
      totalCompressed: "Tổng dung lượng nén: {size} KB",
      fullMdHeading: "Nội dung SKILL.md đầy đủ",
      copyAllMd: "Sao chép toàn bộ SKILL.md",
      webAiGuideHeading: "Cách dùng trên ChatGPT, Claude và Gemini Web",
      webAiIntro:
        "Phiên bản này đã lược bỏ phần khai báo thư mục cục bộ và chuyển thành System Prompt thuần hội thoại để bạn dán trực tiếp vào giao diện web mà không cần cài phần mềm.",
      webAiSteps: [
        "Nhấn nút Sao chép bản AI Web bên dưới (hoặc tải tệp .md về để đính kèm).",
        "Mở Custom Instructions / GPT của ChatGPT, Claude Projects hoặc Gemini Gems — hoặc dán trực tiếp vào tin nhắn mở đầu cuộc trò chuyện.",
        "Nhập yêu cầu công việc của bạn; khi cần xem mã nguồn hay dữ liệu, hãy dán trực tiếp đoạn nội dung đó vào khung chat.",
      ],
      webAiPromptHeading: "Nội dung bản AI Web",
      copyWebAiBtn: "Sao chép bản AI Web",
      copiedWebAiBtn: "Đã sao chép bản AI Web",
      downloadWebAiBtn: "Tải tệp AI Web (.md)",
      relatedHeading: "Gói kỹ năng cùng lĩnh vực",
      viewAction: "Xem",
      platformNotes: {
        antigravity:
          "Antigravity tự động nhận diện thư mục .agents/skills/ trong dự án hoặc thư mục toàn cục ~/.gemini/config/skills/.",
        claudeCode:
          "Đặt vào .claude/skills/ để chia sẻ theo kho mã nguồn cùng nhóm, hoặc ~/.claude/skills/ để dùng ở mọi dự án.",
        cursor:
          "Các trình soạn thảo hỗ trợ chuẩn kỹ năng AI dùng chung cấu trúc thư mục .agents/skills/ chứa tệp SKILL.md.",
      },
    },
    guide: {
      pageTitle: "Hướng dẫn cài đặt & sử dụng từ A–Z",
      pageSubtitle:
        "Kohaku phân tách rõ giữa gói cài đặt đa nền tảng (kèm bản AI Web), kỹ năng tích hợp sẵn của Antigravity và các máy chủ MCP tự xây dựng.",
      anatomyTitle: "Phân loại tài nguyên trên Kohaku",
      anatomyIntroPrefix: "Khi mở tệp nén",
      anatomyIntroSuffix:
        "của một gói kỹ năng đa nền tảng, bên trong có đầy đủ các thành phần sau:",
      anatomyTree: `<ten-ky-nang>/
├── SKILL.md              # Chỉ dẫn chuẩn cho trợ lý lập trình (Antigravity, Claude Code, Cursor)
├── <ten-ky-nang>-web-ai.md # Bản System Prompt tối ưu riêng cho ChatGPT / Claude / Gemini Web
├── README_INSTALL.md     # Tóm tắt hướng dẫn cài đặt ngoại tuyến
├── references/           # Tài liệu tham chiếu chuyên sâu (nếu có)
└── scripts/              # Kịch bản kiểm tra hoặc tự động hóa (nếu có)`,
      pathsTitle: "Đặt thư mục vào đâu theo từng công cụ?",
      pathsIntro:
        "Chọn cài theo Dự án nếu muốn chia sẻ cùng nhóm qua Git, hoặc cài Toàn cục để dùng cho mọi thư mục trên máy tính. Với kỹ năng có nhãn 'Có sẵn trong Antigravity', bạn bỏ qua bước cài đặt này và dùng trực tiếp.",
      colPlatform: "Nền tảng",
      colProject: "Theo dự án",
      colGlobal: "Toàn cục",
      colMcp: "Tệp cấu hình MCP",
      claudeMcpNote: ".mcp.json hoặc ~/.claude.json",
      cursorMcpNote: ".cursor/mcp.json",
      usageTitle: "Dùng trên AI Web & cài máy chủ MCP tự xây dựng",
      usageCard1Title: "Bản dùng cho AI Web (ChatGPT / Claude / Gemini)",
      usageCard1TextBefore:
        "Với các kỹ năng hỗ trợ AI Web, bạn mở tab Bản dùng cho AI Web trên trang chi tiết để sao chép hoặc tải tệp .md. Ngoài ra bạn có thể tự tạo gói song song cả .zip lẫn bản AI Web trong",
      usageCard1Link: "Xưởng Công cụ",
      usageCard1TextAfter:
        "rồi dán vào Custom Instructions, Claude Projects hoặc Gemini Gems.",
      usageCard2Title: "Cài đặt máy chủ MCP tự xây dựng",
      usageCard2TextBefore:
        "Các máy chủ MCP có sẵn trong trợ lý được lược bỏ để tránh rối. Trong tab",
      usageCard2Highlight: "MCP tự xây dựng",
      usageCard2TextBetween:
        ", bạn tải trọn gói .zip mã nguồn (như dsh-wincu hoặc filmcraft) cùng tệp mcp_config.json mẫu, sửa đường dẫn thư mục vừa giải nén rồi dán vào tệp cấu hình của IDE hoặc tự tạo mới trong",
      usageCard2Link: "Xưởng Công cụ",
      usageCard2TextAfter: ".",
      readyTitle: "Sẵn sàng bắt đầu?",
      readySubtitle:
        "Tải ngay một gói kỹ năng, lấy bản AI Web hoặc tải máy chủ MCP tự xây dựng.",
      readyPrimary: "Mở Thư viện kỹ năng",
      readySecondary: "Tự đóng gói kỹ năng",
    },
    tools: {
      pageTitle: "Xưởng Công cụ Trình duyệt",
      pageSubtitle:
        "Tất cả tiện ích bên dưới xử lý 100% ngay trên trình duyệt của bạn — tự đóng gói kỹ năng thành tệp .zip kèm bản AI Web, đo dung lượng văn bản và tạo tệp mcp_config.json chỉ trong vài giây.",
      packagerTitle: "Trình đóng gói kỹ năng (.zip & AI Web)",
      packagerSubtitle:
        "Soạn thảo và tải về gói .zip cho IDE hoặc tệp .md dùng trực tiếp trên AI Web.",
      resetSample: "Mẫu mặc định",
      slugLabel: "Tên định danh",
      roleLabel: "Vai trò chính",
      descLabel: "Mô tả ngữ cảnh kích hoạt",
      rulesLabel: "Quy tắc (mỗi dòng một ý)",
      notesLabel:
        "Tài liệu tham chiếu đính kèm (tùy chọn — tạo references/notes.md trong .zip)",
      notesPlaceholder:
        "Ví dụ: Quy chuẩn đặt tên biến, danh sách kiểm tra hoặc ví dụ mẫu...",
      previewLabel: "Xem trước {slug}/SKILL.md",
      downloadZipBtn: "Tải gói {slug}.zip",
      downloadWebAiBtn: "Tải bản AI Web (.md)",
      estimatorTitle: "Đo kích thước & Token",
      estimatorSubtitle:
        "Ước lượng trực tiếp trên trình duyệt trước khi đóng gói.",
      estimatorInputLabel: "Nội dung cần kiểm tra",
      clearText: "Xóa trắng",
      estimatorPlaceholder: "Dán System Prompt hoặc SKILL.md của bạn vào đây...",
      estTokens: "Ước lượng Token",
      estWords: "Số từ",
      estChars: "Số ký tự",
      estLinesRead: "Số dòng · Đọc",
      estUnitLines: "dòng",
      estNote:
        "* Ước lượng dựa trên tỷ lệ ký tự trung bình cho nội dung hỗn hợp tiếng Việt và tiếng Anh.",
      mcpGenTitle: "Trình tạo cấu hình mcp_config.json",
      mcpGenSubtitle:
        "Sinh nhanh tệp cấu hình kết nối máy chủ MCP (HTTP từ xa hoặc lệnh STDIO cục bộ) để dán vào Antigravity, Claude Code hoặc Cursor.",
      mcpTransportAria: "Chọn giao thức MCP",
      mcpHttp: "Kết nối từ xa (HTTP)",
      mcpStdio: "Chạy cục bộ (STDIO)",
      mcpNameLabel: "Tên máy chủ MCP",
      mcpUrlLabel: "Đường dẫn máy chủ (HTTPS)",
      mcpCmdLabel: "Lệnh thực thi",
      mcpArgsLabel: "Tham số (cách nhau bởi dấu cách)",
      mcpPreviewLabel: "Kết quả mcp_config.json",
      downloadJsonBtn: "Tải .json",
      defaultSkill: {
        name: "my-custom-skill",
        description:
          "Mô tả ngắn gọn công việc của kỹ năng và ngữ cảnh kích hoạt tự động.",
        role: "Bạn là trợ lý chuyên trách giải quyết tác vụ theo quy trình chuẩn.",
        rules:
          "Luôn xác nhận dữ liệu đầu vào trước khi thực thi.\nKhông suy đoán thông tin ngoài ngữ cảnh được cung cấp.\nTrả về kết quả có cấu trúc rõ ràng, dễ kiểm tra.",
      },
      defaultPrompt:
        "Bạn là trợ lý kỹ thuật trên Kohaku.\nHãy rà soát đoạn cấu hình bên dưới, liệt kê tối đa 3 điểm rủi ro và đề xuất cách sửa gọn nhất.",
    },
    settings: {
      pageTitle: "Tùy chọn hiển thị",
      pageSubtitle:
        "Mọi tùy chỉnh ngôn ngữ, giao diện màu sắc, mật độ bố cục và chuyển động được lưu cục bộ trong trình duyệt và áp dụng tức thì mà không cần đăng nhập.",
      langHeading: "Ngôn ngữ hiển thị",
      langSubtitle:
        "Chuyển đổi toàn bộ giao diện và mô tả danh mục sang Tiếng Việt hoặc English.",
      langActivePrefix: "Đang dùng:",
      langViTitle: "Tiếng Việt",
      langViDesc:
        "Hiển thị toàn bộ giao diện, hướng dẫn và mô tả kỹ năng bằng tiếng Việt.",
      langEnTitle: "English",
      langEnDesc:
        "Display all interface labels, guides, and skill catalog descriptions in English.",
      themeHeading: "Giao diện màu sắc",
      themeSubtitle:
        "Chọn chế độ màu và lưu tự động trên trình duyệt hiện tại.",
      themeActivePrefix: "Đang áp dụng:",
      themeLight: "Sáng",
      themeLightDesc: "Nền giấy ấm dịu mắt khi sử dụng ban ngày.",
      themeDark: "Tối",
      themeDarkDesc: "Nền tối sâu giảm chói khi làm việc ban đêm.",
      themeSystem: "Theo thiết bị",
      themeSystemDesc: "Tự động đồng bộ theo cài đặt hệ điều hành của bạn.",
      densityHeading: "Mật độ bố cục",
      densitySubtitle:
        "Điều chỉnh khoảng cách giữa các thẻ, lưới và vùng nhập liệu trên toàn trang.",
      densityComfortable: "Thoải mái",
      densityComfortableDesc:
        "Khoảng thở rộng rãi, ưu tiên đọc tài liệu và xem hướng dẫn dài.",
      densityCompact: "Thu gọn",
      densityCompactDesc:
        "Thu hẹp lề và khoảng cách để hiển thị nhiều mục hơn trên màn hình.",
      motionHeading: "Giảm chuyển động",
      motionSubtitle:
        "Tắt các hiệu ứng chuyển tiếp và cuộn mượt để phản hồi tức thì hơn.",
      motionOn: "Đang giảm chuyển động",
      motionOff: "Hiệu ứng đầy đủ",
      resetHeading: "Khôi phục tùy chọn mặc định",
      resetSubtitle:
        "Đưa Ngôn ngữ về Tiếng Việt, Giao diện về Theo thiết bị, Mật độ về Thoải mái và bật lại hiệu ứng.",
      resetDone: "Đã khôi phục mặc định",
      resetBtn: "Khôi phục mặc định",
      previewTitle: "Xem trước trực tiếp",
      previewDesc:
        "Thẻ mẫu bên dưới dùng chung khoảng cách và bảng màu với toàn bộ Kohaku, giúp bạn kiểm tra ngay khi đổi tùy chọn.",
      previewBadge: "Kỹ năng AI",
      previewCardTitle: "Kiến trúc sư Prompt",
      previewCardBody:
        "Cấu trúc chỉ dẫn rõ vai trò, ràng buộc và định dạng đầu ra chuẩn.",
      summaryLang: "Ngôn ngữ",
      summaryTheme: "Giao diện",
      summaryDensity: "Mật độ",
      summaryMotion: "Giảm chuyển động",
      motionStatusOn: "Bật",
      motionStatusOff: "Tắt",
    },
  },
  en: {
    nav: {
      home: "Home",
      skills: "Skills Library",
      tools: "Tools",
      guide: "Guide",
      settings: "Settings",
      mainAria: "Primary navigation",
      mobileAria: "Mobile navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchToLight: "Switch to light theme",
      switchToDark: "Switch to dark theme",
      switchLangAria: "Switch language to Vietnamese",
    },
    footer: {
      tagline:
        "A modular digital utilities hub and packaged AI skill library built for everyday users.",
    },
    common: {
      downloadZip: "Download .zip",
      details: "Details",
      copy: "Copy",
      copied: "Copied",
      filesUnit: "files",
      webAiBadge: "Web AI",
      antigravityBuiltinBadge: "Built into Antigravity",
      antigravityInstallBadge: "Antigravity Package",
    },
    home: {
      heroTitle:
        "Kohaku — Digital tools hub and ready-to-install AI skill library.",
      heroSubtitle:
        "Download portable skill packages with Web AI editions, read usage and mechanism docs for built-in Antigravity skills, install self-built MCP servers, and run utilities directly in your browser.",
      ctaSkills: "Browse Skills Library",
      ctaTools: "Open Tools Workbench",
      ctaGuide: "Read Setup Guide",
      sectionsTitle: "Sections on Kohaku",
      sectionsSubtitle:
        "Each section serves a focused purpose so you can jump straight to the resource you need.",
      portalSkillsTitle: "AI Skills, Antigravity & Custom MCP Library",
      portalSkillsSummary:
        "{portableCount} downloadable multi-platform skill packages ({webAiCount} Web AI ready), {antigravityOnlyCount} Antigravity-exclusive references, {totalStacks} workflow stacks, and {totalMcps} self-built MCP server bundles.",
      portalSkillsAction: "Open Library",
      portalToolsTitle: "Browser Tools Workbench",
      portalToolsSummary:
        "Package custom skills into .zip archives plus Web AI (.md) editions, generate mcp_config.json files, and estimate prompt token counts locally in your browser.",
      portalToolsAction: "Open Tools",
      portalGuideTitle: "Setup & Usage Guide",
      portalGuideSummary:
        "Clear guidance separating portable skill packages, Web AI prompt editions, built-in Antigravity capabilities, and custom self-built MCP setup.",
      portalGuideAction: "Read Guide",
      starterTitle: "Recommended starter packages",
      starterSubtitle:
        "Download a .zip package directly or open details to copy the ChatGPT, Claude, and Gemini Web edition.",
      starterViewAll: "View all {count} skill packages",
      starterActionDetail: "Setup guide",
      developingTitle: "Upcoming sections in development",
      developingSubtitle:
        "Beyond the AI skill library and browser workbench, Kohaku will expand with additional sections for creative and technical workflows.",
      upcoming1Title: "Field Notes & Playbooks",
      upcoming1Summary:
        "Practical guides, repeatable AI collaboration patterns, and notes from building digital products.",
      upcoming2Title: "Project Starter Templates",
      upcoming2Summary:
        "Lightweight starter scaffolds for static sites, landing pages, and browser-native utilities.",
    },
    skills: {
      pageTitle: "AI Skills, Workflows & Custom MCPs",
      pageSubtitle:
        "Cleanly separated into {portableCount} downloadable multi-platform skills ({webAiCount} ready for Web AI), {antigravityOnlyCount} Antigravity-exclusive items, and {totalMcps} self-built MCP server packages.",
      tabsAria: "Library sections",
      tabSkills: "Installable & Web AI",
      tabAntigravity: "Antigravity Only",
      tabStacks: "Workflow Stacks",
      tabPlugins: "Plugins",
      tabMcps: "Custom MCP Servers",
      searchSkillsLabel: "Search AI skill packages",
      searchSkillsPlaceholder:
        "Search by title, slug, or description (e.g. prompt, frontend, godot, pdf)...",
      clearSearch: "Clear search",
      filterModeAria: "Filter by package type",
      filterCollectionAria: "Filter by collection",
      filterDomainAria: "Filter by domain",
      filterAll: "All",
      filterWebAi: "Web AI Ready",
      filterOriginals: "Kohaku Originals",
      filterCommunity: "Community Packs",
      allDomains: "All domains",
      showingCount: "Showing {shown} of {matched} matches ({total} total)",
      clearFilters: "Clear filters",
      emptyTitle: "No matching skill packages found",
      emptySubtitle:
        "Try a different keyword or reset your filters.",
      resetEmpty: "Show all ({total})",
      loadMore: "Load more (+{count} skills)",
      agBannerTitle: "Capabilities exclusive to the Antigravity ecosystem",
      agBannerDesc:
        "Skills built directly into Antigravity or its official Marketplace plugins need no manual download—review their benefits, internal mechanism, and usage tips instead. Custom installable Antigravity packages remain downloadable as .zip.",
      agFilterAll: "All",
      agFilterBuiltin: "Built-in (Guide only)",
      agFilterInstallable: "Downloadable for Antigravity",
      agBuiltinCardMeta: "Built-in · No download needed",
      agViewGuideBtn: "Usage & Mechanism",
      stackCountLabel: "{count} skills",
      stackWhenLabel: "When to use:",
      stackOrderTitle: "Recommended execution order",
      stackSkillsHeading: "Included skill packages:",
      searchPluginsLabel: "Search plugins",
      searchPluginsPlaceholder:
        "Search plugins by name, category, or description...",
      filterPluginScopeAria: "Filter by plugin scope",
      pluginScopeAll: "All",
      pluginScopePortable: "Portable Download Packs",
      pluginScopeAntigravity: "Antigravity Built-in",
      pluginBadgePortable: "Portable Pack",
      pluginBadgeAntigravity: "Antigravity Built-in",
      pluginSummaryStats: "Includes {skills} skills · {mcps} MCP servers",
      pluginMoreSkills: "+{count} more",
      mcpIntroBanner:
        "Pre-packaged agent MCPs are omitted here—this section keeps only self-built MCP servers with complete source packages, sample mcp_config.json files, and step-by-step setup guides.",
      mcpStdioBadge: "Local STDIO Runtime",
      mcpToolsCount: "{count} tools",
      mcpDownloadZipBtn: "Download MCP (.zip)",
      mcpDownloadConfigBtn: "Download mcp_config.json",
      mcpInstallStepsTitle: "Detailed Installation Guide",
      mcpVerifyTitle: "Verify after setup:",
      mcpToolsTitle: "Included tools",
      mcpFilesTitle: "Package files ({count} files · {size} KB)",
      mcpConfigTitle: "Sample mcp_config.json",
      copyJson: "Copy JSON",
      copiedJson: "JSON copied",
    },
    skillDetail: {
      backToLibrary: "Back to Skills Library",
      pluginPrefix: "Plugin:",
      builtinNoticeTitle: "Built directly into Antigravity",
      builtinNoticeDesc:
        "This capability ships natively inside Antigravity or its official Marketplace plugins, so no manual download or folder extraction is required. Review its benefits, internal mechanism, and usage triggers below.",
      antigravityInstallNotice:
        "This package is built specifically for Antigravity's workspace discovery and capability index.",
      downloadPackageBtn: "Download .zip package ({size} KB)",
      copySkillMd: "Copy SKILL.md",
      copiedSkillMd: "Copied SKILL.md",
      downloadRawMd: "Download SKILL.md",
      benefitsHeading: "Key Benefits",
      mechanismHeading: "How It Works",
      modeTabAria: "Choose usage format",
      modeAgentTab: "AI Agent / IDE Package",
      modeWebAiTab: "Web AI Chat Edition",
      usageHeading: "Usage & Activation Context",
      whenToUseLabel: "When to use:",
      scopeNotesLabel: "Scope boundaries:",
      chatInvokeHeading: "How to invoke in AI chat",
      copyInvokeCmd: "Copy command",
      invokeTemplate:
        "/{slug} Apply this skill's workflow to my task: [describe your request]",
      installHeading: "Detailed Installation Guide",
      platformTabsAria: "Select installation platform",
      installStep1Prefix: "Download",
      installStep1Suffix: "above to your Downloads folder.",
      installStep2Prefix: "Extract so the folder containing",
      installStep2Middle: "is placed at:",
      projectScope: "Project",
      orWord: "or",
      globalScope: "Global",
      installStep3Prefix: "Reopen your AI assistant session and type",
      installStep3Suffix: "to activate it.",
      psCmdLabel: "Quick command · Windows PowerShell",
      unixCmdLabel: "Quick command · macOS / Linux",
      copyCmd: "Copy command",
      manifestHeading: "Package Contents ({count} files)",
      totalCompressed: "Compressed size: {size} KB",
      fullMdHeading: "Full SKILL.md Contents",
      copyAllMd: "Copy full SKILL.md",
      webAiGuideHeading: "Using with ChatGPT, Claude & Gemini Web",
      webAiIntro:
        "This edition strips local directory metadata and adapts the instructions into a conversational System Prompt you can paste straight into any web AI interface.",
      webAiSteps: [
        "Click Copy Web AI Edition below (or download the standalone .md file).",
        "Paste into ChatGPT Custom Instructions / Custom GPT, Claude Projects, or Gemini Gems—or as the opening message of a new chat.",
        "Describe your task and paste relevant code or text snippets directly into chat whenever requested.",
      ],
      webAiPromptHeading: "Web AI Prompt Edition",
      copyWebAiBtn: "Copy Web AI Edition",
      copiedWebAiBtn: "Web AI Edition copied",
      downloadWebAiBtn: "Download Web AI (.md)",
      relatedHeading: "Related skills in this domain",
      viewAction: "View",
      platformNotes: {
        antigravity:
          "Antigravity automatically discovers skills placed in .agents/skills/ inside your project or ~/.gemini/config/skills/ globally.",
        claudeCode:
          "Place inside .claude/skills/ to share via your repository, or ~/.claude/skills/ to use across all projects.",
        cursor:
          "Compatible AI coding editors discover Agent Skills stored under .agents/skills/ containing a SKILL.md file.",
      },
    },
    guide: {
      pageTitle: "Complete Setup & Usage Guide",
      pageSubtitle:
        "Kohaku separates portable multi-platform skill packages (with Web AI editions), built-in Antigravity capabilities, and self-built custom MCP server packages.",
      anatomyTitle: "Resource structure on Kohaku",
      anatomyIntroPrefix: "When you extract",
      anatomyIntroSuffix:
        "from a portable skill package, you get a complete self-contained folder:",
      anatomyTree: `<skill-slug>/
├── SKILL.md              # Standard instructions for coding agents (Antigravity, Claude Code, Cursor)
├── <skill-slug>-web-ai.md # Conversational System Prompt adapted for ChatGPT / Claude / Gemini Web
├── README_INSTALL.md     # Quick offline installation notes
├── references/           # Deep reference docs (when bundled)
└── scripts/              # Helper scripts for checks or automation (when bundled)`,
      pathsTitle: "Where should you place the folder?",
      pathsIntro:
        "Install inside your Project folder to share via Git, or choose Global to use across every workspace. Skills labeled 'Built into Antigravity' work out of the box with no manual installation.",
      colPlatform: "Platform",
      colProject: "Project scope",
      colGlobal: "Global scope",
      colMcp: "MCP config file",
      claudeMcpNote: ".mcp.json or ~/.claude.json",
      cursorMcpNote: ".cursor/mcp.json",
      usageTitle: "Web AI editions & Custom MCP server setup",
      usageCard1Title: "Web AI Editions (ChatGPT / Claude / Gemini)",
      usageCard1TextBefore:
        "For any Web-AI-ready skill, switch to the Web AI Chat Edition tab on its detail page to copy or download the .md prompt. You can also author both .zip and Web AI (.md) files together in the",
      usageCard1Link: "Tools Workbench",
      usageCard1TextAfter:
        "and paste into Custom Instructions, Claude Projects, or Gemini Gems.",
      usageCard2Title: "Installing Self-Built MCP Servers",
      usageCard2TextBefore:
        "Default built-in agent MCPs are omitted to avoid clutter. Under",
      usageCard2Highlight: "Custom MCP Servers",
      usageCard2TextBetween:
        ", download the complete source .zip archive (such as dsh-wincu or filmcraft) and sample mcp_config.json, update the extracted directory path, and paste into your editor's MCP config—or build a new snippet in the",
      usageCard2Link: "Tools Workbench",
      usageCard2TextAfter: ".",
      readyTitle: "Ready to get started?",
      readySubtitle:
        "Download a portable skill package, copy a Web AI edition, or set up a custom MCP server.",
      readyPrimary: "Open Skills Library",
      readySecondary: "Package Custom Skill",
    },
    tools: {
      pageTitle: "Browser Tools Workbench",
      pageSubtitle:
        "All utilities below run 100% client-side in your browser — bundle custom skills into .zip packages plus Web AI (.md) editions, measure prompt size, and generate mcp_config.json files in seconds.",
      packagerTitle: "Skill Packager (.zip & Web AI)",
      packagerSubtitle:
        "Author and download an IDE-ready .zip package or a standalone Web AI (.md) prompt.",
      resetSample: "Reset sample",
      slugLabel: "Identifier slug",
      roleLabel: "Primary role",
      descLabel: "Activation description",
      rulesLabel: "Execution rules (one per line)",
      notesLabel:
        "Optional reference notes (adds references/notes.md inside the .zip)",
      notesPlaceholder:
        "Example: naming conventions, review checklist, or output examples...",
      previewLabel: "Preview {slug}/SKILL.md",
      downloadZipBtn: "Download {slug}.zip",
      downloadWebAiBtn: "Download Web AI (.md)",
      estimatorTitle: "Prompt Size & Token Estimator",
      estimatorSubtitle:
        "Estimate tokens, word count, and reading time locally before packaging.",
      estimatorInputLabel: "Prompt text to inspect",
      clearText: "Clear",
      estimatorPlaceholder: "Paste your System Prompt or SKILL.md here...",
      estTokens: "Estimated Tokens",
      estWords: "Words",
      estChars: "Characters",
      estLinesRead: "Lines · Read",
      estUnitLines: "lines",
      estNote:
        "* Estimates are based on average character-to-token ratios across English and Vietnamese text.",
      mcpGenTitle: "mcp_config.json Generator",
      mcpGenSubtitle:
        "Generate a valid MCP server configuration (HTTP remote or local STDIO) for Antigravity, Claude Code, or Cursor.",
      mcpTransportAria: "Select MCP transport",
      mcpHttp: "HTTP Remote",
      mcpStdio: "Local STDIO",
      mcpNameLabel: "MCP server name",
      mcpUrlLabel: "Server URL (HTTPS)",
      mcpCmdLabel: "Executable command",
      mcpArgsLabel: "Arguments (space-separated)",
      mcpPreviewLabel: "Output mcp_config.json",
      downloadJsonBtn: "Download .json",
      defaultSkill: {
        name: "my-custom-skill",
        description:
          "Briefly describe what this skill does and when the AI should activate it.",
        role: "You are a specialized assistant executing tasks with clear verification.",
        rules:
          "Confirm required inputs before running steps.\nNever invent facts outside the provided context.\nReturn structured, verifiable output.",
      },
      defaultPrompt:
        "You are a technical assistant on Kohaku.\nReview the configuration snippet below, list up to 3 potential risks, and suggest the cleanest fix.",
    },
    settings: {
      pageTitle: "Display Settings",
      pageSubtitle:
        "Language, color theme, layout density, and motion preferences are saved locally in your browser and applied immediately with no account needed.",
      langHeading: "Display Language",
      langSubtitle:
        "Switch all interface labels, guides, and catalog descriptions between Vietnamese and English.",
      langActivePrefix: "Active:",
      langViTitle: "Tiếng Việt",
      langViDesc:
        "Hiển thị toàn bộ giao diện, hướng dẫn và mô tả kỹ năng bằng tiếng Việt.",
      langEnTitle: "English",
      langEnDesc:
        "Display all interface labels, guides, and skill catalog descriptions in English.",
      themeHeading: "Color Theme",
      themeSubtitle:
        "Choose your preferred surface palette saved automatically on this browser.",
      themeActivePrefix: "Active:",
      themeLight: "Light",
      themeLightDesc: "Warm paper surfaces tuned for comfortable daytime reading.",
      themeDark: "Dark",
      themeDarkDesc: "Deep warm obsidian surfaces to reduce glare at night.",
      themeSystem: "System",
      themeSystemDesc: "Automatically match your operating system appearance.",
      densityHeading: "Layout Density",
      densitySubtitle:
        "Adjust card padding, grid spacing, and form controls across every page.",
      densityComfortable: "Comfortable",
      densityComfortableDesc:
        "Generous breathing room optimized for reading docs and install guides.",
      densityCompact: "Compact",
      densityCompactDesc:
        "Tighter padding and spacing to fit more items on screen at once.",
      motionHeading: "Reduced Motion",
      motionSubtitle:
        "Disable transitions and smooth scrolling for instant visual updates.",
      motionOn: "Reduced motion enabled",
      motionOff: "Full animations",
      resetHeading: "Reset to defaults",
      resetSubtitle:
        "Restore Language to Vietnamese, Theme to System, Density to Comfortable, and re-enable motion.",
      resetDone: "Defaults restored",
      resetBtn: "Reset to defaults",
      previewTitle: "Live Preview",
      previewDesc:
        "This sample card shares the exact density and color tokens used across Kohaku so you can preview changes immediately.",
      previewBadge: "AI Skill",
      previewCardTitle: "Prompt Architect",
      previewCardBody:
        "Structure system instructions with clear roles, boundaries, and output contracts.",
      summaryLang: "Language",
      summaryTheme: "Theme",
      summaryDensity: "Density",
      summaryMotion: "Reduced motion",
      motionStatusOn: "On",
      motionStatusOff: "Off",
    },
  },
} as const;

export function getUiCopy(lang: LanguagePreference) {
  return UI_COPY[lang];
}

export function formatMsg(
  template: string,
  vars: Record<string, string | number>,
): string {
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, String(value)),
    template,
  );
}
