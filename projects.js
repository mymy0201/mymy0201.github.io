/* Edit project information, downloads, changelog, instructions and screenshots here. */
/* "Sắp tới" on the homepage. status: "progress" (being translated) or "poll" (open for votes; keep in step with vote.html). */
window.HAKO_UPCOMING = [
  { "title": "Rance series", "detail": "Rance IX · Rance 01", "image": "img/poll/rance-x.webp", "status": "poll" },
  { "title": "Dai series", "detail": "Daibanchou · Daiakuji", "image": "img/poll/daiteikoku.webp", "status": "poll" },
  { "title": "Baldr series", "detail": "Baldr Sky Zero 2 · Baldr Sky Zero · Baldr Sky", "image": "img/poll/baldr-heart.webp", "status": "poll" },
  { "title": "Meister series", "detail": "Amayui Labyrinth Meister · Kamidori Alchemy Meister · Himegari Dungeon Meister", "image": "img/poll/amayui-labyrinth-meister.webp", "status": "poll" },
  { "title": "ef series", "detail": "Tenshi no Nichiyoubi", "image": "img/poll/ef.webp", "status": "poll" },
  { "title": "Dept. Heaven series", "detail": "Yggdra Union · Riviera: The Promised Land · Knights in the Nightmare", "image": "img/poll/gloria-union.webp", "status": "poll" },
  { "title": "Kiếm hiệp", "detail": "Path of Wuxia · Tale of Wuxia · Tale of Wuxia: The Pre-Sequel", "status": "poll" }
];

window.HAKO_PROJECTS = [
  {
    "id": "vestaria",
    "screenshots": [
      {
        "src": "img/vestaria-saga-i-plus/screenshots/01.jpg",
        "caption": "Đối thoại tại cổng thành"
      },
      {
        "src": "img/vestaria-saga-i-plus/screenshots/02.jpg",
        "caption": "Thông tin nhân vật Dune"
      },
      {
        "src": "img/vestaria-saga-i-plus/screenshots/03.jpg",
        "caption": "Chương 2 — Đảo hải tặc"
      }
    ],
    "page": "vestaria-saga-i-plus.html",
    "publishedAt": "2026-11-03T16:57:02+07:00",
    "updatedAt": "2026-11-20T12:02:00+07:00",
    "genre": "tactics",
    "patchPlatforms": ["windows", "steamdeck"],
    "needsOriginal": false,
    "requires": "Không cần game gốc",
    "banner": "img/vestaria-saga-i-plus/cover/banner.jpg",
    "bannerAlt": "Ảnh chụp gameplay Vestaria Saga I+",
    "gridImage": "img/vestaria-saga-i-plus/cover/poster.jpg",
    "artworkSource": "https://automaton-media.com/articles/newsjp/20240425-291095/",
    "artworkCredit": "AUTOMATON · Vestaria Saga I+",
    "title": "Vestaria Saga I+",
    "japanese": "ヴェスタリアサーガ I＋",
    "category": "TACTICAL RPG",
    "symbol": "♜",
    "theme": "sage",
    "developer": "Vestaria Project",
    "platform": "Windows, Steam Deck (Wine)",
    "engine": "SRPG Studio",
    "scriptLength": "60.433 dòng, 61.949 từ (39.263 mục trong 107 tệp JSON)",
    "releaseFormat": "Gói game Việt hóa chạy trực tiếp trên PC (.RAR)",
    "age": "",
    "description": "Một cuộc phiêu lưu chiến thuật trong thế giới fantasy của Vestaria. Dẫn dắt các đơn vị qua những bản đồ theo lượt, cân nhắc từng bước đi và khám phá câu chuyện giữa những vương quốc.",
    "note": "I+ là bản làm lại của Vestaria Saga I. Gói tải về chạy trực tiếp, không cần cài game gốc.",
    "version": "1.0",
    "releaseNotes": "Vestaria Saga I Remake (I+) Việt hóa — phiên bản 1.0.",
    "sourceLabel": "Vestaria Project",
    "sourceUrl": "http://site.wepage.com/vestariasaga",
    "downloads": [
      {
        "label": "Tải Vestaria Saga I+ Việt hóa v1.0 · PC",
        "size": "921 MB",
        "url": "https://drive.google.com/file/d/1FccgbILy9kiOHPJW_T_xcpESbPp9FjqF/view"
      }
    ],
    "changelog": [
      {
        "title": "12:02 · 20/11/2026",
        "items": [
          "Hỗ trợ Steam Deck và Bannerhub/Gamehub bằng cách nhúng wsh57 vào tệp EXE. Sửa lỗi font khi chạy qua Wine trên Steam Deck."
        ]
      },
      {
        "title": "12:57 · 14/11/2026",
        "items": [
          {
            "text": "Sửa lỗi crash khi trao đổi vật phẩm và kiểm tra màn hình chỉ số",
            "creditLabel": "Trung Bùi",
            "creditUrl": "https://www.facebook.com/groups/858372374288786/user/100000618606919/"
          },
          "Thanh bên bản đồ: đổi ba nhãn tiếng Nhật thành “Điều kiện thắng”, “Điều kiện thua”, “Xuất quân”.",
          "Khung chi tiết vật phẩm, vũ khí, trạng thái: giá trị không còn đè lên nhãn dài.",
          "Khung hỗ trợ: hai cột không còn chồng nhau. Dòng trợ giúp sửa thành “Giá trị hỗ trợ cho Dune”.",
          "Khung giải thích chỉ số: ngắt dòng theo từ, không còn cắt đôi chữ.",
          "Dịch hai nhãn còn tiếng Nhật: “Sát thương”, “Hiệu ứng”.",
          "Khung thoại không còn dòng trống giữa các đoạn.",
          "Sheela và Zayid đổi sang xưng hô anh – em theo bản Nhật (56 câu). Một số câu lệch nghĩa trong các cảnh này cũng được sửa.",
          "Đóng gói các chỉnh sửa lời thoại và script ngày 26/10 vốn đã có trong nguồn nhưng chưa vào game."
        ]
      },
      {
        "title": "14:51 · 21/10/2026 — Phiên bản 1.0",
        "items": [
          "Biên tập kỹ toàn bộ script các chương còn lại, bao gồm các đoạn tương tác và hồi tưởng.",
          "Sửa lỗi hiển thị sai thành mô tả cũ dù đã được chỉnh sửa.",
          "Sửa tên gọi unit và kỹ năng.",
          "Dự án chính thức đạt phiên bản 1.0."
        ]
      },
      {
        "title": "09:00 · 21/10/2026",
        "items": [
          "Biên tập kỹ đến chương 10.",
          "Hiệu đính các chương ẩn/chương phụ chỉ có trong bản I+."
        ]
      },
      {
        "title": "Hotfix",
        "items": [
          "Sửa một số đoạn xưng hô, biên tập kỹ từ chương 1–5."
        ]
      }
    ],
    "controls": [
      [
        "LEFT",
        "Di chuyển trái",
        "←"
      ],
      [
        "UP",
        "Di chuyển lên",
        "↑"
      ],
      [
        "RIGHT",
        "Di chuyển phải",
        "→"
      ],
      [
        "DOWN",
        "Di chuyển xuống",
        "↓"
      ],
      [
        "SELECT",
        "Chọn / xác nhận",
        "Z, Enter"
      ],
      [
        "CANCEL",
        "Hủy / quay lại",
        "X, Ctrl"
      ],
      [
        "OPTION",
        "Tùy chọn",
        "C"
      ],
      [
        "OPTION2",
        "Tùy chọn 2",
        "V"
      ],
      [
        "L_SWITCH",
        "Chuyển trái",
        "A"
      ],
      [
        "R_SWITCH",
        "Chuyển phải",
        "S"
      ],
      [
        "SYSTEM",
        "Hệ thống",
        "Shift"
      ],
      [
        "SKIP",
        "Bỏ qua",
        "Space"
      ],
      [
        "FULLSCREEN",
        "Toàn màn hình",
        "F4"
      ],
      [
        "RESET",
        "Khởi động lại",
        "F11"
      ],
      [
        "EXIT",
        "Thoát",
        "Esc"
      ]
    ],
    "series": "Vestaria"
  },
  {
    "id": "rance",
    "screenshots": [
      {
        "src": "img/kichikuou-rance/screenshots/01.jpg",
        "caption": "Đối thoại giữa Rance và Soul Less"
      },
      {
        "src": "img/kichikuou-rance/screenshots/02.jpg",
        "caption": "Thông tin nhân vật Shizuka Masou"
      },
      {
        "src": "img/kichikuou-rance/screenshots/03.jpg",
        "caption": "Giao diện chiến đấu"
      },
      {
        "src": "img/kichikuou-rance/screenshots/04.jpg",
        "caption": "Thông tin công thành"
      }
    ],
    "page": "kichikuou-rance.html",
    "publishedAt": "2026-11-03T16:57:02+07:00",
    "genre": "tactics",
    "patchPlatforms": ["windows", "android"],
    "needsOriginal": false,
    "requires": "Không cần game gốc",
    "banner": "img/kichikuou-rance/cover/banner.jpg",
    "bannerAlt": "Bìa gốc Kichikuou Rance của AliceSoft",
    "gridImage": "img/kichikuou-rance/cover/poster.jpg",
    "artworkSource": "https://stash.games/games/kichikuou-rance",
    "artworkCredit": "IGDB / Stash · Kichikuou Rance",
    "title": "Kichikuou Rance",
    "japanese": "鬼畜王ランス",
    "category": "STRATEGY RPG",
    "symbol": "♛",
    "theme": "rose",
    "developer": "AliceSoft",
    "platform": "Windows, Android (xsystem35-sdl2)",
    "engine": "System 3.5",
    "scriptLength": "82.357 dòng thoại (512.467 dòng tổng, ~1.173.518 từ trong 201 tệp .ADV)",
    "releaseFormat": "Gói game Việt hóa chạy trực tiếp trên Windows (.ZIP)",
    "age": "18+",
    "description": "Một nhánh truyện giả định trong thế giới Rance, nơi chiến tranh và tham vọng mở ra trên quy mô vương quốc. Trò chơi kết hợp quản lý lực lượng, chinh phục lãnh thổ và những lựa chọn dẫn đến nhiều diễn biến khác nhau.",
    "note": "Trò chơi có nội dung người lớn. Dành cho người chơi từ 18 tuổi trở lên.",
    "version": "1.0",
    "releaseNotes": "Kichikuou Rance Việt hóa v1.0 [PC]",
    "sourceLabel": "AliceSoft",
    "sourceUrl": "https://www.alicesoft.com/",
    "downloads": [
      {
        "label": "Tải Kichikuou Rance Việt hóa v1.0 · PC",
        "size": "154 MB",
        "url": "https://drive.google.com/file/d/1285iwtbB69V6vDdtPhjKLOb_lHCdZnmo/view?usp=sharing"
      }
    ],
    "changelog": [
      {
        "title": "Phiên bản 1.0",
        "items": [
          "Biên tập lại toàn bộ kịch bản.",
          "Thêm cơ chế tự động ngắt dòng theo từ."
        ]
      },
      {
        "title": "Phiên bản 0.8",
        "items": [
          "Đính kèm công cụ chỉnh sửa save để game dễ thở hơn.",
          "Bổ sung di chuyển lên/xuống bằng bàn phím cho Mode Mê Cung."
        ]
      }
    ],
    "installation": [
      {
        "title": "Chơi trên PC",
        "text": "Giải nén gói tải xuống và chạy file xsystem35.exe."
      },
      {
        "title": "Chơi trên Android",
        "text": "Cài APK xsystem35 từ trang phát hành bên dưới. Chép file ZIP của game vào máy, mở ứng dụng và chọn “Install from ZIP”.",
        "linkLabel": "Tải xsystem35 cho Android ↗",
        "url": "https://github.com/kichikuou/xsystem35-sdl2/releases"
      }
    ],
    "series": "Rance"
  },
  {
    "id": "renalith",
    "screenshots": [
      {
        "src": "img/renalith-saga/screenshots/01.webp",
        "caption": "Đồn sơn tặc"
      },
      {
        "src": "img/renalith-saga/screenshots/02.webp",
        "caption": "Giao chiến với giáp ma và nút Auto"
      },
      {
        "src": "img/renalith-saga/screenshots/03.webp",
        "caption": "Bản đồ hầm ngục"
      },
      {
        "src": "img/renalith-saga/screenshots/04.webp",
        "caption": "Đối thoại với Yogiri"
      }
    ],
    "page": "renalith-saga.html",
    "publishedAt": "2026-11-03T16:57:02+07:00",
    "updatedAt": "2026-12-24T05:34:02+07:00",
    "genre": "rpg",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Game gốc tiếng Nhật v1.02",
    "banner": "img/renalith-saga/cover/banner.jpg",
    "bannerAlt": "Ảnh sản phẩm Renalith Saga của CHERIS SOFT",
    "gridImage": "img/renalith-saga/cover/poster.jpg",
    "artworkSource": "https://www.dlsite.com/maniax/work/=/product_id/RJ235129.html",
    "artworkCredit": "DLsite · Renalith Saga",
    "title": "Renalith Saga",
    "japanese": "レナリスサーガ",
    "category": "FANTASY RPG",
    "symbol": "✧",
    "theme": "lavender",
    "developer": "CHERIS SOFT",
    "platform": "Windows",
    "engine": "NScripter (bản gốc), Ponscripter (bản Việt hóa)",
    "scriptLength": "42.673 mục văn bản trong script (40.598 mục thoại và 2.075 chuỗi khác)",
    "releaseFormat": "Bản vá Ponscripter cho Windows, cần game gốc v1.02",
    "age": "18+",
    "description": "Theo chân Renalith trong hành trình giành lại quê hương. Một cuộc phiêu lưu nhập vai fantasy với những cuộc gặp gỡ, thử thách và câu chuyện về một miền đất cần được cứu lấy.",
    "note": "Trò chơi có nội dung người lớn. Dành cho người chơi từ 18 tuổi trở lên. Bản vá yêu cầu game gốc tiếng Nhật.",
    "version": "1.0",
    "releaseNotes": "Bản Việt hóa chuyển game sang Ponscripter để hỗ trợ tiếng Việt và bổ sung nút Auto.",
    "sourceLabel": "DLsite · Trang sản phẩm (18+)",
    "sourceUrl": "https://www.dlsite.com/maniax/work/=/product_id/RJ235129.html",
    "downloads": [
      {
        "label": "Tải bản vá (GitHub)",
        "url": "https://github.com/mymy0201/Renalith-Saga-Vietnamese"
      },
      {
        "label": "Hướng dẫn cài đặt",
        "kind": "guide",
        "url": "https://github.com/mymy0201/Renalith-Saga-Vietnamese#h%C6%B0%E1%BB%9Bng-d%E1%BA%ABn-c%C3%A0i-%C4%91%E1%BA%B7t"
      }
    ],
    "changelog": [
      {
        "title": "24/12/2026",
        "items": [
          "Đối chiếu bản tiếng Nhật và sửa xưng hô trong hơn 500 dòng thoại.",
          "Thống nhất cách xưng hô giữa Renalith với bạn bè trong làng Iris, sơ Misa, sư phụ và các bạn đồng hành.",
          "Sửa những chỗ gọi sai giới tính của Yogiri và Horn.",
          "Thống nhất địa danh Sông Đỏ (Red River) và cách viết tên Yogiri."
        ]
      }
    ],
    "installation": [
      {
        "title": "Dùng chế độ đánh tự động",
        "text": "Nhấn Auto để nhân vật tự chọn quái ngoài cùng bên trái và tấn công. Chế độ tự động dừng khi trận chiến kết thúc hoặc khi bạn nhấn chuột phải."
      }
    ],
    "series": "Renalith Saga"
  },
  {
    "id": "vestaria2",
    "screenshots": [
      {
        "src": "img/vestaria-saga-ii-remake/screenshots/01.webp",
        "caption": "Màn hình tựa game"
      },
      {
        "src": "img/vestaria-saga-ii-remake/screenshots/02.webp",
        "caption": "Lời dẫn mở đầu"
      },
      {
        "src": "img/vestaria-saga-ii-remake/screenshots/03.webp",
        "caption": "Màn hình chỉ số của Ashram"
      },
      {
        "src": "img/vestaria-saga-ii-remake/screenshots/04.webp",
        "caption": "Sujata giao chiến với oan hồn nghĩa địa"
      }
    ],
    "page": "vestaria-saga-ii-remake.html",
    "publishedAt": "2026-11-24T18:48:17+07:00",
    "updatedAt": "2026-12-31T11:41:51+07:00",
    "genre": "tactics",
    "patchPlatforms": ["windows", "steamdeck"],
    "needsOriginal": false,
    "requires": "Không cần game gốc",
    "banner": "img/vestaria-saga-ii-remake/cover/banner.jpg",
    "bannerAlt": "Ảnh sản phẩm Vestaria Saga II Remake",
    "gridImage": "img/vestaria-saga-ii-remake/cover/poster.jpg",
    "artworkSource": "https://store.steampowered.com/app/1811600/Vestaria_Saga_II_The_Sacred_Sword_of_Silvanister/",
    "artworkCredit": "Steam · Vestaria Saga II",
    "title": "Vestaria Saga II Remake",
    "japanese": "ヴェスタリアサーガII",
    "category": "TACTICAL RPG",
    "symbol": "⚔",
    "theme": "sage",
    "developer": "Vestaria Project",
    "platform": "Windows, Steam Deck (Wine)",
    "engine": "SRPG Studio",
    "scriptLength": "58.606 dòng, 220.166 từ (34.422 mục trong 102 tệp JSON)",
    "releaseFormat": "Gói game Việt hóa chạy trực tiếp bằng game.exe",
    "age": "",
    "description": "Phần tiếp theo và là hồi kết cho câu chuyện của Zade trong thế giới Vestaria. Lối chơi chiến thuật theo lượt chuyên sâu với các thử thách địa hình và cốt truyện hào hùng.",
    "note": "Giải nén bản Việt hóa và chạy game.exe để chơi.",
    "version": "1.0",
    "releaseNotes": "Đã dịch 100% nội dung Vestaria Saga II Remake.",
    "sourceLabel": "Facebook · Bài viết cộng đồng",
    "sourceUrl": "https://www.facebook.com/groups/858372374288786/?multi_permalinks=28641529282213055",
    "downloads": [
      {
        "label": "Tải Vestaria Saga II Remake Việt hóa (Google Drive)",
        "size": "630 MB",
        "url": "https://drive.google.com/file/d/1BSgaoqxs7BPeRHh2K-YTBjZYR9qHSsGw/view"
      }
    ],
    "changelog": [
      {
        "title": "31/12/2026",
        "items": [
          "Sửa lỗi crash \"Type mismatch\" khi trao đổi vật phẩm sang ô trống.",
          "Khung chi tiết vật phẩm, vũ khí: nhãn và giá trị không còn đè lên nhau hay tràn khỏi khung.",
          "Sửa chữ bị đè hoặc bị cắt ở túi đồ, cửa hàng, màn hình lưu/tải, mục tiêu, thiết lập, khung nhân vật, khung địa hình và màn hình chiến đấu. Tên quá dài được rút gọn khi không đủ khoảng trống.",
          "Dịch chữ tiếng Nhật trên 32 hình: phụ đề ở màn hình tựa game (Thánh kiếm Silvanister), màn hình Game Over, danh đề cuối game, bản đồ các chương và biểu tượng trạng thái.",
          "Dịch ba tên mục còn tiếng Nhật trong từ điển thuật ngữ.",
          "Tên nhân vật còn tiếng Nhật trong tệp lưu từ bản cũ nay hiển thị bằng tiếng Việt.",
          "Nếu đang chơi bản cũ, hãy tải lại bản mới và giữ nguyên thư mục Save. Tệp lưu cũ vẫn dùng được."
        ]
      },
      {
        "title": "25/11/2026",
        "items": [
          "Dịch 629 trường văn bản trong chương ẩn 6x và 276 trường tiếng Nhật còn lại trong script."
        ]
      },
      {
        "title": "20/11/2026",
        "items": [
          "Hỗ trợ Steam Deck và Bannerhub/Gamehub bằng cách nhúng wsh57 vào tệp EXE. Sửa lỗi font khi chạy qua Wine trên Steam Deck.",
          "Thêm cơ chế ngắt dòng theo từ. Sửa cách xưng hô giữa Sheela và Zayid cho đồng nhất với bản I+ vừa cập nhật."
        ]
      }
    ],
    "installation": [
      {
        "title": "Chạy bản Việt hóa",
        "text": "Giải nén tệp tải về, rồi chạy game.exe trong thư mục vừa giải nén để chơi."
      }
    ],
    "series": "Vestaria"
  },
  {
    "id": "jianghu",
    "screenshots": [
      {
        "src": "img/blades-of-jianghu/screenshots/01.webp",
        "caption": "Menu chính tiếng Việt"
      },
      {
        "src": "img/blades-of-jianghu/screenshots/02.webp",
        "caption": "Bản đồ trấn Ngọc Khê"
      },
      {
        "src": "img/blades-of-jianghu/screenshots/03.webp",
        "caption": "Giao diện chiến đấu và nút Auto"
      },
      {
        "src": "img/blades-of-jianghu/screenshots/04.webp",
        "caption": "Cảnh truyện dưới ánh trăng"
      }
    ],
    "page": "blades-of-jianghu.html",
    "publishedAt": "2026-11-24T18:48:17+07:00",
    "vietnameseTitle": "Kiếm Hiệp: Phong Trần Luyến Khúc",
    "genre": "wuxia",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Game v1.18 (DLsite, Windows x64), BepInEx 6 và XUnity.AutoTranslator",
    "banner": "img/blades-of-jianghu/cover/banner.jpg",
    "bannerAlt": "Ảnh sản phẩm Blades of Jianghu",
    "gridImage": "img/blades-of-jianghu/cover/poster.jpg",
    "artworkSource": "https://store.steampowered.com/app/2179300/Blades_of_Jianghu_Ballad_of_Wind_and_Dust/",
    "artworkCredit": "Steam · Blades of Jianghu",
    "title": "Blades of Jianghu",
    "fullTitle": "Blades of Jianghu: Ballad of Wind and Dust",
    "japanese": "劍俠．風塵戀曲",
    "category": "WUXIA RPG",
    "symbol": "🗡",
    "theme": "rose",
    "developer": "Eternal Alice Studio",
    "platform": "Windows",
    "engine": "Unity",
    "scriptLength": "6.358 mục văn bản trong 160 kịch bản Naninovel",
    "releaseFormat": "Bản vá BepInEx IL2CPP cho Windows x64, cần game gốc v1.18",
    "age": "18+",
    "description": "Kiếm Hiệp: Phong Trần Luyến Khúc là một tựa game RPG mang đậm phong cách võ hiệp cổ điển xen lẫn yếu tố ngôn tình lãng mạn, tái hiện một thế giới giang hồ đầy biến động nhưng cũng không kém phần thơ mộng.",
    "note": "Trò chơi có nội dung người lớn. Dành cho người chơi từ 18 tuổi trở lên.",
    "version": "1.0",
    "releaseNotes": "Bản dịch Việt hóa Blades of Jianghu. Bản vá yêu cầu game v1.18 dành cho Windows x64 (DLsite), BepInEx 6 cho Unity IL2CPP x64 và XUnity.AutoTranslator bản BepInEx IL2CPP.",
    "sourceLabel": "Facebook · Bài viết cộng đồng",
    "sourceUrl": "https://www.facebook.com/groups/2390405871734944/permalink/2409937889781742/",
    "downloads": [
      {
        "label": "Tải bản vá v1.0.1 (Google Drive)",
        "size": "30 MB",
        "url": "https://drive.google.com/file/d/1JkwBYY41kRtrURvVnubxEG9qevzlKFug/view?usp=sharing"
      }
    ],
    "changelog": [
      {
        "title": "Thay đổi trong bản Việt hóa",
        "items": [
          "Thiết kế lại font chữ cho khớp với bản gốc.",
          "Dịch toàn bộ kịch bản, kể cả phần Alice Công Quán mà bản tiếng Anh và bản Vietphrase bỏ qua.",
          "Ghi nhớ tốc độ hoạt ảnh và thêm chế độ Auto để tự động dùng tiếp combo hiện tại. Nhấn F để bật hoặc tắt nhanh."
        ]
      }
    ],
    "series": "Blades of Jianghu"
  },
  {
    "id": "rance-x",
    "screenshots": [
      {
        "src": "img/rance-x/screenshots/01.webp",
        "caption": "Bản đồ tình hình chiến sự"
      },
      {
        "src": "img/rance-x/screenshots/02.webp",
        "caption": "Nhiệm vụ Trinh sát mặt đất"
      },
      {
        "src": "img/rance-x/screenshots/03.webp",
        "caption": "Màn hình chuẩn bị chiến đấu"
      },
      {
        "src": "img/rance-x/screenshots/04.webp",
        "caption": "Màn hình lập đội"
      }
    ],
    "page": "rance-x.html",
    "publishedAt": "2026-11-24T18:48:17+07:00",
    "genre": "rpg",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Game gốc tiếng Nhật v1.0.4",
    "banner": "img/rance-x/cover/banner.jpg",
    "bannerAlt": "Ảnh sản phẩm Rance X của AliceSoft",
    "gridImage": "img/rance-x/cover/poster.jpg",
    "artworkSource": "https://www.alicesoft.com/rance10/",
    "artworkCredit": "AliceSoft · Rance X",
    "title": "Rance X",
    "japanese": "ランス10 -決戦-",
    "category": "GREAT WAR RPG",
    "symbol": "♛",
    "theme": "rose",
    "developer": "AliceSoft",
    "platform": "Windows",
    "engine": "System 4",
    "scriptLength": "268.603 mục thoại và văn bản kịch bản tiếng Nhật",
    "releaseFormat": "Bản vá cho Windows, cần game gốc tiếng Nhật v1.0.4",
    "age": "18+",
    "description": "Đại kết cục của dòng game Rance huyền thoại sau gần 3 thập kỷ. Cuộc chiến tổng lực giữa nhân loại và Ma vương giới với quy mô hoành tráng chưa từng có.",
    "note": "Trò chơi có nội dung người lớn. Dành cho người chơi từ 18 tuổi trở lên.",
    "version": "1.0",
    "releaseNotes": "Bản Việt hóa Rance X — Quyết Chiến v1.0 đã dịch 100% nội dung game, bao gồm giao diện và phụ đề trước phim mở đầu (OP). Cần cài đặt game gốc tiếng Nhật phiên bản 1.0.4 trước khi áp dụng bản vá. Bản vá bổ sung phím tắt để thao tác trong trận, chỉnh đội hình trước trận và chọn đường trên bản đồ nhiệm vụ. Cảm ơn Đức Trần và Mango-chan đã giúp chơi thử bản Việt hóa.",
    "controlsTitle": "Phím tắt thêm trong bản Việt hóa",
    "controlsCaption": "Phím tắt theo màn hình",
    "controls": [
      [
        "Trong trận, khi đang chọn lệnh",
        "Kết thúc lượt (Turn End)",
        "E"
      ],
      [
        "Trong trận, khi đang chọn lệnh",
        "Phòng thủ (Defense)",
        "D"
      ],
      [
        "Trong trận, khi đang chọn lệnh",
        "Đổi đội hình giữa trận (SWAP)",
        "Q"
      ],
      [
        "Trong trận, khi đang chọn lệnh",
        "Đánh lại từ đầu (MENU → Retry). Game sẽ hỏi xác nhận.",
        "R"
      ],
      [
        "Màn thông tin trước trận, khi nút Bắt đầu còn bấm được",
        "Mở màn lập đội (Form squad) để chỉnh đội hình trước khi đánh.",
        "F"
      ],
      [
        "Màn thông tin trận tự động",
        "Đổi ngẫu nhiên một lần (One-Time Reroll). Chỉ dùng được một lần mỗi trận.",
        "F"
      ],
      [
        "Bản đồ nhiệm vụ, khi các nút chọn đường đã hiện",
        "Chọn đường thứ 1, 2 hoặc 3 tính từ trên xuống. Dùng được cả cụm phím số bên phải.",
        "1 / 2 / 3"
      ],
      [
        "Bản đồ nhiệm vụ, khi chỉ có một nút chọn đường",
        "Chọn ngay đường duy nhất.",
        "E"
      ]
    ],
    "sourceLabel": "AliceSoft · Trang sản phẩm",
    "sourceUrl": "https://www.alicesoft.com/rance10/",
    "downloads": [
      {
        "label": "Tải Rance X Việt hóa (Google Drive)",
        "size": "1,5 GB",
        "url": "https://drive.google.com/file/d/1QN2yn5ItCSdI-kIQJ6_6sZVA7Pr1gExg/view?usp=drive_link"
      }
    ],
    "series": "Rance"
  },
  {
    "id": "gloria",
    "screenshots": [
      {
        "src": "img/gloria-union/screenshots/01.webp",
        "caption": "Đoạn phim mở đầu"
      },
      {
        "src": "img/gloria-union/screenshots/02.webp",
        "caption": "Pinger trong chương 1"
      },
      {
        "src": "img/gloria-union/screenshots/03.webp",
        "caption": "Chọn thẻ chiến thuật"
      },
      {
        "src": "img/gloria-union/screenshots/04.webp",
        "caption": "Ishut giao chiến với lính gác"
      },
      {
        "src": "img/gloria-union/screenshots/05.webp",
        "caption": "Kích hoạt Thunder Bolt"
      },
      {
        "src": "img/gloria-union/screenshots/06.webp",
        "caption": "Kết quả giao chiến"
      }
    ],
    "page": "gloria-union.html",
    "publishedAt": "2026-11-24T19:39:25+07:00",
    "genre": "tactics",
    "patchPlatforms": ["android"],
    "needsOriginal": true,
    "requires": "APK Android gốc của Gloria Union FHD Edition",
    "banner": "img/gloria-union/cover/banner.jpg",
    "bannerAlt": "Ảnh sản phẩm Gloria Union: Twin Fates in Blue Ocean",
    "gridImage": "img/gloria-union/cover/poster.jpg",
    "artworkSource": "https://www.sting.co.jp/game/ships/",
    "artworkCredit": "Sting · Gloria Union FHD Edition",
    "title": "Gloria Union",
    "japanese": "グロリア・ユニオン",
    "category": "TACTICAL RPG",
    "symbol": "⚓",
    "theme": "ocean",
    "developer": "Sting Entertainment",
    "platform": "Android",
    "engine": null,
    "scriptLength": "15.923 mục kịch bản và chiến đấu",
    "releaseFormat": "Bản vá .xdelta cho APK gốc Android (gói .RAR)",
    "age": "",
    "description": "Gloria Union: Twin Fates in Blue Ocean — Phiêu lưu chiến thuật theo lượt trên biển cả cùng thủy thủ đoàn trẻ tuổi. Phần tiếp nối tinh thần của Yggdra Union với hệ thống Union đặc trưng và đồ họa FHD.",
    "note": "Bản vá này cần tệp APK Android gốc của Gloria Union FHD Edition.",
    "version": "1.0",
    "releaseNotes": "Gloria Union Việt hóa — phiên bản 1.0.",
    "sourceLabel": "Facebook · Fire Emblem Việt Nam",
    "sourceUrl": "https://www.facebook.com/groups/858372374288786/posts/28698220599877256/",
    "downloads": [
      {
        "label": "Tải bản vá Android (Google Drive)",
        "size": "167 MB",
        "url": "https://drive.google.com/file/d/1We6AiQna051Vwtr5QuTYOQE0ow-MlyuX/view"
      }
    ],
    "installation": [
      {
        "title": "Cài bản vá trên Android",
        "text": "Giải nén tệp RAR và làm theo README đi kèm. Dùng xdelta3 để áp dụng bản vá lên APK gốc. Trên Android, bạn có thể dùng UniPatcher."
      }
    ],
    "series": "Dept. Heaven"
  },
  {
    "id": "amayui",
    "page": "amayui-castle-meister.html",
    "publishedAt": "2026-12-02T12:35:48+07:00",
    "updatedAt": "2026-12-29T03:50:06+07:00",
    "genre": "tactics",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Bản Nhật đầy đủ, đã cài Append 1–5",
    "downloadNote": "Bản vá yêu cầu game bản Nhật đã cài Append 1–5.",
    "banner": "img/amayui-castle-meister/cover/banner.jpg",
    "gridImage": "img/amayui-castle-meister/cover/poster.jpg",
    "logoImage": null,
    "bannerAlt": "Ảnh bìa Amayui Castle Meister",
    "screenshots": [
      {
        "src": "img/amayui-castle-meister/screenshots/01.jpg",
        "caption": "Amayui Castle Meister — Ảnh trong game 1"
      },
      {
        "src": "img/amayui-castle-meister/screenshots/02.jpg",
        "caption": "Amayui Castle Meister — Ảnh trong game 2"
      },
      {
        "src": "img/amayui-castle-meister/screenshots/03.jpg",
        "caption": "Amayui Castle Meister — Ảnh trong game 3"
      },
      {
        "src": "img/amayui-castle-meister/screenshots/04.jpg",
        "caption": "Amayui Castle Meister — Ảnh trong game 4"
      }
    ],
    "artworkSource": "https://www.steamgriddb.com/grid/252357",
    "artworkCredit": "Banner · 「NIMP ♪」 (SteamGridDB)",
    "extraArtwork": [{ "label": "Ảnh bìa · VNDB", "url": "https://vndb.org/v20418" }],
    "title": "Amayui Castle Meister",
    "japanese": "天結いキャッスルマイスター",
    "category": "TACTICAL RPG",
    "symbol": "🏰",
    "theme": "gold",
    "developer": "Eushully",
    "platform": "Windows",
    "engine": "Eushully Engine (AGE)",
    "scriptLength": "43.753 mục văn bản trong 458 tệp JSON (30.250 trang thoại và 13.503 chuỗi khác)",
    "releaseFormat": "Bản vá tiếng Việt cho Windows (gói ZIP)",
    "age": "18+",
    "description": "Theo chân Avaro Lucrel, một thợ kiến tạo bán tiên (Technomancer) lang thang tìm kiếm cơ hội mở xưởng riêng. Trong một lần khảo sát di tích cổ, cậu đánh thức Fia — cô gái mất trí nhớ tự nhận mình là Nữ thần có khả năng di chuyển cả pháo đài cổ Guarakuna. Cả hai lập giao ước cùng du hành về thánh địa phương Bắc, kết hợp xây dựng pháo đài di động, khám phá hầm ngục, chế tác trang bị và chiến đấu chiến thuật theo lượt.",
    "note": "Bản vá phát hành miễn phí. Trò chơi có nội dung 18+.",
    "version": "1.01",
    "releaseNotes": "Bản v1.01 cập nhật bản dịch kịch bản và khôi phục các hình ảnh giao diện đã được vẽ lại nhưng bị thiếu trong bản vá trước. Gói tải xuống có kèm cẩm nang công lược theo sơ đồ (PDF).",
    "changelog": [
      {
        "title": "Bản vá v1.01",
        "items": [
          "Cập nhật bản dịch tiếng Việt của kịch bản.",
          "Khôi phục các hình ảnh giao diện đã vẽ lại bị thiếu trong bản vá trước."
        ]
      },
      {
        "title": "Hotfix 06/12/2026",
        "items": [
          "Sửa lỗi NPC Kisnir đứng yên trong màn tutorial"
        ]
      }
    ],
    "sourceLabel": "VNDB · Amayui Castle Meister",
    "sourceUrl": "https://vndb.org/v20418",
    "downloads": [
      {
        "label": "Tải bản vá tiếng Việt v1.01 (Google Drive)",
        "size": "25,5 MB",
        "url": "https://drive.google.com/file/d/1t4u-94zsLL4djORdPFnl8pXA6jNV-bDf/view?usp=sharing"
      }
    ],
    "installation": [
      {
        "title": "Chuẩn bị",
        "text": "Cần game bản Nhật đầy đủ đã cài Append 1–5 và Locale Emulator. Không cần cài bản vá tiếng Anh."
      },
      {
        "title": "Cài bản vá",
        "text": "Tắt game, giải nén gói ZIP rồi chép cả thư mục VietPatch vào thư mục chứa AGE.EXE. Chạy VietPatch\\install.bat. Trình cài đặt kiểm tra phiên bản game và sao lưu các tệp bị thay đổi vào VietPatch_backup. Sau khi cài, chạy game bằng Locale Emulator với thiết lập tiếng Nhật."
      },
      {
        "title": "Gỡ bản vá",
        "text": "Chạy VietPatch\\uninstall.bat để khôi phục các tệp chỉ mục gốc và các tệp rời đã được chuyển đi."
      }
    ],
    "series": "Meister"
  },
  {
    "id": "sengoku-rance",
    "page": "sengoku-rance.html",
    "publishedAt": "2026-12-04T21:48:22+07:00",
    "updatedAt": "2027-01-01T19:20:31+07:00",
    "genre": "tactics",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Bản tiếng Anh trên Steam (kể cả bản cập nhật có thành tựu), đã cài bản vá Kagura Games",
    "downloadNote": "Hãy kiểm tra đúng phiên bản game trước khi cài đặt.",
    "banner": "img/sengoku-rance/cover/banner.jpg",
    "bannerAlt": "Ảnh quảng bá Sengoku Rance của AliceSoft",
    "gridImage": "img/sengoku-rance/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/sengoku-rance/screenshots/01.jpg",
        "caption": "Sengoku Rance — Ảnh trong game 1"
      },
      {
        "src": "img/sengoku-rance/screenshots/02.jpg",
        "caption": "Sengoku Rance — Ảnh trong game 2"
      },
      {
        "src": "img/sengoku-rance/screenshots/03.jpg",
        "caption": "Sengoku Rance — Ảnh trong game 3"
      }
    ],
    "artworkSource": "https://store.steampowered.com/app/3867170/Sengoku_Rance/",
    "artworkCredit": "Steam · Sengoku Rance",
    "extraArtwork": [{ "label": "Ảnh lưới · SteamGridDB", "url": "https://www.steamgriddb.com/game/5248980" }],
    "title": "Sengoku Rance",
    "japanese": "戦国ランス",
    "category": "STRATEGY RPG",
    "theme": "sage",
    "developer": "AliceSoft",
    "platform": "Windows",
    "engine": "System 4",
    "scriptLength": "73.823 dòng",
    "releaseFormat": "Bản vá tiếng Việt cho bản Steam trên Windows (gói ZIP)",
    "age": "18+",
    "description": "Rance đặt chân đến vùng đất JAPAN giữa thời chiến loạn. Chiêu mộ tướng lĩnh, quản lý quân đội và tranh giành lãnh thổ trong các trận đánh theo lượt.",
    "note": "Trò chơi có nội dung người lớn. Dành cho người chơi từ 18 tuổi trở lên.",
    "version": "1.1",
    "releaseNotes": "Bản Việt hóa 1.1 hiệu đính lại toàn bộ kịch bản, sửa hơn 19.000 dòng thoại và lời dẫn so với v1.0. Một gói cài đặt dùng được cho cả bản cập nhật Steam có thành tựu và phiên bản game cũ hơn. Bản vá Việt hóa toàn bộ lời thoại và lời dẫn truyện từ kịch bản tiếng Nhật gốc. Bản vá cũng Việt hóa giao diện, chữ trên các nút và bảng, lời dẫn trong phim mở đầu và danh đề cuối game, đồng thời bổ sung phông chữ có dấu tiếng Việt. Tên nhân vật giữ nguyên phiên âm. Một số chữ trang trí trên hình và tên bài nhạc giữ nguyên. Bản vá chỉ tương thích với bản tiếng Anh của Sengoku Rance trên Steam đã cài bản vá của Kagura Games.",
    "downloads": [
      {
        "label": "Tải bản vá tiếng Việt v1.1 (Google Drive)",
        "size": "314 MB",
        "url": "https://drive.google.com/file/d/14j9rXXvo9n5iEVo8CyQE4iAmaFlngLse/view?usp=sharing"
      }
    ],
    "changelog": [
      {
        "title": "01/01/2027 — Phiên bản 1.1",
        "items": [
          "Hiệu đính lại toàn bộ kịch bản: hơn 19.000 dòng thoại và lời dẫn được sửa so với v1.0.",
          "Tiếp tục hỗ trợ bản cập nhật Steam có thành tựu. Gói 1.1 dùng chung cho cả bản này và phiên bản game cũ hơn; trình cài đặt tự nhận ra phiên bản game.",
          "Việt hóa màn hình cảm ơn cuối game trong bản cập nhật Steam có thành tựu.",
          "Các phần còn lại của giao diện, hình ảnh, phông chữ và hai đoạn phim giữ nguyên như v1.0."
        ]
      }
    ],
    "installation": [
      {
        "title": "Cài bản vá Kagura Games trước",
        "text": "Cài Sengoku Rance bản tiếng Anh trên Steam, sau đó tải và cài bản vá của Kagura Games vào cùng thư mục game. Đây là bước bắt buộc trước khi cài bản Việt hóa.",
        "url": "https://www.kaguragames.com/product/sengoku-rance-patch/",
        "linkLabel": "Tải bản vá Sengoku Rance từ Kagura Games"
      },
      {
        "title": "Cài bản Việt hóa",
        "text": "Sau khi cài bản vá Kagura Games, tắt game, giải nén gói ZIP Việt hóa vào thư mục game trên Steam rồi chạy Cai_dat.bat. Trình cài đặt sẽ kiểm tra các tệp game trước khi áp dụng bản Việt hóa."
      },
      {
        "title": "Cập nhật từ bản Việt hóa cũ",
        "text": "Đang dùng v1.0 hoặc v.1_Steam_Kagura: tắt game, chạy Go_cai_dat.bat của bản cũ để khôi phục tệp gốc, rồi chạy Cai_dat.bat của v1.1. Nếu trình cài đặt báo tệp không khớp, hãy dùng Steam kiểm tra lại tệp game, cài lại bản vá Kagura Games rồi chạy Cai_dat.bat lần nữa."
      }
    ],
    "series": "Rance"
  },
  {
    "id": "baldr-heart",
    "page": "baldr-heart.html",
    "publishedAt": "2026-12-16T15:28:08+07:00",
    "genre": "action",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "BALDR HEART v1.01",
    "downloadNote": "Tệp tải xuống chỉ chứa bản vá và phim có phụ đề. Bạn cần có bản game BALDR HEART hợp lệ, đã cập nhật lên 1.01.",
    "guideNote": "Đọc thêm tệp README.txt đi kèm bản vá.",
    "banner": "img/baldr-heart/cover/banner.jpg",
    "bannerAlt": "Ảnh bìa BALDR HEART của Team Baldrhead",
    "gridImage": "img/baldr-heart/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/baldr-heart/screenshots/01.jpg",
        "caption": "Tsukuyomi dưới ánh trăng"
      },
      {
        "src": "img/baldr-heart/screenshots/02.jpg",
        "caption": "Trickster liên lạc với Yuuri giữa trận"
      },
      {
        "src": "img/baldr-heart/screenshots/03.jpg",
        "caption": "Lịch sử thoại giải thích về Outsider"
      },
      {
        "src": "img/baldr-heart/screenshots/04.jpg",
        "caption": "Giao chiến với nhóm Kamagata trên đường phố"
      },
      {
        "src": "img/baldr-heart/screenshots/05.jpg",
        "caption": "Kết quả trận đấu và vũ khí lên cấp"
      }
    ],
    "artworkSource": "https://vndb.org/v18783",
    "artworkCredit": "VNDB · BALDR HEART",
    "title": "Baldr Heart",
    "japanese": "バルドハート",
    "category": "ACTION RPG",
    "theme": "ocean",
    "developer": "Team Baldrhead (Giga)",
    "platform": "Windows",
    "engine": "NeXAS (Giga)",
    "scriptLength": "26.346 dòng thoại và dẫn truyện trong 97 tệp kịch bản",
    "releaseFormat": "Bản vá tiếng Việt cho Windows, cần game gốc v1.01 (gói ZIP)",
    "age": "18+",
    "description": "Sau một sự cố, Sou — lính đánh thuê điều khiển Simulacrum — mất khả năng chiến đấu và cả công việc. Anh trở về nhà cha nuôi trên đảo Wadatsumi, theo sau là cộng sự cũ Yuuri. Tại đây, anh cứu Tsukuyomi, cô gái mất trí nhớ, rồi nhận lời một người bí ẩn: chuyển vào Học viện Kouka để điều tra xem học sinh có dính líu đến các vụ khủng bố trên đảo hay không. Trò chơi kết hợp tiểu thuyết hình ảnh khoa học viễn tưởng cyberpunk với chiến đấu hành động 2D bằng Simulacrum.",
    "note": "Trò chơi có nội dung người lớn. Dành cho người chơi từ 18 tuổi trở lên.",
    "version": "1.0",
    "releaseNotes": "Bản Việt hóa 1.0 dịch lời thoại, lời dẫn truyện và giao diện, hiển thị chữ có dấu tiếng Việt bằng phông Noto Sans JP đi kèm. Phim kết thúc có phụ đề tiếng Việt nằm trong gói tải riêng và không bắt buộc. Nếu không cài gói này, game vẫn chạy bình thường với phim kết thúc gốc. Phim mở đầu được giữ nguyên.",
    "changelog": [
      {
        "title": "Ghi công",
        "items": [
          "Hỗ trợ kỹ thuật: w8m — phương pháp đưa chữ tiếng Việt vào engine NeXAS"
        ]
      }
    ],
    "sourceLabel": "VNDB · BALDR HEART",
    "sourceUrl": "https://vndb.org/v18783",
    "downloads": [
      {
        "label": "Tải bản Việt hóa 1.0 (Google Drive, 155 MB)",
        "size": "155 MB",
        "url": "https://drive.google.com/file/d/115AbYe_ByBDb9kf8Ht4SM9Hu6EvU-O8h/view?usp=sharing"
      },
      {
        "label": "Phim kết thúc có phụ đề — tùy chọn (Google Drive, 453 MB)",
        "size": "453 MB",
        "url": "https://drive.google.com/file/d/1eCrkAolYXxVWQYh_VXllSuto_SPsmSuQ/view?usp=sharing"
      }
    ],
    "installation": [
      {
        "title": "Yêu cầu cài đặt",
        "text": "Cần BALDR HEART đã cập nhật lên bản 1.01 (bản cập nhật chính thức BaldrHeart101) và Windows 10 hoặc 11. Không cần đổi ngôn ngữ hệ thống sang tiếng Nhật hay dùng Locale Emulator."
      },
      {
        "title": "Cài bản vá",
        "text": "Tắt game, rồi giải nén cả thư mục trong gói ZIP vào thư mục chứa BALDR HEART.exe. Chạy Install.bat. Tệp Update.pac gốc được giữ lại thành Update.pac.orig. Từ đó, luôn mở game bằng BALDR HEART Vietnamese.exe; nếu mở bằng shortcut cũ, chữ tiếng Việt sẽ hiển thị sai."
      },
      {
        "title": "Cài phim kết thúc có phụ đề (không bắt buộc)",
        "text": "Cài cùng lúc: giải nén cả hai gói vào thư mục game, chạy Install.bat và chọn Y khi được hỏi. Cài sau: giải nén gói phim vào thư mục game rồi chạy Install-EndingMovie.bat. Phụ đề được ghi thẳng vào hình nên không tắt được trong game."
      },
      {
        "title": "Cập nhật và gỡ cài đặt",
        "text": "Khi có bản mới, chạy Install.bat của bản mới, không chép riêng Update.pac. Để gỡ bản vá, tắt game rồi chạy Uninstall.bat; Update.pac và phim kết thúc gốc sẽ được khôi phục."
      },
      {
        "title": "Nếu game không chạy",
        "text": "Thông báo “Unsupported BALDR HEART executable” nghĩa là game chưa lên bản 1.01 hoặc là một bản khác. Phần mềm diệt virus có thể cảnh báo BALDR HEART Vietnamese.exe vì tệp này ghi vào bộ nhớ của game để vẽ chữ tiếng Việt."
      }
    ],
    "controlsTitle": "Phím bấm trong game",
    "controlsCaption": "Phím trên bàn phím ứng với các nút A–E hiển thị trong game",
    "controls": [
      ["Nút trong game", "Nút A", "Z"],
      ["Nút trong game", "Nút B", "X"],
      ["Nút trong game", "Nút C", "C"],
      ["Nút trong game", "Nút D", "Space / Shift / 5"],
      ["Nút trong game", "Nút E", "V / 0"],
      ["Hệ thống", "Tạm dừng", "Esc / P"]
    ],
    "series": "Baldr"
  },
  {
    "id": "rance-03",
    "page": "rance-03.html",
    "publishedAt": "2026-12-10T06:10:07+07:00",
    "updatedAt": "2026-12-13T21:02:14+07:00",
    "genre": "rpg",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Bản tiếng Anh của MangaGamer, chưa chỉnh sửa",
    "downloadNote": "Tệp tải xuống chỉ chứa bản vá. Bạn cần có bản game tiếng Anh hợp lệ của MangaGamer để cài đặt.",
    "guideNote": "Đọc thêm tệp DOC_TRUOC.txt đi kèm bản vá.",
    "banner": "img/rance-03/cover/banner.jpg",
    "bannerAlt": "Ảnh quảng bá Rance 03 của AliceSoft",
    "gridImage": "img/rance-03/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/rance-03/screenshots/01.jpg",
        "caption": "Màn hình chọn nơi đến"
      },
      {
        "src": "img/rance-03/screenshots/02.jpg",
        "caption": "Chọn kỹ năng trước khi bắt đầu trận"
      },
      {
        "src": "img/rance-03/screenshots/03.jpg",
        "caption": "Đoạn hội thoại với Noah Sailing"
      },
      {
        "src": "img/rance-03/screenshots/04.jpg",
        "caption": "Lời dẫn truyện khi hai viên tướng giao chiến"
      }
    ],
    "artworkSource": "https://store.steampowered.com/app/3867190/",
    "artworkCredit": "Steam · Rance 03",
    "title": "Rance 03",
    "japanese": "ランス03 リーザス陥落",
    "category": "RPG / ADVENTURE",
    "theme": "rose",
    "developer": "AliceSoft",
    "platform": "Windows",
    "engine": "System 4",
    "scriptLength": "32.705 mục văn bản kịch bản (MSG1)",
    "age": "18+",
    "description": "Rance 03 — The Fall of Leazas là bản làm lại của phần ba trong dòng game Rance. Khi quân Helman chiếm lâu đài Leazas và bắt giữ công chúa Lia, nữ ninja Kanami trốn thoát để tìm Rance. Trên đường giành lại vương quốc, người chơi chiêu mộ đồng đội, phối hợp kỹ năng trong các trận đánh theo lượt và chọn đường qua những hầm ngục được thể hiện bằng thẻ bài.",
    "note": "Trò chơi có nội dung người lớn. Dành cho người chơi từ 18 tuổi trở lên.",
    "version": "1.0",
    "releaseNotes": "Lời thoại và lời dẫn truyện được dịch từ kịch bản tiếng Nhật gốc, có tham khảo bản tiếng Anh. Bản vá Việt hóa trình đơn, cài đặt, kỹ năng, vật phẩm, thẻ, tên quái vật, địa danh, thông báo và trình sửa cảnh. Phần chữ trên hình cũng được dịch, gồm chữ trên nút, bảng, màn hình cảnh báo, tên hầm ngục và các nhãn trong danh đề chạy cuối game. Bản vá bổ sung phông chữ có dấu tiếng Việt và phím tắt.",
    "sourceLabel": "MangaGamer · Rance 03 — The Fall of Leazas",
    "sourceUrl": "https://mangagamer.org/rance/03/",
    "downloads": [
      {
        "label": "Tải bản Việt hóa 1.0 (Google Drive)",
        "size": "23 MB",
        "url": "https://drive.google.com/file/d/1oGQcr4Ockt6CZ1fIpx9iPxcj_sfDWYu3/view?usp=sharing"
      }
    ],
    "installation": [
      {
        "title": "Yêu cầu cài đặt",
        "text": "Cần bản tiếng Anh của MangaGamer chưa chỉnh sửa, Windows 10 hoặc 11 và khoảng 2 GB dung lượng trống để sao lưu. Trình cài đặt kiểm tra mã SHA-256 của các tệp game và dừng nếu có tệp không khớp."
      },
      {
        "title": "Cài bản vá",
        "text": "Tắt game, rồi giải nén cả thư mục Rance03_VietHoa_v1.0 vào thư mục chứa Rance03.exe. Chạy Cai_dat.bat và đợi thông báo “Hoàn tất!” (khoảng 1–2 phút). Nếu giải nén ở nơi khác, trình cài đặt sẽ hỏi vị trí thư mục game. Các tệp gốc được sao lưu vào VietHoa_backup."
      },
      {
        "title": "Gỡ cài đặt và cập nhật",
        "text": "Chạy Go_cai_dat.bat để khôi phục các tệp tiếng Anh từ VietHoa_backup. Khi cập nhật, gỡ bản vá cũ trước khi cài bản mới. Bản lưu cũ vẫn dùng được."
      }
    ],
    "controlsTitle": "Phím tắt thêm trong bản Việt hóa",
    "controlsCaption": "Phím tắt trên bàn phím trong bản 1.0",
    "controls": [
      ["Chiến đấu", "Chọn kỹ năng ở ô 1–8 từ trái sang phải", "Q W E R A S D C"],
      ["Chiến đấu", "Bắt đầu trận", "F"],
      ["Bản đồ / hầm ngục", "Dựng trại", "V"],
      ["Trong trại", "Thu trại", "V"]
    ],
    "series": "Rance"
  },
  {
    "id": "the-hungry-lamb",
    "page": "the-hungry-lamb.html",
    "publishedAt": "2026-12-17T14:25:00+07:00",
    "vietnameseTitle": "Ngạ Biểu: Minh Mạt Thiên Lý Hành",
    "genre": "vn",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Bản Windows dùng Unity 2021.3.18f1c1",
    "banner": "img/the-hungry-lamb/cover/banner.jpg",
    "bannerAlt": "Ảnh sản phẩm The Hungry Lamb",
    "gridImage": "img/the-hungry-lamb/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/the-hungry-lamb/screenshots/01.jpg",
        "caption": "Menu chính tiếng Việt"
      },
      {
        "src": "img/the-hungry-lamb/screenshots/02.jpg",
        "caption": "Dòng ký ức và các nhánh truyện"
      },
      {
        "src": "img/the-hungry-lamb/screenshots/03.jpg",
        "caption": "Màn hình thiết lập với tùy chọn Tiếng Việt"
      },
      {
        "src": "img/the-hungry-lamb/screenshots/04.jpg",
        "caption": "Lời kể của Mãn Tuệ"
      }
    ],
    "artworkSource": "https://store.steampowered.com/app/2593370/The_Hungry_Lamb_Traveling_in_the_Late_Ming_Dynasty/",
    "artworkCredit": "Steam · The Hungry Lamb",
    "title": "The Hungry Lamb",
    "fullTitle": "The Hungry Lamb: Traveling in the Late Ming Dynasty",
    "japanese": "饿殍：明末千里行",
    "category": "VISUAL NOVEL",
    "theme": "rose",
    "developer": "ZerocreationGame (零创游戏)",
    "platform": "Windows",
    "engine": "Unity 2021.3.18f1c1 (IL2CPP v29)",
    "scriptLength": "12.621 dòng kịch bản (37 chương/nhánh)",
    "releaseFormat": "Bản vá Việt hóa cho Windows (.ZIP)",
    "description": "Ngạ Biểu: Minh Mạt Thiên Lý Hành là visual novel lấy bối cảnh nạn đói cuối triều Minh. Người chơi theo chân một tên đạo tặc tên Lương trên hành trình áp giải bốn bé gái, khám phá những bí mật của chuyến đi và đưa ra các lựa chọn dẫn đến nhiều kết cục khác nhau.",
    "note": "Trò chơi đề cập đến các chủ đề đen tối như nạn đói, bạo lực, buôn người và ăn thịt người. Bản Việt hóa chưa được kiểm tra toàn bộ các nhánh trong game.",
    "version": "1.0",
    "releaseNotes": "Việt hóa toàn bộ 12.621 dòng kịch bản từ tiếng Trung giản thể, cùng giao diện, tên chương, lựa chọn, nhật ký và màn hình lưu/tải.",
    "sourceLabel": "Steam · The Hungry Lamb",
    "sourceUrl": "https://store.steampowered.com/app/2593370/The_Hungry_Lamb_Traveling_in_the_Late_Ming_Dynasty/",
    "downloads": [
      {
        "label": "Tải bản Việt hóa v1.0 (Google Drive)",
        "size": "113 MB",
        "url": "https://drive.google.com/file/d/14zgAiwlKQWo4hYIDJmiSCsM9ddPhatuh/view?usp=sharing"
      }
    ],
    "changelog": [
      {
        "title": "17/12/2026 — Phiên bản 1.0",
        "items": [
          "Thêm tùy chọn Tiếng Việt trong phần thiết lập.",
          "Sửa ngắt dòng chữ có dấu trong phần xem trước bản lưu.",
          "Dùng logo tiếng Trung nguyên bản trên màn hình tiêu đề."
        ]
      }
    ],
    "installation": [
      {
        "title": "Yêu cầu cài đặt",
        "text": "Cần sở hữu bản game Windows tương thích (Unity 2021.3.18f1c1, IL2CPP v29). Tắt game và mở thư mục cài đặt trên Steam bằng Manage > Browse local files."
      },
      {
        "title": "Cài bản vá",
        "text": "Sao lưu GameAssembly.dll và bốn tệp tương ứng trong The Hungry Lamb_Data. Giải nén GameAssembly.dll cùng thư mục The Hungry Lamb_Data từ gói ZIP vào thư mục cài đặt game, chấp nhận ghi đè. Mở game bằng Steam, vào Thiết lập > Ngôn ngữ và chọn Tiếng Việt."
      },
      {
        "title": "Bản lưu và gỡ cài đặt",
        "text": "Bản lưu cũ vẫn dùng được, nhưng phần xem trước có thể hiển thị tiếng Anh cho đến khi lưu lại. Để gỡ bản vá, thoát game rồi khôi phục năm tệp đã sao lưu hoặc dùng Verify integrity of game files trên Steam. Xem README_VI.txt trong gói ZIP để biết thêm thông tin tương thích."
      }
    ],
    "series": "Zerocreation Games"
  },
  {
    "id": "legend-of-mortal",
    "page": "legend-of-mortal.html",
    "publishedAt": "2026-12-20T14:48:29+07:00",
    "updatedAt": "2027-01-01T05:58:17+07:00",
    "vietnameseTitle": "Hoạt Hiệp Truyện",
    "genre": "wuxia",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Steam build 27412509",
    "banner": "img/legend-of-mortal/cover/banner.jpg",
    "bannerAlt": "Ảnh bìa chính thức Hoạt Hiệp Truyện",
    "gridImage": "img/legend-of-mortal/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/legend-of-mortal/screenshots/01.jpg",
        "caption": "Luyện Công Trường tại Đường Môn"
      },
      {
        "src": "img/legend-of-mortal/screenshots/02.jpg",
        "caption": "Trận hỗn chiến trong chế độ Chiến dịch"
      },
      {
        "src": "img/legend-of-mortal/screenshots/03.jpg",
        "caption": "Đối thoại cốt truyện tại Đường Môn"
      },
      {
        "src": "img/legend-of-mortal/screenshots/04.jpg",
        "caption": "Bản đồ và lịch sinh hoạt ở Không Động"
      },
      {
        "src": "img/legend-of-mortal/screenshots/05.jpg",
        "caption": "Phong Vân Sử trong Giảng Kinh Đường"
      },
      {
        "src": "img/legend-of-mortal/screenshots/06.jpg",
        "caption": "Màn hình chính với logo tiếng Việt"
      }
    ],
    "artworkSource": "https://www.steamgriddb.com/game/5313217",
    "artworkCredit": "SteamGridDB · Ảnh bìa Steam chính thức",
    "title": "Legend of Mortal",
    "japanese": "活俠傳",
    "category": "WUXIA RPG",
    "theme": "sage",
    "developer": "Obb Studio",
    "platform": "Windows (Steam)",
    "engine": "Unity 2020.3.49f1 (Mono)",
    "scriptLength": "92.229 mục văn bản (86.056 mục cốt truyện và liệt truyện, 49 bảng dữ liệu)",
    "releaseFormat": "Bản vá Việt hóa cho Windows (.ZIP)",
    "description": "Hoạt Hiệp Truyện là game nhập vai kiếm hiệp theo chân Triệu Hoạt, một đệ tử ngoại môn của Đường Môn. Người chơi rèn luyện võ công, kết giao với các nhân vật trong giang hồ, tham gia những trận quyết đấu theo lượt và đưa ra các lựa chọn ảnh hưởng đến số phận của Triệu Hoạt cùng môn phái.",
    "note": "Bản vá yêu cầu đúng Steam build 27412509. Khi game cập nhật, hãy chờ bản Việt hóa tương thích.",
    "version": "1.3",
    "releaseNotes": "Bản Việt hóa 1.3 biên tập lại toàn bộ cốt truyện và giao diện: sửa lời khoảng 19.800 câu truyện và 360 mục giao diện cho tự nhiên hơn, chỉnh xưng hô theo từng cảnh và đổi nhiều nhãn, tên kỹ năng khó hiểu sang tiếng Việt dễ đọc. Bản vá dịch toàn bộ cốt truyện, lời thoại, liệt truyện, sự kiện, vật phẩm, kỹ năng, giao diện và danh đề cuối game. Bổ sung phông chữ tiếng Việt, căn chỉnh giao diện và chuyển nhiều nhãn chữ dọc sang chữ ngang. Chữ vẽ sẵn trong các hình còn lại như ấn triện, băng rôn trận đấu và huy hiệu vẫn giữ nguyên.",
    "sourceLabel": "Steam · Legend of Mortal",
    "sourceUrl": "https://store.steampowered.com/app/1859910/",
    "downloads": [
      {
        "label": "Tải Legend of Mortal Việt hóa v1.3 (Google Drive)",
        "size": "215 MB",
        "url": "https://drive.google.com/file/d/16Kfz6B-RYDPUvUcX9UJbI5Umindo5inO/view?usp=sharing"
      }
    ],
    "changelog": [
      {
        "title": "01/01/2027 — Phiên bản 1.3",
        "items": [
          "Biên tập lại toàn bộ cốt truyện: khoảng 19.800 câu được sửa lời cho tự nhiên hơn, chỉnh xưng hô theo từng cảnh và sửa các chỗ dịch sai.",
          "Rà lại toàn bộ chữ giao diện, sửa lời khoảng 360 mục: nhãn, mô tả vật phẩm, bí kíp, kỹ năng, kết cục, liệt truyện và lời thoại khi giao đấu.",
          "Đổi nhãn Hán-Việt khó hiểu sang tiếng Việt dễ đọc: Khai phát → Chế tạo, Hành nang → Hành trang, Tạp vật → Đồ vặt, Hướng tâm → Đoàn kết, Độ cống hiến → Cống hiến.",
          "Đổi tên một số kỹ năng: Bối thủy nhất chiến → Tử chiến đến cùng, Ám tiễn thương nhân → Bắn lén hại người, Thịnh khí lăng nhân → Cậy thế lấn người.",
          "Phần truyện kể Hoạt Hiệp Truyện trong Giảng Kinh Đường giữ nguyên như bản 1.2.",
          "Tiếp tục hỗ trợ Steam build 27412509."
        ]
      },
      {
        "title": "23/12/2026 — Phiên bản 1.2",
        "items": [
          "Thêm logo \"Hoạt Hiệp Truyện\" vẽ theo nét bút lông của bản gốc cho màn hình chính, các màn lưu / tải / menu và màn hình kết thúc bản demo.",
          "Thêm bản đồ địa hình núi Đại Không Động bằng tiếng Việt, gồm tựa đề và 29 địa danh.",
          "Cửa hàng của Tứ sư huynh: khung thoại trở về vị trí gốc và có thanh cuộn khi mô tả dài.",
          "Danh sách võ công hiện đủ tên, nhãn trong bảng chỉ số không còn đè lên con số.",
          "Màn Kế thừa: dời tên và thanh điểm sang phải để không đè lên hình nhân vật, gồm cả tab Môn phái.",
          "Tuyệt kỹ của Đại sư huynh: tên chiêu \"Đường Môn Ám Khí Tổng Cương\" không còn bị ngắt giữa chữ.",
          "Đổi dấu ba chấm và gạch ngang sang kiểu Việt trong khoảng 12.000 dòng; thoại không còn khựng lại ở từng dấu chấm.",
          "Rút gọn 36 câu hô trong trận chiến để mỗi câu dài tối đa hai dòng, và sửa \"trong hồ\" thành \"trong hồ lô\".",
          "Tiếp tục hỗ trợ Steam build 27412509."
        ]
      },
      {
        "title": "21/12/2026 — Phiên bản 1.1",
        "items": [
          "Sửa lỗi hiện chữ \\r thừa trước chỗ xuống dòng trong 1.615 câu thoại (Story_17: 1.237 câu, Story_18: 378 câu), gồm Kỳ thi quý Không Động (181 câu) và các tuyến Đường Môn, Miêu Cương, Không Động, Thanh Thành cùng các cảnh khác.",
          "Sửa xưng hô trong 24 câu thoại ở cảnh người nhà Úc Trúc tới thăm (Story_19).",
          "Bổ sung bước kiểm tra các ký tự điều khiển viết thành chữ (\\r, \\n, \\t) trong bộ kiểm tra bản dịch.",
          "Tiếp tục hỗ trợ Steam build 27412509."
        ]
      },
      {
        "title": "Phiên bản 1.0",
        "items": [
          "Phát hành bản Việt hóa đầu tiên."
        ]
      }
    ],
    "installation": [
      {
        "title": "Yêu cầu cài đặt",
        "text": "Cần bản game Steam build 27412509 (Unity 2020.3.49f1). Tắt game, mở thư mục cài đặt trên Steam qua Manage > Browse local files và sao lưu thư mục Mortal_Data."
      },
      {
        "title": "Cài bản vá",
        "text": "Giải nén gói HoatHiepTruyen_VietHoa_v1.3.zip, chép thư mục Mortal_Data vào thư mục chứa Mortal.exe và chấp nhận ghi đè. Mở game, vào Cài đặt > Ngôn ngữ và chọn Tiếng Việt. Game tự chọn Tiếng Việt nếu Windows đang dùng ngôn ngữ này."
      },
      {
        "title": "Cập nhật từ bản cũ",
        "text": "Đang dùng bản 1.0, 1.1 hoặc 1.2: chép đè thư mục Mortal_Data của gói 1.3 lên thư mục game như lần cài đầu. Không cần gỡ bản cũ trước."
      },
      {
        "title": "Hướng dẫn lộ trình",
        "text": "Gói tải xuống đi kèm sơ đồ lộ trình cốt truyện. Mở HuongDan_LoTrinh/index.html trong trình duyệt để xem."
      },
      {
        "title": "Gỡ cài đặt",
        "text": "Khôi phục thư mục đã sao lưu hoặc dùng Properties > Installed Files > Verify integrity of game files trên Steam để tải lại các tệp gốc."
      }
    ],
    "series": "Legend of Mortal"
  },
  {
    "id": "ef-the-first-tale",
    "page": "ef-the-first-tale.html",
    "publishedAt": "2026-12-22T18:39:21+07:00",
    "genre": "vn",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Bản All Ages trên Steam (build 16786924), đã cài add-on R18+ của MangaGamer",
    "banner": "img/ef-the-first-tale/cover/banner.jpg",
    "bannerAlt": "Ảnh bìa chính thức ef - the first tale.",
    "gridImage": "img/ef-the-first-tale/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/ef-the-first-tale/screenshots/01.jpg",
        "caption": "Miyako trong đêm Giáng Sinh"
      },
      {
        "src": "img/ef-the-first-tale/screenshots/02.jpg",
        "caption": "Lời dẫn truyện trong bản Việt hóa"
      },
      {
        "src": "img/ef-the-first-tale/screenshots/03.jpg",
        "caption": "Màn hình lựa chọn hướng đi của câu chuyện"
      },
      {
        "src": "img/ef-the-first-tale/screenshots/04.jpg",
        "caption": "Danh đề và thông tin ca khúc chủ đề tiếng Việt"
      }
    ],
    "artworkSource": "https://store.steampowered.com/app/1144300/",
    "artworkCredit": "Steam · ef - the first tale.",
    "title": "ef - the first tale.",
    "japanese": "ef - the first tale.",
    "category": "VISUAL NOVEL",
    "theme": "sage",
    "developer": "minori",
    "platform": "Windows (Steam)",
    "engine": "Musica",
    "scriptLength": "15.339 mục kịch bản (70 cảnh theo thống kê dự án)",
    "releaseFormat": "Bản vá Việt hóa cho Windows",
    "age": "18+",
    "description": "Phần đầu của visual novel ef kể những câu chuyện tình cảm đan xen giữa Hiro, Miyako, Kei và những người xung quanh. Qua lời kể của các nhân vật, người chơi khám phá những cuộc gặp gỡ, ký ức và lựa chọn làm thay đổi các mối quan hệ của họ.",
    "note": "Bản Việt hóa yêu cầu bản tiếng Anh All Ages của MangaGamer trên Steam (build 16786924) đã cài add-on R18+ chính thức của MangaGamer. Tên nhân vật hiển thị bằng romaji và một số nhãn, cửa sổ thông tin cùng tệp trợ giúp vẫn giữ nguyên.",
    "version": "1.0",
    "releaseNotes": "Bản Việt hóa bao gồm lời thoại, lời dẫn truyện, lựa chọn, menu, thiết lập, giao diện lưu/tải, hồi ức, thẻ chương, danh đề và phụ đề phim kết. Bổ sung phông chữ đầy đủ dấu tiếng Việt, sửa hiển thị dấu thanh và hỗ trợ ngắt dòng theo từ.",
    "releaseCredit": "Bản Việt hóa được yêu cầu bởi Đức Trần",
    "sourceLabel": "Steam · ef - the first tale.",
    "sourceUrl": "https://store.steampowered.com/app/1144300/",
    "downloads": [
      {
        "label": "Tải bản Việt hóa ef - the first tale. (Google Drive)",
        "size": "127 MB",
        "url": "https://drive.google.com/file/d/1SToDyFNf4XU2aV0JdIxhdlcUUQAs04ge/view?usp=sharing"
      }
    ],
    "changelog": [
      {
        "title": "22/12/2026 — Phát hành bản Việt hóa",
        "items": [
          "Việt hóa kịch bản và các lựa chọn trong truyện.",
          "Việt hóa menu, hộp thông báo, màn hình lưu/tải, ảnh có chữ và phim kết.",
          "Chỉnh phông chữ để các dấu tiếng Việt hiển thị đúng vị trí ở nhiều cỡ chữ."
        ]
      }
    ],
    "installation": [
      {
        "title": "Yêu cầu cài đặt",
        "text": "Cần bản tiếng Anh All Ages của MangaGamer trên Steam đã cài add-on R18+ chính thức của MangaGamer trước khi áp dụng bản vá Việt hóa. Tắt game rồi mở thư mục cài đặt qua Manage > Browse local files."
      },
      {
        "title": "Cài bản vá",
        "text": "Sao lưu các tệp game gốc trước khi cài đặt. Giải nén gói tải xuống và làm theo hướng dẫn đi kèm bản vá trong thư mục chứa ef_first_AA.exe."
      },
      {
        "title": "Gỡ cài đặt",
        "text": "Khôi phục các tệp gốc đã sao lưu hoặc dùng Properties > Installed Files > Verify integrity of game files trên Steam."
      }
    ],
    "series": "ef"
  },
  {
    "id": "the-weeping-swan",
    "page": "the-weeping-swan.html",
    "publishedAt": "2026-12-23T21:29:00+07:00",
    "vietnameseTitle": "Ai Hồng: Thành Phá Thập Nhật Ký",
    "genre": "vn",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Bản Windows v3.3",
    "banner": "img/the-weeping-swan/cover/banner.jpg",
    "bannerAlt": "Màn hình tiêu đề The Weeping Swan",
    "gridImage": "img/the-weeping-swan/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/the-weeping-swan/screenshots/01.jpg",
        "caption": "Xách đèn đi trong đêm"
      },
      {
        "src": "img/the-weeping-swan/screenshots/02.jpg",
        "caption": "Trò chuyện cùng Tô Liên Yên"
      },
      {
        "src": "img/the-weeping-swan/screenshots/03.jpg",
        "caption": "Lão bộc nhà họ Phương nơi khách điếm"
      },
      {
        "src": "img/the-weeping-swan/screenshots/04.jpg",
        "caption": "Trước cổng thành"
      }
    ],
    "artworkSource": "https://store.steampowered.com/app/3220060/",
    "artworkCredit": "Steam · The Weeping Swan",
    "title": "The Weeping Swan",
    "fullTitle": "The Weeping Swan: Ten Days of the City's Fall",
    "japanese": "哀鸿：城破十日记",
    "category": "VISUAL NOVEL",
    "theme": "rose",
    "developer": "ZerocreationGame (零创游戏)",
    "platform": "Windows (Steam)",
    "engine": "Unity 2022.3.62f2 (Mono)",
    "scriptLength": "21.265 dòng kịch bản (51 chương/nhánh)",
    "releaseFormat": "Bản vá Việt hóa cho Windows (.ZIP, có trình cài đặt)",
    "description": "Ai Hồng: Thành Phá Thập Nhật Ký là visual novel lấy bối cảnh thành Dương Châu cuối triều Minh, cùng nhà phát triển với The Hungry Lamb. Người chơi vào vai thư sinh Phương Tri Hựu, kẻ mắc chứng “thú thị” nhìn người hóa yêu, tìm đường sống qua mười ngày thành vỡ, lần giở ký ức đã mất và đưa ra các lựa chọn dẫn đến nhiều kết cục khác nhau.",
    "note": "Trò chơi có cảnh thảm sát, bạo lực và cái chết. Bản Việt hóa làm trên phiên bản game 3.3 và chưa được chơi thử toàn bộ các nhánh. Logo cùng tên người trong danh đề giữ nguyên như bản gốc.",
    "version": "1.0",
    "releaseNotes": "Việt hóa toàn bộ 21.265 dòng kịch bản từ tiếng Trung giản thể theo văn phong cổ điển, cùng giao diện, sơ đồ truyện, thẻ chương, các hình có chữ và danh đề cuối truyện.",
    "sourceLabel": "Steam · The Weeping Swan",
    "sourceUrl": "https://store.steampowered.com/app/3220060/",
    "downloads": [
      {
        "label": "Tải bản Việt hóa v1.0 (Google Drive)",
        "size": "8 MB",
        "url": "https://drive.google.com/file/d/1NzBzJXiNztAfUjhIbWd5lY-KI1wV5CPJ/view?usp=sharing"
      }
    ],
    "changelog": [
      {
        "title": "23/12/2026 — Phiên bản 1.0",
        "items": [
          "Việt hóa toàn bộ lời thoại, lời dẫn truyện, lựa chọn và giao diện; thêm tùy chọn Tiếng Việt trong phần cài đặt.",
          "Vẽ lại nút bấm, tiêu đề trang, nhãn sơ đồ truyện, thẻ chương và danh đề cuối truyện bằng tiếng Việt.",
          "Bổ sung thẻ tiêu đề và hình nền cho 13 cảnh chết vốn bị trống trong game.",
          "Sửa ngắt dòng chữ có dấu ở màn hình lưu/tải và lịch sử thoại.",
          "Dùng logo tiếng Trung nguyên bản trên màn hình tiêu đề.",
          "Kèm trình cài đặt và gỡ cài đặt."
        ]
      }
    ],
    "installation": [
      {
        "title": "Yêu cầu cài đặt",
        "text": "Cần sở hữu bản game Windows. Bản vá được làm và thử trên phiên bản 3.3. Tắt game trước khi cài và mở thư mục cài đặt trên Steam bằng Manage > Browse local files."
      },
      {
        "title": "Cài bản vá",
        "text": "Giải nén toàn bộ gói ZIP vào thư mục game (nơi có TheLamentingGeese.exe), rồi chạy “Cai dat.bat”. Nếu giải nén ở nơi khác, dán đường dẫn thư mục game khi được hỏi. Mở game, vào Cài đặt (biểu tượng bánh răng) và chọn Tiếng Việt."
      },
      {
        "title": "Bản lưu, cập nhật và gỡ cài đặt",
        "text": "Bản lưu cũ vẫn dùng được. Nếu game cập nhật làm mất tiếng Việt, chạy lại “Cai dat.bat”; những câu bị thay đổi sẽ hiện tiếng Anh. Để gỡ bản vá, tắt game rồi chạy “Go cai dat.bat”. Xem “DOC TRUOC.txt” trong gói ZIP để biết thêm thông tin."
      }
    ],
    "series": "Zerocreation Games"
  },
  {
    "id": "kuon-no-kanata",
    "page": "kuon-no-kanata.html",
    "publishedAt": "2026-12-24T05:01:04+07:00",
    "genre": "tactics",
    "patchPlatforms": ["windows"],
    "needsOriginal": false,
    "requires": "Không cần game gốc",
    "banner": "img/kuon-no-kanata/cover/banner.jpg",
    "bannerAlt": "Hình nền màn hình tiêu đề Kuon no Kanata",
    "gridImage": "img/kuon-no-kanata/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/kuon-no-kanata/screenshots/01.jpg",
        "caption": "Giao diện căn cứ"
      },
      {
        "src": "img/kuon-no-kanata/screenshots/02.jpg",
        "caption": "Thông tin nhân vật Kanata"
      },
      {
        "src": "img/kuon-no-kanata/screenshots/03.jpg",
        "caption": "Shuna giao chiến với Orc"
      },
      {
        "src": "img/kuon-no-kanata/screenshots/04.jpg",
        "caption": "Kuon và Kanata thuở nhỏ trong đoạn mở đầu"
      }
    ],
    "artworkSource": "https://www.freem.ne.jp/win/game/32355",
    "artworkCredit": "ふりーむ！ · 久遠の彼方",
    "title": "Kuon no Kanata",
    "japanese": "久遠の彼方",
    "category": "TACTICAL RPG",
    "theme": "ocean",
    "developer": "Ｔ・Ｓ (信じた馬鹿が俺だった)",
    "platform": "Windows",
    "engine": "SRPG Studio 1.305",
    "scriptLength": "62.653 mục văn bản (khoảng 48.700 câu thoại trong 236 bản đồ)",
    "releaseFormat": "Gói game Việt hóa chạy trực tiếp trên PC (.RAR)",
    "age": "15+",
    "description": "Một nghìn năm sau khi Dũng giả đánh bại Ma vương và loài người làm chủ lục địa, xã hội quý tộc nơi phép thuật quyết định mọi giá trị dần lộ ra những vết rạn. Theo chân cặp song sinh hoàng tộc Kuon và Kanata của nước Touga trong một SRPG dài 30 chương, khoảng 40 giờ chơi. Nhân vật không mất vĩnh viễn; nếu thua trận, người chơi được giữ kinh nghiệm và tiền để đánh lại.",
    "note": "Game miễn phí, được tác giả xếp hạng 15+ trên Freem. Bản Việt hóa làm trên phiên bản game 1.21, dịch từ tiếng Nhật và chưa được chơi thử toàn bộ. Tên riêng cùng cách xưng hô có thể còn được chỉnh sửa. Logo trên màn hình tiêu đề giữ nguyên tiếng Nhật.",
    "version": "1.0",
    "releaseNotes": "Kuon no Kanata Việt hóa v1.0, làm trên phiên bản game 1.21. Việt hóa toàn bộ cốt truyện cùng giao diện, vật phẩm, kỹ năng, từ điển thuật ngữ và các hình có chữ.",
    "sourceLabel": "Freem · 久遠の彼方",
    "sourceUrl": "https://www.freem.ne.jp/win/game/32355",
    "downloads": [
      {
        "label": "Tải Kuon no Kanata Việt hóa v1.0 · PC",
        "size": "633 MB",
        "url": "https://drive.google.com/file/d/1rAtCQsTdm6YUwp9g9DIa8Rk9xVJhLABm/view?usp=sharing"
      }
    ],
    "changelog": [
      {
        "title": "24/12/2026 — Phiên bản 1.0",
        "items": [
          "Việt hóa toàn bộ lời thoại của 30 chương, gồm cả hội thoại phụ tại căn cứ.",
          "Việt hóa giao diện, tên và mô tả vật phẩm, vũ khí, kỹ năng, trạng thái, lớp nhân vật cùng 62 trang thuật ngữ.",
          "Vẽ lại thẻ tiêu đề chương, nền căn cứ, màn hình hướng dẫn và các hình trong truyện có chữ tiếng Nhật.",
          "Thêm font hỗ trợ tiếng Việt và cơ chế tự động ngắt dòng theo từ."
        ]
      }
    ],
    "installation": [
      {
        "title": "Chơi trên PC",
        "text": "Giải nén toàn bộ gói RAR vào một thư mục riêng rồi chạy game.exe. Không cần cài game gốc."
      },
      {
        "title": "Nếu game chạy chậm",
        "text": "Mở game.ini và đổi HighPerf=0 thành HighPerf=1 để chạy ở 30 FPS."
      }
    ],
    "controlsTitle": "Điều khiển mặc định",
    "controlsCaption": "Bàn phím và chuột theo game.ini đi kèm",
    "controls": [
      [
        "LEFT / UP / RIGHT / DOWN",
        "Di chuyển",
        "← ↑ → ↓"
      ],
      [
        "SELECT",
        "Chọn / xác nhận",
        "Z, Enter"
      ],
      [
        "CANCEL",
        "Hủy / quay lại",
        "X, Ctrl"
      ],
      [
        "OPTION",
        "Xem thông tin nhân vật / tùy chọn",
        "C"
      ],
      [
        "OPTION2",
        "Tùy chọn 2",
        "Shift"
      ],
      [
        "L_SWITCH",
        "Chuyển trái",
        "A"
      ],
      [
        "R_SWITCH",
        "Chuyển phải",
        "S"
      ],
      [
        "SYSTEM",
        "Hệ thống",
        "X, chuột phải"
      ],
      [
        "SKIP",
        "Bỏ qua",
        "Space"
      ],
      [
        "FULLSCREEN",
        "Toàn màn hình",
        "F4"
      ],
      [
        "RESET",
        "Khởi động lại",
        "F12"
      ],
      [
        "EXIT",
        "Thoát",
        "Esc"
      ]
    ],
    "series": "Kuon no Kanata"
  },
  {
    "id": "ef-the-latter-tale",
    "page": "ef-the-latter-tale.html",
    "publishedAt": "2026-12-24T09:54:28+07:00",
    "genre": "vn",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Bản tiếng Anh trên Steam (build 27558671); hỗ trợ thêm add-on R18+ nếu đã cài",
    "banner": "img/ef-the-latter-tale/cover/banner.jpg",
    "bannerAlt": "Ảnh bìa chính thức ef - the latter tale.",
    "gridImage": "img/ef-the-latter-tale/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/ef-the-latter-tale/screenshots/01.jpg",
        "caption": "Yuuko trong nhà thờ đêm Giáng Sinh"
      },
      {
        "src": "img/ef-the-latter-tale/screenshots/02.jpg",
        "caption": "Renji trò chuyện qua điện thoại"
      },
      {
        "src": "img/ef-the-latter-tale/screenshots/03.jpg",
        "caption": "Cô em họ Hayama Mizuki"
      },
      {
        "src": "img/ef-the-latter-tale/screenshots/04.jpg",
        "caption": "Màn hình cài đặt tiếng Việt"
      }
    ],
    "artworkSource": "https://store.steampowered.com/app/1145030/",
    "artworkCredit": "Steam · ef - the latter tale.",
    "title": "ef - the latter tale.",
    "japanese": "ef - the latter tale.",
    "category": "VISUAL NOVEL",
    "theme": "sage",
    "developer": "minori",
    "platform": "Windows (Steam)",
    "engine": "Musica",
    "scriptLength": "25.529 dòng kịch bản (82 cảnh)",
    "releaseFormat": "Bản vá Việt hóa cho Windows (.ZIP, có trình cài đặt)",
    "age": "18+",
    "description": "Phần tiếp theo trực tiếp và cũng là phần sau của ef - the first tale. Yuu kể cho Yuuko nghe về Shindou Chihiro, cô gái mất một bên mắt sau tai nạn nhưng có lẽ còn đánh mất nhiều hơn thế, cùng cuộc gặp gỡ giữa cô và Renji ở nhà ga cũ. Từ đó, câu chuyện quá khứ của chính Yuu và Yuuko dần được hé lộ.",
    "note": "Đây là phần sau của câu chuyện, nên chơi ef - the first tale. trước. Bản vá hỗ trợ bản tiếng Anh của MangaGamer trên Steam và add-on R18+ chính thức nếu đã cài. Bản Việt hóa chưa được chơi thử toàn bộ. Tên nhân vật hiển thị bằng romaji.",
    "version": "1.0",
    "releaseNotes": "Việt hóa toàn bộ 25.529 dòng kịch bản, giao diện, 141 ảnh có chữ và 3 đoạn phim. Bổ sung phông chữ đầy đủ dấu tiếng Việt và hỗ trợ ngắt dòng theo từ.",
    "releaseCredit": "Bản Việt hóa được yêu cầu bởi Đức Trần",
    "sourceLabel": "Steam · ef - the latter tale.",
    "sourceUrl": "https://store.steampowered.com/app/1145030/",
    "downloads": [
      {
        "label": "Tải bản Việt hóa ef - the latter tale. (Google Drive)",
        "size": "402 MB",
        "url": "https://drive.google.com/file/d/1sqNdLDTKXnlctbBpDd1bdF0z37NNwN-g/view?usp=sharing"
      }
    ],
    "changelog": [
      {
        "title": "24/12/2026 — Phát hành bản Việt hóa v1.0",
        "items": [
          "Việt hóa toàn bộ 25.529 dòng kịch bản và các lựa chọn, gồm cả phần của add-on R18+.",
          "Việt hóa menu, cài đặt, lưu/tải, hồi ức, thẻ chương, chữ trong CG và 3 đoạn phim.",
          "Hỗ trợ phông chữ và cách xuống dòng tiếng Việt."
        ]
      }
    ],
    "installation": [
      {
        "title": "Yêu cầu cài đặt",
        "text": "Cài bản tiếng Anh ef - the latter tale. từ Steam. Nếu muốn dùng add-on R18+ chính thức của MangaGamer, cài add-on trước khi áp dụng bản vá. Tắt game trước khi cài."
      },
      {
        "title": "Cài bản vá",
        "text": "Giải nén toàn bộ gói tải xuống rồi chạy Install-VN.bat. Nếu được hỏi, nhập đường dẫn thư mục game có ef_latter_AA.exe (mở nhanh qua Manage > Browse local files trên Steam). Đợi đến khi có thông báo “Vietnamese patch v1.0 installed and verified” rồi mở game từ Steam như bình thường."
      },
      {
        "title": "Nếu game đã có bản vá khác",
        "text": "Trình cài đặt kiểm tra tệp gốc trước khi vá. Hãy khôi phục tệp gốc bằng Properties > Installed Files > Verify integrity of game files trên Steam rồi chạy lại Install-VN.bat."
      },
      {
        "title": "Gỡ cài đặt",
        "text": "Dùng Verify integrity of game files trên Steam để khôi phục game gốc. Với add-on R18+, cài lại từ bộ cài gốc hoặc dùng bản sao lưu trong thư mục VN_1.0_backup_* mà trình cài đặt đã tạo."
      }
    ],
    "series": "ef"
  },
  {
    "id": "rance-quest-magnum",
    "page": "rance-quest-magnum.html",
    "publishedAt": "2026-12-24T22:02:34+07:00",
    "genre": "rpg",
    "patchPlatforms": [
      "windows"
    ],
    "needsOriginal": true,
    "requires": "Bản tiếng Anh, chưa chỉnh sửa",
    "downloadNote": "Tệp tải xuống chỉ chứa bản vá. Bạn cần có bản game Rance Quest Magnum tiếng Anh hợp lệ để cài đặt.",
    "guideNote": "Đọc thêm tệp DOC_TRUOC.txt đi kèm bản vá.",
    "banner": "img/rance-quest-magnum/cover/banner.jpg",
    "bannerAlt": "Ảnh bìa Rance Quest Magnum",
    "gridImage": "img/rance-quest-magnum/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/rance-quest-magnum/screenshots/01.jpg",
        "caption": "Màn hình lập đội"
      },
      {
        "src": "img/rance-quest-magnum/screenshots/02.jpg",
        "caption": "Giao chiến trong hầm ngục Malgrid"
      },
      {
        "src": "img/rance-quest-magnum/screenshots/03.jpg",
        "caption": "Buổi ngắm hoa anh đào"
      },
      {
        "src": "img/rance-quest-magnum/screenshots/04.jpg",
        "caption": "Lựa chọn khi chạm trán một nhóm lạ mặt"
      }
    ],
    "artworkSource": "https://www.steamgriddb.com/game/5270150",
    "artworkCredit": "SteamGridDB · Ảnh bìa của nbook",
    "title": "Rance Quest Magnum",
    "japanese": "ランス・クエスト マグナム",
    "category": "DUNGEON RPG",
    "theme": "rose",
    "developer": "AliceSoft",
    "platform": "Windows",
    "engine": "System 4",
    "scriptLength": "89.575 mục lời thoại và dẫn truyện, 9.368 chuỗi giao diện",
    "releaseFormat": "Bản vá tiếng Việt cho Windows, cần game bản tiếng Anh (gói ZIP)",
    "age": "18+",
    "description": "Phần thứ tám của dòng game Rance, tiếp nối Sengoku Rance. Trong lúc tìm cách giải băng cho Sill, Rance đi săn Kalar và bị Nữ hoàng Pastel ếm lời nguyền Morurun. Để tìm cách thoát khỏi lời nguyền, anh lại lên đường khắp lục địa. Người chơi nhận hàng trăm nhiệm vụ, chiêu mộ hàng chục nhân vật, lập đội năm người, khám phá hầm ngục 3D và chiến đấu theo lượt.",
    "note": "Trò chơi có nội dung người lớn. Dành cho người chơi từ 18 tuổi trở lên. Logo và một vài hình vẫn hiển thị tiếng Anh.",
    "version": "1.0",
    "releaseNotes": "Việt hóa toàn bộ 89.575 mục lời thoại và dẫn truyện, gồm cả 66 cảnh bổ sung, cùng tên nhân vật, menu, tên kỹ năng, vật phẩm, nhiệm vụ và thông báo. Vẽ lại chữ trên 277 hình như nút bấm, màn cài đặt, giao diện trận đấu, bản đồ và thẻ mẹo vặt. Bổ sung phông chữ có đủ dấu tiếng Việt và ngắt dòng theo từ.",
    "sourceLabel": "VNDB · Rance Quest",
    "sourceUrl": "https://vndb.org/v6985",
    "downloads": [
      {
        "label": "Tải bản Việt hóa 1.0 (Google Drive)",
        "size": "49 MB",
        "url": "https://drive.google.com/file/d/1KshBLcwWDvR7df-jc7MXYei-ZiVAIq_Z/view?usp=sharing"
      }
    ],
    "installation": [
      {
        "title": "Yêu cầu cài đặt",
        "text": "Cần Rance Quest Magnum bản tiếng Anh chưa chỉnh sửa, Windows 10 hoặc 11 và khoảng 1,5 GB dung lượng trống để sao lưu. Trình cài đặt kiểm tra mã SHA-256 của các tệp game và dừng nếu có tệp không khớp."
      },
      {
        "title": "Cài bản vá",
        "text": "Tắt game, rồi giải nén cả thư mục bản vá vào thư mục chứa RanceQuest.exe. Chạy Cai_dat.bat và đợi thông báo “Hoàn tất!”. Nếu giải nén ở nơi khác, trình cài đặt sẽ hỏi vị trí thư mục game. Các tệp gốc được sao lưu vào VietHoa_backup. Nếu Windows SmartScreen cảnh báo, chọn More info > Run anyway."
      },
      {
        "title": "Gỡ cài đặt và cập nhật",
        "text": "Chạy Go_cai_dat.bat để khôi phục các tệp tiếng Anh từ VietHoa_backup. Khi cập nhật, gỡ bản vá cũ trước khi cài bản mới. Bản lưu cũ vẫn dùng được."
      }
    ],
    "controlsTitle": "Phím tắt chính trong game",
    "controlsCaption": "Nhấn H ở phần lớn màn hình để hiện phím tắt ngay trên các nút",
    "controls": [
      [
        "Chung",
        "Hiện / ẩn phím tắt trên màn hình. Trên bản đồ, nhấn Space để chuyển sang chọn nút trước.",
        "H"
      ],
      [
        "Chung",
        "Chọn / xác nhận",
        "Enter, chuột trái"
      ],
      [
        "Chung",
        "Hủy / quay lại",
        "Space, chuột phải"
      ],
      [
        "Chung",
        "Mở menu Hệ thống (lưu, tải, cài đặt…)",
        "Z"
      ],
      [
        "Chung",
        "Mở Kho đồ",
        "X"
      ],
      [
        "Hội thoại",
        "Bật / tắt chế độ tự động",
        "A"
      ],
      [
        "Hội thoại",
        "Bỏ qua phần đã đọc",
        "S, chuột giữa"
      ],
      [
        "Hội thoại",
        "Mở nhật ký thoại",
        "Page Up, cuộn chuột lên"
      ],
      [
        "Trung tâm",
        "Lâu đài Rance / Frostbuy / Đội / Nhiệm vụ",
        "F1 / F2 / F3 / F4"
      ],
      [
        "Bản đồ nhiệm vụ",
        "Đi lại",
        "W A S D"
      ],
      [
        "Bản đồ nhiệm vụ",
        "Chuyển giữa đi lại và chọn nút bằng bàn phím",
        "Space"
      ],
      [
        "Bản đồ nhiệm vụ, khi chọn nút",
        "Mở Kho nhiệm vụ",
        "Q"
      ],
      [
        "Chiến đấu",
        "Bật / tắt đánh tự động",
        "A"
      ],
      [
        "Chiến đấu",
        "Đổi người",
        "P"
      ],
      [
        "Chiến đấu",
        "Bỏ cuộc (tính là thua)",
        "Delete"
      ]
    ],
    "series": "Rance"
  },
  {
    "id": "aoishiro-hd-remaster",
    "page": "aoishiro-hd-remaster.html",
    "publishedAt": "2026-12-26T17:37:40+07:00",
    "genre": "vn",
    "patchPlatforms": [
      "windows"
    ],
    "needsOriginal": true,
    "requires": "AOISHIRO HD REMASTER bản Steam cho Windows",
    "downloadNote": "Tệp tải xuống chỉ chứa bản Việt hóa. Bạn cần có AOISHIRO HD REMASTER trên Steam để cài đặt.",
    "guideNote": "Hướng dẫn cài đặt và gỡ bỏ cũng có trong tệp HUONG_DAN_BAN_VIET.txt đi kèm.",
    "banner": "img/aoishiro-hd-remaster/cover/banner.jpg",
    "bannerAlt": "Ảnh bìa chính thức AOISHIRO HD REMASTER trên Steam",
    "gridImage": "img/aoishiro-hd-remaster/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/aoishiro-hd-remaster/screenshots/01.jpg",
        "caption": "Cô bé say ngủ dưới ánh trăng"
      },
      {
        "src": "img/aoishiro-hd-remaster/screenshots/02.jpg",
        "caption": "Màn hình tiêu đề tiếng Việt"
      },
      {
        "src": "img/aoishiro-hd-remaster/screenshots/03.jpg",
        "caption": "Syouko và các thành viên câu lạc bộ trên xe buýt"
      },
      {
        "src": "img/aoishiro-hd-remaster/screenshots/04.jpg",
        "caption": "Từ điển trong game đã Việt hóa"
      }
    ],
    "artworkSource": "https://www.steamgriddb.com/game/5397457",
    "artworkCredit": "Steam (qua SteamGridDB) · AOISHIRO HD REMASTER",
    "title": "AOISHIRO HD REMASTER",
    "japanese": "アオイシロ",
    "category": "VISUAL NOVEL",
    "theme": "ocean",
    "developer": "SUCCESS",
    "platform": "Windows (Steam)",
    "engine": "Unity",
    "scriptLength": "32.294 ô thoại (903 tệp kịch bản), 407 mục từ điển",
    "releaseFormat": "Bản Việt hóa cho Windows, giải nén vào thư mục game (.ZIP)",
    "age": "",
    "description": "Nghỉ hè, Osanai Syouko, trưởng câu lạc bộ kiếm đạo trường nữ sinh Seijou, cùng cả nhóm tới chùa Sakimori ở vùng biển Unasaka để tập huấn. Nơi đây còn lưu truyền câu chuyện về Đảo Quỷ, thần Rồng và nàng công chúa đã đánh đổi cả sinh mệnh. Rồi một đêm trăng, Syouko gặp một cô bé say ngủ, đẹp đến mức chẳng giống con người. Câu chuyện rẽ thành nhiều tuyến với 56 kết cục.",
    "note": "Tiếng Việt và tiếng Anh dùng chung file lưu. Bản dịch chưa qua vòng rà soát cuối. Trong các đoạn phim, tên nhân viên và diễn viên lồng tiếng giữ nguyên chữ Nhật; một vài khung hình còn vết mờ ở chỗ chữ cũ.",
    "version": "1.0",
    "releaseNotes": "Việt hóa toàn bộ 32.294 ô thoại của các tuyến truyện và truyện phụ, 407 mục từ điển, 110 ảnh giao diện và 9 đoạn phim. Chữ hiển thị đủ dấu tiếng Việt và ngắt dòng theo từ.",
    "sourceLabel": "Steam · AOISHIRO HD REMASTER",
    "sourceUrl": "https://store.steampowered.com/app/2097750/",
    "downloads": [
      {
        "label": "Tải bản Việt hóa 1.0 (Google Drive)",
        "size": "746 MB",
        "url": "https://drive.google.com/file/d/1sFXL8vo0wTMzCpITXN3rGEEb8KL-QfU2/view?usp=sharing"
      }
    ],
    "changelog": [
      {
        "title": "26/12/2026 — Phát hành bản Việt hóa v1.0",
        "items": [
          "Việt hóa toàn bộ kịch bản, gồm các tuyến truyện và truyện phụ.",
          "Việt hóa từ điển, menu, cài đặt, album, sơ đồ nhánh, tên kết cục và hướng dẫn mini game.",
          "Việt hóa phim mở đầu, 6 phim kết thúc và 2 phim giới thiệu."
        ]
      }
    ],
    "installation": [
      {
        "title": "Yêu cầu cài đặt",
        "text": "Cài AOISHIRO HD REMASTER từ Steam và chừa khoảng 1,6 GB dung lượng trống. Tắt game trước khi cài. Không cần cài thêm phần mềm nào khác."
      },
      {
        "title": "Cài bản Việt hóa",
        "text": "Mở thư mục game bằng Manage > Browse local files trên Steam. Giải nén toàn bộ tệp ZIP vào thư mục có AOISHIRO_HD_REMASTER.exe, đồng ý ghi đè khi được hỏi, rồi mở game như bình thường. Ngôn ngữ có thể đổi ở màn hình tiêu đề."
      },
      {
        "title": "Gỡ cài đặt",
        "text": "Tắt game, chép hai tệp .json trong thư mục BAN_VIET_file_goc vào AOISHIRO_HD_REMASTER_Data và đồng ý ghi đè. Cũng có thể dùng Properties > Installed Files > Verify integrity of game files trên Steam."
      }
    ],
    "series": "Aoishiro"
  },
  {
    "id": "muv-luv-alternative",
    "page": "muv-luv-alternative.html",
    "publishedAt": "2026-12-28T11:03:43+07:00",
    "genre": "vn",
    "patchPlatforms": [
      "windows"
    ],
    "needsOriginal": true,
    "requires": "Muv-Luv Alternative bản Steam cho Windows",
    "downloadNote": "Tệp tải xuống chỉ chứa bản Việt hóa. Bạn cần có Muv-Luv Alternative trên Steam để cài đặt.",
    "guideNote": "Hướng dẫn cài đặt và gỡ bỏ cũng có trong tệp HUONG_DAN.txt đi kèm.",
    "banner": "img/muv-luv-alternative/cover/banner.jpg",
    "bannerAlt": "Ảnh bìa chính thức Muv-Luv Alternative trên Steam",
    "gridImage": "img/muv-luv-alternative/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/muv-luv-alternative/screenshots/01.jpg",
        "caption": "Tiểu đội 207B sau kỳ diễn tập trên đảo"
      },
      {
        "src": "img/muv-luv-alternative/screenshots/02.jpg",
        "caption": "Trận giao chiến của các Chiến Thuật Cơ trong đêm"
      },
      {
        "src": "img/muv-luv-alternative/screenshots/03.jpg",
        "caption": "Cô Yuuko nói về cuộc diễn tập XM3"
      },
      {
        "src": "img/muv-luv-alternative/screenshots/04.jpg",
        "caption": "Sơ đồ tổ BETA đã Việt hóa trong buổi giảng của Đại úy Isumi"
      }
    ],
    "artworkSource": "https://store.steampowered.com/app/802890/",
    "artworkCredit": "Steam · Muv-Luv Alternative",
    "title": "Muv-Luv Alternative",
    "japanese": "マブラヴ オルタネイティヴ",
    "category": "VISUAL NOVEL",
    "theme": "ocean",
    "developer": "âge / aNCHOR Inc.",
    "platform": "Windows (Steam)",
    "engine": "rUGP (AGES 7.0)",
    "scriptLength": "53.637 dòng kịch bản",
    "releaseFormat": "Bản Việt hóa cho Windows, có trình cài đặt (.ZIP)",
    "age": "",
    "description": "Phần kết của bộ ba Muv-Luv, tiếp nối Muv-Luv Unlimited. Shirogane Takeru tỉnh dậy và nhận ra mình lại ở ngày 22/10/2001, trong thế giới mà nhân loại đang bị BETA, giống loài ngoài hành tinh, dồn tới bờ diệt vong. Lần này cậu vẫn còn ký ức của lần trước. Quyết không để kết cục cũ lặp lại, Takeru trở về tiểu đội huấn luyện 207 và cùng cô Yuuko tìm cách hoàn thành kế hoạch Alternative IV.",
    "note": "Đây là phần cuối của câu chuyện, nên chơi Muv-Luv (gồm Extra và Unlimited) trước. Trò chơi có cảnh bạo lực và nội dung dành cho người trưởng thành. Chữ trong 3 phim mở màn, một số ít hình nền và hình trong Album vẫn là tiếng Anh. Bản Việt hóa cũng hỗ trợ Director's Cut 2.15 (18+, không bắt buộc); gói tải xuống không chứa Director's Cut.",
    "version": "1.0.1",
    "releaseNotes": "Việt hóa toàn bộ 53.637 dòng kịch bản và vẽ lại chữ trên 1.599 hình như menu, thẻ chương, bản đồ, màn hình buồng lái và sơ đồ. Chữ hiển thị đủ dấu tiếng Việt và ngắt dòng theo từ.",
    "sourceLabel": "Steam · Muv-Luv Alternative",
    "sourceUrl": "https://store.steampowered.com/app/802890/",
    "downloads": [
      {
        "label": "Tải bản Việt hóa 1.0.1 (Google Drive)",
        "size": "217 MB",
        "url": "https://drive.google.com/file/d/1089p_GunQXcH2mQjB3CNNe_wFv5I5AcD/view?usp=sharing"
      }
    ],
    "changelog": [
      {
        "title": "28/12/2026 — Phát hành bản Việt hóa v1.0.1",
        "items": [
          "Việt hóa toàn bộ kịch bản, các lựa chọn, tên chương và danh sách cuối phim.",
          "Việt hóa menu, cài đặt, lưu/tải cùng chữ trên bản đồ, sơ đồ và màn hình trong game.",
          "Hỗ trợ cả bản Steam và Director's Cut 2.15."
        ]
      }
    ],
    "installation": [
      {
        "title": "Yêu cầu cài đặt",
        "text": "Cần Muv-Luv Alternative bản Steam đã cài trên máy, Windows 10 hoặc 11 và khoảng 400 MB dung lượng trống. Tắt game trước khi cài. Không cần cài thêm phần mềm nào khác."
      },
      {
        "title": "Cài bản Việt hóa",
        "text": "Giải nén toàn bộ tệp ZIP ra một thư mục bất kỳ rồi mở CaiDat.bat. Chọn 1 (bản Steam) hoặc 2 (Director's Cut) và đợi thông báo “ĐÃ CÀI XONG”. Nếu Windows hiện cảnh báo, chọn More info > Run anyway."
      },
      {
        "title": "Mở game bằng tiếng Việt",
        "text": "Mở Steam và đăng nhập, rồi chạy Muv-Luv_Alternative16_VN.exe trong thư mục game. Nút Play của Steam vẫn mở bản tiếng Anh. Trong phần cài đặt của game, chọn Tiếng Việt cho cả ngôn ngữ chữ và ngôn ngữ hình ảnh. Hai bản dùng chung dữ liệu lưu và thành tựu Steam."
      },
      {
        "title": "Director's Cut (18+, không bắt buộc)",
        "text": "Bạn cần có sẵn MuvLuvAlternative_DirectorsCut.exe (bản 2.15) và đặt tệp này trong thư mục game hoặc Downloads trước khi chọn 2. Nếu game đã cài Director's Cut thì không cần tệp này. Muốn đổi bản, chạy lại CaiDat.bat."
      },
      {
        "title": "Gỡ cài đặt",
        "text": "Mở lại CaiDat.bat và chọn 3. Trình cài đặt không sửa tệp gốc của game."
      }
    ],
    "series": "Muv-Luv"
  },
  {
    "id": "daiteikoku",
    "page": "daiteikoku.html",
    "publishedAt": "2026-12-30T07:50:42+07:00",
    "genre": "tactics",
    "patchPlatforms": ["windows"],
    "needsOriginal": true,
    "requires": "Game gốc tiếng Nhật v1.00",
    "downloadNote": "Tệp tải xuống chỉ chứa bản vá. Bạn cần có bản game Daiteikoku tiếng Nhật hợp lệ để cài đặt.",
    "guideNote": "Đọc thêm tệp DOC_TRUOC.txt đi kèm bản vá.",
    "banner": "img/daiteikoku/cover/banner.jpg",
    "bannerAlt": "Ảnh màn hình tựa Daiteikoku của AliceSoft",
    "gridImage": "img/daiteikoku/cover/poster.jpg",
    "screenshots": [
      {
        "src": "img/daiteikoku/screenshots/01.jpg",
        "caption": "Màn hình tựa game"
      },
      {
        "src": "img/daiteikoku/screenshots/02.jpg",
        "caption": "Bản đồ tinh vực"
      },
      {
        "src": "img/daiteikoku/screenshots/03.jpg",
        "caption": "Đối thoại với Sara Britain"
      },
      {
        "src": "img/daiteikoku/screenshots/04.jpg",
        "caption": "Chọn đô đốc tham chiến"
      }
    ],
    "artworkSource": "https://www.alicesoft.com/daiteikoku/",
    "artworkCredit": "AliceSoft · Daiteikoku",
    "title": "Daiteikoku",
    "japanese": "大帝国",
    "category": "STRATEGY",
    "theme": "rose",
    "developer": "AliceSoft",
    "platform": "Windows",
    "engine": "System 4",
    "scriptLength": "135.309 dòng thoại và dẫn truyện",
    "releaseFormat": "Bản vá tiếng Việt cho Windows, cần game gốc tiếng Nhật v1.00 (gói ZIP)",
    "age": "18+",
    "description": "Game chiến thuật lấy bối cảnh đại chiến giữa các cường quốc trong vũ trụ. Trong vai Tư lệnh Hải quân Togo Tsuyoshi của Nhật Bản, người chơi chiêu mộ đô đốc, đóng tàu, phát triển kỹ thuật và chỉ huy hạm đội tranh giành từng tinh vực. Cốt truyện rẽ nhánh theo các quốc gia, đồng minh và lựa chọn của bạn.",
    "note": "Trò chơi có nội dung người lớn. Dành cho người chơi từ 18 tuổi trở lên. Bản vá không đọc được save của bản tiếng Nhật, nên bạn cần bắt đầu game mới. Chữ tiếng Anh có sẵn trong hình gốc được giữ nguyên; phim mở đầu và một vài chi tiết trang trí vẫn là tiếng Nhật.",
    "version": "1.0",
    "releaseNotes": "Việt hóa toàn bộ 135.309 dòng thoại và dẫn truyện, cùng tên nhân vật, tàu, kỹ năng, công trình, tinh vực, menu và thông báo. Vẽ lại chữ trên giao diện, bản đồ sao, danh sách nhạc, danh sách ê-kíp cuối game và phụ đề phim kết. Phông chữ có đủ dấu tiếng Việt nằm sẵn trong bản vá; câu dài tự xuống dòng hoặc sang trang.",
    "releaseCredit": "Bản dịch bởi Luna-sama, phụ trách kỹ thuật: Nguyen Pham",
    "sourceLabel": "AliceSoft · Trang chính thức (18+)",
    "sourceUrl": "https://www.alicesoft.com/daiteikoku/",
    "downloads": [
      {
        "label": "Tải bản Việt hóa 1.0 (Google Drive)",
        "size": "408 MB",
        "url": "https://drive.google.com/file/d/1ka1opWcXIJjpzJfQ_3IlArUhATwHG0AH/view?usp=sharing"
      }
    ],
    "installation": [
      {
        "title": "Yêu cầu cài đặt",
        "text": "Cần Daiteikoku bản tiếng Nhật v1.00, Windows 10 hoặc 11 và khoảng 3,5 GB dung lượng trống để sao lưu và ghi tệp tạm. Trình cài đặt kiểm tra tệp game; nếu tệp cần vá không phải bản gốc thì dừng lại và không thay đổi gì."
      },
      {
        "title": "Cài bản vá",
        "text": "Tắt game, rồi giải nén cả thư mục bản vá vào thư mục chứa Daiteikoku.exe. Chạy Cai_dat.bat và đợi thông báo “Hoàn tất!”. Nếu giải nén ở nơi khác, trình cài đặt sẽ hỏi vị trí thư mục game. Các tệp gốc được sao lưu vào VietHoa_backup. Nếu Windows SmartScreen cảnh báo, chọn More info > Run anyway."
      },
      {
        "title": "Mở game bằng locale tiếng Nhật",
        "text": "Giống như bản gốc, game cần locale tiếng Nhật: chạy bằng Locale Emulator (Run in Japanese) hoặc đặt system locale của Windows là Japanese. Nếu không, game sẽ báo lỗi không đọc được tệp 大帝国.ain.",
        "url": "https://github.com/xupefei/Locale-Emulator/releases",
        "linkLabel": "Tải Locale Emulator ↗"
      },
      {
        "title": "Gỡ cài đặt",
        "text": "Chạy Go_cai_dat.bat để khôi phục các tệp gốc từ VietHoa_backup. Save tiếng Nhật tìm thấy khi cài được chép sẵn vào VietHoa_backup\\SaveData."
      }
    ],
    "series": "Dai"
  }
];
