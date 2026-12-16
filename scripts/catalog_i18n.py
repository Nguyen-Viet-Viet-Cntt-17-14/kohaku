from __future__ import annotations

import re

SKILL_EN_OVERRIDES: dict[str, str] = {
    "media-tools": (
        "Image generation skill for creating illustrations, avatars, covers, backgrounds, "
        "banners, and posters using SenseNova U1 Fast or SiliconFlow Kolors with API keys "
        "loaded strictly from environment variables."
    ),
    "vision-review": (
        "Visual understanding, OCR, and screenshot QA skill. Analyzes images and UI screenshots "
        "to detect overlapping text, overflow, misalignment, watermarks, or visual defects "
        "with structured evidence."
    ),
    "web-artifact-designer": (
        "Transforms visual or frontend design requirements into standalone HTML or SVG artifacts "
        "that open directly in the browser, including posters, infographics, landing pages, "
        "charts, cards, banners, and interactive prototypes."
    ),
    "supabase": (
        "Complete guide for building with Supabase across Database, Authentication, Edge Functions, "
        "Realtime subscriptions, Storage buckets, Vector embeddings, and Cron jobs."
    ),
    "supabase-postgres-best-practices": (
        "Postgres performance, indexing, schema design, Row Level Security (RLS), and query "
        "optimization guidelines maintained by Supabase for any PostgreSQL database."
    ),
    "capcut-srt-export": (
        "Extract and convert CapCut / Jianying local project draft subtitles (draft_content.json "
        "or draft_info.json) into clean .srt, .txt, plain-text transcripts, or .vtt files, with "
        "two-layer JSON parsing, legacy XML fallback, bilingual track splitting, filler cleanup, "
        "and encrypted draft diagnostics."
    ),
}

SKILL_VI_MAP: dict[str, str] = {
    "agy-capability-catalog": "Đồng bộ, lập chỉ mục và đối chiếu kỹ năng, tiện ích mở rộng, hook và máy chủ MCP theo ngữ cảnh yêu cầu, hỗ trợ chọn bộ quy trình phối hợp tối ưu.",
    "frontend-design": "Hướng dẫn thiết kế giao diện web giàu bản sắc, có chủ đích về thẩm mỹ, kiểu chữ và bố cục, tránh cảm giác mẫu rập khuôn mặc định.",
    "prompt-architect": "Thiết kế, tối ưu và kiểm chứng System Prompt, đặc tả lập trình và quy trình LLM nhiều bước theo quy trình 6 giai đoạn chặt chẽ.",
    "skill-creator": "Tạo mới, chỉnh sửa, đánh giá hiệu năng và tối ưu mô tả kích hoạt cho các gói kỹ năng AI kèm bộ kiểm thử tự động.",
    "vercel-react-best-practices": "Bộ hướng dẫn tối ưu hiệu năng React và Next.js từ đội ngũ kỹ sư Vercel khi viết mới, rà soát hoặc tái cấu trúc mã nguồn.",
    "impeccable": "Thiết kế, phản biện, kiểm tra chất lượng, trau chuốt, đơn giản hóa, tạo hiệu ứng và tài liệu hóa hệ thống giao diện người dùng.",
    "agent-browser": "Công cụ dòng lệnh điều khiển trình duyệt cho tác nhân AI: điều hướng trang web, điền biểu mẫu, nhấn nút, chụp ảnh màn hình và thu thập dữ liệu.",
    "ai-behavior-trees-utility-ai": "Xây dựng cây hành vi và AI theo điểm tiện ích độc lập công cụ cho NPC với Blackboard, nút điều kiện phản ứng và chấm điểm mượt mà.",
    "animate": "Triển khai chuyển động giao diện có chủ đích: đường cong gia tốc, lò xo vật lý, ngắt quãng mượt và tôn trọng chế độ giảm chuyển động.",
    "audio-design": "Kỹ thuật thiết kế âm thanh trò chơi chuẩn công nghiệp: phân luồng bus, thanh trượt decibel, nén nhạc nền khi có hội thoại và biến thể SFX.",
    "bevy-ecs": "Xây dựng và gỡ lỗi trò chơi Bevy 0.20 bằng Rust: thành phần, truy vấn hệ thống Query/Commands, lịch trình, trạng thái và kiểm thử không giao diện.",
    "brand-extract": "Trích xuất bộ nhận diện thương hiệu hoàn chỉnh từ một trang web đang chạy bằng trình duyệt tự động.",
    "brand-guidelines": "Áp dụng bảng màu và hệ thống kiểu chữ chuẩn thương hiệu vào tài liệu, bản trình bày và sản phẩm trực quan.",
    "brandkit": "Tạo bộ tài liệu nhận diện thương hiệu cao cấp gồm bảng màu, hệ thống logo, hướng dẫn sử dụng và tài sản hình ảnh đồng bộ.",
    "camera-systems": "Thiết kế và tinh chỉnh camera cho trò chơi 2D và 3D: bám theo mục tiêu có vùng trễ, nhìn trước hướng đi, xoay góc nhìn thứ ba và chống xuyên tường.",
    "canvas-design": "Sáng tác ấn phẩm đồ họa chất lượng cao ở định dạng PNG và PDF dựa trên tư duy thiết kế bố cục và tỷ lệ thị giác.",
    "card-game": "Thiết kế trò chơi thẻ bài và xây bộ bài trên mọi engine với dữ liệu thẻ tách biệt, bộ giải hiệu ứng thống nhất và chuỗi kích hoạt rõ ràng.",
    "code-import": "Đọc cấu trúc mã nguồn từ kho lưu trữ có sẵn vào thư mục làm việc dưới dạng bản chụp chuẩn hóa để phân tích an toàn.",
    "code-review": "Rà soát thay đổi mã nguồn theo hai trục chuẩn kỹ thuật và lỗ hổng logic, chỉ ra rủi ro thực tế trước khi gộp nhánh.",
    "context-doctor": "Trực quan hóa và chẩn đoán mức tiêu thụ cửa sổ ngữ cảnh, giúp phát hiện các tệp hoặc chỉ dẫn gây phình bộ nhớ đệm.",
    "copywriting": "Viết và biên tập lại nội dung tiếp thị cho trang đích, trang chủ và chiến dịch quảng cáo với giọng văn thuyết phục, rõ lợi ích.",
    "create-game-assets": "Lập kế hoạch, tạo lập và kiểm chuẩn tài nguyên đồ họa trò chơi đồng bộ: hướng dẫn phong cách, sprite, pixel art, tile và biểu tượng.",
    "defold-core": "Xây dựng và gỡ lỗi trò chơi Defold 1.14 bằng Lua: collection, game object, luồng nhập liệu, truyền thông điệp và factory sinh đối tượng.",
    "design-mobile-apps": "Thiết kế màn hình ứng dụng di động, tinh chỉnh bố cục và chuyển đổi sang mã React Native hoặc HTML đáp ứng.",
    "dialogue-systems": "Xây dựng hệ thống hội thoại phân nhánh bằng Ink, Yarn Spinner hoặc đồ thị JSON gọn nhẹ với lựa chọn, điều kiện và biến trạng thái.",
    "distilly": "Thiết lập hồ sơ người dùng và chắt lọc ngữ cảnh làm việc cá nhân để trợ lý hiểu đúng phong cách và mục tiêu ngay từ lần đầu.",
    "docx": "Tạo mới, chỉnh sửa, phân tích và định dạng tài liệu Word chuyên nghiệp, hỗ trợ theo dõi thay đổi, bình luận và trích xuất nội dung.",
    "ebitengine-game": "Tạo, gỡ lỗi và đóng gói trò chơi 2D bằng ngôn ngữ Go với Ebitengine v2 cùng vòng lặp thử nghiệm, nhập liệu và phóng đại pixel sắc nét.",
    "fps-shooter": "Thiết kế cơ chế chiến đấu góc nhìn thứ nhất: đạn tức thì và đạn vật lý, thời gian hạ gục, suy giảm sát thương theo cự ly và độ giật.",
    "game-ai": "Thiết kế AI cho kẻ địch và NPC: lựa chọn máy trạng thái, cây hành vi, tiện ích hoặc GOAP kèm nhận thức, điều hướng và tìm đường A*.",
    "game-docs": "Viết và duy trì tài liệu thiết kế trò chơi súc tích trên một trang gồm danh mục tính năng và ghi chú ngắn gọn luôn cập nhật.",
    "game-feel": "Bổ sung cảm giác phản hồi mượt mà cho cơ chế trò chơi: rung màn hình theo chấn động, khựng khung hình khi va chạm, tween và co giãn.",
    "game-jam": "Lập kế hoạch và hoàn thiện sản phẩm game jam đúng hạn: bám sát chủ đề, cắt giảm phạm vi thông minh và giữ bản chạy ổn định.",
    "game-ui-ux": "Quy tắc thiết kế giao diện HUD và menu trò chơi: neo khung, co giãn đa độ phân giải, vùng an toàn, điều hướng tay cầm và khả năng tiếp cận.",
    "godot-2d-movement": "Lập trình di chuyển CharacterBody2D trong Godot 4.7 bằng GDScript cho game đi cảnh, góc nhìn trên xuống 8 hướng và xử lý dốc.",
    "godot-3d-essentials": "Thiết lập cảnh 3D trong Godot 4.7: Camera3D, nguồn sáng, môi trường bầu trời, ánh xạ tông màu, sương mù và vật liệu chuẩn.",
    "godot-animation": "Sử dụng hệ thống hoạt ảnh Godot 4.7: AnimationPlayer, máy trạng thái AnimationTree, AnimatedSprite2D và chuỗi tween.",
    "godot-audio": "Làm việc với âm thanh trong Godot 4.7: phát âm thanh 2D/3D, cấu trúc bus âm thanh, điều chỉnh âm lượng, đa âm và lặp nhạc nền.",
    "godot-csharp": "Lập trình Godot 4.7 bằng C# và .NET: lớp partial, vòng đời chuẩn PascalCase, thuộc tính Export/Signal và kết nối sự kiện an toàn.",
    "godot-export": "Xuất bản dự án Godot 4.7 đa nền tảng: thiết lập export_presets.cfg cho máy tính, trình duyệt Web và Android kèm lệnh xuất tự động.",
    "godot-gdscript": "Viết GDScript 2.0 chuẩn kiểu tĩnh cho Godot 4.7: khai báo @export/@onready, await bất đồng bộ và nâng cấp mã từ bản 3.x.",
    "godot-gdscript-headless-testing": "Chạy kiểm thử tự động GDScript cho Godot 4.7 ở chế độ dòng lệnh không giao diện, trả về mã lỗi rõ ràng khi kiểm thử thất bại.",
    "godot-multiplayer": "Xây dựng chơi mạng nhiều người trong Godot 4.7: kết nối ENet, gọi hàm từ xa @rpc, đồng bộ hóa trình sinh và trạng thái đối tượng.",
    "godot-nodes-scenes": "Tổ chức cây cảnh và nút trong Godot 4.7: tái sử dụng tệp .tscn, khởi tạo động, autoload và kiểm tra đường dẫn tham chiếu hỏng.",
    "godot-physics": "Xử lý vật lý 2D và 3D trong Godot 4.7: phân loại thân vật lý, lớp va chạm, mặt nạ bit và tín hiệu vùng phát hiện va chạm.",
    "godot-resources": "Thiết kế kiến trúc hướng dữ liệu bằng Resource tùy chỉnh trong Godot 4.7: lưu trữ .tres, chia sẻ tham chiếu và tách bạch dữ liệu.",
    "godot-shaders": "Viết shader trong Godot 4.7 cho canvas_item, không gian 3D và hạt hiệu ứng với biến dựng sẵn và chuỗi vật liệu ShaderMaterial.",
    "godot-signals-groups": "Tổ chức tín hiệu có kiểu và nhóm nút trong Godot 4.7: kết nối Callable, phát sự kiện một lần hoặc trì hoãn an toàn.",
    "godot-tilemap": "Xây dựng bản đồ ô gạch trong Godot 4.7 bằng TileMapLayer và TileSet: nguồn atlas, lớp dữ liệu và tự động nối địa hình.",
    "godot-ui-control": "Thiết kế giao diện người dùng trong Godot 4.7 với nút Control: neo biên, Container tự động, Theme, StyleBox và điều hướng tiêu điểm.",
    "grill-me": "Phỏng vấn phản biện chuyên sâu từng bước để làm rõ yêu cầu, phát hiện lỗ hổng logic và chốt phương án thiết kế vững chắc.",
    "grill-with-docs": "Phỏng vấn làm rõ thiết kế đồng thời tạo sẵn tài liệu quyết định kiến trúc (ADR) và bảng thuật ngữ dự án.",
    "improve-codebase-architecture": "Quét toàn bộ mã nguồn để tìm cơ hội tái cấu trúc sâu, xuất báo cáo trực quan và thống nhất phương án cải thiện.",
    "input-systems": "Kiến trúc xử lý nhập liệu đa nền tảng kèm mẫu Godot InputMap: hành động đặt tên, vùng chết cần điều khiển và bộ đệm bấm nút.",
    "itch-publish": "Đóng gói và phát hành trò chơi lên itch.io bằng công cụ dòng lệnh butler theo đúng kênh nền tảng và số phiên bản.",
    "level-design": "Thiết kế màn chơi cân bằng với số liệu điều khiển thực tế: nhịp độ, mở khóa khu vực bằng chìa khóa hoặc kỹ năng và dẫn hướng thị giác.",
    "love2d-core": "Xây dựng và gỡ lỗi trò chơi LÖVE 11.x bằng Lua: vòng lặp chuẩn, cấu hình conf.lua, bước thời gian cố định và đồ họa pixel sắc nét.",
    "mcp-builder": "Hướng dẫn xây dựng máy chủ MCP chất lượng cao giúp mô hình ngôn ngữ lớn kết nối an toàn với API và công cụ bên ngoài.",
    "media-tools": "Tạo hình ảnh minh họa, ảnh đại diện, ảnh bìa, nền và áp phích qua API tạo ảnh AI với khóa truy cập lấy an toàn từ biến môi trường.",
    "memos": "Quản lý ghi chú nhanh trên dịch vụ Memos tự lưu trữ: tạo mới, tìm kiếm và sắp xếp ghi chú theo thẻ phân loại.",
    "modlens": "Bổ sung khả năng phân tích hình ảnh, đọc ảnh chụp màn hình và kiểm tra trực quan dành cho các mô hình chỉ hỗ trợ văn bản.",
    "modsearch": "Hỗ trợ tìm kiếm thông tin web thời gian thực và trích xuất nội dung trang web cho các mô hình không có quyền truy cập mạng sẵn.",
    "pdf": "Bộ công cụ xử lý tệp PDF toàn diện: trích xuất văn bản và bảng biểu, tạo tài liệu PDF mới, ghép nối và tách trang.",
    "performance-optimization": "Đo đạc và xử lý tụt khung hình trò chơi trên Godot, Unity, Unreal hoặc Roblox: phân tách nghẽn CPU/GPU và tối ưu bộ nhớ.",
    "phaser-arcade-physics": "Xử lý chuyển động và va chạm Arcade Physics trong Phaser 4: vận tốc, trọng lực, collider, vùng chồng lấn và nhóm đối tượng.",
    "phaser-core": "Khởi tạo và gỡ lỗi trò chơi Phaser 4 và Phaser 3.90: cấu hình trò chơi, vòng đời Scene, tải tài nguyên và chuyển cảnh.",
    "physics-tuning": "Tinh chỉnh vật lý độc lập công cụ: bước thời gian cố định, nội suy khung hình, chống xuyên vật thể tốc độ cao và giảm chấn.",
    "pixijs-rendering": "Xây dựng kết xuất đồ họa 2D trên trình duyệt với PixiJS v8: khởi tạo bất đồng bộ, quản lý Assets, Container và Sprite.",
    "platformer": "Thiết kế cơ chế trò chơi đi cảnh 2D mượt mà: độ trễ nhảy mép vực, đệm phím nhảy, chiều cao nhảy biến thiên và trọng lực rơi.",
    "pptx": "Tạo mới, chỉnh sửa và phân tích bài thuyết trình PowerPoint (.pptx) từ bố cục slide, biểu đồ đến ghi chú người trình bày.",
    "procedural-gen": "Sinh nội dung ngẫu nhiên có kiểm soát bằng Python kèm ánh xạ Godot và Unity: hạt giống RNG, mê cung ngục tối và Wave Function Collapse.",
    "prototype-fast": "Dựng nhanh bản mẫu chơi thử trong khoảng một giờ để kiểm chứng câu hỏi cốt lõi về độ thú vị của cơ chế trò chơi.",
    "puzzle": "Thiết kế trò chơi giải đố trên lưới và suy luận logic: nối khối match-3, đẩy hộp Sokoban và kiểm tra lưới có nghiệm duy nhất.",
    "pygame-core": "Xây dựng và gỡ lỗi trò chơi 2D bằng Python với pygame-ce: vòng lặp sự kiện-cập nhật-vẽ, bước thời gian delta và quản lý bề mặt.",
    "roblox-characters": "Xử lý nhân vật người chơi trong Roblox: vòng đời CharacterAdded, Humanoid, chuẩn R6/R15 và gắn trang bị tùy chỉnh.",
    "roblox-datastores": "Lưu trữ dữ liệu bền vững trong Roblox bằng DataStoreService: tải khi vào phòng, lưu khi thoát, khóa phiên và chống mất dữ liệu.",
    "roblox-luau": "Lập trình Roblox Luau theo cấu trúc mô-đun sạch: phân tách Script, LocalScript, ModuleScript và sử dụng thư viện task.",
    "roblox-networking": "Xây dựng giao tiếp mạng máy khách-máy chủ trong Roblox: hợp đồng RemoteEvent/RemoteFunction, thẩm quyền máy chủ và chống gian lận.",
    "roblox-physics": "Xử lý vật lý và truy vấn không gian trong Roblox: khớp nối, nhóm va chạm, dò tia Raycast/Shapecast và quyền sở hữu mạng.",
    "roblox-simulator-economy": "Thiết kế hệ thống kinh tế cho trò chơi mô phỏng và tăng tiến trên Roblox: đường cong giá nâng cấp, sản lượng mỗi giây và tái sinh.",
    "roblox-studio-workflow": "Chỉnh sửa an toàn dự án Roblox hoặc Rojo có sẵn: xác định nguồn chân lý dữ liệu và kiểm chứng thay đổi qua luồng chạy.",
    "roblox-ui": "Thiết kế giao diện Roblox với ScreenGui và PlayerGui: co giãn UDim2, sắp xếp UIListLayout, vùng an toàn màn hình và tay cầm.",
    "roguelike": "Thiết kế cấu trúc vòng lặp roguelike và roguelite: phân tầng màn chơi, cơ chế mất vĩnh viễn, nâng cấp dài hạn và hạt giống ngẫu nhiên.",
    "router": "Định tuyến yêu cầu phát triển trò chơi tới đúng bộ kỹ năng chuyên sâu dựa trên engine (Godot, Unity, Unreal, Bevy, Three.js...) và thể loại.",
    "rpg": "Thiết kế hệ thống tiến triển nhân vật và tính toán chiến đấu cho game nhập vai: chồng chỉ số, đường cong kinh nghiệm và công thức sát thương.",
    "save-systems": "Thiết kế hệ thống lưu và tải trạng thái trò chơi: tuần tự hóa dữ liệu, nhiều ô lưu, tự động lưu và ghi tệp nguyên tử chống hỏng file.",
    "shader-programming": "Kỹ thuật viết shader bằng GLSL kèm bản tương đương HLSL: hiệu ứng tan biến, viền sáng, phản chiếu góc nhìn và hậu kỳ.",
    "save-tokens": "Chế độ phản hồi siêu súc tích giúp giảm tối đa lượng token tiêu thụ bằng cách lược bỏ từ đệm và đi thẳng vào kết quả.",
    "steam-publish": "Đóng gói và phát hành trò chơi lên Steam bằng Steamworks và SteamPipe: cấu hình depot, tệp .vdf và tự động đẩy bản dựng với steamcmd.",
    "survival-crafting": "Thiết kế vòng lặp sinh tồn và chế tạo: thu thập tài nguyên, công thức cây công nghệ, giới hạn trọng lượng, độ bền và chỉ số sinh tồn.",
    "tdd": "Áp dụng phát triển hướng kiểm thử (Test-Driven Development): viết bài kiểm thử thất bại trước, triển khai tối giản rồi tái cấu trúc sạch.",
    "threejs-gltf-loading": "Tải mô hình 3D glTF/GLB vào Three.js r187 và điều khiển hoạt ảnh kèm giải mã nén DRACO, Meshopt và KTX2.",
    "threejs-materials-lighting": "Chiếu sáng và tạo chất liệu chân thực trong cảnh Three.js r187: vật liệu chuẩn/vật lý, nguồn sáng, đổ bóng và môi trường HDR.",
    "threejs-scene-setup": "Khởi tạo và gỡ lỗi cảnh 3D hoặc trò chơi trên trình duyệt với Three.js r187: cấu trúc Scene, PerspectiveCamera và WebGLRenderer.",
    "tower-defense": "Thiết kế trò chơi thủ thành trên mọi engine: tìm đường theo làn hoặc mê cung, nhịp độ đợt quái, ưu tiên mục tiêu và kháng giáp.",
    "unity-animation": "Xây dựng hoạt ảnh nhân vật trong Unity 6.3 LTS bằng Animator: máy trạng thái chuyển tiếp, Blend Tree, Avatar Mask và lớp hoạt ảnh.",
    "unity-build-pipeline": "Đóng gói và phát hành bản dựng Unity 6.3 LTS: Build Profiles, IL2CPP với Mono, cấu hình link.xml chống cắt nhầm mã và script tự động.",
    "unity-build-size": "Phân tích và thu gọn dung lượng bản dựng Unity 6.3 LTS: đọc Build Report, nén kết cấu ảnh và cắt giảm tài nguyên dư thừa.",
    "unity-csharp-scripting": "Viết và sửa lỗi kịch bản C# trong Unity 6.3 LTS: vòng đời MonoBehaviour, tuần tự hóa dữ liệu và giữ kỷ luật tệp .meta/GUID.",
    "unity-input-system": "Kết nối điều khiển người chơi trong Unity 6.3 LTS bằng gói Input System mới: tệp .inputactions, bản đồ hành động và PlayerInput.",
    "unity-navmesh": "Thiết lập tìm đường tự động trong Unity 6.3 LTS bằng AI Navigation: nướng bề mặt NavMeshSurface, NavMeshAgent và cầu nối nhảy.",
    "unity-physics": "Xử lý vật lý 3D và 2D trong Unity 6.3 LTS: Rigidbody, lực tác động, linearVelocity, ma trận va chạm lớp và truy vấn tia.",
    "unity-scriptableobjects": "Tổ chức dữ liệu và giảm phụ thuộc chéo trong Unity 6.3 LTS bằng ScriptableObject: tài sản cấu hình và biến dùng chung lúc chạy.",
    "unity-tilemap-2d": "Xây dựng bản đồ gạch 2D trong Unity 6.3 LTS: Tile Palette, Tilemap Collider 2D gộp khối, Rule Tile và chỉnh ô lúc chạy.",
    "unreal-behavior-trees": "Thiết kế AI NPC trong Unreal Engine 5 (UE 5.8) bằng Behavior Tree, Blackboard, EQS và StateTree kèm bộ trang trí quan sát.",
    "unreal-blueprints": "Lập trình trực quan Blueprint trong Unreal Engine 5 (UE 5.8): phân biệt Blueprint Class với Level Blueprint, Event Graph và hàm.",
    "unreal-cpp-gameplay": "Lập trình gameplay C++ trong Unreal Engine 5 (UE 5.8): phản chiếu UCLASS/UPROPERTY, Gameplay Framework và quản lý bộ nhớ an toàn GC.",
    "unreal-enhanced-input": "Thiết lập hệ thống nhập liệu Enhanced Input trong Unreal Engine 5 (UE 5.8): Input Actions, Mapping Contexts và trình kích hoạt.",
    "unreal-niagara": "Tạo hiệu ứng hạt Niagara VFX trong Unreal Engine 5 (UE 5.8): hệ thống phát hạt, tham số người dùng, kích hoạt từ mã và khung giới hạn.",
    "unreal-packaging": "Đóng gói và xuất bản dự án Unreal Engine 5 (UE 5.8): bản dựng Shipping, cook tài nguyên, pak/IoStore và lệnh RunUAT BuildCookRun.",
    "vision-review": "Đọc hiểu hình ảnh, nhận diện chữ OCR và kiểm tra trực quan giao diện từ ảnh chụp để phát hiện lỗi tràn chữ, lệch bố cục hoặc che khuất.",
    "visual-novel": "Xây dựng trò chơi tiểu thuyết trực quan và cốt truyện phân nhánh bằng Ren'Py hoặc engine khác: tuyến truyện, lưu mọi lúc và tua lại.",
    "web-artifact-designer": "Biến yêu cầu thiết kế trực quan thành trang HTML hoặc đồ họa SVG độc lập mở ngay trên trình duyệt như áp phích, biểu đồ và bản mẫu giao diện.",
    "web-artifacts-builder": "Bộ công cụ xây dựng sản phẩm giao diện web tương tác nhiều thành phần bằng React, Tailwind và thư viện chuẩn hiện đại.",
    "web-design-guidelines": "Rà soát mã nguồn giao diện theo bộ tiêu chuẩn thiết kế web, kiểm tra khả năng tiếp cận và tính nhất quán trải nghiệm.",
    "webapp-testing": "Bộ công cụ kiểm thử ứng dụng web cục bộ bằng Playwright: xác minh giao diện, luồng tương tác, nhật ký console và ảnh chụp.",
    "xlsx": "Tạo mới, chỉnh sửa và phân tích bảng tính Excel (.xlsx) hỗ trợ công thức tính toán, định dạng chuyên nghiệp và biểu đồ dữ liệu.",
    "a11y-debugging": "Kiểm tra và gỡ lỗi khả năng tiếp cận (Accessibility) qua Chrome DevTools MCP: thẻ ngữ nghĩa, ARIA, điều hướng bàn phím và độ tương phản.",
    "addy-engineering-and-web-quality": "Áp dụng quy trình kỹ thuật web chuẩn sản xuất: khả năng tiếp cận, SEO, tối ưu hiệu năng tải và các chỉ số Core Web Vitals.",
    "agentic-best-practices-and-catalogs": "Tra cứu thực hành tốt nhất cho tác nhân lập trình, cấu trúc System Prompt và danh mục mẫu plugin/MCP an toàn.",
    "brainstorming": "Khám phá ý tưởng, làm rõ mục tiêu người dùng và đánh giá các phương án thiết kế trước khi bắt tay vào viết mã hay sáng tạo tính năng.",
    "caveman-ultra-terse": "Chế độ diễn đạt cực kỳ cô đọng giúp tối ưu dung lượng văn bản đầu ra khi không cần giải thích dài dòng.",
    "chrome-devtools": "Tự động hóa trình duyệt, gỡ lỗi giao diện, phân tích hiệu năng và kiểm tra mạng trong Chrome thông qua Chrome DevTools MCP.",
    "clean-up-dropbox-content": "Rà soát và dọn dẹp tệp trùng lặp, tệp tạm hoặc không còn dùng trên Dropbox sau khi xác nhận an toàn.",
    "codebase-graph-and-pack": "Lập bản đồ phụ thuộc mã nguồn, đóng gói ngữ cảnh kho lưu trữ gọn gàng và cấu hình máy chủ MCP an toàn.",
    "collect-files-with-request": "Tạo, kiểm tra và quản lý liên kết yêu cầu tải tệp lên Dropbox từ cộng tác viên.",
    "context7-mcp": "Tra cứu tài liệu chính thức và ví dụ mã mới nhất của thư viện, framework, SDK hoặc API thông qua Context7 MCP.",
    "cookie-debugging": "Kiểm tra và xử lý sự cố cookie, phiên đăng nhập, lỗi xác thực 401/403 và cờ bảo mật SameSite qua Chrome DevTools MCP.",
    "debug-optimize-lcp": "Đo lường, chẩn đoán nguyên nhân chậm và tối ưu chỉ số hiển thị nội dung lớn nhất (LCP) trên trang web bằng Chrome DevTools MCP.",
    "diagnosing-superpowers": "Phân tích nhật ký phiên làm việc của Agent để tìm nguyên nhân lặp thao tác, bỏ sót kế hoạch hoặc tiêu tốn nhiều tài nguyên.",
    "dispatching-parallel-agents": "Điều phối thực thi song song từ hai tác vụ độc lập trở lên khi không có trạng thái dùng chung hay phụ thuộc tuần tự.",
    "executing-plans": "Thực thi từng bước bản kế hoạch triển khai đã được duyệt với điểm kiểm tra rõ ràng trước khi chuyển bước.",
    "find-dropbox-content": "Tìm kiếm nhanh tệp và thư mục trên Dropbox theo tên, loại tệp hoặc ngữ cảnh yêu cầu.",
    "finishing-a-development-branch": "Hoàn tất nhánh phát triển sau khi mọi bài kiểm thử đã đạt: tổng hợp lựa chọn gộp nhánh, tạo PR hoặc dọn dẹp gọn gàng.",
    "gcalendar": "Đọc, tạo, cập nhật và kiểm tra lịch trống trên Google Calendar trực tiếp qua công cụ dòng lệnh tích hợp.",
    "gdocs": "Đọc, tóm tắt, tạo mới, chỉnh sửa, định dạng và xuất tệp từ Google Docs qua định danh tài liệu.",
    "gdrive": "Duyệt thư mục, tìm kiếm, tải lên/xuống, đổi tên, xuất định dạng và kiểm tra phân quyền tệp trên Google Drive.",
    "gemini-api-cli": "Gọi Gemini API từ dòng lệnh để tạo ảnh, chuyển văn bản thành giọng nói, tạo nhạc, video và phân tích tệp đa phương tiện.",
    "gemini-api-dev": "Viết mã ứng dụng gọi Gemini API bằng SDK Python hoặc TypeScript: sinh văn bản, trò chuyện, gọi hàm và dữ liệu có cấu trúc.",
    "gemini-live-api-dev": "Xây dựng ứng dụng truyền phát hai chiều thời gian thực (âm thanh, video, văn bản) qua WebSocket với Gemini Live API.",
    "gemini-omni-flash-api": "Sinh và chỉnh sửa video theo ngữ cảnh văn bản, khung hình đầu-cuối và tham chiếu bằng mô hình Gemini Omni Flash.",
    "genie-4-live-world": "Xây dựng ứng dụng mô phỏng thế giới tương tác thời gian thực với Genie 4 qua Live Interactions API (WebRTC/WebSocket).",
    "gmail": "Đọc, tìm kiếm, gửi thư, quản lý bản nháp, gắn nhãn và tải tệp đính kèm trên Gmail qua công cụ dòng lệnh.",
    "google-antigravity-sdk": "Thiết kế, triển khai và gỡ lỗi tác nhân AI tự chủ và hệ đa tác nhân bằng Google Antigravity SDK.",
    "gsheets": "Đọc, ghi dữ liệu, định dạng bảng, sắp xếp, nhập CSV và quản lý trang tính trên Google Sheets.",
    "gslides": "Đọc, tạo mới, biên tập slide và xuất bài thuyết trình trên Google Slides.",
    "gstack-and-ecc-review": "Áp dụng bộ danh sách kiểm tra rà soát mã nguồn, kiểm thử chất lượng, bảo mật và kiến trúc hệ thống.",
    "inspect-dropbox-file": "Kiểm tra siêu dữ liệu, liên kết chia sẻ và đọc nhanh nội dung tệp hoặc thư mục trên Dropbox.",
    "inspect-in-devtools": "Kết nối trực tiếp giao diện Chrome DevTools để rà soát phần tử giao diện, yêu cầu mạng và phản hồi ghi chú tại chỗ.",
    "karpathy-ponytail-minimalism": "Áp dụng phong cách viết mã tối giản, sửa đúng điểm cần thiết và tránh phình to kiến trúc không cần thiết.",
    "memory-leak-debugging": "Chẩn đoán, so sánh ảnh chụp bộ nhớ heap và xử lý rò rỉ bộ nhớ trong ứng dụng JavaScript và Node.js.",
    "organize-dropbox-folder": "Sắp xếp lại cây thư mục Dropbox bằng cách tạo thư mục mới, sao chép hoặc di chuyển tệp gọn gàng.",
    "planning-and-memory-files": "Lưu trữ kế hoạch nhiều bước, phát hiện kỹ thuật và đồ thị đầu việc bền vững bằng tệp Markdown trong dự án.",
    "receiving-code-review": "Tiếp nhận phản hồi rà soát mã một cách kỹ lưỡng, xác minh tính đúng đắn kỹ thuật trước khi áp dụng thay đổi.",
    "requesting-code-review": "Chuẩn bị bối cảnh, kiểm tra tiêu chí hoàn thành và gửi yêu cầu rà soát mã trước khi gộp tính năng lớn.",
    "share-dropbox-content": "Tạo và kiểm tra liên kết chia sẻ tệp hoặc thư mục trên Dropbox kèm quyền truy cập phù hợp.",
    "specialist-agents-library": "Tra cứu bộ prompt chuyên gia theo lĩnh vực bảo mật, backend, hạ tầng và tối ưu hệ thống khi cần.",
    "subagent-driven-development": "Triển khai kế hoạch gồm nhiều đầu việc độc lập bằng cách giao cho các tác nhân con thực hiện tuần tự hoặc song song.",
    "systematic-debugging": "Điều tra lỗi phần mềm có hệ thống qua 4 pha tìm nguyên nhân gốc trước khi đề xuất bản vá.",
    "taste-ui-design": "Thiết kế giao diện web tránh lối mòn mẫu đại trà bằng bộ nguyên tắc thẩm mỹ rõ ràng và bảng màu tinh chọn.",
    "test-driven-development": "Quy trình viết kiểm thử trước khi cài đặt tính năng hoặc sửa lỗi nhằm bảo đảm độ tin cậy lâu dài.",
    "troubleshooting": "Khắc phục sự cố kết nối Chrome DevTools MCP, khởi tạo trang hoặc lỗi mục tiêu trình duyệt.",
    "using-git-worktrees": "Tạo vùng làm việc Git worktree tách biệt để phát triển tính năng hoặc kiểm thử an toàn mà không ảnh hưởng nhánh chính.",
    "using-superpowers": "Quy trình khởi động chuẩn giúp phát hiện và kích hoạt đúng gói kỹ năng phù hợp trước khi bắt đầu phản hồi.",
    "verification-before-completion": "Yêu cầu chạy lệnh kiểm chứng thực tế và đọc kết quả đầu ra trước khi kết luận công việc đã hoàn thành.",
    "writing-plans": "Lập kế hoạch triển khai từng bước rõ ràng, có tiêu chí xác minh khi nhận đặc tả hoặc yêu cầu nhiều công đoạn.",
    "writing-skills": "Hướng dẫn biên soạn gói kỹ năng SKILL.md ngắn gọn, rõ điều kiện kích hoạt và dễ kiểm chứng trước khi phát hành.",
    "agy-customizations": "Tài liệu tham chiếu hệ thống tùy biến của Antigravity: thứ tự ưu tiên, cơ chế phát hiện và cách tạo kỹ năng, quy tắc, hook, MCP.",
    "antigravity-guide": "Cẩm nang tổng hợp về Google Antigravity, công cụ dòng lệnh agy, IDE, Python SDK, phím tắt và hệ thống tùy biến.",
    "automation": "Thiết kế, kiểm tra và xử lý sự cố cho các tác vụ tự động chạy định kỳ theo lịch trình.",
    "conversations": "Quản lý hội thoại Antigravity qua HTTP+JSON: tạo mới, liệt kê, đổi tên, ghim, lưu trữ và theo dõi trạng thái.",
    "find-skills": "Tìm kiếm và gợi ý gói kỹ năng phù hợp khi người dùng hỏi cách mở rộng khả năng cho trợ lý AI.",
    "generative-ui": "Tạo các thành phần giao diện HTML tương tác trực quan, biểu đồ dữ liệu và minh họa ngay trong luồng trả lời.",
    "mcp-app-development": "Xây dựng, đóng gói và gỡ lỗi ứng dụng MCP có giao diện tương tác nhúng trong khung hội thoại hoặc thanh bên.",
    "migrate-agent-settings": "Chuyển đổi cấu hình MCP, kỹ năng, lệnh tắt và tệp chỉ dẫn từ Claude Code, Cursor, Codex sang gói mở rộng thống nhất.",
    "migrate-workflows": "Quét và chuyển đổi các tệp quy trình cũ sang chuẩn SKILL.md hiện đại đồng thời lưu trữ an toàn bản cũ.",
    "plugin": "Quản lý và đóng gói nhiều kỹ năng, tác nhân, quy tắc và máy chủ MCP thành một bộ tiện ích thống nhất.",
    "run-workflow": "Viết kịch bản Python điều phối nhiều tác nhân chạy song song hoặc nối tiếp theo đường ống bằng công cụ run_workflow.",
    "swarm": "Điều phối nhóm tác nhân làm việc đồng thời trên cùng một bài toán phức tạp với bảng trao đổi chung.",
    "swarm-monitor": "Tác nhân giám sát tiến độ định kỳ của cả nhóm swarm để phát hiện bế tắc và gọi thành viên xử lý kịp thời.",
    "swarm-narrator": "Tác nhân theo dõi bảng trao đổi của nhóm swarm và tổng hợp diễn biến chính xác theo thời gian thực.",
    "swarm-pane": "Hướng dẫn điều phối viên ghi bảng tổng quan nhóm làm việc, chia nhóm công việc và dòng thời gian ảnh chụp.",
    "ui-plugin-navigation": "Phát hiện bảng giao diện tiện ích liên quan đến tác vụ hiện tại và tạo nút mở nhanh ngay trong khung chat.",
    "auto-video-edit": "Tự động cắt ghép video hướng dẫn YouTube, bản ghi màn hình hai camera, vlog hoặc video ngắn bằng FFmpeg và quy trình biên tập thông minh.",
    "computer-use": "Điều khiển an toàn các ứng dụng máy tính Windows thông qua máy chủ MCP tự động hóa giao diện, chụp màn hình, nhận diện chữ OCR và thao tác chuột phím.",
    "custom-style-video": "Sản xuất video hoạt hình hoàn chỉnh từ 45 giây đến 10 phút kèm ảnh bìa, phụ đề SRT và kịch bản lồng tiếng theo phong cách thị giác tùy chọn.",
    "dark-minimal-explainer": "Tạo video giải thích phong cách tối giản đơn sắc đen-trắng cho video ngắn dọc 9:16 hoặc video chuyên sâu ngang 16:9 kèm ảnh bìa và phụ đề.",
    "deep-style-video": "Quy trình dựng video thân thiện với người mới: học nhịp cắt và phong cách biên tập từ video mẫu rồi áp dụng lên cảnh quay thực tế.",
    "filmcraft-director": "Đạo diễn, lắp ghép dòng thời gian, hoàn thiện hiệu ứng, kiểm tra lỗi và xuất video chuyên nghiệp trong FilmCraft Studio qua bảng phân cảnh và MCP.",
    "google-ai-music-producer": "Sản xuất bài hát và nhạc nền AI trọn gói trên nền tảng web Google như Gemini Web, AI Studio và MusicFX từ ý tưởng đến phối khí.",
    "google-flow-filmmaker": "Điều phối quy trình sản xuất phim AI 6 bước trên Google Flow từ kịch bản, bảng nhân vật, cảnh quay đồng bộ tới dựng bản hoàn chỉnh.",
    "history-map-video": "Tạo video hoạt hình bản đồ lịch sử, địa lý, đại dương và khoa học định dạng dọc hoặc ngang hoàn chỉnh kèm phụ đề và lời bình.",
    "phim-ai-director": "Đóng vai Tổng đạo diễn Phim AI điều phối sản xuất phim hoạt hình hoặc bộ prompt tiền kỳ qua quy trình tạo nhân vật, cảnh quay và dựng dòng thời gian.",
    "reverse-engineer-anything": "Kỹ thuật đảo ngược phần mềm native, ứng dụng Electron/JavaScript, phần mềm đóng gói, firmware và xây dựng môi trường phân tích cho tác nhân AI.",
    "skill-evolve-qa": "Kiểm định chất lượng, đóng băng tạo phẩm, ghi nhật ký chuỗi băm và đánh giá kích hoạt theo quy trình tiến hóa kỹ năng 5 pha.",
    "srt-translate": "Dịch tệp phụ đề .srt chuẩn xác với chi phí ngữ cảnh và token tối thiểu, giữ nguyên mốc thời gian, định dạng hội thoại và thuật ngữ nhất quán.",
    "supabase": "Hướng dẫn toàn diện khi làm việc với Supabase: cơ sở dữ liệu Postgres, xác thực người dùng, Edge Functions, Realtime, lưu trữ tệp và tìm kiếm vector.",
    "supabase-postgres-best-practices": "Bộ nguyên tắc tối ưu hiệu năng PostgreSQL do đội ngũ Supabase biên soạn: đánh chỉ mục, thiết kế bảng, bảo mật RLS và tối ưu câu truy vấn.",
    "verified-migration": "Điều phối chuyển đổi mã nguồn và dịch vụ độ tin cậy cao với ba vòng xác minh hành vi, đối chiếu điểm kiểm tra và kiểm toán bài kiểm thử.",
    "viral-song-remix-studio": "Nghiên cứu bài hát thịnh hành, phân tích nhạc lý, cấu trúc điệp khúc, phối khí và tạo bảng hợp âm hòa âm cho bản phối lại.",
    "capcut-srt-export": "Trích xuất và chuyển đổi phụ đề từ tệp dự án CapCut / Jianying (draft_content.json, draft_info.json) sang .srt, .txt, văn bản thuần hoặc .vtt với giải mã JSON hai lớp, tách track song ngữ, lọc từ đệm an toàn và chẩn đoán tệp mã hóa.",
}


def translate_not_for_vi(clause: str) -> str:
    text = clause.strip()
    if not text:
        return ""
    replacements = [
        (r"^Do not use for\s+", "Không dùng cho "),
        (r"^Don't use for\s+", "Không dùng cho "),
        (r"^Not for\s+", "Không dùng cho "),
        (r"\binstead of\b", "thay vì"),
        (r"\buse\b", "hãy dùng"),
        (r"\bpair with\b", "kết hợp với"),
        (r"\bor\b", "hoặc"),
        (r"\band\b", "và"),
        (r"\bincluding\b", "bao gồm"),
        (r"\bwhen\b", "khi"),
        (r"\bfor\b", "cho"),
        (r"\bwith\b", "với"),
        (r"\bwithout\b", "không có"),
        (r"\bonly\b", "chỉ"),
    ]
    out = text
    for pattern, repl in replacements:
        out = re.sub(pattern, repl, out, flags=re.IGNORECASE)
    return out[0].upper() + out[1:] if out else out


STACKS_I18N: dict[str, dict[str, object]] = {
    "ai-film-production": {
        "vi": {
            "title": "Sản xuất phim AI trọn gói",
            "when": "Tạo phim ngắn AI, phim hoạt hình, MV ca nhạc hoặc TVC quảng cáo bằng Google Flow, Veo hoặc quy trình kết hợp ComfyUI và đám mây.",
            "order": [
                "Thiết kế & Lập kế hoạch: Chốt kịch bản, phong cách thị giác và mức ngân sách với grill-me cùng prompt-architect.",
                "Thực thi cốt lõi: Tạo bảng nhân vật đồng nhất và các cảnh quay Veo/ComfyUI qua phim-ai-director hoặc google-flow-filmmaker.",
                "Kiểm thử & Xác nhận: Dựng dòng thời gian trong filmcraft-director, kiểm tra tính liền mạch và dịch phụ đề bằng srt-translate.",
            ],
        },
        "en": {
            "title": "AI Film Production",
            "when": "Creating AI films, anime/manhua dramas, MVs, or commercial TVCs using Google Flow, Veo, or Hybrid ComfyUI/Cloud video pipelines.",
            "order": [
                "Design/Plan: Clarify story, visual style, and budget gates with grill-me + prompt-architect.",
                "Core Execution: Generate character sheets and multi-shot Veo/ComfyUI scenes via phim-ai-director or google-flow-filmmaker.",
                "QA/Verify: Assemble timeline in filmcraft-director, verify continuity, and translate/check subtitles with srt-translate.",
            ],
        },
    },
    "video-analysis-and-edit": {
        "vi": {
            "title": "Phân tích & Dựng lại Video",
            "when": "Giải mã nhịp cắt và kỹ xảo từ video YouTube hoặc tệp video có sẵn, sau đó dựng lại và chuyển đổi phong cách hình ảnh.",
            "order": [
                "Thiết kế & Lập kế hoạch: Bóc tách nhịp dựng, hiệu ứng chuyển cảnh và yêu cầu chỉnh sửa từ video mẫu.",
                "Thực thi cốt lõi: Lắp ghép dòng thời gian và áp phong cách bằng filmcraft-director, auto-video-edit hoặc deep-style-video.",
                "Kiểm thử & Xác nhận: Dịch và rà soát phụ đề với srt-translate, kiểm tra khung hình xuất cuối cùng.",
            ],
        },
        "en": {
            "title": "Video Analysis & Edit",
            "when": "Reverse-engineering an existing YouTube or local video, extracting cutting scripts/VFX breakdowns, or editing and restyling local footage.",
            "order": [
                "Design/Plan: Dissect reference pacing, transitions, and editing requirements from the source footage.",
                "Core Execution: Assemble and stylize timeline using filmcraft-director, auto-video-edit, or deep-style-video.",
                "QA/Verify: Translate/verify subtitles with srt-translate and inspect final render frames.",
            ],
        },
    },
    "ai-music-studio": {
        "vi": {
            "title": "Phòng thu Nhạc AI",
            "when": "Sản xuất bài hát AI, viết lời, nhạc nền BGM hoặc hợp âm phối lại bằng Lyria, MusicFX, Gemini CLI hoặc Suno/Udio.",
            "order": [
                "Thiết kế & Lập kế hoạch: Thu thập thông số âm nhạc 12 chiều, phỏng vấn grill-me và tinh chỉnh lời/thẻ với prompt-architect.",
                "Thực thi cốt lõi: Tạo bản nhạc qua google-ai-music-producer (Lyria/MusicFX) hoặc bảng hợp âm qua viral-song-remix-studio.",
                "Kiểm thử & Xác nhận: Chạy kiểm tra chất lượng âm thanh và ca từ 6 chiều kết hợp tinh chỉnh lặp.",
            ],
        },
        "en": {
            "title": "AI Music Studio",
            "when": "Producing AI songs, lyrics, BGM, or remix chord sheets using Lyria, MusicFX, Gemini CLI, or Suno/Udio workflows.",
            "order": [
                "Design/Plan: Run 12-dimension musical intake, grill-me interview, and prompt-architect lyric/tag engineering.",
                "Core Execution: Generate tracks via google-ai-music-producer (Lyria/MusicFX) or chord sheets via viral-song-remix-studio.",
                "QA/Verify: Run 6-dimension audio and lyric QA with iterative repair.",
            ],
        },
    },
    "gamedev-3d-pipeline": {
        "vi": {
            "title": "Quy trình phát triển Game 2D & 3D",
            "when": "Xây dựng, tinh chỉnh hoặc gỡ lỗi trò chơi 2D/3D, shader, giao diện HUD và kiểm thử tự động trên Godot, Unity, Unreal hoặc Three.js.",
            "order": [
                "Thiết kế & Lập kế hoạch: Định tuyến đúng engine và thể loại qua router, tra cứu API mới qua context7.",
                "Thực thi cốt lõi: Triển khai cơ chế chơi, shader và HUD bằng bộ kỹ năng chuyên biệt kết hợp game-feel.",
                "Kiểm thử & Xác nhận: Chạy kiểm thử không giao diện (như godot-gdscript-headless-testing) và kiểm tra co giãn giao diện.",
            ],
        },
        "en": {
            "title": "GameDev 3D Pipeline",
            "when": "Building, tuning, or debugging 2D/3D games, shaders, UI, and headless tests across Godot, Unity, Unreal, or Three.js.",
            "order": [
                "Design/Plan: Route engine and genre requirements via router and lookup current APIs via context7.",
                "Core Execution: Implement core mechanics, shaders, and HUD using engine-specific skills + game-feel.",
                "QA/Verify: Run headless engine tests (e.g. godot-gdscript-headless-testing) and UI resize checks.",
            ],
        },
    },
    "frontend-ui-craft": {
        "vi": {
            "title": "Thiết kế & Hoàn thiện Giao diện Web",
            "when": "Thiết kế, xây dựng, trau chuốt và kiểm tra chất lượng giao diện web, ứng dụng React/Next.js, khả năng tiếp cận và Core Web Vitals.",
            "order": [
                "Thiết kế & Lập kế hoạch: Định hình hướng thị giác và loại bỏ mẫu rập khuôn qua brainstorming + frontend-design + taste-ui-design.",
                "Thực thi cốt lõi: Xây dựng và tinh chỉnh thành phần giao diện với impeccable cùng vercel-react-best-practices.",
                "Kiểm thử & Xác nhận: Kiểm tra khả năng tiếp cận, chất lượng web và DOM/mạng thực tế qua a11y-debugging và webapp-testing.",
            ],
        },
        "en": {
            "title": "Frontend UI Craft",
            "when": "Designing, building, polishing, or auditing distinctive web interfaces, React/Next.js apps, accessibility, and Core Web Vitals.",
            "order": [
                "Design/Plan: Establish visual direction and anti-slop system via brainstorming + frontend-design + taste-ui-design.",
                "Core Execution: Build and polish components with impeccable and vercel-react-best-practices.",
                "QA/Verify: Audit accessibility, web quality, and runtime DOM/network via a11y-debugging, addy-engineering-and-web-quality, and webapp-testing.",
            ],
        },
    },
    "parallel-code-engineering": {
        "vi": {
            "title": "Lập trình & Tái cấu trúc Song song",
            "when": "Triển khai nhiều đầu việc lập trình, tái cấu trúc mã, phát triển hướng kiểm thử TDD hoặc làm song song trên các nhánh Git worktree tách biệt.",
            "order": [
                "Thiết kế & Lập kế hoạch: Chốt phạm vi yêu cầu và lập kế hoạch triển khai chi tiết với brainstorming + writing-plans.",
                "Thực thi cốt lõi: Tách nhánh an toàn bằng using-git-worktrees, phân phối tác vụ song song và áp dụng mã tối giản cùng TDD.",
                "Kiểm thử & Xác nhận: Xác nhận toàn bộ kiểm thử đạt chuẩn và lịch sử Git sạch bằng verification-before-completion.",
            ],
        },
        "en": {
            "title": "Parallel Code Engineering",
            "when": "Executing multi-task coding, refactors, TDD, or parallel feature branches using isolated Git worktrees and subagent swarms.",
            "order": [
                "Design/Plan: Scope requirements and create an implementation plan with brainstorming + writing-plans.",
                "Core Execution: Isolate branches via using-git-worktrees, fan out tasks with dispatching-parallel-agents, and apply karpathy-ponytail-minimalism + test-driven-development.",
                "QA/Verify: Verify all test suites and git cleanliness with verification-before-completion before merging.",
            ],
        },
    },
    "skill-authoring-and-qa": {
        "vi": {
            "title": "Soạn thảo & Kiểm chuẩn Kỹ năng AI",
            "when": "Tạo mới, tối ưu hóa, kiểm lỗi cú pháp và nâng cấp chất lượng các gói kỹ năng, System Prompt và quy trình cho tác nhân AI.",
            "order": [
                "Thiết kế & Lập kế hoạch: Làm rõ ranh giới kích hoạt và phạm vi loại trừ qua grill-me + prompt-architect.",
                "Thực thi cốt lõi: Viết tệp SKILL.md gọn nhẹ theo nguyên tắc phân tầng tài liệu bằng writing-skills.",
                "Kiểm thử & Xác nhận: Kiểm lỗi định dạng, thử nghiệm kích hoạt và xác nhận đầu ra với verification-before-completion.",
            ],
        },
        "en": {
            "title": "Skill Authoring & QA",
            "when": "Creating, optimizing, linting, or evolving AI skills, prompts, and capability workflows.",
            "order": [
                "Design/Plan: Clarify trigger boundaries and non-goals via grill-me + prompt-architect.",
                "Core Execution: Author concise progressive-disclosure SKILL.md and references via writing-skills.",
                "QA/Verify: Run lint checks, trigger evals, and verification-before-completion.",
            ],
        },
    },
    "verified-rust-migration": {
        "vi": {
            "title": "Chuyển đổi Mã nguồn sang Rust An toàn",
            "when": "Chuyển đổi từng phần các mô-đun C, C++ hoặc Python sang ngôn ngữ Rust an toàn kèm kiểm chứng tương đương hành vi.",
            "order": [
                "Thiết kế & Lập kế hoạch: Lập bản đồ ranh giới mô-đun nguồn, vùng mã không an toàn và chuẩn đối chiếu qua brainstorming + writing-plans.",
                "Thực thi cốt lõi: Chuyển đổi tăng tiến từng phần trên nhánh tách biệt kết hợp các điểm kiểm tra tương đương.",
                "Kiểm thử & Xác nhận: Kiểm tra độ chặt khẳng định kiểm thử, cargo test, rà soát mã và verification-before-completion.",
            ],
        },
        "en": {
            "title": "Verified Rust Migration",
            "when": "Porting or migrating C/C++/Python modules to safe Rust with behavioral parity checkpoints and anti-weakening test audits.",
            "order": [
                "Design/Plan: Map source module boundaries, unsafe surface, and parity baseline via brainstorming + writing-plans.",
                "Core Execution: Port incrementally in isolated worktrees with verified parity checkpoints.",
                "QA/Verify: Audit test assertion strength, cargo test parity, and requesting-code-review + verification-before-completion.",
            ],
        },
    },
}

PLUGINS_I18N: dict[str, dict[str, str]] = {
    "chrome-devtools-plugin": {
        "displayNameVi": "Công cụ Chrome DevTools",
        "displayNameEn": "Chrome DevTools",
        "categoryVi": "Trình duyệt & Gỡ lỗi",
        "categoryEn": "Browser & Debugging",
        "descriptionVi": "Tự động hóa trình duyệt, gỡ lỗi chuyên sâu, kiểm tra khả năng tiếp cận và phân tích hiệu năng trang web qua Chrome DevTools và Puppeteer.",
        "descriptionEn": "Reliable automation, in-depth debugging, accessibility checks, and performance analysis in Chrome using Chrome DevTools and Puppeteer.",
    },
    "claude-safe-pack": {
        "displayNameVi": "Bộ kỹ năng An toàn Tiết kiệm Token",
        "displayNameEn": "Claude Safe Skills Pack (Low-Token Edition)",
        "categoryVi": "Bộ kỹ năng mở rộng",
        "categoryEn": "Extended Skill Packs",
        "descriptionVi": "Tổng hợp các kỹ năng Markdown thuần an toàn cao và tài liệu tham chiếu tinh gọn, tối ưu cho việc đọc từng bước và tiết kiệm token.",
        "descriptionEn": "Consolidated, pure-Markdown safe skills and references optimized for progressive disclosure and minimal token usage.",
    },
    "context7": {
        "displayNameVi": "Context7 (Tra cứu Tài liệu SDK)",
        "displayNameEn": "Context7",
        "categoryVi": "AI & Tài liệu SDK",
        "categoryEn": "AI & SDK Docs",
        "descriptionVi": "Tra cứu tài liệu kỹ thuật và ví dụ mã cập nhật mới nhất của các thư viện, framework ngay trong lúc lập trình.",
        "descriptionEn": "Up-to-date documentation and code examples for libraries and frameworks directly inside your AI coding workflow.",
    },
    "dropbox": {
        "displayNameVi": "Dropbox",
        "displayNameEn": "Dropbox",
        "categoryVi": "Lưu trữ & Tệp",
        "categoryEn": "Storage & Files",
        "descriptionVi": "Tìm kiếm, đọc nội dung, sắp xếp thư mục, thu thập tệp và quản lý liên kết chia sẻ trên Dropbox.",
        "descriptionEn": "Search, inspect, organize folders, collect file requests, and manage shared links on Dropbox.",
    },
    "dsh-skills-general": {
        "displayNameVi": "Bộ kỹ năng Đa năng & Sáng tạo",
        "displayNameEn": "General & Creative Skills Pack",
        "categoryVi": "Bộ kỹ năng mở rộng",
        "categoryEn": "Extended Skill Packs",
        "descriptionVi": "Bộ kỹ năng tổng hợp gồm thiết kế web, xây dựng nhận diện thương hiệu, xử lý tài liệu DOCX/PDF/PPTX/XLSX và kiểm thử tự động.",
        "descriptionEn": "Multi-purpose creative and engineering skills covering web design, brand kits, DOCX/PDF/PPTX/XLSX documents, and automated testing.",
    },
    "dsh-mcp-tools": {
        "displayNameVi": "Bộ công cụ MCP Điều khiển Hệ thống",
        "displayNameEn": "Windows Computer Use MCP Tools",
        "categoryVi": "Công cụ hệ thống & MCP",
        "categoryEn": "System & MCP Tools",
        "descriptionVi": "Cung cấp máy chủ MCP hỗ trợ điều khiển giao diện ứng dụng Windows, nhận diện phần tử UIA và tự động hóa thao tác màn hình.",
        "descriptionEn": "Provides local MCP servers for Windows UI automation, element inspection, and desktop interaction.",
    },
    "gemini-api": {
        "displayNameVi": "Gemini API & Đa phương tiện",
        "displayNameEn": "Gemini API",
        "categoryVi": "AI & Tài liệu SDK",
        "categoryEn": "AI & SDK Docs",
        "descriptionVi": "Bộ kỹ năng lập trình Gemini API, truyền phát Live API, tạo video Omni Flash, mô phỏng thế giới Genie 4 và tra cứu tài liệu chính thức.",
        "descriptionEn": "Skills and documentation MCP for building with Gemini API, Live API, Omni Flash video generation, and Genie 4 world simulation.",
    },
    "gmail": {
        "displayNameVi": "Gmail",
        "displayNameEn": "Gmail",
        "categoryVi": "Không gian làm việc Google",
        "categoryEn": "Google Workspace",
        "descriptionVi": "Đọc, tìm kiếm, soạn thư, quản lý nhãn phân loại và tải tệp đính kèm từ hộp thư Gmail qua công cụ dòng lệnh.",
        "descriptionEn": "Read, search, send, organize labels, and manage drafts and attachments in Gmail from the CLI.",
    },
    "google-antigravity-sdk": {
        "displayNameVi": "Google Antigravity SDK",
        "displayNameEn": "Google Antigravity SDK",
        "categoryVi": "AI & Tài liệu SDK",
        "categoryEn": "AI & SDK Docs",
        "descriptionVi": "Hướng dẫn thiết kế, lập trình và điều phối hệ thống đa tác nhân AI tự chủ bằng Google Antigravity SDK.",
        "descriptionEn": "Design, implement, and debug autonomous AI agents and multi-agent systems with the Google Antigravity SDK.",
    },
    "gcalendar": {
        "displayNameVi": "Google Calendar",
        "displayNameEn": "Google Calendar",
        "categoryVi": "Không gian làm việc Google",
        "categoryEn": "Google Workspace",
        "descriptionVi": "Xem lịch biểu, kiểm tra khung giờ trống, tạo hoặc cập nhật sự kiện và lịch làm việc trên Google Calendar.",
        "descriptionEn": "Read schedules, check free/busy availability, and create or update events on Google Calendar.",
    },
    "gdocs": {
        "displayNameVi": "Google Docs",
        "displayNameEn": "Google Docs",
        "categoryVi": "Không gian làm việc Google",
        "categoryEn": "Google Workspace",
        "descriptionVi": "Đọc, tóm tắt, tạo mới, định dạng và xuất tài liệu Google Docs sang Markdown hoặc PDF.",
        "descriptionEn": "Read, summarize, create, format, and export Google Docs documents to Markdown or PDF.",
    },
    "gdrive": {
        "displayNameVi": "Google Drive",
        "displayNameEn": "Google Drive",
        "categoryVi": "Không gian làm việc Google",
        "categoryEn": "Google Workspace",
        "descriptionVi": "Duyệt tệp, tìm kiếm, tải lên/xuống, sắp xếp thư mục và kiểm tra quyền chia sẻ trên Google Drive.",
        "descriptionEn": "Browse folders, search files, upload/download, organize items, and manage sharing permissions on Google Drive.",
    },
    "gsheets": {
        "displayNameVi": "Google Sheets",
        "displayNameEn": "Google Sheets",
        "categoryVi": "Không gian làm việc Google",
        "categoryEn": "Google Workspace",
        "descriptionVi": "Đọc, ghi ô dữ liệu, định dạng bảng tính, sắp xếp và nhập xuất CSV trên Google Sheets.",
        "descriptionEn": "Read, write, format cells, sort tables, and import or export CSV data in Google Sheets.",
    },
    "gslides": {
        "displayNameVi": "Google Slides",
        "displayNameEn": "Google Slides",
        "categoryVi": "Không gian làm việc Google",
        "categoryEn": "Google Workspace",
        "descriptionVi": "Đọc nội dung, tạo bài thuyết trình mới, cập nhật bố cục slide và xuất tệp từ Google Slides.",
        "descriptionEn": "Read, create, edit slide decks, and export presentations from Google Slides.",
    },
    "impeccable": {
        "displayNameVi": "Impeccable (Thiết kế UI)",
        "displayNameEn": "Impeccable Design Skills",
        "categoryVi": "Thiết kế & Giao diện",
        "categoryEn": "Design & UI",
        "descriptionVi": "Bộ kỹ năng toàn diện giúp thiết kế, phản biện, trau chuốt, kiểm tra khả năng tiếp cận và tạo chuyển động giao diện web.",
        "descriptionEn": "Comprehensive frontend craft skill suite for designing, auditing, polishing, hardening, and animating web interfaces.",
    },
    "superpowers": {
        "displayNameVi": "Superpowers (Quy trình Agent)",
        "displayNameEn": "Superpowers",
        "categoryVi": "Quy trình tác nhân AI",
        "categoryEn": "Agent Workflows",
        "descriptionVi": "Bộ quy trình kỷ luật cho lập trình với AI: lên ý tưởng, lập kế hoạch, TDD, gỡ lỗi có hệ thống, rà soát mã và xác minh trước khi hoàn tất.",
        "descriptionEn": "Disciplined engineering workflows for AI agents: brainstorming, planning, TDD, systematic debugging, code review, and final verification.",
    },
}


def build_plugin_install_hint(plugin_name: str, has_skills: bool, lang: str) -> str:
    if lang == "vi":
        if has_skills:
            return f"Bạn có thể tải từng gói .zip bên trên hoặc bật tiện ích '{plugin_name}' trong cấu hình trình trợ lý."
        return f"Dán mẫu cấu hình MCP của '{plugin_name}' vào tệp mcp_config.json để sử dụng."
    if has_skills:
        return f"Download individual .zip packages above or enable the '{plugin_name}' plugin in your agent configuration."
    return f"Paste the '{plugin_name}' MCP configuration snippet into your mcp_config.json file."


MCP_PROVIDER_LABELS: dict[str, tuple[str, str]] = {
    "context7": ("Từ gói Context7", "From Context7 plugin"),
    "gemini-api-docs": ("Từ gói Gemini API", "From Gemini API plugin"),
    "dropbox": ("Từ gói Dropbox", "From Dropbox plugin"),
    "dsh-wincu": ("Từ gói công cụ hệ thống", "From Windows tools plugin"),
    "filmcraft": ("Tích hợp dựng phim cục bộ", "Local film editing runtime"),
}


def translate_mcp_tool_vi(tool_name: str, en_summary: str) -> str:
    low_name = tool_name.lower()
    mapping = {
        "query-docs": "Tra cứu tài liệu và ví dụ mã nguồn mới nhất theo tên thư viện.",
        "resolve-library-id": "Tìm mã định danh thư viện chuẩn để truy vấn tài liệu chính xác.",
        "gemini_get_doc": "Đọc toàn văn một trang tài liệu Gemini API theo mã chunk.",
        "gemini_search_docs": "Tìm kiếm tài liệu và tham chiếu SDK Google Gemini API mới nhất.",
        "check_job_status": "Kiểm tra tiến độ tác vụ sao chép, di chuyển hoặc xóa bất đồng bộ trên Dropbox.",
        "copy": "Sao chép một hoặc nhiều tệp và thư mục sang vị trí mới trên Dropbox.",
        "create_file": "Tạo tệp văn bản UTF-8 mới trực tiếp trên Dropbox.",
        "create_file_request": "Tạo liên kết yêu cầu người khác tải tệp vào thư mục Dropbox.",
        "create_folder": "Tạo thư mục mới trên Dropbox theo đường dẫn chỉ định.",
        "command_batch": "Chạy tuần tự nhiều lệnh dựng phim trong một giao dịch có thể hoàn tác.",
        "command_list": "Liệt kê toàn bộ lệnh, phím tắt và tham số điều khiển khả dụng.",
        "command_run": "Thực thi một lệnh chỉnh sửa dòng thời gian theo mã và tham số JSON.",
        "doc_inspect": "Đọc cấu trúc dự án dựng phim và thông tin chuỗi cảnh đang mở.",
        "media_import": "Nhập tệp video, âm thanh và hình ảnh vào thư viện dự án.",
        "project_inspect": "Kiểm tra cây thư mục, thời lượng và danh sách clip trong dự án.",
        "render_contact_sheet": "Xuất lưới ảnh xem trước các khung hình trải đều theo thời gian.",
        "render_frame": "Kết xuất một khung hình cụ thể tại vị trí thời gian chỉ định thành ảnh PNG.",
        "render_preview": "Xuất ảnh PNG khung hình xem trước tại vị trí con trỏ phát hiện tại.",
        "sequence_inspect": "Đọc chi tiết các rãnh video/âm thanh, clip và hiệu ứng trên dòng thời gian.",
        "timeline_lint": "Kiểm tra nhanh lỗi khoảng trống đen, lệch âm-hình hoặc tệp ngoại tuyến.",
        "ui_click": "Nhấn chuột vào phần tử giao diện ứng dụng theo mã hoặc tọa độ.",
    }
    if tool_name in mapping:
        return mapping[tool_name]
    if "dropbox" in low_name or en_summary.lower().startswith("tool  name: dropbox"):
        return f"Thao tác {tool_name.replace('_', ' ')} trên tài khoản Dropbox đã kết nối."
    if "windows_computer_use" in low_name:
        action = tool_name.replace("windows_computer_use_", "").replace("_", " ")
        return f"Thực hiện thao tác tự động hóa '{action}' trên giao diện ứng dụng Windows."
    return en_summary


CURATED_SKILL_INSIGHTS: dict[str, dict[str, object]] = {
    "phim-ai-director": {
        "benefitsVi": [
            "Điều phối trọn bộ quy trình làm phim AI từ ý tưởng kịch bản đến bảng nhân vật và từng cảnh quay đồng nhất.",
            "Đi kèm phiên bản chuyên biệt cho Gemini Web và Custom Gems ở tab Bản dùng cho AI Web.",
            "Tích hợp cổng kiểm soát chi phí và tính nhất quán nhân vật trước khi tạo hàng loạt cảnh video.",
        ],
        "benefitsEn": [
            "Orchestrates end-to-end AI filmmaking from script breakdown to consistent character sheets and multi-shot scenes.",
            "Includes a dedicated Gemini Web / Custom Gems edition right inside the Web AI tab.",
            "Enforces continuity checks and budget gates before generating full video batches.",
        ],
        "mechanismVi": "Hoạt động như một Tổng đạo diễn chia dự án thành các pha rõ ràng (Phân tích kịch bản -> Tạo hồ sơ nhân vật cố định -> Xuất prompt cảnh quay/Veo/ComfyUI -> Ghép dòng thời gian). Bản AI Web được biên soạn riêng để chạy mượt trên giao diện trình duyệt Gemini.",
        "mechanismEn": "Operates as a phased AI director (Script breakdown -> Locked character sheets -> Shot-by-shot Veo/ComfyUI prompts -> Timeline assembly), with a dedicated conversational edition tailored for Gemini Web.",
    },
    "srt-translate": {
        "benefitsVi": [
            "Dịch tệp phụ đề .srt sang tiếng Việt tự nhiên mà không làm lệch mốc thời gian (timecode).",
            "Tiết kiệm tối đa lượng token nhờ chia lô thông minh và giữ nguyên chỉ số thứ tự dòng.",
            "Kiểm soát tính nhất quán tên riêng, xưng hô nhân vật và ngắt dòng chuẩn màn hình.",
        ],
        "benefitsEn": [
            "Translates .srt subtitle files accurately while preserving every timecode and index line intact.",
            "Minimizes context and token overhead via structured batching.",
            "Maintains character names, pronouns, and clean line-wrapping across episodes.",
        ],
        "mechanismVi": "Đọc tệp .srt theo từng cụm hội thoại có ngữ cảnh liền kề, khóa chặt bảng thuật ngữ và xưng hô trước khi dịch, đồng thời kiểm tra định dạng thẻ thời gian ở đầu ra.",
        "mechanismEn": "Processes .srt blocks in context-preserving batches, locks a glossary of names and tone first, and validates timecode integrity on output.",
    },
    "filmcraft-director": {
        "benefitsVi": [
            "Đạo diễn và lắp ghép dòng thời gian video tự động trong FilmCraft Studio.",
            "Tự động kiểm lỗi khoảng trống đen, lệch âm-hình và xuất khung hình kiểm tra chất lượng.",
            "Kết hợp mượt với máy chủ MCP filmcraft tự xây dựng trên máy.",
        ],
        "benefitsEn": [
            "Assembles, edits, and polishes video timelines inside FilmCraft Studio automatically.",
            "Lints black gaps, A/V mismatches, and renders preview frames for visual QA.",
            "Pairs directly with the self-built filmcraft stdio MCP server.",
        ],
        "mechanismVi": "Sử dụng bảng phân cảnh có cấu trúc kết hợp bộ lệnh MCP của FilmCraft Studio (project_inspect, timeline_lint, command_batch, render_frame) để dựng và rà soát từng đoạn phim.",
        "mechanismEn": "Combines structured storyboard plans with FilmCraft Studio MCP commands (project_inspect, timeline_lint, command_batch, render_frame) to assemble and verify cuts.",
    },
    "google-ai-music-producer": {
        "benefitsVi": [
            "Sản xuất bài hát và nhạc nền hoàn chỉnh từ kịch bản, bản nháp lời hoặc tâm trạng tham chiếu.",
            "Có sẵn phiên bản riêng dành cho AI Web trong tab Bản dùng cho AI Web.",
            "Tích hợp quy trình tinh chỉnh lời bài hát, nhịp điệu và kiểm tra chất lượng âm thanh.",
        ],
        "benefitsEn": [
            "Produces full AI songs and background music from scripts, lyric drafts, or mood references.",
            "Includes a dedicated conversational Web AI edition in the Web AI tab.",
            "Guides lyric structure, instrumentation tags, and iterative audio QA.",
        ],
        "mechanismVi": "Thu thập yêu cầu âm nhạc đa chiều (thể loại, nhịp BPM, nhạc cụ, cảm xúc, cấu trúc đoạn) rồi chuyển hóa thành bộ chỉ dẫn tạo nhạc và lời chuẩn hóa cho từng nền tảng tạo nhạc AI.",
        "mechanismEn": "Captures multi-dimensional musical specs (genre, BPM, instrumentation, mood, song structure) and outputs calibrated prompts and lyric sheets.",
    },
    "google-flow-filmmaker": {
        "benefitsVi": [
            "Dẫn dắt trọn vẹn 6 giai đoạn sản xuất phim trên Google Flow từ kịch bản đến ghép cảnh.",
            "Giữ đồng bộ tạo hình nhân vật và bối cảnh xuyên suốt nhiều phân cảnh nối tiếp.",
            "Phù hợp cả khi chạy trực tiếp trên web Google Flow lẫn chuẩn bị prompt trước.",
        ],
        "benefitsEn": [
            "Guides 6 gated filmmaking stages on Google Flow from script to multi-shot assembly.",
            "Preserves character and scene consistency across consecutive shots.",
            "Works both interactively on Google Flow and for pre-generating prompt sheets.",
        ],
        "mechanismVi": "Áp dụng quy trình 6 cổng kiểm soát tuần tự: viết kịch bản phân cảnh, khóa tham chiếu nhân vật, tạo khung hình gốc, sinh chuyển động video và ghép nối kiểm tra liên tục.",
        "mechanismEn": "Enforces 6 sequential stage gates: shot breakdown, character reference locking, keyframe generation, video motion synthesis, and continuity review.",
    },
    "computer-use": {
        "benefitsVi": [
            "Điều khiển an toàn ứng dụng Windows và trình duyệt cục bộ bằng máy chủ MCP dsh-wincu.",
            "Ưu tiên đọc cây phần tử UIA chính xác trước khi dùng tọa độ chuột màn hình.",
            "Tích hợp rào chắn xác nhận trước các thao tác nhạy cảm hoặc gửi biểu mẫu.",
        ],
        "benefitsEn": [
            "Safely operates native Windows apps and local browsers via the dsh-wincu MCP server.",
            "Prefers deterministic UIA element inspection before falling back to screen coordinates.",
            "Applies explicit safety checks before destructive or submission actions.",
        ],
        "mechanismVi": "Kết nối qua máy chủ MCP dsh-wincu (có thể tải ở tab MCP tự xây dựng), sử dụng chuỗi thao tác quan sát phần tử -> thực thi hành động -> chụp ảnh xác minh trạng thái sau mỗi bước.",
        "mechanismEn": "Connects through the dsh-wincu MCP server (downloadable in the Custom MCP tab) using an inspect-act-verify loop over Windows UIA and browser lanes.",
    },
    "skill-evolve-qa": {
        "benefitsVi": [
            "Kiểm định chất lượng tệp SKILL.md theo quy trình 5 pha trước khi phát hành.",
            "Đóng băng tạo phẩm, ghi nhật ký kiểm chứng và đánh giá độ chính xác kích hoạt.",
            "Phát hiện sớm lỗi cấu trúc, mô tả mơ hồ hoặc trùng lặp chỉ dẫn.",
        ],
        "benefitsEn": [
            "Audits SKILL.md quality through a 5-phase evolution workflow before release.",
            "Freezes test artifacts, logs verifiable runs, and evaluates trigger accuracy.",
            "Catches malformed frontmatter, vague triggers, or bloated rules early.",
        ],
        "mechanismVi": "Chạy kịch bản kiểm tra trên các mẫu tình huống thực tế (trigger positive/negative), ghi nhận kết quả qua nhật ký chuỗi băm và đề xuất tinh gọn câu chữ cho SKILL.md.",
        "mechanismEn": "Runs positive/negative trigger evals, records outputs in a hash-chained ledger, and refines SKILL.md instructions iteratively.",
    },
    "verified-migration": {
        "benefitsVi": [
            "Đảm bảo quá trình chuyển đổi mã nguồn sang ngôn ngữ hoặc kiến trúc mới giữ đúng hành vi cũ.",
            "Ngăn tình trạng làm yếu bài kiểm thử chỉ để ép bản chuyển đổi chạy qua.",
            "Tách nhỏ công việc theo từng điểm kiểm tra rõ ràng, dễ rà soát lại.",
        ],
        "benefitsEn": [
            "Ensures code and service migrations preserve original behavior with three verification loops.",
            "Prevents test-weakening anti-patterns during porting.",
            "Structures migrations into small, auditable checkpoints.",
        ],
        "mechanismVi": "Đối chiếu hành vi đầu vào/đầu ra trước và sau khi chuyển đổi qua 3 vòng kiểm chứng, khóa tập kiểm thử gốc làm chuẩn và kiểm tra chéo từng mô-đun hoàn thành.",
        "mechanismEn": "Locks baseline behavior tests first and enforces three verification loops with checkpoint diff checks across every migrated module.",
    },
    "swarm": {
        "benefitsVi": [
            "Chia nhỏ tác vụ lớn cho nhiều tác nhân AI xử lý song song trên cùng một bảng trao đổi.",
            "Cô lập nhánh làm việc riêng cho từng thành viên giúp tránh xung đột mã nguồn.",
            "Điều phối viên theo dõi trạng thái tập trung, phù hợp dự án phức tạp nhiều công đoạn.",
        ],
        "benefitsEn": [
            "Splits large objectives across multiple parallel AI workers on a shared board.",
            "Isolates each contributor's working tree to prevent overlapping file conflicts.",
            "Centralizes coordination and progress tracking for multi-stage projects.",
        ],
        "mechanismVi": "Kỹ năng này tích hợp trực tiếp với bộ công cụ swarm nội bộ của Antigravity: điều phối viên khởi tạo bảng nhiệm vụ, cấp nhánh làm việc tách biệt (inherit, share hoặc branch), gửi bản giao việc công khai cho từng thành viên và nhận thông báo tự động khi có kết quả.",
        "mechanismEn": "Integrates directly with Antigravity's native swarm toolset: the coordinator opens a shared board, provisions isolated workspaces (inherit, share, or branch), posts public briefs to workers, and wakes reactively when workers report back.",
    },
    "run-workflow": {
        "benefitsVi": [
            "Điều phối hàng loạt tác nhân hoặc lời gọi công cụ bằng kịch bản Python có cấu trúc.",
            "Hỗ trợ chạy song song (parallel), nối tiếp theo đường ống (pipeline) và tổng hợp kết quả.",
            "Giảm thao tác lặp thủ công khi xử lý cùng một quy trình trên nhiều tệp hoặc mô-đun.",
        ],
        "benefitsEn": [
            "Orchestrates many agent runs and tool calls through a deterministic Python script.",
            "Supports parallel fan-outs, staged pipelines, and cross-checking aggregation.",
            "Eliminates repetitive manual prompting when applying one workflow across many targets.",
        ],
        "mechanismVi": "Khi được kích hoạt, Antigravity nạp hướng dẫn viết kịch bản workflow dùng công cụ run_workflow nội bộ, thực thi các hàm agent, parallel và phase trong môi trường chạy riêng rồi trả kết quả tổng hợp về cuộc trò chuyện.",
        "mechanismEn": "When invoked, Antigravity loads the run_workflow scripting contract, executes agent, parallel, and phase primitives in a managed Python runner, and streams the aggregated result back into the conversation.",
    },
    "automation": {
        "benefitsVi": [
            "Tạo tác vụ chạy định kỳ theo lịch cron hoặc bộ đếm thời gian ngay trong Antigravity.",
            "Hỗ trợ chẩn đoán nguyên nhân khi một lịch tự động bị lỡ hoặc không gửi được kết quả.",
            "Tự động hóa các thói quen lặp lại như tổng hợp thư, báo cáo tuần hoặc kiểm tra định kỳ.",
        ],
        "benefitsEn": [
            "Schedules recurring cron jobs and one-shot timers directly inside Antigravity.",
            "Provides guided diagnostics when a scheduled automation misses or fails delivery.",
            "Automates routine tasks such as morning email summaries or weekly status digests.",
        ],
        "mechanismVi": "Kỹ năng dẫn dắt tác nhân qua quy trình tương tác để xác nhận tần suất cron, cấu hình lời nhắc và kênh đầu ra, sau đó đăng ký lịch chạy nền với trình quản lý tác vụ của Antigravity.",
        "mechanismEn": "Guides the agent through an interactive setup to confirm cron cadence, prompt instructions, and delivery channel, then registers the background schedule with Antigravity's task scheduler.",
    },
    "generative-ui": {
        "benefitsVi": [
            "Biến dữ liệu khô khan thành biểu đồ, sơ đồ kiến trúc và bảng điều khiển tương tác ngay trong chat.",
            "Cho phép người dùng bấm thử tham số trực tiếp thay vì chỉ đọc văn bản tĩnh.",
            "Tạo được cả widget nội tuyến lẫn tệp hiển thị độc lập.",
        ],
        "benefitsEn": [
            "Turns static text into interactive charts, architecture diagrams, and live controls inline.",
            "Lets users adjust parameters directly inside the conversation instead of reading raw prose.",
            "Supports both inline chat widgets and standalone interactive HTML artifacts.",
        ],
        "mechanismVi": "Tận dụng bộ kết xuất giao diện sinh động tích hợp sẵn trong Antigravity để tạo mã HTML/CSS/JS an toàn, tuân thủ bảng màu chủ đề và hiển thị ngay trong luồng hội thoại.",
        "mechanismEn": "Uses Antigravity's built-in widget renderer to emit scoped HTML/CSS/JS widgets that automatically inherit theme tokens and render live inside the chat stream.",
    },
    "plugin": {
        "benefitsVi": [
            "Đóng gói nhiều kỹ năng, quy tắc, hook và cấu hình MCP thành một bộ tiện ích thống nhất.",
            "Dễ bật, tắt hoặc chia sẻ đồng bộ toàn bộ cấu hình cho cả nhóm.",
            "Giữ thư mục tùy biến gọn gàng theo từng gói chức năng.",
        ],
        "benefitsEn": [
            "Bundles skills, rules, hooks, and MCP configs into one cohesive installable unit.",
            "Makes enabling, disabling, or sharing full capability sets effortless across teams.",
            "Keeps customization directories clean and organized by namespace.",
        ],
        "mechanismVi": "Đọc và ghi cấu trúc manifest plugin.json chuẩn của Antigravity, đồng bộ trạng thái kích hoạt với tệp cấu hình trung tâm và không gian tên kỹ năng.",
        "mechanismEn": "Reads and authors Antigravity's standard plugin.json manifest structure, registering namespaced skills, hooks, and MCP servers with the runtime plugin manager.",
    },
    "mcp-app-development": {
        "benefitsVi": [
            "Gắn giao diện tương tác trực tiếp vào kết quả trả về của công cụ MCP.",
            "Hỗ trợ hiển thị ở khung hội thoại, thanh bên hoặc toàn trang.",
            "Cung cấp quy trình đóng gói và gỡ lỗi hiển thị cho ứng dụng MCP.",
        ],
        "benefitsEn": [
            "Attaches rich interactive UI views directly to MCP server tool responses.",
            "Supports inline conversation panes, side panels, and full-page sidebar views.",
            "Provides clear packaging and rendering-debug workflows for MCP Apps.",
        ],
        "mechanismVi": "Khai báo tài nguyên UI và siêu dữ liệu hiển thị trong máy chủ MCP theo chuẩn giao thức của Antigravity để trình khách tự động nạp giao diện tương tác khi công cụ chạy xong.",
        "mechanismEn": "Declares scoped UI resources and display metadata on MCP tool responses so the Antigravity host automatically mounts interactive views alongside tool results.",
    },
    "antigravity-guide": {
        "benefitsVi": [
            "Tra cứu nhanh toàn bộ tính năng, phím tắt, lệnh tắt và kiến trúc tùy biến của Antigravity.",
            "Giải đáp chính xác cách dùng CLI agy, SDK Python và hệ thống sidecar.",
            "Hạn chế đoán mò cấu hình khi làm việc với phiên bản Antigravity mới.",
        ],
        "benefitsEn": [
            "Quickly look up Antigravity features, keybindings, slash commands, and customization layers.",
            "Provides accurate references for the agy CLI, Python SDK, and sidecar architecture.",
            "Prevents guesswork when configuring or troubleshooting newer Antigravity capabilities.",
        ],
        "mechanismVi": "Đóng vai bản đồ điều hướng tri thức nội bộ của Antigravity, đối chiếu câu hỏi với đúng tài liệu tham chiếu tích hợp sẵn trước khi hướng dẫn từng bước.",
        "mechanismEn": "Acts as a structured sitemap over Antigravity's built-in documentation, routing questions to the exact reference section before returning concrete commands.",
    },
    "agy-customizations": {
        "benefitsVi": [
            "Hiểu rõ thứ tự ưu tiên giữa workspace, global, plugin và builtin.",
            "Biết cách viết đúng chỗ cho skills, rules, hooks và máy chủ MCP.",
            "Tránh lỗi ghi đè hoặc che khuất cấu hình ngoài ý muốn.",
        ],
        "benefitsEn": [
            "Clarifies precedence across workspace, global, plugin, and built-in customization roots.",
            "Shows exact file locations for skills, rules, hooks, and MCP servers.",
            "Prevents accidental shadowing or conflicting customization files.",
        ],
        "mechanismVi": "Áp dụng sơ đồ 4 tầng ưu tiên (workspace > global > plugin > builtin) của Antigravity để kiểm tra nơi hệ thống quét tệp và giải thích cách mở rộng an toàn.",
        "mechanismEn": "Maps Antigravity's 4-tier resolution order (workspace > global > plugin > builtin) to explain discovery paths and safe extension patterns.",
    },
    "conversations": {
        "benefitsVi": [
            "Quản lý các cuộc hội thoại cục bộ qua HTTP+JSON (tạo mới, liệt kê, đổi tên, ghim, lưu trữ).",
            "Hỗ trợ kịch bản tự động hóa hoặc tiện ích ngoài giao tiếp với phiên làm việc Antigravity.",
            "Theo dõi trạng thái chạy của nhiều hội thoại cùng lúc.",
        ],
        "benefitsEn": [
            "Manages local Antigravity conversations over HTTP+JSON (create, list, rename, pin, archive).",
            "Enables external scripts and plugins to orchestrate Antigravity sessions programmatically.",
            "Inspects live run status and metadata across multiple conversations.",
        ],
        "mechanismVi": "Gửi yêu cầu HTTP cục bộ tới cổng quản lý hội thoại của Antigravity kèm định danh và trạng thái phiên, giữ nguyên cách tách biệt với gọi tác nhân con.",
        "mechanismEn": "Calls Antigravity's local HTTP+JSON conversation endpoints to inspect metadata, manage tags/pins, or spawn independent sessions outside subagent trees.",
    },
    "agy-capability-catalog": {
        "benefitsVi": [
            "Quét toàn bộ 6 nguồn kỹ năng, plugin, hook và MCP trong một chỉ mục thống nhất.",
            "Đối chiếu yêu cầu song ngữ Việt–Anh để đề xuất đúng tổ hợp kỹ năng theo 3 pha.",
            "Phát hiện xung đột trùng tên và lưu bộ phối hợp (stack preset) dùng lại lâu dài.",
        ],
        "benefitsEn": [
            "Indexes all 6 skill, plugin, hook, and MCP roots into one unified searchable catalog.",
            "Matches bilingual Vietnamese–English prompts to ranked 3-phase execution stacks.",
            "Detects shadowed duplicates and saves reusable stack presets.",
        ],
        "mechanismVi": "Chạy công cụ Python catalog_engine.py để quét dấu vân tay tệp SKILL.md theo thứ tự ưu tiên, lưu chỉ mục JSON cục bộ (không đọc khóa bí mật) và chấm điểm ghép cặp ngữ cảnh trước khi thực thi.",
        "mechanismEn": "Runs catalog_engine.py to fingerprint SKILL.md roots by precedence, store a sanitized local JSON index (never reading secrets), and score prompt matches into a 3-phase execution plan.",
    },
    "prompt-architect": {
        "benefitsVi": [
            "Biến yêu cầu thô thành System Prompt chặt chẽ, rõ vai trò, ràng buộc và định dạng đầu ra.",
            "Giảm hiện tượng AI suy đoán bừa hoặc bỏ sót bước kiểm tra quan trọng.",
            "Dùng hiệu quả cả trên trợ lý lập trình lẫn các trang AI Web như ChatGPT, Claude và Gemini.",
        ],
        "benefitsEn": [
            "Turns rough ideas into production-grade system prompts with clear roles, constraints, and output contracts.",
            "Reduces hallucination and skipped validation steps across complex LLM tasks.",
            "Works equally well in local coding agents and Web AI chats (ChatGPT, Claude, Gemini).",
        ],
        "mechanismVi": "Vận hành theo đường ống 6 giai đoạn (Phỏng vấn làm rõ -> Phân tích -> Tra cứu -> Liệt kê phương án -> Chọn lọc -> Biên soạn & Kiểm chứng) để ép mô hình chuẩn hóa ranh giới trước khi xuất bản prompt.",
        "mechanismEn": "Enforces a 6-stage engineering pipeline (Grill Me -> Analyze -> Web Research -> Enumerate -> Curate -> Author & Validate) so every constraint is verified before the final prompt is written.",
    },
    "impeccable": {
        "benefitsVi": [
            "Nâng chất lượng thẩm mỹ, độ tương phản, kiểu chữ và nhịp bố cục giao diện lên chuẩn sản phẩm.",
            "Loại bỏ các mẫu giao diện rập khuôn dễ nhận ra như tiêu đề nhãn thừa hay chữ gradient lạm dụng.",
            "Đi kèm nhiều lệnh chuyên sâu như kiểm toán, làm gọn, tạo chuyển động và tối ưu responsive.",
        ],
        "benefitsEn": [
            "Elevates visual craft, contrast, typography hierarchy, and spacing rhythm to production quality.",
            "Eliminates generic AI-slop habits such as redundant eyebrow kickers and decorative gradients.",
            "Provides focused critique, audit, polish, animate, and responsive adaptation workflows.",
        ],
        "mechanismVi": "Sử dụng kiến trúc phân tầng từ tệp SKILL.md gốc và các tài liệu chuẩn như craft-floor.md, buộc trợ lý xác định chế độ bề mặt (Thuyết phục, Vận hành, Đọc, Trải nghiệm) rồi tự phản biện trên kết quả dựng thực tế.",
        "mechanismEn": "Combines a concise SKILL.md router with focused reference playbooks (such as craft-floor.md), anchoring every edit to surface mode (Persuade, Operate, Read, Experience) and visual verification.",
    },
    "frontend-design": {
        "benefitsVi": [
            "Định hình hướng thẩm mỹ riêng biệt, có chủ đích về màu sắc và phông chữ cho từng dự án web.",
            "Tránh cảm giác giao diện sao chép đại trà thiếu điểm nhấn.",
            "Áp dụng được ngay cho trang mới lẫn cải tạo giao diện hiện có.",
        ],
        "benefitsEn": [
            "Establishes a distinct, intentional visual direction, palette, and typography system.",
            "Prevents generic template-looking layouts in new or redesigned web interfaces.",
            "Applies cleanly whether building from scratch or refactoring an existing UI.",
        ],
        "mechanismVi": "Hướng dẫn mô hình chốt ý đồ thiết kế (bối cảnh người dùng, tông màu chủ đạo, cặp phông chữ và nhịp khoảng cách) thành một bản định hướng ngắn trước khi viết dòng mã CSS/JSX đầu tiên.",
        "mechanismEn": "Prompts the model to commit to a clear aesthetic point of view—audience context, palette tokens, font pairing, and spatial rhythm—before writing any CSS or component code.",
    },
}


def build_skill_insights(
    slug: str,
    title: str,
    domain: str,
    availability: str,
    summary_vi: str,
    summary_en: str,
) -> dict[str, object]:
    if slug in CURATED_SKILL_INSIGHTS:
        return CURATED_SKILL_INSIGHTS[slug]

    domain_vi_map = {
        "ai-agents": "quy trình tác nhân AI và thiết kế chỉ dẫn",
        "web-design": "thiết kế giao diện và phát triển web",
        "gamedev": "kiến trúc, cơ chế và tối ưu trò chơi",
        "docs-media": "xử lý tài liệu văn phòng và nội dung đa phương tiện",
        "engineering": "kỹ thuật phần mềm, gỡ lỗi và kiểm thử",
    }
    domain_en_map = {
        "ai-agents": "AI agent workflows and prompt engineering",
        "web-design": "web UI craft and frontend engineering",
        "gamedev": "game architecture, mechanics, and tuning",
        "docs-media": "documents and multimedia production",
        "engineering": "software engineering, debugging, and QA",
    }
    d_vi = domain_vi_map.get(domain, "quy trình kỹ thuật chuyên sâu")
    d_en = domain_en_map.get(domain, "specialized technical workflows")

    if availability == "antigravity-builtin":
        benefits_vi = [
            f"Tích hợp sẵn trong hệ sinh thái Antigravity cho mảng {d_vi}, không cần tải hay cài đặt thủ công.",
            summary_vi,
            "Áp dụng quy trình và tiêu chuẩn kiểm tra nhất quán thay vì nhắc lại chỉ dẫn dài ở mỗi phiên làm việc.",
        ]
        benefits_en = [
            f"Built directly into Antigravity for {d_en}, requiring zero manual download or setup.",
            summary_en,
            "Applies consistent steps and quality checks automatically without re-explaining rules every session.",
        ]
        mechanism_vi = (
            f"Kỹ năng '{title}' được Antigravity nạp tự động theo ngữ cảnh hoặc khi bạn gọi /{slug}. "
            "Hệ thống sẽ kết hợp chỉ dẫn chuyên môn với các công cụ/tiện ích tích hợp sẵn để thực thi và xác nhận kết quả."
        )
        mechanism_en = (
            f"Antigravity activates '{title}' automatically from conversation context or when you invoke /{slug}, "
            "pairing its built-in domain rules with integrated runtime tools to execute and verify the task."
        )
    else:
        benefits_vi = [
            f"Đóng gói hoàn chỉnh các nguyên tắc thực hành tốt nhất cho mảng {d_vi}.",
            summary_vi,
            "Giúp trợ lý AI đi đúng quy trình từng bước, giảm sai sót lặp lại và dễ kiểm chứng đầu ra.",
        ]
        benefits_en = [
            f"Packages domain-tested best practices for {d_en} into a reusable module.",
            summary_en,
            "Keeps the AI assistant following structured verification steps and reduces repetitive mistakes.",
        ]
        mechanism_vi = (
            f"Gói '{title}' hoạt động theo cơ chế nạp chỉ dẫn phân tầng từ tệp SKILL.md (kèm tài liệu tham chiếu trong thư mục phụ nếu có). "
            "Khi được kích hoạt bằng lệnh slash hoặc từ mô tả ngữ cảnh, AI sẽ tuân thủ các ràng buộc và danh sách kiểm tra bên trong trước khi trả kết quả."
        )
        mechanism_en = (
            f"'{title}' uses progressive disclosure from SKILL.md (plus bundled references when included). "
            "Once triggered via slash command or context match, the assistant follows its constraints and verification checklist before finalizing output."
        )

    return {
        "benefitsVi": benefits_vi,
        "benefitsEn": benefits_en,
        "mechanismVi": mechanism_vi,
        "mechanismEn": mechanism_en,
    }


CUSTOM_MCPS_I18N: dict[str, dict[str, object]] = {
    "dsh-wincu": {
        "titleVi": "Máy chủ MCP Điều khiển Máy tính Windows",
        "titleEn": "Windows Computer Use MCP Server",
        "version": "0.6.1",
        "runtimeVi": "Node.js ≥ 22 · Windows 10/11 (0 thư viện ngoài)",
        "runtimeEn": "Node.js ≥ 22 · Windows 10/11 (zero npm dependencies)",
        "descriptionVi": (
            "Máy chủ MCP tự xây dựng cho phép tác nhân AI quan sát và thao tác trực tiếp trên cửa sổ ứng dụng Windows "
            "(đọc cây phần tử UIA, chụp màn hình cửa sổ, nhấn chuột, nhập phím và tự động hóa trình duyệt cục bộ) qua 26 công cụ chuyên dụng."
        ),
        "descriptionEn": (
            "Self-built stdio MCP server enabling AI agents to inspect and interact with native Windows applications "
            "(UIA element trees, window screenshots, pointer clicks, keyboard input, and local browser lanes) across 26 dedicated tools."
        ),
        "installStepsVi": [
            "Kiểm tra máy Windows đã cài Node.js phiên bản 22 trở lên (node -v). Gói không dùng thư viện npm ngoài nên không cần chạy npm install.",
            "Tải tệp dsh-wincu.zip bên trên và giải nén vào một thư mục cố định, ví dụ C:\\mcp-servers\\dsh-wincu\\.",
            "Tải tệp dsh-wincu-mcp_config.json (hoặc sao chép mẫu JSON bên dưới) và sửa đường dẫn <PATH_TO_DSH_WINCU> thành C:/mcp-servers/dsh-wincu.",
            "Dán khối cấu hình mcpServers vào tệp cấu hình MCP của trình trợ lý (Antigravity: ~/.gemini/config/mcp_config.json, Claude Code: ~/.claude.json, Cursor: ~/.cursor/mcp.json).",
            "Khởi động lại ứng dụng hoặc tải lại cấu hình MCP để kích hoạt 26 công cụ điều khiển Windows.",
        ],
        "installStepsEn": [
            "Ensure Node.js 22 or newer is installed on Windows (node -v). This package has zero third-party npm dependencies—no npm install needed.",
            "Download dsh-wincu.zip above and extract it to a permanent folder such as C:\\mcp-servers\\dsh-wincu\\.",
            "Download dsh-wincu-mcp_config.json (or copy the JSON snippet below) and replace <PATH_TO_DSH_WINCU> with C:/mcp-servers/dsh-wincu.",
            "Paste the mcpServers block into your AI client's MCP config (Antigravity: ~/.gemini/config/mcp_config.json, Claude Code: ~/.claude.json, Cursor: ~/.cursor/mcp.json).",
            "Restart your AI client or reload MCP servers to activate all 26 Windows automation tools.",
        ],
        "verifyTipVi": "Sau khi kết nối, thử yêu cầu AI gọi công cụ windows_computer_use_health để xác nhận PowerShell UIA và làn trình duyệt hoạt động bình thường.",
        "verifyTipEn": "Once connected, ask your AI agent to run windows_computer_use_health to verify the Windows UIA backend and browser lane status.",
    },
    "filmcraft": {
        "titleVi": "Máy chủ MCP Cầu nối Dựng phim FilmCraft",
        "titleEn": "FilmCraft Studio MCP Bridge",
        "version": "1.0.0",
        "runtimeVi": "Python 3.8+ (chỉ dùng thư viện chuẩn) · FilmCraft Studio",
        "runtimeEn": "Python 3.8+ (stdlib only) · FilmCraft Studio",
        "descriptionVi": (
            "Máy chủ MCP tự xây dựng kết nối trực tiếp tới trình dựng phim FilmCraft Studio qua stdio: "
            "kiểm tra cây dự án, đọc dòng thời gian, nhập đa phương tiện, kiểm lỗi khoảng trống đen, xuất ảnh xem trước và điều khiển giao diện dựng phim."
        ),
        "descriptionEn": (
            "Self-built stdio MCP bridge connecting AI agents directly to FilmCraft Studio: "
            "inspects project trees and timelines, imports media, lints sequence gaps, renders preview frames, and drives live editor commands."
        ),
        "installStepsVi": [
            "Đảm bảo máy đã cài Python 3.8 trở lên (python --version). Mã nguồn fcs.py chỉ dùng thư viện chuẩn của Python, không cần cài gói pip ngoài.",
            "Tải tệp filmcraft.zip và giải nén vào thư mục cố định, ví dụ D:\\mcp-servers\\filmcraft\\ (hoặc đặt ngay trong thư mục dự án FilmCraft Studio).",
            "Tải tệp filmcraft-mcp_config.json và thay <PATH_TO_FILMCRAFT> bằng đường dẫn thực tế tới thư mục vừa giải nén.",
            "Dán khối cấu hình mcpServers vào tệp cấu hình MCP của trợ lý AI (Antigravity: ~/.gemini/config/mcp_config.json, Claude Code: ~/.claude.json, Cursor: ~/.cursor/mcp.json).",
            "Mở ứng dụng FilmCraft Studio ở chế độ cầu nối trước khi gọi các công cụ dựng phim từ khung chat.",
        ],
        "installStepsEn": [
            "Verify Python 3.8+ is installed (python --version). fcs.py uses Python's standard library only—no external pip packages required.",
            "Download filmcraft.zip and extract it to a permanent folder such as D:\\mcp-servers\\filmcraft\\ (or inside your FilmCraft Studio directory).",
            "Download filmcraft-mcp_config.json and replace <PATH_TO_FILMCRAFT> with your extracted directory path.",
            "Paste the mcpServers block into your AI client's MCP config (Antigravity: ~/.gemini/config/mcp_config.json, Claude Code: ~/.claude.json, Cursor: ~/.cursor/mcp.json).",
            "Launch FilmCraft Studio before invoking timeline inspection or editing tools from your AI chat.",
        ],
        "verifyTipVi": "Sau khi mở FilmCraft Studio, thử yêu cầu AI chạy project_inspect hoặc timeline_lint để kiểm tra kết nối cầu nối MCP.",
        "verifyTipEn": "With FilmCraft Studio open, ask your agent to invoke project_inspect or timeline_lint to confirm the MCP bridge is responding.",
    },
}


def build_plugin_install_hint_by_scope(
    plugin_name: str, scope: str, lang: str
) -> str:
    if scope == "antigravity-builtin":
        if lang == "vi":
            return f"Tiện ích chính thức tích hợp trong hệ sinh thái Antigravity ({plugin_name}); bật trong Trình quản lý Plugin của Antigravity."
        return f"Official Antigravity ecosystem plugin ({plugin_name}); enable directly from Antigravity's Plugins Manager."
    if lang == "vi":
        return f"Gói kỹ năng đa nền tảng: bấm từng thẻ kỹ năng bên trên để tải tệp .zip và cài cho Antigravity, Claude Code hoặc Cursor."
    return "Portable multi-platform skill pack: open any skill chip above to download its .zip package for Antigravity, Claude Code, or Cursor."
