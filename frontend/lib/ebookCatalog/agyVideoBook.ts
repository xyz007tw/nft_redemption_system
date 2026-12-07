import type { EBookProject } from '@/lib/ebookEngine';

/**
 * 旗艦破冰暢銷實戰教材：Zero-Code Viral Video Factory (AGY 對話流 × 短影音自動合成 × Buffer 全平台發片)
 * 定價：原價 $12 ｜ 2027 年前破冰優惠價 $9 ｜ VIP 全館月訂閱 $15/月 ｜ 同步合併收錄於 AI 頂配教材 $198 合輯
 * 試閱機制：第 1~2 章免費完整開放（含對話截圖圖解與入門提示詞），第 3~8 章付費解鎖
 */
export const AGY_VIDEO_EBOOK: EBookProject = {
  id: 'ebook-agy-video-001',
  author_wallet: '0xea693e358f1527f8aa6563c9f6ebd42e37ee14fc',
  author_name: 'CTO SEN (20年總工程師)',
  author_email: 'xyz007tw@gmail.com',
  author_cta_url: 'https://aitutor.vip/waia',
  author_line_id: 'xyz007tw',
  title_zh: '不寫程式！用聊天做出 24H 爆款短影音工廠：AGY 小白對話流 × 從腳本到 Buffer 自動發片實戰',
  title_zh_cn: '不写程序！用聊天做出 24H 爆款短视频工厂：AGY 小白对话流 × 从脚本到 Buffer 自动发片实战',
  title_en: 'Zero-Code Viral Video Factory: Build a 24/7 AI Short-Video & Buffer Autopilot Using Only Plain Chat',
  title_ja: 'コード不要！チャットだけで構築する24時間バズ短尺動画工場：AGY対話フロー×台本からBuffer自動投稿実践バイブル',
  title_vi: 'Không Cần Viết Mã! Xây Dựng Nhà Máy Video Ngắn Triệu View 24/7 Bằng Hội Thoại AGY & Lên Lịch Buffer',
  title_id: 'Pabrik Video Pendek Viral 24/7 Tanpa Kode: Alur Obrolan AGY Dari Naskah Hingga Publikasi Otomatis Buffer',
  subtitle_zh: 'my_video202605 短影音實戰截圖 × 圖表解說｜原價 $12・2027年前破冰價 $9（第 1~2 章免費試閱）',
  subtitle_zh_cn: 'my_video202605 短视频实战截图 × 图表解说｜原价 $12・2027年前破冰价 $9（第 1~2 章免费试阅）',
  subtitle_en: 'Illustrated AGY Chat Screenshots × System Diagrams | Reg. $12, Pre-2027 Special $9 (Chapters 1-2 Free Preview)',
  subtitle_ja: '実戦AGY対話スクリーンショット×図解｜定価$12・2027年前限定$9（第1〜2章無料公開）',
  subtitle_vi: 'Ảnh Hội Thoại AGY Thực Tế × Sơ Đồ Hệ Thống | Giá gốc $12, Ưu đãi trước 2027 chỉ $9 (Miễn phí Chương 1-2)',
  subtitle_id: 'Tangkapan Layar Dialog AGY × Diagram Sistem | Normal $12, Promo Pra-2027 $9 (Gratis Bab 1-2)',
  lang_pair: 'ZH_EN',
  theme_id: 'royal_gold',
  bilingual_mode: true,
  price_single_usdt: 9,
  price_original_usdt: 12,
  promo_until: '2027-01-01T00:00:00+08:00',
  promo_label_zh: '🔥 2027年前破冰價 $9',
  promo_label_en: '🔥 Pre-2027 Offer $9',
  price_monthly_sub_usdt: 15,
  free_preview_chapters: 2,
  status: 'APPROVED_PUBLISHED',
  cover_image_url: '/images/ebooks/agy-video/cover.png',
  r2_published_urls: {
    primary_url: 'https://nft1314.party/api/ebook/reader?bookId=ebook-agy-video-001',
    mirror_url: 'https://nft1314.party/ebook-store?book=ebook-agy-video-001',
    uploaded_at: '2026-11-29T08:55:00Z'
  },
  submitted_at: '2026-11-29T08:30:00Z',
  reviewed_at: '2026-11-29T08:55:00Z',
  review_note: '官方破冰暢銷新書（第1~2章免費試閱，2027年前優惠$9，同步合併於$198 AI頂配教材合輯）',
  created_at: '2026-11-29T08:00:00Z',
  updated_at: '2026-11-29T08:55:00Z',
  chapters: [
    {
      id: 'agy-vid-ch-1',
      title_zh: '第一章（免費試閱）：別再熬夜剪片了！為什麼「跟 AGY 聊天」就能長出 24H 短影音自動工廠？',
      title_zh_cn: '第一章（免费试阅）：别再熬夜剪片了！为什么“跟 AGY 聊天”就能长出 24H 短视频自动工厂？',
      title_en: 'Chapter 1 (Free Preview): Stop Editing Until Midnight—Why Plain Chat Is Your 24/7 Short-Video Factory',
      title_ja: '第1章（無料公開）：徹夜の動画編集は卒業！AGYとのチャットだけで24時間短尺動画工場が生まれる理由',
      title_vi: 'Chương 1 (Miễn Phí): Ngừng Thức Khuya Dựng Phim! Vì Sao Chat Với AGY Tạo Ra Nhà Máy Video Ngắn 24/7?',
      title_id: 'Bab 1 (Gratis): Berhenti Begadang Edit Video! Mengapa Chat Dengan AGY Menjadi Pabrik Video Pendek 24/7?',
      content_zh: `2026 年做社群流量，大家都知道 YouTube Shorts、TikTok、Instagram Reels 才是演算法紅利最大的地方。但 90% 的創作者撐不過兩個禮拜就放棄了——因為每天想腳本、錄旁白、拉剪映時間軸、對齊中英文字幕，光做 1 支 30 秒短影音就要耗掉 3 小時！如果要同時做 6 種語言搶攻全球市場，更是不可能的任務。

但在 Antigravity (AGY) 雙向對話工作區裡，我們在 my_video202605 實戰系統中已經跑通了一套完全顛覆傳統的「自然語言小白版」流水線：你不需要會 Premiere、剪映，更不需要寫 React 或 Python。你只要在對話框裡像跟導演溝通一樣說出你的需求，AGY 就會幫你串起四大自動化模組：
1. 腳本與 6 語系字幕引擎（GEMINI.md 憲法防呆）
2. 高能男女雙主播神經語音 + 自動去空白快節奏剪輯
3. Remotion 9:16 自動合成引擎（含 4K 主播畫中畫與導流 QR Code）
4. Cloudflare R2 雲端託管 + Buffer 全平台自動排程發片！

【小白複製即可用提示卡①】
「我完全不會剪輯也不會寫程式，但我想建立一條每天自動產出 9:16 社群短影音並排程發到 Buffer 的自動化流水線。在寫任何程式前，請先用白話文幫我拆解需要哪幾個步驟與資料夾，讓我確認後再開始動工。」

【20年架構師避坑提醒】千萬不要一開始就要求 AI「馬上算一支 4K 影片給我看」！先把目錄、腳本格式與硬體防護講清楚，後面才能日產數十支不卡死。`,
      content_zh_cn: `2026 年做社群流量，大家都知道 YouTube Shorts、TikTok、Instagram Reels 才是算法红利最大的地方。但 90% 的创作者撑不过两周就放弃了——光做 1 支 30 秒短视频就要耗掉 3 小时！

在 Antigravity (AGY) 双向对话工作区里，我们在 my_video202605 实战系统中跑通了“自然语言小白版”短视频自动流：不用学剪映也不用写代码，只要像跟导演聊天一样下达指令，AGY 就会自动串联四大模块：脚本与 6 语系字幕、高能男女双主播神经语音与去空白剪辑、Remotion 9:16 自动合成（含主播画中画与导流二维码）、以及 R2 云端托管 + Buffer 全平台排程发片！

【小白复制即可用提示卡①】
“我完全不会剪辑也不会写程序，但我想建立一条每天自动产出 9:16 社群短视频并排程发到 Buffer 的自动化流水线。在写任何程序前，请先用大白话帮我拆解需要哪几个步骤与文件夹，让我确认后再开始动工。”`,
      content_en: `Everyone knows YouTube Shorts, TikTok, and Instagram Reels hold the biggest organic reach in 2026. Yet 90% of creators burn out within two weeks—spending 3 hours per 30-second clip on scripting, recording, timeline editing, and subtitle alignment.

Inside an Antigravity (AGY) bidirectional workspace—proven daily in my_video202605—you do not need Premiere, CapCut, or coding skills. By chatting in plain English, AGY builds four automated pillars for you: 1. Multilingual Script & Subtitle Engine, 2. High-Energy Dual-Anchor Neural Voice with Silence Trimming, 3. Remotion 9:16 Auto-Rendering with Anchor PiP & QR Funnel, and 4. Cloud R2 + Buffer Multi-Platform Auto-Scheduling!

[Copy-Paste Beginner Prompt #1]
"I have zero video editing or coding experience, and I want to build an automated 9:16 short-video pipeline that publishes to Buffer daily. Before writing any code, explain the folders and 4 stages in plain English for my approval first."`,
      content_ja: `YouTubeショートやTikTok、Instagramリールは最大の集客チャネルですが、1本の編集に3時間かかり9割が挫折します。my_video202605で実証済みのAGY自然言語フローなら、編集ソフトもコードも不要。チャットで指示するだけで「6言語台本 → 高エネルギー男女AI音声 → Remotion 9:16自動合成 → Buffer自動予約投稿」の4工程が完成します。

【コピペ用プロンプト①】
「動画編集もプログラミングも未経験ですが、9:16のSNS短尺動画を自動生成してBufferへ予約投稿するパイプラインを作りたいです。コードを書く前にフォルダ構成と4ステップを日本語で提案してください。」`,
      content_vi: `Ai cũng biết YouTube Shorts, TikTok và Reels là mỏ vàng lưu lượng, nhưng 90% người làm bỏ cuộc vì mất 3 tiếng chỉ để dựng 1 video 30 giây. Với luồng hội thoại AGY đã kiểm chứng tại my_video202605, bạn chỉ cần trò chuyện tự nhiên để AI tự tạo 4 mô-đun: Kịch bản 6 ngôn ngữ -> Lồng tiếng MC Nam/Nữ tự cắt khoảng lặng -> Render dọc 9:16 tự động -> Đẩy lên Buffer!

[Câu Lệnh Mẫu #1]
"Tôi không biết dựng phim hay viết code, nhưng muốn xây dựng nhà máy tự động tạo video ngắn 9:16 và lên lịch đăng Buffer mỗi ngày. Hãy giải thích các bước và thư mục cần thiết bằng ngôn ngữ đơn giản trước khi viết code."`,
      content_id: `Semua orang tahu Shorts, TikTok, dan Reels adalah sumber trafik terbesar, tetapi 90% kreator menyerah karena butuh 3 jam untuk mengedit 1 video pendek. Dengan alur obrolan AGY di my_video202605, Anda cukup berbicara dengan bahasa biasa agar AI membangun 4 pilar otomatis: Naskah 6 Bahasa -> Suara Pembawa Acara Pria/Wanita Cepat -> Render 9:16 Otomatis -> Jadwal Buffer!

[Kartu Prompt Pemula #1]
"Saya tidak bisa mengedit video maupun coding, tetapi ingin membuat alur otomatis video pendek 9:16 yang terbit ke Buffer setiap hari. Jelaskan folder dan 4 tahapnya dengan bahasa sederhana sebelum menulis kode."`,
      image_url: '/images/ebooks/agy-video/ch1_diagram.png',
      image_caption: '圖 1-1｜傳統手動剪片地獄 vs. AGY 對話式 24H 短影音自動工廠 4 大模組對比圖',
      references: [
        { title: 'my_video202605 Promotional Hands-On Video Constitution (GEMINI.md Ch.10)', url: 'https://nft1314.party/ebook-store' }
      ]
    },
    {
      id: 'agy-vid-ch-2',
      title_zh: '第二章（免費試閱）：實戰起手式——小白三句話在 AGY 立下「影音憲法與防呆目錄」',
      title_zh_cn: '第二章（免费试阅）：实战起手式——小白三句话在 AGY 立下“影音宪法与防呆目录”',
      title_en: 'Chapter 2 (Free Preview): First Live Prompt—Setting Hardware Guardrails & Video Constitution in GEMINI.md',
      title_ja: '第2章（無料公開）：実践スターター——たった3行の会話でAGYに「動画憲法と安全フォルダ」を作らせる',
      title_vi: 'Chương 2 (Miễn Phí): Khởi Động Thực Chiến—3 Câu Lệnh Thiết Lập Hiến Pháp Video & Thư Mục An Toàn',
      title_id: 'Bab 2 (Gratis): Langkah Awal—3 Kalimat Untuk Membuat Konstitusi Video & Folder Aman Di AGY',
      content_zh: `做短影音自動化最容易踩的大坑有兩個：第一是「AI 每次算圖都把電腦顯卡跑爆當機」；第二是「影片畫面的文字大小不一、甚至跑出手機螢幕邊框外」。在 my_video202605 中，我們用最簡單的一招徹底根治——在動工前先讓 AGY 寫一份「影音最高憲法（GEMINI.md）」。

【對應 AGY 對話截圖① 解說】請看上方實戰畫面左側的紅框 ① ② ③：
• 標註 ①（小白輸入）：你只用三句話鎖死三個底線——「9:16 規格、算圖併發限制 1~2 條防爆顯存、主題庫與已拍歷史分開存放、先別動到舊檔」。
• 標註 ②（AGY 自動建檔）：AGY 自動寫入 GEMINI.md 並建立 topics.txt 與 used_topics.txt 去重水庫。
• 標註 ③（AI 驗收回報）：確認畫布 1080×1920 30fps、安全邊距 80px 與硬體併發防呆皆已寫入永久記憶。

從這一秒起，往後你叫 AGY 幫你產出第 10 支、第 100 支短影音，它全都會自動遵守你的排版邊距與硬體安全規範！

【小白複製即可用提示卡②】
「請幫我在根目錄建立影音規範檔 GEMINI.md，永久鎖定以下規則：1. 所有社群短影音皆為 1080x1920 (9:16) 30fps，左右保留 80px 安全邊距防止文字溢出；2. 影片算圖併發數嚴格限制在 1~2 執行緒保護電腦記憶體；3. 待拍主題放 topics.txt，拍完自動移入 used_topics.txt 絕不重複。建立完成請回報。」

🔒 【免費試閱結束！解鎖第 3～8 章（2027 年前破冰價只要 $9，或透過 $198 AI 頂配教材合輯免費全解鎖），立刻帶走 23 秒爆款腳本提示卡、去空白雙主播語音、Remotion 自動算圖與 Buffer 全自動發片實戰！】`,
      content_zh_cn: `做短视频自动化最容易踩的两个大坑：第一是“AI 每次算图把显卡跑爆当机”；第二是“文字跑出手机屏幕边框外”。在 my_video202605 中，我们动工前先让 AGY 写好一份“影音最高宪法（GEMINI.md）”，永久锁死 1080×1920 安全边距、并发数 1~2 防爆显存以及主题去重水库！

【小白复制即可用提示卡②】
“请帮我在根目录建立影音规范档 GEMINI.md，永久锁定以下规则：1. 所有社群短视频皆为 1080x1920 (9:16) 30fps，左右保留 80px 安全边距防止文字溢出；2. 影片算图并发数严格限制在 1~2 线程保护电脑内存；3. 待拍主题放 topics.txt，拍完自动移入 used_topics.txt 绝不重复。”

🔒 【免费试阅结束！2027 年前破冰价只需 $9 即可解锁第 3~8 章完整对话截图、图解与全套小白提示卡！】`,
      content_en: `Two traps ruin beginner AI video pipelines: crashing your GPU/RAM during rendering, and ugly text overflowing phone margins. In my_video202605, we prevent both before rendering a single frame by asking AGY to write a permanent Video Constitution (GEMINI.md).

[AGY Screenshot #1 Walkthrough] Follow callouts ①, ②, and ③ above:
• Callout ① (Your Prompt): Lock 9:16 vertical format, cap render concurrency to 1–2 threads, and separate pending vs. used topics.
• Callout ② (AGY Tools): AGY writes GEMINI.md and scaffolds topics.txt + used_topics.txt cleanly.
• Callout ③ (Verification): Safe 80px margins and VRAM limits are now permanently enforced on every future run!

[Copy-Paste Beginner Prompt #2]
"Create GEMINI.md at the workspace root with permanent video rules: 1. All short videos are 1080x1920 (9:16) 30fps with 80px safe margins; 2. Cap render concurrency to 1-2 threads to protect GPU/RAM; 3. Read topics from topics.txt and move finished topics to used_topics.txt to guarantee zero duplicates."

🔒 [Unlock Chapters 3–8 for just $9 Pre-2027 Promo (or Free inside the $198 AI Master Course Bundle) to get Viral Script Prompts, Snappy Dual-Voice Setup, Remotion Rendering & Buffer Auto-Publishing!]`,
      content_ja: `動画自動化で初心者が最もハマる罠は「PCメモリ不足によるクラッシュ」と「スマホ画面からの文字はみ出し」です。作業前にAGYへ「動画憲法（GEMINI.md）」を作成させ、1080x1920・80px安全余白・並列数1〜2・トピック重複防止を永久ロックします。

【コピペ用プロンプト②】
「GEMINI.mdを作成し、1. 1080x1920(9:16) 30fps・左右80px余白、2. レンダリング並列数は1〜2スレッドに制限、3. topics.txtから使用済みをused_topics.txtへ移動し重複禁止、を永久ルール化してください。」`,
      content_vi: `Hai lỗi lớn nhất khi tự động hóa video là tràn RAM/GPU gây treo máy và chữ bị tràn khỏi màn hình điện thoại. Hãy yêu cầu AGY viết Hiến pháp Video GEMINI.md ngay từ đầu để khóa cứng khổ dọc 1080x1920, lề an toàn 80px, giới hạn 1-2 luồng render và chống trùng chủ đề!

[Câu Lệnh Mẫu #2]
"Tạo file GEMINI.md khóa cứng quy tắc: 1. Video dọc 1080x1920 30fps lề an toàn 80px; 2. Giới hạn 1-2 luồng render để bảo vệ máy; 3. Đọc chủ đề từ topics.txt và chuyển chủ đề đã làm sang used_topics.txt."`,
      content_id: `Dua kesalahan terbesar pemula saat otomatisasi video adalah GPU/RAM crash dan teks terpotong di layar HP. Minta AGY menulis Konstitusi Video GEMINI.md sejak awal untuk mengunci format 1080x1920, margin aman 80px, batas 1-2 thread render, serta riwayat anti-duplikasi topik!

[Kartu Prompt Pemula #2]
"Buat file GEMINI.md dengan aturan permanen: 1. Video 1080x1920 30fps dengan margin aman 80px; 2. Batasi concurrency render ke 1-2 thread agar PC aman; 3. Pindahkan topik selesai dari topics.txt ke used_topics.txt."`,
      image_url: '/images/ebooks/agy-video/ch2_agy_chat.png',
      image_caption: '圖 2-1｜AGY 對話截圖① × 架構圖解：三句白話文鎖定 9:16 安全邊距與防當機憲法',
      references: [
        { title: 'Remotion Best Practices & Concurrency Performance Tuning', url: 'https://www.remotion.dev/docs/performance' }
      ]
    },
    {
      id: 'agy-vid-ch-3',
      title_zh: '第三章：雙向設計爆款腳本——逼出「23 秒高完播」短影音對白與 6 語系字幕',
      title_zh_cn: '第三章：双向设计爆款脚本——逼出“23 秒高完播”短视频对白与 6 语系字幕',
      title_en: 'Chapter 3: Scripting 23-Second Viral Hooks & 6-Language Subtitles via Bidirectional Chat',
      title_ja: '第3章：23秒完全視聴を狙うバズ台本と6言語字幕をAGYとの対話で一気に引き出す技術',
      title_vi: 'Chương 3: Thiết Kế Kịch Bản 23 Giây Giữ Chân Người Xem & Phụ Đề 6 Ngôn Ngữ Qua Hội Thoại AGY',
      title_id: 'Bab 3: Merancang Naskah Viral 23 Detik & Subtitle 6 Bahasa Melalui Obrolan Dua Arah AGY',
      content_zh: `短影音前 3 秒沒抓住注意力，觀眾手指一滑就走了！許多新手叫 AI 寫腳本，寫出來都是「大家好，今天我們要介紹一款軟體，第一步請在下載頁點擊...」——這種唸課本語氣在 Shorts 與 TikTok 上完播率幾乎是零。

透過與 AGY 的雙向對話調校，我們把每支短影音壓縮成「**5 步驟 × 每步 18~24 字 × 總長 23 秒**」的黃金衝擊節奏，改用主動強鉤子句型：「看好了！直接下載免安裝版，小於一 MB、隨插即用！」、「點兩下秒開！絕不殘留垃圾登錄檔！」，並由 AGY 一次產出繁中、簡中、英、日、越、印 6 大語系在地化字幕 JSON，直接餵給後端影片模板。

【小白複製即可用提示卡③】
「請針對我的主題，改寫成 5 個步驟的男女雙主播短影音腳本 JSON。嚴格要求：禁止教科書式開頭，第 1 句必須 3 秒吸睛；每句控制在 18~24 字內方便快節奏朗讀；並同步轉譯成繁中、簡中、英文、日文、越南文、印尼文 6 語系字幕欄位。」`,
      content_zh_cn: `短视频前 3 秒没抓住注意力，观众手指一滑就走了！透过与 AGY 双向调校，我们把每支短视频压缩成“5 步骤 × 每步 18~24 字 × 总长 23 秒”的高冲击节奏，改用“看好了！点两下秒开！”等主动强钩子，并一次输出 6 语系本地化字幕 JSON。

【小白复制即可用提示卡③】
“请针对我的主题，改写成 5 个步骤的男女双主播短视频脚本 JSON。严格要求：禁止教科书式开头，第 1 句必须 3 秒吸睛；每句控制在 18~24 字内；并同步转译成 6 大语系字幕。”`,
      content_en: `If your first 3 seconds sound like a boring textbook ("Hello everyone, today I will introduce..."), viewers swipe away instantly. Through bidirectional prompting in AGY, we compress tutorials into a punchy **5-Step × 23-Second High-Retention Script** using active hooks ("Look here! Double-click to launch with zero registry junk!") and output localized 6-language subtitle JSON in one shot.

[Copy-Paste Beginner Prompt #3]
"Rewrite this topic into a 5-step dual-anchor short-video JSON script. Strict rules: no boring textbook intros, start with a 3-second viral hook, keep each line crisp for fast delivery, and generate native 6-language subtitle fields (zh-TW, zh-CN, en-US, ja-JP, vi-VN, id-ID)."`,
      content_ja: `冒頭3秒で「こんにちは、今日は紹介します」と教科書読みした瞬間にスワイプされます。AGYへ「5ステップ・総尺23秒・冒頭3秒フック必須・6言語字幕JSON同時出力」を指示することで、完全視聴率を劇的に引き上げます。`,
      content_vi: `Nếu 3 giây đầu nghe như đọc sách giáo khoa, người xem sẽ lướt qua ngay! Hãy yêu cầu AGY nén kịch bản thành 5 bước dẫn dắt ngắn gọn tổng thời lượng 23 giây với câu mở đầu gây sốc và xuất đồng thời phụ đề 6 ngôn ngữ chuẩn JSON.`,
      content_id: `Jika 3 detik pertama terdengar seperti membaca buku teks, penonton langsung menggeser layar! Minta AGY memadatkan naskah menjadi 5 langkah cepat berdurasi total 23 detik dengan hook tajam dan output subtitle 6 bahasa dalam satu JSON.`,
      image_url: '/images/ebooks/agy-video/ch3_script_6lang.png',
      image_caption: '圖 3-1｜AGY 對話截圖② × 23 秒高完播短影音腳本與 6 語系字幕結構圖',
      references: [
        { title: 'YouTube Creators: Short-Form Audience Retention & 3-Second Hooks', url: 'https://www.youtube.com/creators/' }
      ]
    },
    {
      id: 'agy-vid-ch-4',
      title_zh: '第四章：告別慵懶機器人腔！自然語言串接高能男女雙主播配音與「去空白」快節奏剪輯',
      title_zh_cn: '第四章：告别慵懒机器人腔！自然语言串联高能男女双主播配音与“去空白”快节奏剪辑',
      title_en: 'Chapter 4: Killing the Sleepy Robot Voice—High-Energy Dual-Anchor Neural Voice & Silence Trimming',
      title_ja: '第4章：眠たいロボット音声を卒業！高エネルギー男女ペア音声×無音カット自動編集フロー',
      title_vi: 'Chương 4: Tạm Biệt Giọng Robot Lờ Đờ! Lồng Tiếng MC Nam/Nữ Năng Lượng Cao & Cắt Khoảng Lặng Tự Động',
      title_id: 'Bab 4: Tinggalkan Suara Robot Lesu! Dubbing Pembawa Acara Pria/Wanita Energik & Potong Hening Otomatis',
      content_zh: `這是最真實也最關鍵的實戰經驗！一開始我們用免費網頁版 TTS 合成語音，結果聽起來「慢吞吞、說話太慵懶」，每一句標點符號後面還拖著長長的死寂空白，整支片拖到 45 秒讓人想關掉。

我們在對話框直接點出痛點：「說話太慵懶了，改用高能男女雙主播神經語音並把空白停頓剪掉！」AGY 立刻幫我們改寫成：
1. **本機零成本高能神經雙主播**（Windows OneCore Neural 女聲 Yating ＋ 男聲 Zhiwei，自然抑揚頓挫、免外網 API 費用、零 403 阻擋）
2. **FFmpeg silenceremove 自動去死寂 ＋ 1.22x 明快語速**
3. **換人講話僅留 0.22 秒自然呼吸停頓**，直接把 45 秒拖沓音軌濃縮成 **23.4 秒高張力網紅節奏**！

【小白複製即可用提示卡④】
「請幫我寫一支自動配音腳本：使用本機神經男女雙主播語音輪流朗讀 5 個步驟，並用 FFmpeg 自動剪除句子間多餘的空白停頓（silenceremove），語速微調至 1.22 倍，男女換人之間只留 0.22 秒停頓，最後把每段精準秒數回寫進 props.json 讓畫面與聲音 100% 同步。」`,
      content_zh_cn: `声音决定 70% 的完播率！淘汰平淡慢吞吞的网页机翻音，改用高能男女双主播神经语音 + FFmpeg silenceremove 自动剪除空白停顿 + 1.22x 明快语速 + 0.22 秒换气接力，把 45 秒拖沓音轨直接浓缩为 23.4 秒高张力网红节奏！

【小白复制即可用提示卡④】
“请帮我写一支自动配音脚本：使用本机神经男女双主播语音轮流朗读 5 个步骤，并用 FFmpeg 自动剪除多余空白停顿（silenceremove），语速微调至 1.22 倍，换人只留 0.22 秒停顿，最后把每段精准秒数回写进 props.json。”`,
      content_en: `Audio energy drives 70% of short-video retention! Free web TTS often sounds drowsy and drags with long silent gaps after every comma. By telling AGY directly "The voice sounds too lazy—switch to energetic dual-anchor neural voices and strip all dead air!", AGY upgrades the pipeline to:
1. Local high-energy Neural Female + Male anchors ($0 API cost, zero rate limits)
2. FFmpeg silenceremove + 1.22x lively tempo
3. Tight 0.22s speaker transitions—shrinking a sluggish 45s read into a razor-sharp 23.4s viral pace!

[Copy-Paste Beginner Prompt #4]
"Build an automated dual-anchor voice script alternating energetic female and male neural voices across our 5 steps. Use FFmpeg silenceremove to trim dead pauses, apply 1.22x energetic tempo with 0.22s handoff gaps, and save exact step durations back into props.json for frame-perfect sync."`,
      content_ja: `完走率の7割は音声のテンポで決まります。眠たい機械音声を廃止し、AGYに「男女ニューラル音声の掛け合い＋FFmpegのsilenceremoveで無音区間を自動カット＋1.22倍速＋0.22秒の自然な間」を指示することで、45秒のダラダラ音声を23.4秒の爆速テンポへ劇的改善できます。`,
      content_vi: `Âm thanh quyết định 70% tỷ lệ xem hết video! Thay vì giọng đọc máy buồn ngủ, hãy yêu cầu AGY chuyển sang giọng MC Nam/Nữ năng lượng cao, dùng FFmpeg silenceremove cắt sạch khoảng lặng chết với tốc độ 1.22x và khoảng nghỉ chuyển lời chỉ 0.22 giây!`,
      content_id: `Energi suara menentukan 70% retensi penonton! Tinggalkan suara robot yang lamban—minta AGY memakai suara neural pria/wanita energik, potong jeda kosong otomatis dengan FFmpeg silenceremove pada tempo 1.22x dan jeda antar pembicara 0,22 detik!`,
      image_url: '/images/ebooks/agy-video/ch4_voice_pacing.png',
      image_caption: '圖 4-1｜AGY 對話截圖③ × 高能雙主播神經語音 + FFmpeg 去空白快節奏調校流程',
      references: [
        { title: 'FFmpeg Audio Filters: silenceremove & atempo Documentation', url: 'https://ffmpeg.org/ffmpeg-filters.html' }
      ]
    },
    {
      id: 'agy-vid-ch-5',
      title_zh: '第五章：不會剪映也能日產十片——指揮 AGY 用程式模板自動合成 9:16 影音與主播畫中畫',
      title_zh_cn: '第五章：不会剪映也能日产十片——指挥 AGY 用程序模板自动合成 9:16 影音与主播画中画',
      title_en: 'Chapter 5: Zero Timeline Editing—Directing AGY to Render 9:16 Videos with Anchor PiP & QR Codes',
      title_ja: '第5章：動画編集ソフト不要！AGYにRemotionテンプレートで9:16動画・ワイプ・QRコードを自動合成させる',
      title_vi: 'Chương 5: Không Cần CapCut Vẫn Ra 10 Video/Ngày—Chỉ Huy AGY Tự Động Render 9:16 Kèm MC & Mã QR',
      title_id: 'Bab 5: Tanpa CapCut Tetap Produksi 10 Video/Hari—Arahkan AGY Merender 9:16 Dengan Host PiP & QR Code',
      content_zh: `當你的腳本、配音與步驟圖片都準備好後，為什麼我們不用人工開剪映拉軌道？因為用 **Remotion（程式化影音引擎）** 搭配 AGY，影片就變成了一張「數據驅動的自動模板」——以後你只要換掉 JSON 裡的主題文字和圖卡，按下執行鍵，30 秒就能吐出一支全新 1080×1920 高清 MP4！

在 my_video202605 的 BatchTemplate6 實戰架構中，你只要用白話文跟 AGY 說清楚 5 個視覺區塊：
• **頂部標題膠囊**：亮眼高對比大字，鎖住主題記憶。
• **右上角 4K 雙主播圓框（190×190）**：隨男女聲發言自動切換人物、發光顏色（女聲粉紅 / 男聲天藍）與兩側 3 柱跳動音波 EQ。
• **中央步驟圖解視窗**：嚴守 80px 安全邊距，隨語音進度自動切換步驟畫面。
• **左下角雙語字幕卡（寬度 68%）**：逐字彈跳進場，絕對不跑出框外。
• **右下角專屬導流 QR Code**：讓看影片的觀眾隨手一掃就進入你的官網或電子書頁！
再加上 ` + 'calculateMetadata' + ` 動態計算總幀數，音檔幾秒影片就剛好幾秒，徹底杜絕片尾黑屏！

【小白複製即可用提示卡⑤】
「請幫我用 Remotion 建立一支 9:16 短影音模板：依據 props.json 的每段 durationSec 自動計算總長度避免片尾黑屏；畫面配置上方標題、中間步驟圖卡、右上角隨發言人自動切換的圓形主播與跳動 EQ 音波、左下雙語字幕、右下導流 QR Code。算圖請限制 concurrency=2 保護顯卡，完成後直接幫我開啟 MP4 預覽。」`,
      content_zh_cn: `用 Remotion 搭配 AGY，影片就变成数据驱动的自动模板！换掉 JSON 里的文字与图卡，30 秒吐出全新 1080×1920 高清 MP4：顶部标题、右上 4K 双主播圆框与跳动音波、中央步骤图、左下双语字幕、右下导流二维码，再搭配 calculateMetadata 动态对齐音轨，片尾零黑屏！

【小白复制即可用提示卡⑤】
“请帮我用 Remotion 建立一支 9:16 短视频模板：依据 props.json 每段秒数自动计算总长度避免片尾黑屏；配置上方标题、中间图卡、右上角双主播与音波 EQ、左下双语字幕、右下导流二维码，限制 concurrency=2 算图并打开预览。”`,
      content_en: `Why stop dragging clips in CapCut? With **Remotion** guided by AGY, your video becomes a data-driven factory: swap the JSON text and step slides, hit run, and get a crisp 1080×1920 MP4 in seconds—complete with top headline pill, auto-switching 4K Female/Male anchor PiP with live EQ bars, safe-margin step UI slides, animated bilingual captions, a conversion QR code, and dynamic calculateMetadata so video length matches audio to the exact frame!

[Copy-Paste Beginner Prompt #5]
"Build a 9:16 Remotion template driven by props.json with dynamic calculateMetadata so duration matches the audio cleanly. Layout: top title pill, center step UI card, top-right circular anchor PiP with color-coded glow and EQ bars, bottom-left bilingual captions, and bottom-right QR code. Render with concurrency=2 and open the MP4 for preview."`,
      content_ja: `AGY×Remotionなら、JSONの文章と画像を差し替えるだけで30秒後に1080×1920の高画質MP4が完成します。男女自動切替4Kワイプ・躍動するEQ波形・二言語字幕・QRコード導線・音声尺に完全一致する動的フレーム計算まで、すべて自然言語で指示可能です。`,
      content_vi: `Với Remotion kết hợp AGY, video trở thành khuôn mẫu tự động chạy bằng dữ liệu JSON: chỉ cần thay chữ và ảnh, sau 30 giây sẽ xuất ra MP4 dọc 1080×1920 đầy đủ MC Nam/Nữ 4K tự đổi màu viền, sóng nhạc EQ, phụ đề song ngữ và mã QR kéo khách!`,
      content_id: `Dengan Remotion yang diarahkan AGY, video menjadi cetakan otomatis berbasis JSON: cukup ganti teks dan gambar langkah, dalam 30 detik keluar MP4 1080×1920 lengkap dengan host 4K berganti otomatis, gelombang EQ, subtitle dwibahasa, dan QR Code konversi!`,
      image_url: '/images/ebooks/agy-video/ch5_remotion_render.png',
      image_caption: '圖 5-1｜AGY 對話截圖④ × Remotion 9:16 數據驅動自動算圖與雙主播畫中畫架構',
      references: [
        { title: 'Remotion calculateMetadata Dynamic Duration API', url: 'https://www.remotion.dev/docs/calculate-metadata' }
      ]
    },
    {
      id: 'agy-vid-ch-6',
      title_zh: '第六章：打通雲端託管與社群排程——影片自動上傳 R2 並推播至 Buffer 全平台發片',
      title_zh_cn: '第六章：打通云端托管与社群排程——影片自动上传 R2 并推播至 Buffer 全平台发片',
      title_en: 'Chapter 6: Cloud Hosting to Social Feeds—Auto-Uploading MP4s to R2 & Scheduling via Buffer',
      title_ja: '第6章：クラウド配信とSNS自動投稿の開通——R2へ自動アップロードしBufferで全SNSへ予約配信',
      title_vi: 'Chương 6: Thông Suốt Đám Mây & Mạng Xã Hội—Tự Động Tải Video Lên R2 & Lên Lịch Buffer Đa Nền Tảng',
      title_id: 'Bab 6: Cloud Ke Media Sosial—Unggah Otomatis MP4 Ke R2 & Jadwalkan Ke Semua Kanal Buffer',
      content_zh: `影片算圖完存在自己電腦硬碟裡是不會帶來流量的！要讓短影音 24 小時自動飛向全球 YouTube Shorts、Instagram Reels、Facebook Reels 與 TikTok，只需兩個關鍵銜接（對應 my_video202605 的 scripts/upload-to-r2.js 與 scripts/publish-pipeline.js）：

1. **Cloudflare R2 免流量費雲端託管**：Buffer API 需要一個公開可讀取的影片網址（MP4 URL）。請 AGY 寫好上傳器，影片一算完立刻秒傳到 R2 取得直連網址。
2. **Buffer 自動組裝貼文與多時區排程**：自動優先採用 AI 翻譯好的各語系爆款標題、自動帶入你設定在 V2 目錄的導流說明欄（Bio CTA）與 Hashtags，送進 Buffer 排程佇列。
3. **安全與熔斷保護**：Access Token 與 R2 金鑰全部隔離在獨立設定檔絕不上傳 Git；所有網路請求強制加上 60 秒超時與 3 次指數退避重試，並先用「單支測試模式」發 1 支進 Buffer 驗收成功！

【小白複製即可用提示卡⑥】
「請幫我寫一支自動發片腳本：把算好的 MP4 自動上傳至 Cloudflare R2 取得公開網址，接著讀取對應語系的 AI 標題與 bio.txt 說明欄，透過 Buffer API 排程推播到我的社群頻道。請將所有金鑰放獨立設定檔保護、加上 60 秒超時重試機制，並先跑 1 支測試影片確認成功進入 Buffer 佇列。」`,
      content_zh_cn: `影片算好存在本地不会带来流量！透过 upload-to-r2.js 自动上传 Cloudflare R2 获取直连网址，再经由 post-to-buffer.js 自动组装各语系标题、标签与导流说明栏送进 Buffer 全平台排程队列，并加上 60 秒超时熔断与单支验证测试！

【小白复制即可用提示卡⑥】
“请帮我写一支自动发片脚本：把算好的 MP4 自动上传至 Cloudflare R2 取得公开网址，接着读取对应语系的 AI 标题与 bio.txt 说明栏，透过 Buffer API 排程推播到我的社群频道。请将密钥放独立设定档保护，先跑 1 支测试确认成功进入 Buffer。”`,
      content_en: `MP4 files sitting on your hard drive earn zero views. Connecting scripts/upload-to-r2.js and scripts/publish-pipeline.js lets AGY push every rendered short straight to global YouTube Shorts, Instagram Reels, and Facebook queues via Buffer:
1. Upload MP4 to Cloudflare R2 (zero egress fees) to obtain a clean public media URL.
2. Assemble localized AI titles, hashtags, and your Bio CTA link automatically.
3. Isolate API tokens securely, enforce a 60s hard timeout with 3 exponential retries, and run a 1-video verification test first!

[Copy-Paste Beginner Prompt #6]
"Build a publishing script that uploads rendered MP4s to Cloudflare R2 for a public URL, pairs the video with its localized AI title and bio.txt CTA, and schedules it via the Buffer API. Keep tokens in an isolated config file, enforce a 60s timeout with retries, and verify with 1 test video first."`,
      content_ja: `ローカルに保存されたMP4は集客を生みません。Cloudflare R2へ自動アップロードして公開URLを取得し、多言語AIタイトルと導線リンク（bio.txt）を自動結合してBuffer APIの予約キューへ流し込みます。まずは1本だけテスト送信して成功を確認するのが鉄則です。`,
      content_vi: `Video nằm trong ổ cứng sẽ không mang lại khách hàng! Hãy yêu cầu AGY tự động tải MP4 lên Cloudflare R2 lấy đường dẫn công khai, ghép tiêu đề AI theo từng ngôn ngữ cùng liên kết Bio CTA rồi đẩy thẳng vào hàng đợi Buffer API với cơ chế tự thử lại khi rớt mạng.`,
      content_id: `File MP4 di laptop tidak akan menghasilkan trafik! Minta AGY mengunggah MP4 ke Cloudflare R2 untuk mendapat URL publik, menggabungkannya dengan judul AI multibahasa dan CTA bio, lalu menjadwalkannya lewat Buffer API dengan uji coba 1 video terlebih dahulu.`,
      image_url: '/images/ebooks/agy-video/ch6_r2_buffer.png',
      image_caption: '圖 6-1｜AGY 對話截圖⑤ × Cloudflare R2 託管與 Buffer 全平台自動排程發片架構',
      references: [
        { title: 'Cloudflare R2 Zero-Egress Object Storage Docs', url: 'https://developers.cloudflare.com/r2/' },
        { title: 'Buffer Developer API Documentation', url: 'https://buffer.com/developers' }
      ]
    },
    {
      id: 'agy-vid-ch-7',
      title_zh: '第七章：全流程「AGY 對話截圖 × 系統圖表」全景地圖 ＋ 小白複製提示庫 ＋ 防卡死看門狗',
      title_zh_cn: '第七章：全流程“AGY 对话截图 × 系统图表”全景地图 ＋ 小白复制提示库 ＋ 防卡死看门狗',
      title_en: 'Chapter 7: End-to-End Visual Master Map, Copy-Paste Prompt Vault & Auto-Healing Watchdog',
      title_ja: '第7章：全工程パーフェクトマップ＋初心者コピペ用プロンプト集＋フリーズ自動復旧ウォッチドッグ',
      title_vi: 'Chương 7: Bản Đồ Toàn Quy Trình + Kho Câu Lệnh Mẫu Cho Người Mới + Chó Canh Cổng Chống Treo Máy',
      title_id: 'Bab 7: Peta Visual Menyeluruh + Gudang Prompt Pemula + Watchdog Anti-Macet Otomatis',
      content_zh: `將第二章到第六章串成一條「**按下開關就能去睡覺的 24H 短影音印鈔工廠**」，最後一塊工業級拼圖就是 **看門狗與自動糾錯（Watchdog & QA Auto-Healer）**！

在 my_video202605 中（參照 scripts/pipeline_watchdog.py 與 Axis C QA 查核機制），我們用自然語言叫 AGY 加上兩道守護：
1. **30 秒心跳巡檢 ＋ 5 分鐘熔斷重啟**：如果某支影片算圖或上傳卡住超過 300 秒沒有新檔案產出，看門狗自動終止死鎖進程並重啟，絕不傻等一整夜。
2. **每日發片完自動對帳（Expected vs. Found）**：如果今天預期要發 10 支片，結果因為 API 短暫限流只成功 9 支，系統立刻在背景把漏掉的那 1 支補發完成！

【全自動短影音總控＋看門狗一鍵提示卡⑦】
「請幫我寫一支每日總控腳本，依序自動執行：1. 檢查 topics.txt 水位，剩不到 6 條自動去重補滿；2. 產出 6 語系短影音腳本；3. 神經雙主播去空白配音；4. Remotion 9:16 自動算圖；5. 上傳 R2 並排程至 Buffer；6. 全程掛載背景看門狗（超過 300 秒無進度自動重啟），最後輸出預期與實際發佈對帳報告，缺片自動補發。」`,
      content_zh_cn: `将前面五个环节串成“按下开关就能去睡觉的 24H 短视频工厂”，最后一块拼图就是看门狗（Watchdog）与自动补发对账！超过 300 秒无产出自动重启进程、每日跑完核对预期与实际发片数，缺 1 补 1！

【全自动短视频总控＋看门狗一键提示卡⑦】
“请帮我写一支每日总控脚本，依序执行：补足题库 -> 产 6 语系脚本 -> 神经双主播去空白配音 -> Remotion 算图 -> 上传 R2 与 Buffer 排程，并挂载 300 秒超时重启看门狗与漏发自动补发机制。”`,
      content_en: `To turn Chapters 2–6 into a true "press start and go to sleep" video factory, add one final industrial safeguard proven in my_video202605 (scripts/pipeline_watchdog.py):
1. **30s Heartbeat Watchdog (300s Hard Reset)**: If a render or upload stalls for over 5 minutes with no new file output, kill and restart cleanly.
2. **End-of-Day QA Audit**: Compare Expected vs. Published video counts and auto-heal any missed Buffer post!

[Master Video Orchestrator Prompt #7]
"Create a daily master runner that sequentially: 1. Replenishes topics.txt when low; 2. Generates 6-language scripts; 3. Synthesizes silence-trimmed dual-anchor audio; 4. Renders 9:16 Remotion MP4s; 5. Uploads to R2 & schedules to Buffer; 6. Runs a background watchdog (auto-restart if idle >300s) and reconciles expected vs. published counts."`,
      content_ja: `「ボタンを押して寝るだけ」の完全自動化を完成させる最後のピースが、ウォッチドッグ監視（pipeline_watchdog.py）です。300秒以上停止したプロセスを自動再起動し、配信漏れがあれば自動でリトライ補完する総控スクリプトをAGYに作らせます。`,
      content_vi: `Mảnh ghép cuối cùng để bạn bấm nút rồi đi ngủ là Watchdog giám sát 30 giây/lần: nếu render hoặc tải lên bị treo quá 300 giây sẽ tự khởi động lại, và cuối ngày tự đối soát số video thiếu để bù ngay lập tức!`,
      content_id: `Kepingan terakhir agar Anda bisa tidur nyenyak saat pabrik berjalan adalah Watchdog: memantau tiap 30 detik, otomatis merestart proses macet >300 detik, dan menambal video yang gagal terbit di akhir hari!`,
      image_url: '/images/ebooks/agy-video/ch7_master_map.png',
      image_caption: '圖 7-1｜五步打通 AGY 對話設計 -> 腳本語音 -> 算圖 -> Buffer 發片與 Watchdog 看門狗全景圖',
      references: [
        { title: 'my_video202605 Pipeline Watchdog & Axis C Auto-Healer Architecture', url: 'https://nft1314.party/ebook-store' }
      ]
    },
    {
      id: 'agy-vid-ch-8',
      title_zh: '第八章：短影音自動流變現閉環——把播放量轉成 $9 破冰書、$198 教材與 25% 聯盟裂變',
      title_zh_cn: '第八章：短视频自动流变现闭环——把播放量转成 $9 破冰书、$198 教材与 25% 联盟裂变',
      title_en: 'Chapter 8: Monetizing Every View—Turning Automated Shorts into $9 Tripwires, $198 Bundles & 25% Viral Commissions',
      title_ja: '第8章：再生回数を収益に変える完全ループ——$9入門書・$198全集・25%アフィリエイト拡散設計',
      title_vi: 'Chương 8: Chuyển Lượt Xem Thành Tiền—Phễu Sách $9, Bộ Khóa Học $198 & Hoa Hồng Liên Kết 25%',
      title_id: 'Bab 8: Monetisasi Setiap Tayangan—Mengubah Video Pendek Menjadi Corong $9, Paket $198 & Afiliasi 25%',
      content_zh: `沒有接上商業漏斗的短影音，播放量再高也只是在幫平台打工！我們之所以把這本實戰手冊定價在 **2027 年前破冰價 \$9（原價 \$12）**，背後正是國際行銷最經典的 **「三層變現火箭漏斗」**，你也可以直接複製到自己的事業裡：

1. **第一層（免費吸客引擎）**：靠 AGY + Buffer 每天在多國社群自動發佈 9:16 教學短影音，畫面右下角常駐導流 QR Code，說明欄導向「免費試閱第 1～2 章」。
2. **第二層（\$9 零阻力破冰轉換）**：觀眾看懂對話截圖與圖解後，用不到一杯咖啡＋餐點的 **\$9** 輕鬆解鎖全書，成為你的高信任度付費學員；或直接升級 **\$198 AI 頂配教材終身旗艦合輯**（同步免費獲得 Zero-Code 三部曲全套＋10 門實戰課＋贈送萬商廣告系統一年）。
3. **第三層（25% 聯盟人脈複利裂變）**：每位學員在書櫃都能一鍵複製專屬推廣連結，分享短影音幫你賣書即可自動分潤 **25%**（10% 級差 + 10% 對等 + 5% 全球領袖分紅）！

現在，你已經掌握了「**SEO/GEO 長文案流（馬拉松） × 短影音自動工廠（短跑衝刺） × 25% 人脈裂變**」的完整藍圖。打開你的 AGY 對話框，貼上第一章的第一句白話文，開始打造你的 24H 自動來客印鈔機吧！`,
      content_zh_cn: `没有接上商业漏斗的短视频，播放量再高也只是在帮平台打工！结合“短影音 24H 引流 -> $9 破冰书零阻力成交 -> 升级 $198 顶配教材全集 -> 25% 联盟裂变”三层火箭漏斗，让每一支自动发出去的短视频都成为你的 24H 无人业务员！`,
      content_en: `Views without a monetization funnel just make social platforms rich. Notice the **3-Stage Rocket Funnel** built right into this book—which you can replicate for your own brand:
1. **Stage 1 (24/7 Automated Shorts)**: Daily Buffer videos with an embedded QR code driving viewers into Free Chapters 1–2.
2. **Stage 2 ($9 Zero-Friction Tripwire)**: Readers unlock the full blueprint for $9 (Pre-2027 Special, Reg. $12) or upgrade directly to the **$198 AI Master Course Bundle** (which includes both Zero-Code books free!).
3. **Stage 3 (25% Viral Affiliate Flywheel)**: Every reader gets a 1-click referral link earning 25% commissions across every sale.

Open AGY, paste Prompt #1, and launch your 24/7 Viral Video Factory today!`,
      content_ja: `収益導線のない動画再生はプラットフォームのために働くだけです。「24時間自動短尺動画 → 第1〜2章無料体験 → 2027年前限定$9での即時成約 → $198全集アップセル＆25%紹介報酬循環」の3段ロケット設計で、全自動収益システムを完成させましょう！`,
      content_vi: `Lượt xem không có phễu bán hàng chỉ là làm thuê cho nền tảng! Áp dụng Phễu Tên Lửa 3 Tầng: Video ngắn tự động 24/7 -> Đọc miễn phí Chương 1-2 -> Chốt đơn phá băng chỉ $9 -> Nâng cấp bộ $198 & kích hoạt mạng lưới hoa hồng 25%!`,
      content_id: `Penayangan tanpa corong monetisasi hanyalah bekerja gratis untuk platform! Terapkan Corong Roket 3 Tahap: Video pendek otomatis 24/7 -> Baca gratis Bab 1-2 -> Pembelian tanpa hambatan $9 -> Upgrade paket $198 & jaringan afiliasi 25%!`,
      image_url: '/images/ebooks/agy-video/ch8_monetization.png',
      image_caption: '圖 8-1｜短影音自動流變現三層火箭：24H 泛流量 ➔ $9 破冰書 ➔ $198 合輯與 25% 裂變飛輪',
      references: [
        { title: 'WeiXiang 25% Affiliate Matrix & Triple-Track AI-ATM Architecture', url: 'https://nft1314.party' }
      ]
    }
  ]
};
