import type { EBookProject } from '@/lib/ebookEngine';

/**
 * 全球破冰引流神書：Zero-Code Trend-to-Post AI Machine (全球熱點雷達 × 6 語系母語改寫 × Buffer 社群自動發文)
 * 定價：原價 $5 ｜ 2027 年前破冰價 $1（2027/01/01 00:00+08:00 自動恢復原價 $5）｜ VIP 全館月訂閱 $15/月
 * 自動解鎖權益：同步免費收錄於 AI 頂配教材 $198 終身合輯，且同步自動解鎖於 $600 眾籌方案！
 * 試閱機制：第 1~2 章免費完整開放（含 AGY 對話截圖圖解），第 3~6 章付費解鎖
 */
export const AGY_TREND_EBOOK: EBookProject = {
  id: 'ebook-agy-trend-001',
  author_wallet: '0xea693e358f1527f8aa6563c9f6ebd42e37ee14fc',
  author_name: 'CTO SEN (20年總工程師)',
  author_email: 'xyz007tw@gmail.com',
  author_cta_url: 'https://aitutor.vip/waia',
  author_line_id: 'ceo1314home',
  title_zh: '$1 啟動 AI 印鈔機！用聊天打造「全球熱點雷達 × 6 語系社群自動發文流」：AGY 小白對話實戰',
  title_zh_cn: '$1 启动 AI 印钞机！用聊天打造「全球热点雷达 × 6 语系社群自动发文流」：AGY 小白对话实战',
  title_en: 'The $1 AI Trend-to-Post Machine: Build a 24/7 Global Viral Radar & 6-Language Social Autopilot Using Only Plain Chat',
  title_ja: '$1で始めるAI自動発信マシン：チャットだけで「世界トレンド検知×6言語SNS自動投稿」を構築するAGY超入門',
  title_vi: 'Cỗ Máy AI $1 Bắt Trend Toàn Cầu: Tự Động Đăng Bài Mạng Xã Hội 6 Ngôn Ngữ Chỉ Bằng Hội Thoại AGY',
  title_id: 'Mesin AI $1 Pemburu Tren Global: Bangun Posting Otomatis Media Sosial 6 Bahasa Hanya Dengan Obrolan AGY',
  subtitle_zh: 'my_video202605 實戰對話截圖 × 圖表解說｜第 1~2 章免費試閱・$198 合輯與 $600 方案自動解鎖',
  subtitle_zh_cn: 'my_video202605 实战对话截图 × 图表解说｜第 1~2 章免费试阅・$198 合辑与 $600 方案自动解锁',
  subtitle_en: 'Illustrated AGY Chat Screenshots × System Diagrams | Free Ch. 1-2 · Auto-Unlocked in $198 Bundle & $600 Plan',
  subtitle_ja: '実戦AGY対話スクリーンショット×図解｜第1〜2章無料公開・$198全集＆$600プランで自動解放',
  subtitle_vi: 'Ảnh Hội Thoại AGY Thực Tế × Sơ Đồ Hệ Thống | Miễn phí Chương 1-2 · Tự động mở khóa trong gói $198 & $600',
  subtitle_id: 'Tangkapan Layar Dialog AGY × Diagram Sistem | Gratis Bab 1-2 · Otomatis Terbuka di Paket $198 & $600',
  lang_pair: 'ZH_EN',
  theme_id: 'tech_blue',
  bilingual_mode: true,
  price_single_usdt: 1,
  price_original_usdt: 5,
  promo_until: '2027-02-01T00:00:00+08:00',
  promo_label_zh: '🔥 2027/01/31前破冰 $1',
  promo_label_en: '🔥 Until 2027/01/31 $1',
  price_monthly_sub_usdt: 15,
  free_preview_chapters: 2,
  status: 'APPROVED_PUBLISHED',
  cover_image_url: '/images/ebooks/agy-trend/cover.png',
  r2_published_urls: {
    primary_url: 'https://nft1314.party/api/ebook/reader?bookId=ebook-agy-trend-001',
    mirror_url: 'https://nft1314.party/ebook-store?book=ebook-agy-trend-001',
    uploaded_at: '2026-12-17T21:00:00Z'
  },
  submitted_at: '2026-12-17T20:58:00Z',
  reviewed_at: '2026-12-17T21:00:00Z',
  review_note: '全球破冰引流神書審核通過：原生態 6 大語系＋7 張 AGY 實戰圖解＋第 1~2 章免費試閱，同步自動解鎖於 $198 合輯與 $600 方案。',
  edit_count: 1,
  edit_quota_max: 30,
  created_at: '2026-12-17T20:58:00Z',
  updated_at: '2026-12-17T21:00:00Z',
  chapters: [
    {
      id: 'ch-1',
      title_zh: '第 1 章（免費試閱）：為什麼 90% 創作者撐不過 7 天？揭秘「全球熱點雷達 × 自動發文」總架構',
      title_zh_cn: '第 1 章（免费试阅）：为什么 90% 创作者撑不过 7 天？揭秘「全球热点雷达 × 自动发文」总架构',
      title_en: 'Chapter 1 (Free Preview): Why 90% of Creators Quit in 7 Days — The Global Trend-to-Post Architecture',
      title_ja: '第1章（無料公開）：なぜ90%の発信者は7日で挫折するのか？世界トレンド自動投稿の全体設計図',
      title_vi: 'Chương 1 (Đọc Thử Miễn Phí): Vì Sao 90% Nhà Sáng Tạo Bỏ Cuộc Sau 7 Ngày? Kiến Trúc Tự Động Bắt Trend',
      title_id: 'Bab 1 (Gratis): Mengapa 90% Kreator Menyerah Dalam 7 Hari? Arsitektur Radar Tren Global Otomatis',
      image_url: '/images/ebooks/agy-trend/ch1_radar_overview.png',
      image_caption: '圖解 1：從「每天苦惱發什麼」到 4 步全球 6 語系自動發文流 (my_video202605 實戰精華)',
      content_zh: `全球 90% 的上班族、副業創作者與中小企業老闆，每天打開 Threads、X、Instagram 或 LinkedIn 的第一個痛點永遠一樣：「今天到底要發什麼？」

靠意志力每天找靈感、翻譯成多國語言、再手動排程，通常撐不過 7 天就會放棄。但在 my_video202605 實戰系統中，我們透過 AGY（Antigravity）自然語言對話框，完全不寫一行程式，就能建出 4 步「全球熱點雷達 × 6 語系自動發文流」：

1. 每日全球熱點雷達：自動掃描 AI、商業、副業與你所屬利基的最新爆紅話題。
2. 歷史去重防呆：自動比對 used_topics.txt，確保永遠不重複發過時的舊題。
3. 6 語系母語改寫：一鍵改寫成繁中、簡中、英、日、越、印 6 國自然社群口語，告別生硬機器翻譯。
4. Buffer 全自動排程：在你睡覺時，依照歐美與亞洲黃金時段自動推送到各國社群，把精準流量導回你的官網或變現頁！`,
      content_zh_cn: `全球 90% 的上班族、副业创作者与中小企业老板，每天打开小红书、Threads、X、Instagram 或 LinkedIn 的第一个痛点永远一样：「今天到底要发什么？」

靠意志力每天找灵感、翻译成多国语言、再手动排程，通常撑不过 7 天就会放弃。但在 my_video202605 实战系统中，我们透过 AGY（Antigravity）自然语言对话框，完全不写一行程序，就能建出 4 步「全球热点雷达 × 6 语系自动发文流」：

1. 每日全球热点雷达：自动扫描 AI、商业、副业与你所属利基的最新爆红话题。
2. 历史去重防呆：自动比对 used_topics.txt，确保永远不重复发过时的旧题。
3. 6 语系母语改写：一键改写成繁中、简中、英、日、越、印 6 国自然社群口语，告别生硬机器翻译。
4. Buffer 全自动排程：在你睡觉时，依照欧美与亚洲黄金时段自动推送到各国社群，把精准流量导回你的官网或变现页！`,
      content_en: `Ninety percent of creators, solopreneurs, and small business owners hit the exact same wall every morning: "What should I post today?"

Relying on willpower to brainstorm, translate into multiple languages, and manually schedule posts almost always collapses within 7 days. Inside our battle-tested my_video202605 workspace, you can build a 4-step Global Trend-to-Post Autopilot using only plain conversation in AGY — zero coding required:

1. Daily Global Trend Radar: Automatically scans breaking AI, business, and niche topics.
2. Smart Deduplication: Cross-checks used_topics.txt so you never repeat stale ideas.
3. 6-Language Native Transcreation: Rewrites one hot topic into natural, punchy social posts in Traditional Chinese, Simplified Chinese, English, Japanese, Vietnamese, and Indonesian.
4. Buffer 24/7 Scheduling: Publishes automatically across global time zones while you sleep, funneling targeted traffic back to your website and offers.`,
      content_ja: `世界中のクリエイターや副業実践者の90%が、毎朝同じ壁にぶつかります。「今日は何を投稿しよう？」

気合いで毎日ネタを探し、多言語に翻訳して手動予約するやり方は、たいてい7日で挫折します。しかし my_video202605 の実戦ノウハウを使えば、AGYのチャット欄に日本語で指示するだけで、コードゼロで4ステップの「世界トレンド自動投稿マシン」を構築できます：

1. 世界トレンド検知：AI・ビジネス・専門分野の最新バズ話題を毎日自動収集。
2. 重複防止フィルター：used_topics.txt と照合し、過去ネタの重複投稿を完全排除。
3. 6言語ネイティブ改稿：機械翻訳臭を消し、日・英・繁・簡・越・尼の自然なSNS文体へ変換。
4. Buffer自動予約投稿：睡眠中も各国のゴールデンタイムに合わせて自動配信し、公式サイトへ集客します。`,
      content_vi: `90% nhà sáng tạo nội dung và chủ doanh nghiệp nhỏ đều gặp chung một rào cản mỗi sáng: "Hôm nay đăng gì đây?"

Nếu chỉ dựa vào ý chí để tự tìm ý tưởng, dịch sang nhiều ngôn ngữ và đăng thủ công, hầu hết sẽ bỏ cuộc sau 7 ngày. Với quy trình thực chiến từ my_video202605, bạn chỉ cần trò chuyện tự nhiên trong AGY — không cần viết một dòng mã nào — để xây dựng luồng tự động 4 bước:

1. Radar Xu Hướng Toàn Cầu: Tự động quét các chủ đề nóng mỗi ngày.
2. Chống Trùng Lặp Thông Minh: Đối chiếu used_topics.txt để không bao giờ đăng lại bài cũ.
3. Chuyển Ngữ Bản Địa 6 Ngôn Ngữ: Biến 1 tin nóng thành 6 bài đăng mạng xã hội tự nhiên cho Việt, Anh, Nhật, Hoa (Phồn/Giản) và Indonesia.
4. Tự Động Lên Lịch Buffer: Đăng bài 24/7 theo múi giờ vàng toàn cầu ngay cả khi bạn đang ngủ.`,
      content_id: `Sembilan puluh persen kreator dan pemilik bisnis kecil menghadapi masalah yang sama setiap pagi: "Hari ini mau posting apa?"

Mengandalkan tenaga manual untuk mencari ide, menerjemahkan ke banyak bahasa, dan menjadwalkan posting hampir selalu berhenti dalam 7 hari. Dengan alur nyata dari my_video202605, Anda cukup mengobrol biasa di AGY tanpa menulis kode untuk membangun mesin otomatis 4 langkah:

1. Radar Tren Global Harian: Memindai topik viral terbaru secara otomatis setiap hari.
2. Anti-Duplikasi Cerdas: Mencocokkan used_topics.txt agar tidak pernah mengulang topik lama.
3. Transkreasi 6 Bahasa Alami: Mengubah 1 tren menjadi posting media sosial bergaya lokal dalam 6 bahasa.
4. Penjadwalan Otomatis Buffer: Mengirim konten 24/7 sesuai jam prime-time global saat Anda tidur.`
    },
    {
      id: 'ch-2',
      title_zh: '第 2 章（免費試閱）：零程式開場白！AGY 對話截圖：3 句白話建好「全球熱點雷達」',
      title_zh_cn: '第 2 章（免费试阅）：零程序开场白！AGY 对话截图：3 句白话建好「全球热点雷达」',
      title_en: 'Chapter 2 (Free Preview): Zero-Code Kickoff — Build Your Global Trend Radar in 3 Plain Prompts',
      title_ja: '第2章（無料公開）：コード不要の第一歩！たった3つの会話指示で「世界トレンド検知」を完成',
      title_vi: 'Chương 2 (Đọc Thử Miễn Phí): Khởi Động Không Cần Mã — Tạo Radar Bắt Trend Chỉ Với 3 Câu Lệnh',
      title_id: 'Bab 2 (Gratis): Mulai Tanpa Kode — Bangun Radar Tren Global Hanya Dengan 3 Perintah Obrolan',
      image_url: '/images/ebooks/agy-trend/ch2_agy_prompt.png',
      image_caption: '圖解 2：AGY 對話框實戰截圖 —— 直接複製白話指令，讓 AI 自動建檔、抓題與去重',
      content_zh: `很多小白以為「自動化」一定要懂 Python 或 API。其實在 AGY 對話框裡，你只需要扮演「總監」，用 3 句自然語言下達需求：

【可直接複製的 AGY 開場指令】
「請幫我在 V2_Workspace 資料夾裡建立一個自動抓題腳本 auto_trend_radar.py。每天針對『AI 自動化變現與效率工具』抓 10 個全球最新爆紅話題，存進 topics.txt，並自動比對 used_topics.txt 去重。請用 gemini-2.5-flash 模型，寫完直接幫我測試跑一次！」

按下 Enter 後，AGY 會自動完成 3 件事：
- 自動建立資料夾與 JSON 設定檔。
- 自動寫好抓題＋去重程式，並設定「剩餘 <= 6 題自動補滿 50 題」的水庫機制。
- 自動在終端機跑完測試，直接把 10 條新鮮爆款話題交到你手上！

讀完這兩章，你已經掌握了「0 ➔ 1 啟動熱點雷達」的核心。接下來第 3~6 章，我們將帶你完成 6 語系母語改寫、Buffer 全自動發佈、$0 控本護城河與全球變現階梯！`,
      content_zh_cn: `很多小白以为「自动化」一定要懂 Python 或 API。其实在 AGY 对话框里，你只需要扮演「总监」，用 3 句自然语言下达需求：

【可直接复制的 AGY 开场指令】
「请帮我在 V2_Workspace 文件夹里建立一个自动抓题脚本 auto_trend_radar.py。每天针对『AI 自动化变现与效率工具』抓 10 个全球最新爆红话题，存进 topics.txt，并自动比对 used_topics.txt 去重。请用 gemini-2.5-flash 模型，写完直接帮我测试跑一次！」

按下 Enter 后，AGY 会自动完成 3 件事：
- 自动建立文件夹与 JSON 配置文件。
- 自动写好抓题＋去重程序，并设定「剩余 <= 6 题自动补满 50 题」的水库机制。
- 自动在终端机跑完测试，直接把 10 条新鲜爆款话题交到你手上！

读完这两章，你已经掌握了「0 ➔ 1 启动热点雷达」的核心。接下来第 3~6 章，我们将带你完成 6 语系母语改写、Buffer 全自动发布、$0 控本护城河与全球变现阶梯！`,
      content_en: `Beginners often assume automation requires learning Python or complex APIs. Inside AGY, you simply act as the creative director and type 3 plain sentences:

[Copy-Paste AGY Starter Prompt]
"Please create a script named auto_trend_radar.py inside V2_Workspace. Every day, fetch 10 viral global topics about AI automation & productivity, save them into topics.txt, and deduplicate against used_topics.txt. Use gemini-2.5-flash and run a live test right now!"

The moment you hit Enter, AGY automatically:
- Creates your structured folder and config file.
- Builds the auto-replenishing queue (whenever topics drop to <= 6, it refills to 50 automatically).
- Runs a live terminal test and hands you 10 ready-to-publish viral angles.

Unlock Chapters 3 to 6 to master 6-language native transcreation, Buffer autopilot publishing, $0 API cost control, and the full global monetization funnel!`,
      content_ja: `初心者の多くは「自動化にはPythonやAPIの知識が必須」と思い込んでいます。しかしAGYでは、あなたがディレクターとして自然な日本語で3行伝えるだけです：

【そのままコピーできるAGY指示文】
「V2_Workspace内に auto_trend_radar.py を作成してください。毎日『AI自動化と効率化』に関する世界の最新トレンドを10件収集して topics.txt に保存し、used_topics.txt と照合して重複を除外してください。モデルは gemini-2.5-flash を使い、作成後すぐにテスト実行してください。」

Enterを押すだけで、AGYがフォルダ作成・自動補充（残り6件以下で50件へ自動補充）・実機テストまで一気通貫で完了させます。第3〜6章では6言語ネイティブ改稿、Buffer自動投稿、$0コスト運用、収益化ファネルを完全公開します！`,
      content_vi: `Nhiều người mới nghĩ rằng tự động hóa bắt buộc phải biết lập trình Python. Thực tế trong AGY, bạn chỉ cần đóng vai người chỉ đạo và gõ 3 câu lệnh tiếng Việt đơn giản:

[Câu lệnh mẫu AGY]
"Hãy tạo giúp tôi file auto_trend_radar.py trong thư mục V2_Workspace. Mỗi ngày lấy 10 chủ đề AI toàn cầu đang thịnh hành lưu vào topics.txt, tự động lọc trùng với used_topics.txt bằng mô hình gemini-2.5-flash và chạy thử ngay!"

Ngay lập tức, AGY sẽ tự tạo cấu trúc thư mục, viết mã tự bổ sung chủ đề khi kho còn <= 6 bài và chạy thử thành công. Hãy mở khóa Chương 3 đến 6 để làm chủ chuyển ngữ 6 ngôn ngữ, tự động đăng Buffer và kiểm soát chi phí $0!`,
      content_id: `Banyak pemula mengira otomatisasi wajib paham Python. Di dalam AGY, Anda cukup berperan sebagai direktur dan mengetik 3 kalimat sederhana:

[Prompt Pemula AGY Siap Pakai]
"Tolong buatkan skrip auto_trend_radar.py di dalam folder V2_Workspace. Setiap hari ambil 10 topik viral global seputar otomatisasi AI, simpan ke topics.txt, saring duplikat dengan used_topics.txt memakai model gemini-2.5-flash, lalu langsung uji coba!"

Seketika AGY akan membuat folder, mekanisme isi ulang otomatis saat topik tersisa <= 6, dan menjalankan tes langsung. Buka Bab 3 sampai 6 untuk menguasai transkreasi 6 bahasa, posting otomatis Buffer, dan kontrol biaya $0!`
    },
    {
      id: 'ch-3',
      title_zh: '第 3 章（付費解鎖）：告別機器人味！1 則熱點秒變 6 國母語級爆款社群貼文',
      title_zh_cn: '第 3 章（付费解锁）：告别机器人味！1 则热点秒变 6 国母语级爆款社群贴文',
      title_en: 'Chapter 3: Kill the Robot Tone — Turn 1 Hot Topic Into 6 Native Viral Social Posts',
      title_ja: '第3章：機械翻訳臭をゼロに！1つのトレンドを6言語ネイティブSNS投稿へ一括変換',
      title_vi: 'Chương 3: Xóa Bỏ Giọng Văn Máy Móc — Biến 1 Tin Nóng Thành 6 Bài Đăng Bản Địa Hút Tương Tác',
      title_id: 'Bab 3: Hilangkan Gaya Robot — Ubah 1 Tren Menjadi 6 Postingan Media Sosial Bergaya Lokal',
      image_url: '/images/ebooks/agy-trend/ch3_6lang_transcreation.png',
      image_caption: '圖解 3：分語系獨立在地化 (Transcreation) 流程 —— 黃金 3 秒鉤子 × 平台適配 × 變現 CTA',
      content_zh: `為什麼很多人用 AI 寫社群貼文沒人看？因為他們直接下「幫我翻譯成英文和日文」，結果產出一堆生硬的翻譯腔。

在 my_video202605 的實戰憲法中，我們採用「分語系母語改寫 (Transcreation)」原則：
1. 黃金 3 秒鉤子 (Hook)：第一句永遠用反直覺數字或痛點提問（例如：「每天花 2 小時想貼文？我用 3 句對話讓 AI 自動發了 6 個國家」）。
2. 平台節奏適配：Threads / X 採精悍短句＋換行留白；LinkedIn 採專業架構師觀點；IG 採情緒共鳴＋3~5 個精準在地 Hashtag。
3. 杜絕兩岸與日文混用：繁中嚴守台灣商務口語、簡中嚴守大陸社區術語、日文採用自然口語與敬體平衡，絕不出現奇怪的簡繁混雜。
4. 尾段無縫植入 CTA：每則貼文結尾自動帶入你的免費試閱或 $1 破冰書連結，讓每一則免費社群曝光都成為 24 小時業務員！`,
      content_zh_cn: `为什么很多人用 AI 写社群贴文没人看？因为他们直接下「帮我翻译成英文和日文」，结果产出一堆生硬的翻译腔。

在 my_video202605 的实战宪法中，我们采用「分语系母语改写 (Transcreation)」原则：
1. 黄金 3 秒钩子 (Hook)：第一句永远用反直觉数字或痛点提问（例如：「每天花 2 小时想贴文？我用 3 句对话让 AI 自动发了 6 个国家」）。
2. 平台节奏适配：小红书 / Threads / X 采精悍短句＋换行留白；LinkedIn 采专业架构师观点；IG 采情绪共鸣＋3~5 个精准在地 Hashtag。
3. 杜绝两岸与日文混用：简中严守大陆社区术语、繁中严守台湾商务口语、日文采用自然口语与敬体平衡。
4. 尾段无缝植入 CTA：每则贴文结尾自动带入你的免费试阅或 $1 破冰书链接，让每一则免费社群曝光都成为 24 小时业务员！`,
      content_en: `Most AI-generated social posts flop because creators ask for literal translation, producing stiff robotic copy. Inside my_video202605, we enforce Native Transcreation:

1. 3-Second Scroll-Stopping Hook: Open with a counter-intuitive stat or sharp pain point.
2. Platform-Specific Pacing: Short punchy lines for X & Threads; authoritative takeaways for LinkedIn; relatable micro-stories plus 3-5 local hashtags for Instagram.
3. Strict Cultural Purity: Separate prompts per language so English reads like Silicon Valley builders, Japanese feels natural on X/Note, and Vietnamese/Indonesian match local creator slang.
4. Seamless CTA: Automatically append your free preview or $1 tripwire link so every viral impression converts into global leads 24/7.`,
      content_ja: `AI投稿が伸びない最大の理由は「直訳」による不自然なロボット口調です。my_video202605では言語別のネイティブ改稿（トランスクリエーション）を徹底しています：

1. 冒頭3秒のフック：数字や共感できる悩みから切り出し、スクロールする指を止めます。
2. 媒体別フォーマット：XやThreadsは短い改行テンポ、LinkedInは専門的インサイト、IGは共感ストーリー＋現地ハッシュタグに最適化。
3. 言語純度の徹底：簡体字の混入や不自然な翻訳調を排除し、日本の読者に自然に刺さる文体を維持。
4. 自然なCTA導線：投稿末尾に無料試読や$1入門書のリンクを自動配置し、24時間自動で集客します。`,
      content_vi: `Lý do phần lớn bài đăng AI ít tương tác là vì dịch sát nghĩa quá cứng nhắc. Trong hệ thống my_video202605, chúng ta áp dụng quy tắc Chuyển Ngữ Bản Địa (Transcreation):

1. Câu mở đầu 3 giây (Hook): Dùng con số gây tò mò hoặc đánh trúng nỗi đau người đọc.
2. Tối ưu theo nền tảng: Ngắn gọn súc tích cho Threads/X, chuyên sâu cho LinkedIn, kèm hashtag bản địa cho Instagram.
3. Văn phong tự nhiên 100%: Mỗi ngôn ngữ có phong cách riêng biệt, tuyệt đối không dịch máy móc.
4. Gắn CTA mượt mà: Tự động chèn link đọc thử miễn phí hoặc sách $1 ở cuối bài để chuyển đổi khách hàng toàn cầu 24/7.`,
      content_id: `Alasan utama postingan AI sepi interaksi adalah terjemahan kaku bergaya robot. Dalam my_video202605, kami menerapkan Transkreasi Lokal:

1. Hook 3 Detik Pertama: Mulai dengan angka mengejutkan atau masalah nyata audiens.
2. Ritme Sesuai Platform: Kalimat singkat dan padat untuk X/Threads, sudut pandang profesional untuk LinkedIn, serta hashtag lokal untuk Instagram.
3. Gaya Bahasa Alami: Setiap bahasa ditulis terpisah agar terdengar seperti kreator asli setempat.
4. CTA Otomatis: Sisipkan tautan pratinjau gratis atau buku $1 di akhir postingan agar setiap tayangan berubah menjadi prospek global.`
    },
    {
      id: 'ch-4',
      title_zh: '第 4 章（付費解鎖）：串接 Buffer 全自動排程發佈 —— 在對話框完成 API 測試與定時發文',
      title_zh_cn: '第 4 章（付费解锁）：串接 Buffer 全自动排程发布 —— 在对话框完成 API 测试与定时发文',
      title_en: 'Chapter 4: Buffer Autopilot — Connect, Test & Schedule Global Posts Inside AGY Chat',
      title_ja: '第4章：Buffer完全自動予約投稿 —— チャット欄だけでAPI接続から定時配信まで完結',
      title_vi: 'Chương 4: Kết Nối Buffer Tự Động — Kiểm Thử API Và Lên Lịch Đăng Bài Toàn Cầu Trong AGY',
      title_id: 'Bab 4: Penjadwalan Otomatis Buffer — Koneksi, Uji API & Posting Global Dari Obrolan AGY',
      image_url: '/images/ebooks/agy-trend/ch4_buffer_autopilot.png',
      image_caption: '圖解 4：V2 統一設定檔安全管理 Buffer Token × 60 秒超時熔斷 × 3 次自動重試保護',
      content_zh: `有了 6 語系爆款貼文，最後一哩路就是「睡覺時也會自己發出去」。在 AGY 對話框裡，串接 Buffer 只要 3 步：

1. 申請免費 Buffer 帳號並綁定你的 Threads、X、IG 或 LinkedIn 頻道，取得 Access Token。
2. 嚴守 V2 安全架構：將 Token 統一寫在 V2_Workspace 的 JSON 設定檔裡，絕不硬編碼在腳本內，未來要換帳號或新增客戶只需改 1 行。
3. 在 AGY 下達指令：「請寫一個 publish_social_buffer.js，讀取今天產出的 6 語系貼文，依照各國黃金時段推播到對應的 Buffer 頻道，並加上 60 秒網路超時熔斷與 3 次指數退避重試，先幫我實測推 1 篇！」

只要終端機回傳 HTTP 200 OK，你的 24 小時全球社群自動發文機器就正式上線運轉了！`,
      content_zh_cn: `有了 6 语系爆款贴文，最后一哩路就是「睡觉时也会自己发出去」。在 AGY 对话框里，串接 Buffer 只要 3 步：

1. 申请免费 Buffer 账号并绑定你的 Threads、X、IG 或 LinkedIn 频道，取得 Access Token。
2. 严守 V2 安全架构：将 Token 统一写在 V2_Workspace 的 JSON 配置文件里，绝不硬编码在脚本内，未来要换账号或新增客户只需改 1 行。
3. 在 AGY 下达指令：「请写一个 publish_social_buffer.js，读取今天产出的 6 语系贴文，依照各国黄金时段推播到对应的 Buffer 频道，并加上 60 秒网络超时熔断与 3 次指数退避重试，先帮我实测推 1 篇！」

只要终端机回传 HTTP 200 OK，你的 24 小时全球社群自动发文机器就正式上线运转了！`,
      content_en: `With 6 localized posts ready, the final mile is hands-free publishing while you sleep. Connecting Buffer inside AGY takes just 3 steps:

1. Create a free Buffer account, link your Threads, X, Instagram, or LinkedIn channels, and copy your Access Token.
2. Follow V2 Config Isolation: Store tokens inside your centralized JSON config in V2_Workspace — never hardcode secrets inside scripts.
3. Prompt AGY: "Build publish_social_buffer.js to push today's 6-language posts into their matching Buffer channels with a 60-second hard timeout and 3 exponential retries, then run a 1-post live test."

Once the terminal prints HTTP 200 OK, your 24/7 global social autopilot is officially live!`,
      content_ja: `6言語の投稿が完成したら、最後は「寝ている間に自動配信する仕組み」です。AGYチャットなら3ステップでBuffer連携が完了します：

1. 無料のBufferアカウントにX・Threads・IG・LinkedInを連携し、Access Tokenを取得。
2. V2設定分離ルールに従い、TokenはV2_WorkspaceのJSON設定ファイルで一元管理。
3. AGYに「publish_social_buffer.js を作成し、60秒タイムアウトと3回リトライ保護付きでテスト投稿を1件実行して」と指示。

HTTP 200 OK が返れば、あなたの24時間グローバルSNS自動発信マシンが稼働開始です！`,
      content_vi: `Khi đã có 6 bài đăng bản địa hóa, bước cuối cùng là tự động đăng bài ngay cả khi bạn đang ngủ chỉ với 3 bước trong AGY:

1. Tạo tài khoản Buffer miễn phí, liên kết kênh Threads/X/IG/LinkedIn và lấy Access Token.
2. Lưu Token an toàn trong file cấu hình JSON tại V2_Workspace, không ghi cứng vào mã nguồn.
3. Nhắn AGY tạo file publish_social_buffer.js kèm cơ chế ngắt kết nối quá 60 giây và tự thử lại 3 lần, sau đó chạy thử 1 bài.

Khi màn hình báo HTTP 200 OK, cỗ máy tự động đăng bài toàn cầu 24/7 của bạn đã chính thức vận hành!`,
      content_id: `Setelah 6 postingan lokal siap, langkah terakhir adalah publikasi otomatis saat Anda tidur dalam 3 langkah:

1. Daftar akun Buffer gratis, hubungkan saluran Threads/X/IG/LinkedIn, lalu salin Access Token.
2. Simpan token dengan aman di file konfigurasi JSON V2_Workspace agar mudah diganti kapan saja.
3. Minta AGY membuat publish_social_buffer.js dengan batas waktu 60 detik dan 3 kali percobaan ulang otomatis, lalu uji coba 1 postingan.

Begitu terminal menampilkan HTTP 200 OK, mesin posting otomatis global 24/7 Anda resmi aktif!`
    },
    {
      id: 'ch-5',
      title_zh: '第 5 章（付費解鎖）：$0 控本與防呆護城河 —— 4 組免費 Key 輪替＋/compact 防雪球心法',
      title_zh_cn: '第 5 章（付费解锁）：$0 控本与防呆护城河 —— 4 组免费 Key 轮替＋/compact 防雪球心法',
      title_en: 'Chapter 5: The $0 Cost Moat — 4-Key Rotation, gemini-2.5-flash & /compact Anti-Snowball Rules',
      title_ja: '第5章：$0コスト運用の防波堤 —— 無料APIキー4本ローテーション＆/compact節約術',
      title_vi: 'Chương 5: Kiểm Soát Chi Phí $0 — Xoay Vòng 4 Khóa API Miễn Phí & Mẹo /compact Chống Tốn Token',
      title_id: 'Bab 5: Strategi Biaya $0 — Rotasi 4 Kunci API Gratis & Trik /compact Hemat Token',
      image_url: '/images/ebooks/agy-trend/ch5_zero_cost_guard.png',
      image_caption: '圖解 5：20 年總工程師親授控本四件套，讓你每天發遍全球卻把帳單壓在 $0',
      content_zh: `很多新手玩 AI 自動化最怕月底收到天價帳單。以下是我們在 my_video202605 實戰驗證的 4 大「$0 控本鐵律」：

1. 唯一鎖定高 CP 值模型 gemini-2.5-flash：速度極快、費用最低，嚴格避開昂貴的推理型高耗能模型，單純做抓題與社群改寫綽綽有餘。
2. 4 組免費 API Key 自動輪替：在設定檔放入 4 組免費額度 Key，當第 1 組遇到 429 限流時自動無縫切換第 2 組，產線永不中斷。
3. 善用 /compact 防雪球壓縮：在同一個 AGY 對話框連續產文時，每跑完 10 篇就執行一次 /compact，能省下超過 90% 的重複上下文 Token 消耗！
4. 看門狗 300 秒熔斷與歷史去重：程式超過 5 分鐘沒進度就自動重啟，加上 used_topics.txt 去重，絕不浪費任何一分錢算力。`,
      content_zh_cn: `很多新手玩 AI 自动化最怕月底收到天价账单。以下是我们在 my_video202605 实战验证的 4 大「$0 控本铁律」：

1. 唯一锁定高 CP 值模型 gemini-2.5-flash：速度极快、费用最低，严格避开昂贵的推理型高耗能模型，单纯做抓题与社群改写绰绰有余。
2. 4 组免费 API Key 自动轮替：在配置文件放入 4 组免费额度 Key，当第 1 组遇到 429 限流时自动无缝切换第 2 组，产线永不中断。
3. 善用 /compact 防雪球压缩：在同一个 AGY 对话框连续产文时，每跑完 10 篇就执行一次 /compact，能省下超过 90% 的重复上下文 Token 消耗！
4. 看门狗 300 秒熔断与历史去重：程序超过 5 分钟没进度就自动重启，加上 used_topics.txt 去重，绝不浪费任何一分钱算力。`,
      content_en: `Nothing scares beginners more than a surprise AI bill. Here are the 4 battle-tested $0 Cost Rules from my_video202605:

1. Lock onto gemini-2.5-flash: Lightning-fast and ultra-low cost — avoid expensive reasoning models for daily social copywriting.
2. 4-Key Free Tier Rotation: Configure 4 free API keys; if Key 1 hits a 429 rate limit, the script automatically rotates to Key 2 with zero downtime.
3. Run /compact Every 10 Posts: Prevent context snowballing inside AGY chat and save up to 90% of input tokens.
4. 300-Second Watchdog & Deduplication: Auto-restart stalled jobs and never waste compute rewriting old topics.`,
      content_ja: `初心者が最も恐れるのは高額なAPI請求です。my_video202605で実証済みの4つの$0コスト鉄則を守れば安心です：

1. gemini-2.5-flash に固定：高速かつ最安クラスで、毎日のSNS生成に最適です。
2. 無料APIキー4本の自動ローテーション：429制限に達したら次のキーへ無停止切替。
3. 10記事ごとに /compact を実行：会話履歴の肥大化を防ぎ、トークン消費を90%以上削減。
4. 300秒監視タイマー＆重複除外：フリーズ時の自動復旧と過去ネタ除外で無駄な計算をゼロにします。`,
      content_vi: `Nỗi lo lớn nhất của người mới là hóa đơn AI tăng vọt cuối tháng. Hãy áp dụng 4 nguyên tắc kiểm soát chi phí $0 đã kiểm chứng:

1. Khóa chặt mô hình gemini-2.5-flash: Nhanh, chi phí siêu thấp, đủ mạnh cho mọi bài đăng mạng xã hội.
2. Xoay vòng 4 khóa API miễn phí: Gặp giới hạn 429 lập tức chuyển sang khóa tiếp theo không gián đoạn.
3. Dùng lệnh /compact sau mỗi 10 bài: Tránh phình to ngữ cảnh và tiết kiệm hơn 90% lượng Token.
4. Tự khởi động lại sau 300 giây & lọc trùng chủ đề: Không bao giờ lãng phí tài nguyên cho nội dung cũ.`,
      content_id: `Ketakutan terbesar pemula adalah tagihan API yang membengkak. Terapkan 4 aturan biaya $0 dari my_video202605:

1. Gunakan gemini-2.5-flash: Sangat cepat dan hemat biaya untuk konten media sosial harian.
2. Rotasi 4 Kunci API Gratis: Jika kunci pertama terkena limit 429, skrip otomatis berpindah ke kunci berikutnya.
3. Jalankan /compact setiap 10 postingan: Mencegah pembengkakan riwayat obrolan dan menghemat hingga 90% token.
4. Watchdog 300 detik & anti-duplikasi: Tidak ada proses macet atau pemborosan kuota untuk topik lama.`
    },
    {
      id: 'ch-6',
      title_zh: '第 6 章（付費解鎖）：從 $1 自動流邁向全球變現 —— 無縫升級短影音、SEO 站群與 25% 聯盟裂變',
      title_zh_cn: '第 6 章（付费解锁）：从 $1 自动流迈向全球变现 —— 无缝升级短视频、SEO 站群与 25% 联盟裂变',
      title_en: 'Chapter 6: Scale From $1 Autopilot to Global Revenue — The $9/$27/$49/$198 Funnel & 25% Affiliate Loop',
      title_ja: '第6章：$1自動投稿から世界収益化へ —— 短尺動画・SEOサイト群・25%アフィリエイトの拡大戦略',
      title_vi: 'Chương 6: Mở Rộng Từ Cỗ Máy $1 Đến Doanh Thu Toàn Cầu — Phễu $9/$27/$49/$198 & Hoa Hồng 25%',
      title_id: 'Bab 6: Skala Dari Mesin $1 Ke Pendapatan Global — Corong $9/$27/$49/$198 & Afiliasi 25%',
      image_url: '/images/ebooks/agy-trend/ch6_scale_funnel.png',
      image_caption: '圖解 6：完整全球變現階梯 —— 用 $1 破冰吸客，自動升級 $198 旗艦合輯、$600 方案與 25% 人推人脈複利',
      content_zh: `恭喜你！當你跑通「每日全球熱點雷達 × 6 語系自動發文」後，你已經正式跨過 0 ➔ 1 的門檻，擁有一台 24 小時在全世界幫你曝光的免費流量引擎。

接下來，如何把每天湧入的精準流量變成持續進帳的全球睡後收入？答案就是「黃金價值階梯」：
- 第一層（$1 破冰入口）：用這套自動發文流導流到超低門檻的 $1 破冰教材或數位商品，讓陌生訪客零壓力成為付費買家。
- 第二層（Zero-Code 三部曲放大）：串接《$9 短影音工廠》搶佔演算法短跑流量、《$27 SEO/GEO 長文引擎》卡位 Google 長尾搜尋、再以《$49 雙軸矩陣指揮官》實現多品牌無人自癒！
- 第三層（$198 頂配教材合輯 / $600 旗艦方案）：一次打包 10 門實戰課＋全套 4 本 Zero-Code 暢銷書自動解鎖＋贈送萬商廣告系統一年！
- 第四層（25% 聯盟推廣人脈複利）：開啟 10% 級差＋10% 對等＋5% 全球領袖分紅，讓每一位滿意的讀者在推全球市場時，都為你創造源源不絕的複利收益！`,
      content_zh_cn: `恭喜你！当你跑通「每日全球热点雷达 × 6 语系自动发文」后，你已经正式跨过 0 ➔ 1 的门槛，拥有一台 24 小时在全世界帮你曝光的免费流量引擎。

接下来，如何把每天涌入的精准流量变成持续进账的全球睡后收入？答案就是「黄金价值阶梯」：
- 第一层（$1 破冰入口）：用这套自动发文流导流到超低门槛的 $1 破冰教材或数字商品，让陌生访客零压力成为付费买家。
- 第二层（Zero-Code 三部曲放大）：串接《$9 短视频工厂》抢占算法短跑流量、《$27 SEO/GEO 长文引擎》卡位 Google 长尾搜索、再以《$49 双轴矩阵指挥官》实现多品牌无人自愈！
- 第三层（$198 顶配教材合辑 / $600 旗舰方案）：一次打包 10 门实战课＋全套 4 本 Zero-Code 畅销书自动解锁＋赠送万商广告系统一年！
- 第四层（25% 联盟推广人脉复利）：开启 10% 级差＋10% 对等＋5% 全球领袖分红，让每一位满意的读者在推全球市场时，都为你创造源源不绝的复利收益！`,
      content_en: `Congratulations! Once your 6-language Trend-to-Post machine is running, you have crossed the 0-to-1 barrier with a 24/7 global traffic engine.

Now turn daily impressions into recurring global revenue with the Golden Value Ladder:
- Tier 1 ($1 Tripwire Entry): Funnel social traffic into an irresistible $1 digital product to turn cold visitors into verified buyers effortlessly.
- Tier 2 (Zero-Code Trilogy Expansion): Layer on the $9 Viral Video Factory, $27 SEO/GEO Traffic Engine, and $49 AI Matrix Commander.
- Tier 3 ($198 Master Bundle / $600 Plan): Unlock all 10 masterclasses + all 4 Zero-Code bestsellers + 1-Year Global Ad Network automatically!
- Tier 4 (25% Affiliate Compounding): Activate 10% differential + 10% matching + 5% global pool commissions so happy buyers become your worldwide sales partners.`,
      content_ja: `おめでとうございます！6言語トレンド自動投稿マシンが動き出せば、あなたは24時間世界へ発信する無料集客エンジンを手に入れました。

あとは黄金のバリューラダーで収益を最大化するだけです：
- 第1層（$1入門商品）：SNSからの流入を心理的ハードルのない$1商品で最初の購入者へ転換。
- 第2層（Zero-Code三部作）：$9短尺動画工場・$27 SEO/GEO記事エンジン・$49二軸マトリクス司令官へ拡張。
- 第3層（$198全集 / $600プラン）：10講座＋4冊のベストセラー電子書籍自動解放＋万商広告システム1年分を同梱！
- 第4層（25%アフィリエイト複利）：10%階差＋10%マッチング＋5%グローバル分配で、満足した読者が世界中に広めてくれます。`,
      content_vi: `Chúc mừng bạn! Khi cỗ máy tự động đăng bài 6 ngôn ngữ đã vận hành, bạn đã sở hữu động cơ kéo lưu lượng miễn phí toàn cầu 24/7.

Hãy biến lưu lượng hàng ngày thành thu nhập thụ động bằng Thang Giá Trị Vàng:
- Tầng 1 (Sách mở khóa $1): Biến khách lạ từ mạng xã hội thành người mua hàng đầu tiên không chút rào cản.
- Tầng 2 (Bộ ba Zero-Code): Nâng cấp lên Nhà Máy Video Ngắn ($9), Động Cơ SEO/GEO ($27) và Chỉ Huy Ma Trận ($49).
- Tầng 3 (Gói $198 / $600): Tự động mở khóa 10 khóa học + trọn bộ 4 sách Zero-Code + tặng 1 năm Hệ Thống Quảng Cáo Toàn Cầu!
- Tầng 4 (Hoa hồng liên kết 25%): Nhân bản mạng lưới đối tác toàn cầu với 10% chênh lệch + 10% đối đẳng + 5% quỹ lãnh đạo.`,
      content_id: `Selamat! Begitu mesin posting otomatis 6 bahasa Anda berjalan, Anda resmi memiliki mesin trafik gratis global 24/7.

Kini ubah tayangan harian menjadi pendapatan global berkelanjutan melalui Tangga Nilai Emas:
- Lapisan 1 (Pintu Masuk $1): Ubah pengunjung dingin dari media sosial menjadi pembeli terverifikasi tanpa hambatan.
- Lapisan 2 (Trilogi Zero-Code): Perluas ke Pabrik Video Pendek ($9), Mesin SEO/GEO ($27), dan Komandan Matriks ($49).
- Lapisan 3 (Paket $198 / $600): Buka otomatis 10 kelas master + 4 buku terlaris Zero-Code + bonus 1 Tahun Jaringan Iklan Global!
- Lapisan 4 (Komisi Afiliasi 25%): Aktifkan komisi berjenjang 10% + matching 10% + pool global 5% untuk pertumbuhan eksponensial.`
    }
  ]
};
