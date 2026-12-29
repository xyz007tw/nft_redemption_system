import type { EBookProject } from '@/lib/ebookEngine';

/**
 * 方案 B 全球大眾副業破冰教材：Zero-Code AI Sticker & Digital Asset Factory (AI LINE 貼圖 × 全球數位周邊一鍵生圖裁切上架流)
 * 定價：原價 $5 ｜ 2027 年前破冰價 $1（2027/01/01 00:00+08:00 自動恢復原價 $5）｜ VIP 全館月訂閱 $15/月
 * 自動解鎖權益：同步免費收錄於 AI 頂配教材 $198 終身合輯，且同步自動解鎖於 $600 方案！
 * 試閱機制：第 1~2 章免費完整開放（含 AGY 對話截圖圖解），第 3~6 章付費解鎖
 */
export const AGY_STICKER_EBOOK: EBookProject = {
  id: 'ebook-agy-sticker-001',
  author_wallet: '0xea693e358f1527f8aa6563c9f6ebd42e37ee14fc',
  author_name: 'CTO SEN (20年總工程師)',
  author_email: 'xyz007tw@gmail.com',
  author_cta_url: 'https://aitutor.vip/waia',
  author_line_id: 'ceo1314home',
  title_zh: '$1 啟動 AI 貼圖印鈔機！不畫畫、不寫程式，用聊天打造「LINE 貼圖 × 全球數位周邊」一鍵生成裁切上架流',
  title_zh_cn: '$1 启动 AI 贴图印钞机！不画画、不写程序，用聊天打造「LINE 贴图 × 全球数字周边」一键生成裁切上架流',
  title_en: 'The $1 AI Sticker & Digital Asset Factory: Generate, Auto-Crop & Publish Global LINE Stickers & Etsy Packs Using Plain Chat',
  title_ja: '$1で始めるAIスタンプ量産工場：絵が描けなくてもOK！チャットだけで「LINEスタンプ×世界デジタル雑貨」を一括生成・切り抜き・販売',
  title_vi: 'Nhà Máy Sticker AI $1: Không Cần Biết Vẽ, Tạo Trọn Bộ Sticker LINE & Etsy Toàn Cầu Tự Động Cắt Ảnh Bằng AGY',
  title_id: 'Pabrik Stiker AI $1 Tanpa Gambar: Buat, Potong Otomatis & Jual Stiker LINE Serta Paket Digital Etsy Global Lewat AGY',
  subtitle_zh: 'my_video202605 實戰對話截圖 × 圖表解說｜第 1~2 章免費試閱・$198 合輯與 $600 方案自動解鎖',
  subtitle_zh_cn: 'my_video202605 实战对话截图 × 图表解说｜第 1~2 章免费试阅・$198 合辑与 $600 方案自动解锁',
  subtitle_en: 'Illustrated AGY Chat Screenshots × System Diagrams | Free Ch. 1-2 · Auto-Unlocked in $198 Bundle & $600 Plan',
  subtitle_ja: '実戦AGY対話スクリーンショット×図解｜第1〜2章無料公開・$198全集＆$600プランで自動解放',
  subtitle_vi: 'Ảnh Hội Thoại AGY Thực Tế × Sơ Đồ Hệ Thống | Miễn phí Chương 1-2 · Tự động mở khóa trong gói $198 & $600',
  subtitle_id: 'Tangkapan Layar Dialog AGY × Diagram Sistem | Gratis Bab 1-2 · Otomatis Terbuka di Paket $198 & $600',
  lang_pair: 'ZH_EN',
  theme_id: 'royal_gold',
  bilingual_mode: true,
  price_single_usdt: 1,
  price_original_usdt: 5,
  promo_until: '2027-02-01T00:00:00+08:00',
  promo_label_zh: '🔥 2027/01/31前破冰 $1',
  promo_label_en: '🔥 Until 2027/01/31 $1',
  price_monthly_sub_usdt: 15,
  free_preview_chapters: 2,
  status: 'APPROVED_PUBLISHED',
  cover_image_url: '/images/ebooks/agy-sticker/cover.png',
  r2_published_urls: {
    primary_url: 'https://nft1314.party/api/ebook/reader?bookId=ebook-agy-sticker-001',
    mirror_url: 'https://nft1314.party/ebook-store?book=ebook-agy-sticker-001',
    uploaded_at: '2026-12-21T17:00:00Z'
  },
  submitted_at: '2026-12-21T16:56:00Z',
  reviewed_at: '2026-12-21T17:00:00Z',
  review_note: 'AI 貼圖與全球數位周邊變現教材審核通過：原生態 6 大語系＋7 張 AGY 對話圖解＋第 1~2 章免費試閱，同步自動解鎖於 $198 合輯與 $600 方案。',
  edit_count: 1,
  edit_quota_max: 30,
  created_at: '2026-12-21T16:56:00Z',
  updated_at: '2026-12-21T17:00:00Z',
  chapters: [
    {
      id: 'ch-1',
      title_zh: '第 1 章（免費試閱）：不會畫畫也能賺全球版稅？揭秘「AI 貼圖一鍵量產工廠」總架構',
      title_zh_cn: '第 1 章（免费试阅）：不会画画也能赚全球版税？揭秘「AI 贴图一键量产工厂」总架构',
      title_en: 'Chapter 1 (Free Preview): Zero Drawing Skills Needed — The Global AI Sticker Factory Architecture',
      title_ja: '第1章（無料公開）：絵が描けなくても世界印税が稼げる？AIスタンプ量産工場の全体設計図',
      title_vi: 'Chương 1 (Đọc Thử Miễn Phí): Không Biết Vẽ Vẫn Kiếm Tiền Bản Quyền Toàn Cầu? Kiến Trúc Nhà Máy Sticker AI',
      title_id: 'Bab 1 (Gratis): Tanpa Bakat Menggambar Tetap Dapat Royalti Global? Arsitektur Pabrik Stiker AI',
      image_url: '/images/ebooks/agy-sticker/ch1_sticker_overview.png',
      image_caption: '圖解 1：從「零繪畫基礎」到 4 步量產上架 LINE / Etsy / Gumroad 睡後版稅（my_video202605 實戰精華）',
      content_zh: `台灣、日本、泰國與印尼每天有上億次 LINE 貼圖傳送，歐美 Etsy 與 Gumroad 的 GoodNotes 數位貼紙包更是常年熱銷！過去想做貼圖，不是要學插畫，就是要花 6 小時用 Photoshop 一張張去背、調成 370x320 偶數像素。

但在 my_video202605 的 line-sticker-master 實戰流程中，只要打開 AGY 對話框，完全不必會畫畫、不必懂修圖，4 步就能打造「AI 貼圖印鈔工廠」：

1. 對話定人設：用白話決定超萌主角、畫風與 16~40 句高頻生活用語。
2. 批次九宮格生圖：一次生成連貫表情動作，徹底解決角色長相跑偏痛點。
3. Python 10 秒全自動裁切去背：AGY 自動執行去背、縮放偶數像素、補 10px 留白並打包成官方 ZIP。
4. 一套素材賣遍全球：同步上架 LINE Creators（亞太區）＋ Etsy / Gumroad 數位貼紙包（歐美區），一份創作賺多國貨幣版稅！`,
      content_zh_cn: `台湾、日本、泰国与印尼每天有上亿次 LINE 贴图传送，欧美 Etsy 与 Gumroad 的 GoodNotes 数字贴纸包更是常年热销！过去想做贴图，不是要学插画，就是要花 6 小时用 Photoshop 一张张去背、调成 370x320 偶数像素。

但在 my_video202605 的 line-sticker-master 实战流程中，只要打开 AGY 对话框，完全不必会画画、不必懂修图，4 步就能打造「AI 贴图印钞工厂」：

1. 对话定人设：用白话决定超萌主角、画风与 16~40 句高频生活用语。
2. 批次九宫格生图：一次生成连贯表情动作，彻底解决角色长相跑偏痛点。
3. Python 10 秒全自动裁切去背：AGY 自动执行去背、缩放偶数像素、补 10px 留白并打包成官方 ZIP。
4. 一套素材卖遍全球：同步上架 LINE Creators（亚太区）＋ Etsy / Gumroad 数字贴纸包（欧美区），一份创作赚多国货币版税！`,
      content_en: `Hundreds of millions of LINE stickers are sent daily across Taiwan, Japan, Thailand, and Indonesia — while GoodNotes digital sticker packs sell like hotcakes on Etsy and Gumroad in the US and Europe!

With our battle-tested line-sticker-master workflow inside my_video202605, you need zero drawing or Photoshop skills. Just chat with AGY to run a 4-step Sticker Factory:

1. Plain-Chat Character Setup: Define an irresistible mascot and 16-40 high-frequency daily phrases.
2. Grid Sheet Generation: Generate matching poses on one sheet so your character never changes faces.
3. 10-Second Auto-Crop & Background Removal: AGY runs a Python packer to remove backgrounds, resize to exact even pixels (370x320), add 10px margins, and export main.png, tab.png, and a ready-to-upload ZIP.
4. Multi-Market Monetization: Publish the exact same transparent PNGs on LINE Creators Market, Etsy, and Gumroad for global passive royalties!`,
      content_ja: `日本・台湾・タイ・インドネシアで毎日何億回も使われるLINEスタンプ、そして欧米Etsyで大人気のデジタルステッカー。従来はイラスト技術や長時間の切り抜き作業が必要でした。

my_video202605 の line-sticker-master を使えば、絵が描けなくてもAGYへのチャット指示だけで4ステップ量産が可能です：

1. キャラ設計：会話で人気キャラと毎日使える定番フレーズ16〜40個を決定。
2. グリッド一括生成：1枚に複数ポーズを生成し、キャラの顔ブレを完全防止。
3. 10秒自動切り抜き＆透過：Pythonスクリプトが自動で透過・370x320偶数サイズ調整・main/tab生成・ZIP圧縮まで完了。
4. 世界同時販売：LINEとEtsy/Gumroadへ同時出品し、円・ドルで自動印税を獲得！`,
      content_vi: `Hàng trăm triệu sticker LINE được gửi mỗi ngày tại châu Á, trong khi các bộ sticker số GoodNotes trên Etsy & Gumroad luôn cháy hàng tại Âu Mỹ!

Với quy trình line-sticker-master trong AGY, bạn không cần biết vẽ hay Photoshop — chỉ 4 bước đơn giản:

1. Định hình nhân vật bằng hội thoại và danh sách 16-40 câu nói cửa miệng dễ thương.
2. Tạo hàng loạt biểu cảm đồng nhất trên cùng một bảng nhân vật.
3. Chạy kịch bản tách nền, cắt chuẩn kích thước LINE (370x320) và đóng gói ZIP trong 10 giây.
4. Đăng bán cùng lúc trên LINE Creators Market, Etsy và Gumroad để nhận tiền bản quyền toàn cầu 24/7!`,
      content_id: `Ratusan juta stiker LINE dikirim setiap hari di Asia, sementara paket stiker digital GoodNotes laris manis di Etsy dan Gumroad!

Dengan alur line-sticker-master di AGY, Anda tidak perlu bisa menggambar atau memakai Photoshop — cukup 4 langkah:

1. Tentukan karakter lucu dan 16-40 ungkapan harian lewat obrolan biasa.
2. Hasilkan banyak pose seragam dalam satu lembar karakter agar wajah tidak berubah.
3. Hapus latar belakang, potong otomatis ke ukuran resmi 370x320, dan kemas ZIP dalam 10 detik.
4. Jual serentak di LINE Creators Market, Etsy, dan Gumroad untuk royalti pasif global!`
    },
    {
      id: 'ch-2',
      title_zh: '第 2 章（免費試閱）：零繪畫開場白！AGY 對話截圖：3 句白話鎖定「爆款角色與暢銷語錄」',
      title_zh_cn: '第 2 章（免费试阅）：零绘画开场白！AGY 对话截图：3 句白话锁定「爆款角色与畅销语录」',
      title_en: 'Chapter 2 (Free Preview): Zero-Drawing Kickoff — Lock In a Viral Mascot & Best-Selling Phrases in 3 Prompts',
      title_ja: '第2章（無料公開）：絵心ゼロでOK！3つの会話指示で「売れるキャラ設定と定番フレーズ」を決定',
      title_vi: 'Chương 2 (Đọc Thử Miễn Phí): Chốt Ngay Nhân Vật Hút Khách & 16 Câu Thoại Gây Nghiện Chỉ Với 3 Câu Lệnh',
      title_id: 'Bab 2 (Gratis): Kunci Karakter Viral & 16 Frasa Paling Laris Hanya Dengan 3 Perintah Obrolan',
      image_url: '/images/ebooks/agy-sticker/ch2_character_prompt.png',
      image_caption: '圖解 2：AGY 對話框實戰截圖 —— 1 句話鎖定高需求職場/寵物人設，並同步產出 6 語系暢銷文字版',
      content_zh: `貼圖賣得好不好，80% 取決於「實用高頻情境」與「辨識度」。在 AGY 對話框貼上以下白話指令，AI 立刻幫你規劃整套暢銷藍圖：

【可直接複製的 AGY 開場指令】
「我想做一套『厭世但超可愛的橘貓上班族』貼圖。請幫我鎖定固定視覺人設（圓臉橘貓、藍色領帶、粗手繪線條、純白背景），並設計 16 句大家每天上班聊天一定會用到的高頻短句（如收到、辛苦了、下班倒數、喝珍奶），同時幫我翻成繁中、英文、日文、泰文、印尼文版本！」

按下 Enter，AGY 馬上交出 100% 原創角色設定（絕不踩知名 IP 侵權紅線）與多語系語錄表。接下來第 3~6 章，我們將解鎖九宮格角色不跑偏生圖法、10 秒 Python 自動去背裁切打包、LINE＋Etsy 全球多賣與品牌 IP 升級變現！`,
      content_zh_cn: `贴图卖得好不好，80% 取决于「实用高频情境」与「辨识度」。在 AGY 对话框贴上以下白话指令，AI 立刻帮你规划整套畅销蓝图：

【可直接复制的 AGY 开场指令】
「我想做一套『厌世但超可爱的橘猫上班族』贴图。请帮我锁定固定视觉人设（圆脸橘猫、蓝色领带、粗手绘线条、纯白背景），并设计 16 句大家每天上班聊天一定会用到的高频短句（如收到、辛苦了、下班倒数、喝珍奶），同时帮我翻成简中、英文、日文、泰文、印尼文版本！」

按下 Enter，AGY 马上交出 100% 原创角色设定（绝不踩知名 IP 侵权红线）与多语系语录表。接下来第 3~6 章，我们将解锁九宫格角色不跑偏生图法、10 秒 Python 自动去背裁切打包、LINE＋Etsy 全球多卖与品牌 IP 升级变现！`,
      content_en: `Eighty percent of sticker sales come down to daily usability and unmistakable charm. Paste this plain prompt into AGY:

[Copy-Paste AGY Starter Prompt]
"Design a lovable tired-office-worker orange cat mascot with locked visual traits (chubby cheeks, blue tie, bold hand-drawn outline, pure white background). List 16 ultra-useful daily chat phrases like Got it!, Coffee time, Almost off work, and translate them naturally into English, Japanese, Chinese, Vietnamese, and Indonesian!"

Unlock Chapters 3 to 6 to master consistent character sheet generation, 10-second Python auto-cropping and ZIP packaging, global LINE + Etsy publishing, and high-ticket custom sticker scaling!`,
      content_ja: `スタンプの売上の8割は「毎日使える実用フレーズ」と「キャラの可愛さ」で決まります。AGYに以下を貼り付けてください：

【そのままコピーできるAGY指示文】
「ちょっとお疲れだけど超かわいい『サラリーマン茶トラ猫』のスタンプを企画してください。青いネクタイ・太い手描き線・白背景でデザインを固定し、仕事で毎日使える定番セリフ16個（了解！・お疲れ様・定時ダッシュ等）を日・英・繁・越・尼の多言語でリスト化してください！」

第3〜6章では、顔がブレない一括生成術、10秒自動切り抜きZIP化、LINE＆Etsy同時出品、高単価オーダー受注まで完全公開します！`,
      content_vi: `80% doanh số sticker phụ thuộc vào độ đáng yêu và tính ứng dụng hàng ngày. Hãy dán câu lệnh sau vào AGY:

[Câu lệnh mẫu AGY]
"Hãy thiết kế nhân vật mèo cam công sở vừa mệt mỏi vừa siêu dễ thương (cà vạt xanh, nét vẽ tay đậm, nền trắng) và liệt kê 16 câu chat công sở dùng mỗi ngày kèm bản dịch tự nhiên sang tiếng Việt, Anh, Nhật, Hoa và Indonesia!"

Mở khóa Chương 3 đến 6 để làm chủ kỹ thuật tạo ảnh đồng nhất nhân vật, tự động tách nền cắt gói ZIP 10 giây và bán toàn cầu trên LINE & Etsy!`,
      content_id: `Delapan puluh persen penjualan stiker ditentukan oleh kelucuan karakter dan frasa yang dipakai setiap hari. Tempel prompt ini di AGY:

[Prompt Pemula AGY]
"Rancang karakter kucing oranye pekerja kantoran yang menggemaskan (dasi biru, garis tebal, latar putih polos) beserta 16 frasa obrolan harian yang paling sering dipakai dalam bahasa Indonesia, Inggris, Jepang, Mandarin, dan Vietnam!"

Buka Bab 3 sampai 6 untuk menguasai teknik gambar konsisten, pemotongan otomatis ZIP 10 detik, dan penjualan global di LINE & Etsy!`
    },
    {
      id: 'ch-3',
      title_zh: '第 3 章（付費解鎖）：AI 批次生圖秘技 —— 用「九宮格設定表」讓 40 張貼圖像同一個主角',
      title_zh_cn: '第 3 章（付费解锁）：AI 批次生图秘技 —— 用「九宫格设定表」让 40 张贴图像同一个主角',
      title_en: 'Chapter 3: Batch Generation Secrets — Keep All 40 Stickers Identical With Character Sheets',
      title_ja: '第3章：AI一括生成の極意 —— キャラシート手法で40個すべての顔ブレを完全防止',
      title_vi: 'Chương 3: Bí Quyết Tạo Ảnh Hàng Loạt — Giữ Nguyên Gương Mặt Nhân Vật Qua Cả 40 Sticker',
      title_id: 'Bab 3: Rahasia Generasi Massal — Jaga 40 Stiker Tetap Konsisten Dengan Lembar Karakter',
      image_url: '/images/ebooks/agy-sticker/ch3_batch_generation.png',
      image_caption: '圖解 3：九宮格組圖生成法 × 純色底＋粗白邊描邊 × 手機縮圖大字體黃金比例',
      content_zh: `新手用 AI 做貼圖最大的噩夢就是「第 1 張跟第 2 張長得完全像兩隻不同的貓」。我們在實戰中總結出 3 個百試百靈的生圖鐵律：

1. 採用「九宮格角色設定表 (3x3 / 4x4 Grid Sheet)」：要求 AI 在同一張高解析大圖內，同時畫出 9~16 個連貫動作與表情，同圖生成的角色五官與配色一致性高達 98%！
2. 強制「純白或純綠背景＋粗白邊描邊 (Thick White Die-Cut Border)」：不但能讓後續 Python 腳本一鍵完美去背零毛邊，在深色模式聊天室裡也超級顯眼！
3. 大字體可讀性原則：貼圖在手機上只有拇指大，字數控制在 2~5 字、字體粗大飽滿，情緒瞬間傳達，點擊購買率直接翻倍！`,
      content_zh_cn: `新手用 AI 做贴图最大的噩梦就是「第 1 张跟第 2 张长得完全像两只不同的猫」。我们在实战中总结出 3 个百试百灵的生图铁律：

1. 采用「九宫格角色设定表 (3x3 / 4x4 Grid Sheet)」：要求 AI 在同一张高解析大图内，同时画出 9~16 个连贯动作与表情，同图生成的角色五官与配色一致性高达 98%！
2. 强制「纯白或纯绿背景＋粗白边描边 (Thick White Die-Cut Border)」：不但能让后续 Python 脚本一键完美去背零毛边，在深色模式聊天室里也超级显眼！
3. 大字体可读性原则：贴图在手机上只有拇指大，字数控制在 2~5 字、字体粗大饱满，情绪瞬间传达，点击购买率直接翻倍！`,
      content_en: `The biggest beginner headache is character drift — when sticker #2 looks nothing like sticker #1. Follow these 3 proven rules:

1. Generate 3x3 or 4x4 Character Sheets: Asking AI to render 9 to 16 poses on a single high-res canvas locks facial traits and colors with 98% consistency.
2. Mandate Solid Background + Thick White Die-Cut Border: Ensures razor-sharp automatic background removal and makes stickers pop in Dark Mode chat apps.
3. Bold Thumbnail Typography: Keep phrases short (1-3 words) and bold so buyers can read emotions instantly on mobile screens.`,
      content_ja: `AIスタンプ作り最大の悩み「1枚ごとにキャラが変わる問題」は、3つの鉄則で解決します：

1. 3x3 / 4x4 グリッド一括生成：1枚の高解像度画像に9〜16ポーズを同時生成することで、顔と配色の一貫性を98%維持。
2. 単色背景＋太めの白フチ指定：自動透過の精度が劇的に上がり、ダークモードのトーク画面でもくっきり映えます。
3. スマホ視認性重視の太字フレーズ：親指サイズでも一瞬で伝わる短い言葉にすることで購入率が倍増します。`,
      content_vi: `Nỗi đau lớn nhất khi làm sticker bằng AI là nhân vật bị đổi mặt ở mỗi ảnh. Hãy áp dụng 3 quy tắc vàng:

1. Tạo bảng lưới 3x3 hoặc 4x4: Yêu cầu AI vẽ 9-16 biểu cảm trên cùng một khung hình giúp độ đồng nhất đạt 98%.
2. Nền trơn + viền trắng dày (Die-Cut): Giúp tách nền siêu sạch và nổi bật cực đẹp trên giao diện tối (Dark Mode).
3. Chữ to, ngắn gọn: Giới hạn 2-4 từ đậm nét để người dùng đọc rõ ngay trên màn hình điện thoại nhỏ.`,
      content_id: `Masalah utama pemula adalah wajah karakter berubah di tiap gambar. Terapkan 3 aturan emas ini:

1. Gunakan Lembar Grid 3x3 atau 4x4: Meminta AI menggambar 9-16 pose dalam satu kanvas menjaga konsistensi wajah hingga 98%.
2. Latar Polos + Garis Tepi Putih Tebal: Membuat penghapusan latar otomatis sangat rapi dan menonjol di mode gelap.
3. Teks Besar & Singkat: Gunakan 1-3 kata tebal agar emosi langsung terbaca di layar ponsel.`
    },
    {
      id: 'ch-4',
      title_zh: '第 4 章（付費解鎖）：告別手動 P 圖！AGY 10 秒自動切割、去背、校準 370x320 與 ZIP 打包',
      title_zh_cn: '第 4 章（付费解锁）：告别手动 P 图！AGY 10 秒自动切割、去背、校准 370x320 与 ZIP 打包',
      title_en: 'Chapter 4: Goodbye Photoshop — 10-Second Auto-Crop, Transparency, 370x320 Resize & ZIP Packing',
      title_ja: '第4章：手作業ゼロ！AGYで10秒自動切り抜き・透過・370x320調整・ZIP梱包まで一撃完了',
      title_vi: 'Chương 4: Tạm Biệt Photoshop — Tự Động Cắt Ảnh, Tách Nền, Chuẩn Hóa 370x320 & Nén ZIP Trong 10 Giây',
      title_id: 'Bab 4: Selamat Tinggal Photoshop — Potong Otomatis, Transparan, Ukuran 370x320 & Kemas ZIP Dalam 10 Detik',
      image_url: '/images/ebooks/agy-sticker/ch4_auto_crop_pack.png',
      image_caption: '圖解 4：AGY 自動執行 line_sticker_packer.py —— 偶數像素校準＋10px 留白＋main/tab 封面一次搞定',
      content_zh: `LINE 官方對貼圖尺寸的審核極度嚴格：寬高必須為偶數像素（上限 370x320）、四周需保留約 10px 透明安全邊距、檔案小於 1MB，還得另外做 main.png (240x240) 與 tab.png (96x74)。手動用修圖軟體做 40 張至少要花 6 小時！

在 AGY 對話框裡，你只要把剛生成的 4 張大圖放進資料夾，輸入這句白話指令：
「請幫我寫並執行一個 Python 腳本，把這 4 張九宮格貼圖自動切割、透明去背、保留 10px 安全邊距、縮成偶數像素（最大 370x320）並依序命名 01.png~40.png，同時自動產出 main.png 與 tab.png，最後打包成 sticker_pack_ready.zip！」

只需等待 10 秒鐘，整包 100% 符合官方規範的成品 ZIP 檔就靜靜躺在資料夾裡，直接拖曳上傳 LINE 後台即可送審！`,
      content_zh_cn: `LINE 官方对贴图尺寸的审核极度严格：宽高必须为偶数像素（上限 370x320）、四周需保留约 10px 透明安全边距、档案小于 1MB，还得另外做 main.png (240x240) 与 tab.png (96x74)。手动用修图软件做 40 张至少要花 6 小时！

在 AGY 对话框里，你只要把刚生成的 4 张大图放进文件夹，输入这句白话指令：
「请帮我写并执行一个 Python 脚本，把这 4 张九宫格贴图自动切割、透明去背、保留 10px 安全边距、缩成偶数像素（最大 370x320）并依序命名 01.png~40.png，同时自动产出 main.png 与 tab.png，最后打包成 sticker_pack_ready.zip！」

只需等待 10 秒钟，整包 100% 符合官方规范的成品 ZIP 档就静静躺在文件夹里，直接拖拽上传 LINE 后台即可送审！`,
      content_en: `LINE Creators Market enforces strict technical rules: even-number pixel dimensions (max 370x320), ~10px transparent padding, under 1MB each, plus main.png (240x240) and tab.png (96x74). Doing 40 stickers manually takes 6 hours!

Inside AGY, simply drop your 4 grid sheets into a folder and type:
"Write and run a Python script to slice these 4 sheets, remove backgrounds cleanly, add 10px padding, resize to even pixels (max 370x320), name them 01.png to 40.png, generate main.png and tab.png, and zip everything into sticker_pack_ready.zip!"

Ten seconds later, your 100% compliant ZIP archive is ready for instant upload!`,
      content_ja: `LINE公式の審査基準（最大370x320の偶数サイズ、周囲10px余白、main.png/tab.png作成）を手作業で行うと6時間はかかります。

AGYに4枚の画像を渡して「自動分割・透過・10px余白・偶数リサイズ・main/tab生成・ZIP圧縮するPythonスクリプトを実行して」と一言伝えるだけで、わずか10秒で申請用ZIPが完成します！`,
      content_vi: `LINE kiểm duyệt cực kỳ khắt khe: kích thước chẵn tối đa 370x320, lề trống 10px, kèm main.png và tab.png. Làm thủ công mất tới 6 tiếng!

Trong AGY, chỉ cần thả 4 bảng ảnh vào thư mục và nhắn AI viết + chạy kịch bản Python tự cắt, tách nền, chỉnh kích thước chẵn và nén thành file sticker_pack_ready.zip trong đúng 10 giây!`,
      content_id: `LINE mewajibkan ukuran piksel genap maksimal 370x320, margin transparan 10px, plus main.png dan tab.png. Mengedit manual 40 gambar memakan waktu 6 jam!

Di AGY, cukup masukkan 4 lembar gambar lalu minta AI menjalankan skrip Python pemotong otomatis — dalam 10 detik, file sticker_pack_ready.zip siap unggah langsung jadi!`
    },
    {
      id: 'ch-5',
      title_zh: '第 5 章（付費解鎖）：一套圖賺遍全球！LINE 貼圖 × Etsy / Gumroad 多平台收美金上架指南',
      title_zh_cn: '第 5 章（付费解锁）：一套图赚遍全球！LINE 贴图 × Etsy / Gumroad 多平台收美金上架指南',
      title_en: 'Chapter 5: Sell One Pack Worldwide — Publish Simultaneously on LINE, Etsy & Gumroad for USD Royalties',
      title_ja: '第5章：1セットで世界から印税！LINEスタンプ×Etsy・Gumroad同時出品ガイド',
      title_vi: 'Chương 5: Một Bộ Ảnh Bán Khắp Thế Giới — Lên Kệ Đồng Thời LINE, Etsy & Gumroad Thu Ngoại Tệ',
      title_id: 'Bab 5: Satu Paket Dijual Global — Publikasi Serentak Di LINE, Etsy & Gumroad Untuk Royalti Dolar',
      image_url: '/images/ebooks/agy-sticker/ch5_global_publish.png',
      image_caption: '圖解 5：亞太 LINE Creators 市場 × 歐美 GoodNotes 數位貼紙包 × AGY 6 語系熱搜上架文案',
      content_zh: `聰明的創作者絕不只賣單一平台！你手上的透明底高解析 PNG，就是一座「一套多賣」的數位金礦：

1. 亞太主戰場（LINE Creators Market）：送審時務必勾選「所有可販售地區」，並請 AGY 幫你產出繁中、日文、英文、泰文與印尼文標題與簡介，讓日本與東南亞買家也能搜到你。
2. 歐美高單價戰場（Etsy & Gumroad）：把同一套透明底 PNG 打包成「GoodNotes / iPad Digital Planner Stickers」數位手帳貼紙包，歐美學生與手帳愛好者非常願意花 $3~$9 美金購買！
3. 零庫存永久睡後版稅：數位商品沒有進貨、倉儲與物流成本，上架一次就能 24 小時全球自動收款。`,
      content_zh_cn: `聪明的创作者绝不只卖单一平台！你手上的透明底高解析 PNG，就是一座「一套多卖」的数字金矿：

1. 亚太主战场（LINE Creators Market）：送审时务必勾选「所有可贩售地区」，并请 AGY 帮你产出简中、日文、英文、泰文与印尼文标题与简介，让日本与东南亚买家也能搜到你。
2. 欧美高单价战场（Etsy & Gumroad）：把同一套透明底 PNG 打包成「GoodNotes / iPad Digital Planner Stickers」数字手账贴纸包，欧美学生与手账爱好者非常愿意花 $3~$9 美金购买！
3. 零库存永久睡后版税：数字商品没有进货、仓储与物流成本，上架一次就能 24 小时全球自动收款。`,
      content_en: `Smart creators never stop at a single marketplace. Your transparent PNG pack is a multi-currency digital goldmine:

1. Asia-Pacific Powerhouse (LINE Creators Market): Select all regions and let AGY write localized titles and tags in Japanese, Chinese, Thai, and Indonesian.
2. US & Europe High-Margin Market (Etsy & Gumroad): Bundle the exact same transparent PNGs as GoodNotes / iPad Digital Planner Stickers priced at $3-$9 USD per pack.
3. Zero-Inventory Passive Royalties: No shipping, no warehousing, no refunds — upload once and earn globally 24/7.`,
      content_ja: `賢いクリエイターは1つの市場だけで終わりません。透過PNG素材は世界中で多重販売できます：

1. アジア市場（LINE Creators Market）：全エリア販売を選択し、AGYで日・英・繁・泰・尼の検索されやすい説明文を作成。
2. 欧米市場（Etsy・Gumroad）：同じ素材をGoodNotes向けデジタル手帳ステッカーとして$3〜$9ドルで販売。
3. 在庫ゼロの半永久印税：発送作業も在庫リスクもなく、1度出せば世界中から自動売上が入ります。`,
      content_vi: `Người sáng tạo thông minh luôn bán 1 bộ tài sản trên nhiều thị trường toàn cầu:

1. Thị trường Châu Á (LINE Creators Market): Bật bán toàn cầu kèm tiêu đề tối ưu đa ngôn ngữ do AGY viết.
2. Thị trường Âu Mỹ (Etsy & Gumroad): Đóng gói chính các ảnh PNG đó thành bộ Sticker sổ tay GoodNotes bán với giá $3-$9 USD.
3. Thu nhập bản quyền trọn đời: Không tồn kho, không vận chuyển — đăng một lần, bán mãi mãi!`,
      content_id: `Kreator cerdas menjual satu aset digital di berbagai pasar dunia:

1. Pasar Asia (LINE Creators Market): Aktifkan semua wilayah dengan judul dan deskripsi multibahasa buatan AGY.
2. Pasar AS & Eropa (Etsy & Gumroad): Kemas PNG transparan yang sama sebagai stiker perencana digital GoodNotes seharga $3-$9 USD.
3. Royalti Pasif Tanpa Stok: Tanpa gudang atau pengiriman — unggah sekali, hasilkan uang 24/7!`
    },
    {
      id: 'ch-6',
      title_zh: '第 6 章（付費解鎖）：從貼圖副業升級品牌 IP —— 客製接案 × 自動流量 × $198 生態放大變現',
      title_zh_cn: '第 6 章（付费解锁）：从贴图副业升级品牌 IP —— 定制接案 × 自动流量 × $198 生态放大变现',
      title_en: 'Chapter 6: Scale From Side Hustle to Brand IP — Custom Orders, Auto-Traffic & The $198 Ecosystem',
      title_ja: '第6章：副業からブランドIPへ拡大 —— 高単価オーダー受注×自動集客×$198エコシステム',
      title_vi: 'Chương 6: Nâng Cấp Thành Thương Hiệu IP — Nhận Đơn Thiết Kế Riêng, Tự Động Kéo Khách & Hệ Sinh Thái $198',
      title_id: 'Bab 6: Naik Kelas Menjadi Brand IP — Pesanan Kustom, Trafik Otomatis & Ekosistem $198',
      image_url: '/images/ebooks/agy-sticker/ch6_sticker_to_brand.png',
      image_caption: '圖解 6：貼圖吉祥物結合短影音/自動發文自帶流量 ＋ 高單價客製接案 ＋ $198/$600 與 25% 聯盟裂變',
      content_zh: `當你上架 3~5 套貼圖並跑順自動工廠後，真正的倍增收入來自「IP 放大三部曲」：

1. 高單價客製貼圖接案（半小時賺美金）：幫毛小孩飼主、咖啡店老闆、網紅或企業品牌客製專屬貼圖，因為你已經有 AGY 10 秒自動裁切流，單案收費 $150~$500 美金，毛利幾乎 100%！
2. 結合自動流量引擎免費曝光：搭配《$1 社群自動發文》與《$9 短影音工廠》，每天讓你的貼圖主角出現在 Reels / Shorts / Threads 裡講笑話或療癒金句，自動導流購買！
3. 升級 $198 頂配教材合輯 / $600 方案與 25% 聯盟分潤：一次解鎖 10 門實戰課＋全套 Zero-Code 暢銷書＋贈送萬商廣告系統一年，再把這套人人都愛玩的 AI 副業工具分享給全球朋友，賺取 10% 級差＋10% 對等＋5% 全球領袖分紅！`,
      content_zh_cn: `当你上架 3~5 套贴图并跑顺自动工厂后，真正的倍增收入来自「IP 放大三部曲」：

1. 高单价定制贴图接案（半小时赚美金）：帮毛小孩饲主、咖啡店老板、网红或企业品牌定制专属贴图，因为你已经有 AGY 10 秒自动裁切流，单案收费 $150~$500 美金，毛利几乎 100%！
2. 结合自动流量引擎免费曝光：搭配《$1 社群自动发文》与《$9 短视频工厂》，每天让你的贴图主角出现在 Reels / Shorts / Threads 里讲笑话或疗愈金句，自动导流购买！
3. 升级 $198 顶配教材合辑 / $600 方案与 25% 联盟分润：一次解锁 10 门实战课＋全套 Zero-Code 畅销书＋赠送万商广告系统一年，再把这套人人都爱玩的 AI 副业工具分享给全球朋友，赚取 10% 级差＋10% 对等＋5% 全球领袖分红！`,
      content_en: `Once you have 3 to 5 sticker packs live, multiply your income with the IP Scaling Trio:

1. High-Ticket Custom Sticker Services: Charge pet owners, influencers, and local businesses $150-$500 per custom pack — with your 10-second AGY pipeline, delivery takes under an hour!
2. Free Viral Mascot Marketing: Pair your mascot with our $1 Trend-to-Post and $9 Viral Video Factory to post daily memes and Reels that funnel buyers automatically.
3. Unlock the $198 Master Bundle / $600 Plan & 25% Affiliate Loop: Get all 10 masterclasses + every Zero-Code bestseller + 1-Year Global Ad Network, and earn 25% compounding commissions sharing this fun AI side hustle worldwide!`,
      content_ja: `3〜5セット出品できたら、次の3ステップで収益を桁違いに伸ばしましょう：

1. 高単価カスタム受注：ペット飼い主・店舗・インフルエンサー向けに専用スタンプを1件$150〜$500で制作。AGY自動化により1時間以内で納品可能！
2. キャラ×自動集客：$1自動投稿や$9短尺動画と連携し、毎日SNSで無料宣伝。
3. $198全集 / $600プラン＆25%アフィリエイト：全講座・全書籍自動解放＋万商広告1年分を活用し、世界中の副業仲間へ広げて複利報酬を獲得！`,
      content_vi: `Khi đã có 3-5 bộ sticker lên kệ, hãy nhân gấp nhiều lần thu nhập với 3 đòn bẩy:

1. Nhận thiết kế sticker theo yêu cầu ($150-$500/bộ) cho chủ thú cưng, cửa hàng và KOL — nhờ quy trình tự động 10 giây của AGY!
2. Kết hợp cùng sách $1 tự đăng bài & $9 video ngắn để nhân vật của bạn tự kéo khách miễn phí mỗi ngày.
3. Nâng cấp gói $198 / $600 (tự động mở khóa trọn bộ sách + 1 năm mạng lưới quảng cáo) và kích hoạt hoa hồng liên kết 25% toàn cầu!`,
      content_id: `Setelah 3-5 paket stiker tayang, lipat gandakan penghasilan Anda dengan 3 jurus skala IP:

1. Jasa Stiker Kustom Bernilai Tinggi: Tawarkan paket khusus untuk pemilik hewan peliharaan, kafe, atau influencer seharga $150-$500 — selesai kurang dari satu jam dengan skrip AGY!
2. Promosi Otomatis Gratis: Gabungkan maskot Anda dengan mesin posting $1 dan video pendek $9 untuk menarik pembeli setiap hari.
3. Ekosistem $198 / $600 & Afiliasi 25%: Buka semua kelas, seluruh buku terlaris, bonus 1 Tahun Jaringan Iklan Global, dan raih komisi berjenjang 25%!`
    }
  ]
};
