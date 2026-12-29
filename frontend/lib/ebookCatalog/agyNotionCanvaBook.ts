import type { EBookProject } from '@/lib/ebookEngine';

/**
 * 全球創作者與副業族爆款教材：The $1 Notion × Canva Digital Product Factory (零設計零程式批量生產全球熱賣模板包)
 * 定價：原價 $5 ｜ 2027 年前破冰價 $1（2027/01/01 00:00+08:00 自動恢復原價 $5）｜ VIP 全館月訂閱 $15/月
 * 自動解鎖權益：同步免費收錄於 AI 頂配教材 $198 終身合輯，且同步自動解鎖於 $600 方案！
 * 試閱機制：第 1~2 章免費完整開放（含 AGY 對話截圖圖解），第 3~6 章付費解鎖
 */
export const AGY_NOTION_CANVA_EBOOK: EBookProject = {
  id: 'ebook-agy-notion-canva-001',
  author_wallet: '0xea693e358f1527f8aa6563c9f6ebd42e37ee14fc',
  author_name: 'CTO SEN (20年總工程師)',
  author_email: 'xyz007tw@gmail.com',
  author_cta_url: 'https://aitutor.vip/waia',
  author_line_id: 'xyz007tw',
  title_zh: '$1 打造 Notion × Canva 數位商品工廠！零設計零程式，用聊天批量生產全球熱賣模板包',
  title_zh_cn: '$1 打造 Notion × Canva 数字商品工厂！零设计零程序，用聊天批量生产全球热卖模板包',
  title_en: 'The $1 Notion × Canva Digital Product Factory: Batch-Create & Sell Global Templates Using Only Plain Chat',
  title_ja: '$1で作るNotion×Canvaデジタル商品工場：デザイン不要！チャットだけで世界中で売れるテンプレを量産販売',
  title_vi: 'Nhà Máy Sản Phẩm Số Notion × Canva $1: Tạo Hàng Loạt Template Bán Toàn Cầu Không Cần Biết Thiết Kế',
  title_id: 'Pabrik Produk Digital Notion × Canva $1: Buat Massal & Jual Template Global Tanpa Desain Lewat AGY',
  subtitle_zh: 'AGY 實戰對話截圖 × 圖表解說｜第 1~2 章免費試閱・$198 合輯與 $600 方案自動解鎖',
  subtitle_zh_cn: 'AGY 实战对话截图 × 图表解说｜第 1~2 章免费试阅・$198 合辑与 $600 方案自动解锁',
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
  cover_image_url: '/images/ebooks/agy-notion-canva/cover.png',
  r2_published_urls: {
    primary_url: 'https://nft1314.party/api/ebook/reader?bookId=ebook-agy-notion-canva-001',
    mirror_url: 'https://nft1314.party/ebook-store?book=ebook-agy-notion-canva-001',
    uploaded_at: '2026-12-26T15:30:00Z'
  },
  submitted_at: '2026-12-26T15:23:00Z',
  reviewed_at: '2026-12-26T15:30:00Z',
  review_note: 'Notion × Canva 數位商品工廠教材審核通過：原生態 6 大語系＋7 張 AGY 對話圖解＋第 1~2 章免費試閱，同步自動解鎖於 $198 合輯與 $600 方案。',
  edit_count: 1,
  edit_quota_max: 30,
  created_at: '2026-12-26T15:23:00Z',
  updated_at: '2026-12-26T15:30:00Z',
  chapters: [
    {
      id: 'ch-1',
      title_zh: '第 1 章（免費試閱）：全球 Z 世代最愛買什麼？Notion × Canva 雙引擎數位商品架構',
      title_zh_cn: '第 1 章（免费试阅）：全球 Z 世代最爱买什么？Notion × Canva 双引擎数字商品架构',
      title_en: 'Chapter 1 (Free Preview): What Global Creators Buy Daily — The Notion × Canva Dual-Engine Blueprint',
      title_ja: '第1章（無料公開）：世界中のZ世代が毎日買うデジタル商品は？Notion×Canva二刀流収益化図解',
      title_vi: 'Chương 1 (Đọc Thử Miễn Phí): Người Trẻ Toàn Cầu Đang Mua Gì? Mô Hình Kép Notion × Canva',
      title_id: 'Bab 1 (Gratis): Apa Yang Paling Diburu Kreator Global? Arsitektur Ganda Notion × Canva',
      image_url: '/images/ebooks/agy-notion-canva/ch1_nc_overview.png',
      image_caption: '圖解 1：結構交給 AGY，排版交給 Canva 批量建立 —— 零美感、零程式打造全球睡後版稅商店',
      content_zh: `如果你打開 Etsy、Gumroad 或 Notion Marketplace 的暢銷榜，會發現佔據前 50 名的數位商品幾乎都是兩大主角：**Notion 效率模板** 與 **Canva 設計模板包**！

為什麼這兩個工具這麼好賣？因為全球上班族、學生、寶媽與創作者每天都在用它们，卻沒時間從零排版。只要搭配 AGY 對話框，你完全不需要美感天份或程式基礎，4 步就能打造模板工廠：

1. 爆款選題：鎖定第二大腦、習慣追蹤、高薪履歷、IG 輪播圖與餐廳電子菜單。
2. Notion 系統化：用 AGY 產出可直接匯入的完整資料庫欄位、進度條公式與操作手冊。
3. Canva CSV 批量量產：AGY 一次寫出 100 句爆款文案並匯出 CSV，套進 Canva 30 秒生成 100 張！
4. 全球多平台收錢：同時上架 Etsy、Gumroad 與 Notion Marketplace，零庫存賣遍全世界！`,
      content_zh_cn: `如果你打开 Etsy、Gumroad 或 Notion Marketplace 的畅销榜，会发现占据前 50 名的数字商品几乎都是两大主角：**Notion 效率模板** 与 **Canva 设计模板包**！

为什么这两个工具这么好卖？因为全球上班族、学生、宝妈与创作者每天都在用它们，却没时间从零排版。只要搭配 AGY 对话框，你完全不需要美感天份或程序基础，4 步就能打造模板工厂：

1. 爆款选题：锁定第二大脑、习惯追踪、高薪简历、IG 轮播图与餐厅电子菜单。
2. Notion 系统化：用 AGY 产出可直接汇入的完整数据库字段、进度条公式与操作手册。
3. Canva CSV 批量量产：AGY 一次写出 100 句爆款文案并汇出 CSV，套进 Canva 30 秒生成 100 张！
4. 全球多平台收钱：同时上架 Etsy、Gumroad 与 Notion Marketplace，零库存卖遍全世界！`,
      content_en: `Browse the bestseller charts on Etsy, Gumroad, or Notion Marketplace and two categories dominate the Top 50: **Notion Productivity Systems** and **Canva Template Packs**.

Millions of students, remote workers, and creators use both platforms daily — and happily pay $9-$49 to skip building from scratch. With AGY, launch your template factory in 4 steps:

1. Pick Evergreen Winners: Second Brain dashboards, habit trackers, resumes, IG carousels, and restaurant menus.
2. Architect Notion via Chat: AGY outputs clean Markdown, database schemas, and progress-bar formulas ready to import.
3. Canva CSV Bulk Creation: AGY writes 100 punchy quotes into a CSV; Canva generates 100 finished pages in 30 seconds.
4. Earn Global Passive Royalties: Sell worldwide via simple template links with zero inventory or shipping!`,
      content_ja: `EtsyやGumroadの上位を占める定番デジタル商品は **Notionテンプレート** と **Canvaデザインパック** の2強です！

AGYチャットを組み合わせれば、デザイン経験ゼロでも4ステップで量産販売できます：

1. 定番テーマ選定：第二の脳、習慣トラッカー、履歴書、SNSカルーセル、電子メニュー。
2. Notion設計自動化：インポート可能なDB構造・進捗バー数式をAGYが自動生成。
3. Canva一括作成：AGYが作った100行のCSVを流し込み、30秒で100ページ完成。
4. 世界同時販売：在庫ゼロ・リンク納品のみで24時間収益化！`,
      content_vi: `Trên bảng xếp hạng bán chạy của Etsy và Gumroad, hai ông vua tuyệt đối là **Template Notion** và **Gói thiết kế Canva**!

Kết hợp cùng AGY, bạn không cần năng khiếu thiết kế vẫn vận hành được nhà máy 4 bước:

1. Chọn ngách dễ bán: Second Brain, theo dõi thói quen, CV xin việc, bộ bài đăng IG, menu điện tử.
2. Dựng khung Notion bằng hội thoại: AGY xuất sẵn cấu trúc cơ sở dữ liệu và công thức thanh tiến độ.
3. Tạo hàng loạt bằng Canva CSV: AGY viết 100 câu nội dung, Canva xuất ra 100 trang trong 30 giây.
4. Bán toàn cầu không tồn kho chỉ bằng một đường link sao chép!`,
      content_id: `Di daftar terlaris Etsy dan Gumroad, dua produk digital paling dominan adalah **Template Notion** dan **Paket Desain Canva**!

Dengan bantuan AGY, Anda bisa membangun pabrik template tanpa keahlian desain dalam 4 langkah:

1. Pilih topik laris: Second Brain, pelacak kebiasaan, CV modern, carousel IG, dan menu digital.
2. Rancang Notion lewat obrolan: AGY menghasilkan struktur database dan rumus progres siap impor.
3. Canva Bulk Create CSV: AGY menulis 100 konten CSV, Canva mencetak 100 halaman dalam 30 detik.
4. Jual global tanpa stok cukup lewat tautan salin otomatis!`
    },
    {
      id: 'ch-2',
      title_zh: '第 2 章（免費試閱）：零設計開場白！AGY 對話截圖：3 句白話建出可賣 $19 的「Notion 第二大腦」',
      title_zh_cn: '第 2 章（免费试阅）：零设计开场白！AGY 对话截图：3 句白话建出可卖 $19 的「Notion 第二大脑」',
      title_en: 'Chapter 2 (Free Preview): Build a $19 Notion Second Brain Blueprint in 3 Plain AGY Prompts',
      title_ja: '第2章（無料公開）：3つの会話指示で$19で売れる「Notion第二の脳」設計図を完成',
      title_vi: 'Chương 2 (Đọc Thử Miễn Phí): Xây Dựng Bộ Não Thứ Hai Notion Giá $19 Chỉ Với 3 Câu Lệnh AGY',
      title_id: 'Bab 2 (Gratis): Bangun Template Notion Second Brain Seharga $19 Dalam 3 Perintah AGY',
      image_url: '/images/ebooks/agy-notion-canva/ch2_notion_prompt.png',
      image_caption: '圖解 2：AGY 對話框實戰截圖 —— 直接輸出可匯入 Notion 的 4 大關聯資料庫與進度條公式',
      content_zh: `很多新手想做 Notion 模板，光想「要放哪些欄位」就卡住兩天。打開 AGY，直接複製這段白話指令：

【可直接複製的 AGY 開場指令】
「請幫我規劃一套可以賣給全球上班族與學生的 Notion 模板：『90 天目標 × 習慣追蹤 × 副業專案管理』。請輸出可直接匯入 Notion 的 Markdown 結構、4 大關聯資料庫欄位（專案/任務/筆記/財務）、1 個進度條顯示公式、以及 5 筆範例資料，讓買家打開就能立刻看到漂亮效果！」

只要把 AGY 產出的內容匯入 Notion、打開「Allow duplicate as template」，你就擁有一套可以無限次賣出、售價 $19~$49 的高毛利數位商品！接下來第 3~6 章，將帶你解鎖 Canva CSV 10 分鐘生 100 張魔法、6 大長青印鈔利基與 6 語系上架 SEO！`,
      content_zh_cn: `很多新手想做 Notion 模板，光想「要放哪些字段」就卡住两天。打开 AGY，直接复制这段白话指令：

【可直接复制的 AGY 开场指令】
「请帮我规划一套可以卖给全球上班族与学生的 Notion 模板：『90 天目标 × 习惯追踪 × 副业项目管理』。请输出可直接汇入 Notion 的 Markdown 结构、4 大关联数据库字段（项目/任务/笔记/财务）、1 个进度条显示公式、以及 5 笔范例数据，让买家打开就能立刻看到漂亮效果！」

只要把 AGY 产出的内容汇入 Notion、打开「Allow duplicate as template」，你就拥有一套可以无限次卖出、售价 $19~$49 的高毛利数字商品！接下来第 3~6 章，将带你解锁 Canva CSV 10 分钟生 100 张魔法、6 大常青印钞利基与 6 语系上架 SEO！`,
      content_en: `Stop staring at a blank Notion page. Paste this plain prompt into AGY:

[Copy-Paste AGY Starter Prompt]
"Design a sellable Notion template called 90-Day Goals, Habit Tracker & Side-Hustle OS. Output import-ready Markdown structure, 4 relational database schemas (Projects, Tasks, Notes, Finances), 1 visual progress-bar formula, and 5 realistic sample rows so buyers feel instant momentum!"

Enable "Allow duplicate as template" in Notion and you have a $19-$49 digital product you can sell forever! Unlock Chapters 3 to 6 for Canva CSV bulk generation, 6 evergreen niches, and 6-language marketplace SEO!`,
      content_ja: `真っ白なNotion画面で悩む必要はありません。AGYに以下を貼り付けるだけです：

【そのままコピーできるAGY指示文】
「会社員と学生向けの売れるNotionテンプレ『90日目標×習慣トラッカー×副業管理』を設計してください。インポート用Markdown構成、4つの関連DB項目（案件・タスク・メモ・収支）、進捗バー数式1本、サンプルデータ5件を出力してください。」

Notionの「テンプレートとして複製を許可」をオンにすれば、$19〜$49で何度でも売れる資産の完成です！`,
      content_vi: `Đừng ngồi nhìn trang Notion trắng nữa. Dán câu lệnh sau vào AGY:

[Câu lệnh mẫu AGY]
"Hãy thiết kế mẫu Notion có thể bán giá $19 mang tên Hệ Thống 90 Ngày & Quản Lý Dự Án Cá Nhân. Xuất sẵn cấu trúc Markdown dễ nhập, 4 bảng dữ liệu liên kết, 1 công thức thanh tiến độ và 5 dòng dữ liệu mẫu!"

Chỉ cần bật nút cho phép nhân bản (Duplicate), bạn đã có sản phẩm số bán không giới hạn!`,
      content_id: `Tidak perlu bingung menatap halaman Notion kosong. Tempel prompt ini di AGY:

[Prompt Pemula AGY]
"Rancang template Notion siap jual berjudul 90-Day Goals & Side-Hustle OS. Berikan struktur Markdown siap impor, 4 skema database terkait, 1 rumus bilah progres, dan 5 data contoh realistis!"

Aktifkan fitur duplikasi template di Notion dan produk $19-$49 Anda siap dijual selamanya!`
    },
    {
      id: 'ch-3',
      title_zh: '第 3 章（付費解鎖）：Canva 批量魔法！用 AGY 產出 CSV，10 分鐘狂產 100 張可賣模板包',
      title_zh_cn: '第 3 章（付费解锁）：Canva 批量魔法！用 AGY 产出 CSV，10 分钟狂产 100 张可卖模板包',
      title_en: 'Chapter 3: The Canva Bulk Create Magic — Generate 100 Sellable Pages in 10 Minutes Using AGY CSVs',
      title_ja: '第3章：Canva一括作成の魔法！AGY出力のCSVで10分間に100枚の売れるテンプレを量産',
      title_vi: 'Chương 3: Phép Màu Canva Bulk Create — Tạo 100 Trang Bán Hàng Trong 10 Phút Bằng File CSV Từ AGY',
      title_id: 'Bab 3: Keajaiban Canva Bulk Create — Cetak 100 Halaman Siap Jual Dalam 10 Menit Dengan CSV AGY',
      image_url: '/images/ebooks/agy-notion-canva/ch3_canva_bulk.png',
      image_caption: '圖解 3：AGY 寫 100 句金句並控管字數防爆版 ➔ 匯出 CSV ➔ Canva 一鍵套版生成 100 頁',
      content_zh: `這招是全球 Etsy 頂尖賣家不外傳的印鈔密技——**Canva Bulk Create（批量建立）**！過去手工做「100 天 IG 貼文模板包」要花一整天，現在只要 3 步：

1. 請 AGY 批量產出 100 則高互動文案，並強制控管每格字數（標題 ≤ 18 字、重點 ≤ 38 字），徹底防止套版文字溢出醜掉。
2. 直接請 AGY 輸出 UTF-8 編碼的 canva_bulk_100_posts.csv 檔案。
3. 在 Canva 做好 1 張超美母版 ➔ 點左側「批量建立 (Bulk Create)」➔ 上傳 CSV ➔ 連結文字方塊 ➔ 按下「產生 100 頁」！

短短 30 秒，一套價值 $9~$19 美金的「100 天社群爆款模板包」就大功告成！`,
      content_zh_cn: `这招是全球 Etsy 顶尖卖家不外传的印钞密技——**Canva Bulk Create（批量建立）**！过去手工做「100 天 IG 贴文模板包」要花一整天，现在只要 3 步：

1. 请 AGY 批量产出 100 则高互动文案，并强制控管每格字数（标题 ≤ 18 字、重点 ≤ 38 字），彻底防止套版文字溢出丑掉。
2. 直接请 AGY 输出 UTF-8 编码的 canva_bulk_100_posts.csv 文件。
3. 在 Canva 做好 1 张超美母版 ➔ 点左侧「批量建立 (Bulk Create)」➔ 上传 CSV ➔ 链接文字方块 ➔ 按下「产生 100 页」！

短短 30 秒，一套价值 $9~$19 美金的「100 天社群爆款模板包」就大功告成！`,
      content_en: `This is the secret weapon of top Etsy sellers: **Canva Bulk Create**!

1. Ask AGY to write 100 niche tips, quotes, or carousel hooks with strict character limits so text never overflows your layout.
2. Export them as a clean UTF-8 file: canva_bulk_100_posts.csv.
3. Design just ONE polished slide in Canva -> open Bulk Create -> upload CSV -> connect text boxes -> click Generate 100 Pages!

In 30 seconds, you have a ready-to-sell $9-$19 social template bundle!`,
      content_ja: `トップ出品者が使う最強の時短技が **Canva 一括作成（Bulk Create）** です！

1. AGYに文字数制限付きで100本のSNS投稿ネタを作成させ、枠はみ出しを完全防止。
2. UTF-8形式のCSVファイルを出力。
3. Canvaで1枚だけデザインし、CSVをアップロードして「100ページ生成」をクリック！

たった30秒で$9〜$19で販売できるテンプレートパックが完成します！`,
      content_vi: `Đây là bí quyết của các shop bán chạy nhất trên Etsy: **Canva Bulk Create**!

1. Nhờ AGY viết 100 câu nội dung có giới hạn ký tự rõ ràng để không bị tràn chữ.
2. Xuất ra file CSV chuẩn UTF-8.
3. Thiết kế duy nhất 1 trang mẫu đẹp trên Canva -> tải CSV lên -> bấm Tạo 100 trang trong 30 giây!`,
      content_id: `Ini adalah senjata rahasia penjual papan atas Etsy: **Canva Bulk Create**!

1. Minta AGY menulis 100 ide konten dengan batas karakter rapi agar teks tidak meluber.
2. Ekspor ke file CSV UTF-8.
3. Desain 1 halaman master di Canva -> unggah CSV -> klik Buat 100 Halaman dalam 30 detik!`
    },
    {
      id: 'ch-4',
      title_zh: '第 4 章（付費解鎖）：全球最熱賣 6 大高毛利利基（高薪履歷 / 婚禮 / 餐廳菜單 / KDP）',
      title_zh_cn: '第 4 章（付费解锁）：全球最热卖 6 大高毛利利基（高薪简历 / 婚礼 / 餐厅菜单 / KDP）',
      title_en: 'Chapter 4: Top 6 Evergreen High-Margin Niches (Resumes, Menus, Weddings & Amazon KDP)',
      title_ja: '第4章：世界中で売れ続ける6大高利益ニッチ（履歴書・電子メニュー・結婚式・KDP手帳）',
      title_vi: 'Chương 4: 6 Ngách Sản Phẩm Số Siêu Lợi Nhuận (CV Xin Việc, Menu, Cưới Hỏi & Amazon KDP)',
      title_id: 'Bab 4: 6 Niche Produk Digital Paling Laris (CV Kerja, Menu Kafe, Pernikahan & Amazon KDP)',
      image_url: '/images/ebooks/agy-notion-canva/ch4_hot_niches.png',
      image_caption: '圖解 4：鎖定「人生重要時刻」與「B2B 商家剛需」，讓買家毫不猶豫直接刷卡',
      content_zh: `除了 IG 貼文包，2026–2027 全球轉換率最高的 6 大長青印鈔利基就在這裡：

1. 職場高薪履歷模板（$5~$15）：全世界每天都有人在找工作，需求永遠不枯竭。
2. 餐廳／咖啡廳 QR 電子菜單與價目表（$15~$39）：小老闆不想花錢請設計師，買現成模板改字最快！
3. 婚禮邀請函、座位表與預算表（$19~$49）：人生重要時刻，準新人付費意願極高。
4. 美業／健身房／房仲行銷簡報包（$19~$49）：B2B 客戶買回去直接拿來賺錢，最不計較價格。
5. Amazon KDP 低內容手帳本與填色書：用 Canva 批量做內頁，丟上亞馬遜吃全球自然搜尋流量。
6. 跨年手帳與春節海報大檔：提前 30 天卡位節慶關鍵字，單月就能衝出全年一半業績！`,
      content_zh_cn: `除了 IG 贴文包，2026–2027 全球转换率最高的 6 大常青印钞利基就在这里：

1. 职场高薪简历模板（$5~$15）：全世界每天都有人在找工作，需求永远不枯竭。
2. 餐厅／咖啡厅 QR 电子菜单与价目表（$15~$39）：小老板不想花钱请设计师，买现成模板改字最快！
3. 婚礼邀请函、座位表与预算表（$19~$49）：人生重要时刻，准新人付费意愿极高。
4. 美业／健身房／房仲营销简报包（$19~$49）：B2B 客户买回去直接拿来赚钱，最不计较价格。
5. Amazon KDP 低内容手账本与填色书：用 Canva 批量做内页，丢上亚马逊吃全球自然搜寻流量。
6. 跨年手账与春节海报大档：提前 30 天卡位节庆关键字，单月就能冲出全年一半业绩！`,
      content_en: `Beyond Instagram carousels, these 6 evergreen niches convert relentlessly worldwide:

1. Executive Resume Templates ($5-$15): Endless daily job-seeker demand.
2. Café & Restaurant QR Menus ($15-$39): Small business owners prefer fast editable templates over hiring designers.
3. Wedding Suites & Seating Charts ($19-$49): High emotional value and strong willingness to pay.
4. Real Estate, Beauty & Fitness Pitch Kits ($19-$49): B2B buyers gladly pay for sales-ready visuals.
5. Amazon KDP Low-Content Planners: Upload bulk-created interiors and tap Amazon's organic search traffic.
6. Seasonal Launches (New Year, Lunar New Year, Holidays): List 30 days early to capture peak search waves!`,
      content_ja: `SNS投稿以外にも、世界中で鉄板の高利益ジャンルが6つあります：

1. 履歴書・職務経歴書テンプレ（$5〜$15）
2. カフェ・飲食店の電子メニュー＆料金表（$15〜$39）
3. 結婚式招待状・席次表・予算シート（$19〜$49）
4. 美容室・ジム・不動産向け営業資料キット（$19〜$49）
5. Amazon KDP向け手帳・塗り絵ブック
6. 年末年始・季節イベント限定テンプレ（30日前出品が鉄則！）`,
      content_vi: `Ngoài bài đăng Instagram, 6 ngách vàng sau luôn có lượng người mua ổn định quanh năm:

1. Mẫu CV xin việc chuyên nghiệp ($5-$15).
2. Menu điện tử & bảng giá cho quán cà phê, nhà hàng ($15-$39).
3. Bộ thiệp cưới & bảng kế hoạch đám cưới ($19-$49).
4. Bộ slide bán hàng cho spa, phòng gym & bất động sản ($19-$49).
5. Sổ tay lập kế hoạch Amazon KDP.
6. Bộ mẫu theo mùa lễ hội (đăng trước 30 ngày để đón sóng tìm kiếm!).`,
      content_id: `Selain template Instagram, 6 niche abadi ini selalu laku keras di pasar global:

1. Template CV Profesional ($5-$15).
2. Menu Digital & Daftar Harga Kafe/Restoran ($15-$39).
3. Paket Undangan & Anggaran Pernikahan ($19-$49).
4. Kit Presentasi Kecantikan, Gym & Properti ($19-$49).
5. Buku Perencana Amazon KDP.
6. Paket Musiman (Tahun Baru, Imlek, Lebaran — unggah 30 hari lebih awal!).`
    },
    {
      id: 'ch-5',
      title_zh: '第 5 章（付費解鎖）：6 語系包裝與 Etsy / Gumroad / Notion Marketplace SEO 必勝公式',
      title_zh_cn: '第 5 章（付费解锁）：6 语系包装与 Etsy / Gumroad / Notion Marketplace SEO 必胜公式',
      title_en: 'Chapter 5: 6-Language Packaging & High-Converting SEO Formula for Etsy, Gumroad & Notion Marketplace',
      title_ja: '第5章：6言語パッケージ化とEtsy・Gumroad・Notion公式ストアで売れるSEOの鉄則',
      title_vi: 'Chương 5: Đóng Gói 6 Ngôn Ngữ & Công Thức SEO Bán Chạy Trên Etsy, Gumroad & Notion Marketplace',
      title_id: 'Bab 5: Kemasan 6 Bahasa & Rumus SEO Terlaris Untuk Etsy, Gumroad & Notion Marketplace',
      image_url: '/images/ebooks/agy-notion-canva/ch5_6lang_packaging.png',
      image_caption: '圖解 5：實機展示主圖 ＋ Instant Download 強調 ＋ 6 語系藍海卡位 ＋ FAQ 減少 90% 客服',
      content_zh: `好商品也要有好包裝才能賣高價！讓 AGY 幫你一次產出完整全球上架套件：

1. 商品標題必含「高轉換關鍵字」：例如 Editable Canva Template、Instant Download、Notion All-in-One Dashboard。
2. 6 語系拓荒低競爭藍海：英文市場雖然大但競爭也激烈；同步推出日文、繁中、簡中、越南文與印尼文版，常常零廣告就能衝上搜尋首頁！
3. 交付 PDF 必附「3 步開啟教學＋常見 FAQ」：讓買家 1 分鐘順利複製模板，客服訊息直接減少 90%，五星好評自然源源不斷。`,
      content_zh_cn: `好商品也要有好包装才能卖高价！让 AGY 帮你一次产出完整全球上架套件：

1. 商品标题必含「高转换关键字」：例如 Editable Canva Template、Instant Download、Notion All-in-One Dashboard。
2. 6 语系拓荒低竞争蓝海：英文市场虽然大但竞争也激烈；同步推出日文、简中、繁中、越南文与印尼文版，常常零广告就能冲上搜寻首页！
3. 交付 PDF 必附「3 步开启教学＋常见 FAQ」：让买家 1 分钟顺利复制模板，客服讯息直接减少 90%，五星好评自然源源不断。`,
      content_en: `Great products need irresistible packaging to rank and convert:

1. High-Intent Listing Titles: Always highlight Editable, Instant Download, and exact use-case keywords.
2. Conquer Blue-Ocean Languages: English is huge but crowded — publishing Japanese, Chinese, Vietnamese, and Indonesian editions often hits Page 1 with zero ads!
3. Frictionless Delivery PDF: Include a 3-step access guide and FAQ so buyers copy templates smoothly in 60 seconds and leave 5-star reviews.`,
      content_ja: `良い商品も「見せ方」で売上が劇的に変わります：

1. 購入直結タイトル：編集可能・即時ダウンロードなど検索される言葉を必ず入れる。
2. 6言語ブルーオーシャン戦略：英語圏だけでなく日本語やアジア言語版を同時展開し、広告ゼロで上位表示を狙う。
3. 丁寧なPDF納品書：3ステップ利用手順とFAQを添え、問い合わせ90%削減と高評価レビューを獲得！`,
      content_vi: `Sản phẩm tốt cần bao bì hấp dẫn để chốt đơn nhanh:

1. Tiêu đề chuẩn SEO chứa từ khóa Editable, Instant Download.
2. Mở rộng 6 ngôn ngữ ít cạnh tranh để lên trang đầu tìm kiếm không cần chạy quảng cáo.
3. File PDF giao hàng kèm hướng dẫn 3 bước và FAQ giúp giảm 90% tin nhắn hỗ trợ.`,
      content_id: `Produk bagus butuh kemasan tepat agar laris manis:

1. Judul SEO wajib memuat kata kunci Editable & Instant Download.
2. Masuki pasar 6 bahasa yang minim pesaing agar mudah tampil di halaman pertama tanpa iklan.
3. PDF pengiriman disertai panduan 3 langkah & FAQ untuk memangkas 90% pertanyaan CS.`
    },
    {
      id: 'ch-6',
      title_zh: '第 6 章（付費解鎖）：把模板商店做成自動化帝國 —— 串聯免費流量與 25% 聯盟複利',
      title_zh_cn: '第 6 章（付费解锁）：把模板商店做成自动化帝国 —— 串联免费流量与 25% 联盟复利',
      title_en: 'Chapter 6: Build an Automated Template Empire — Pair Free Viral Traffic With the 25% Affiliate Loop',
      title_ja: '第6章：テンプレ販売を自動化帝国へ —— 無料集客動画×25%アフィリエイトの複利拡大',
      title_vi: 'Chương 6: Biến Cửa Hàng Template Thành Đế Chế Tự Động — Kết Hợp Lưu Lượng Miễn Phí & Hoa Hồng 25%',
      title_id: 'Bab 6: Ubah Toko Template Menjadi Kerajaan Otomatis — Satukan Trafik Gratis & Afiliasi 25%',
      image_url: '/images/ebooks/agy-notion-canva/ch6_nc_empire.png',
      image_caption: '圖解 6：短影音「3 小時 vs 3 秒鐘」對比吸粉 ➔ 免費迷你版領名單 ➔ $198/$600 與 25% 人脈裂變',
      content_zh: `最後一步，讓你的 Notion × Canva 模板商店自己源源不絕帶進新客戶，不必每天花大錢投廣告：

1. 拍 15 秒「對比爆款短影音」：左邊顯示手工排版 3 小時滿頭大汗，右邊顯示套用模板 3 秒完成！搭配《$9 短影音工廠》與《$1 社群發文流》每天自動曝光。
2. 用 1 頁「免費迷你試用模板」換客戶名單：先送後賣，信任感最高、轉換率直接翻倍。
3. 串接 $198 頂配教材合輯 / $600 旗艦方案與 25% 聯盟分潤：讓每一位喜歡你模板的買家，都有機會升級成你的 AI 學員與全球推廣合夥人，賺取 10% 級差＋10% 對等＋5% 全球領袖分紅！`,
      content_zh_cn: `最后一步，让你的 Notion × Canva 模板商店自己源源不绝带进新客户，不必每天花大钱投广告：

1. 拍 15 秒「对比爆款短视频」：左边显示手工排版 3 小时满头大汗，右边显示套用模板 3 秒完成！搭配《$9 短视频工厂》与《$1 社群发文流》每天自动曝光。
2. 用 1 页「免费迷你试用模板」换客户名单：先送后卖，信任感最高、转换率直接翻倍。
3. 串接 $198 顶配教材合辑 / $600 旗舰方案与 25% 联盟分润：让每一位喜欢你模板的买家，都有机会升级成你的 AI 学员与全球推广合伙人，赚取 10% 级差＋10% 对等＋5% 全球领袖分红！`,
      content_en: `Turn your Notion × Canva store into a self-growing traffic and revenue engine without expensive ads:

1. 15-Second Before/After Reels: Contrast 3 hours of manual formatting against 3 seconds with your template — automated with our $9 Video Factory & $1 Social Autopilot.
2. Free Mini-Template Lead Magnet: Give away 1 sample page to build an owned global email list that buys every new launch.
3. Plug Into the $198 / $600 Ecosystem & 25% Affiliate Loop: Turn happy template buyers into lifelong students and global sales partners earning 10% differential + 10% matching + 5% global pool!`,
      content_ja: `高額な広告費ゼロでテンプレ販売を自動成長させる最終ステップです：

1. 15秒ビフォーアフター動画：「手作業3時間 vs テンプレ3秒」の対比を$9動画工場＆$1自動投稿で毎日発信。
2. 無料ミニ体験版の配布：先に価値を体験してもらうことで成約率を倍増。
3. $198全集 / $600プラン＆25%アフィリエイト連携：世界中の購入者を長期顧客＆紹介パートナーへ転換！`,
      content_vi: `Biến cửa hàng template của bạn thành cỗ máy tự tăng trưởng không tốn tiền quảng cáo:

1. Video ngắn 15 giây so sánh "Làm tay 3 tiếng vs Dùng template 3 giây" kết hợp sách $9 & $1.
2. Tặng 1 trang dùng thử miễn phí để thu danh sách khách hàng tiềm năng trung thành.
3. Kết nối hệ sinh thái $198 / $600 và hoa hồng liên kết 25% để nhân bản doanh thu toàn cầu!`,
      content_id: `Jadikan toko template Anda bertumbuh otomatis tanpa bergantung pada iklan mahal:

1. Video pendek 15 detik perbandingan "Edit manual 3 jam vs Template 3 detik" dengan mesin $9 & $1.
2. Berikan 1 halaman uji coba gratis untuk membangun daftar pembeli setia.
3. Hubungkan dengan ekosistem $198 / $600 dan komisi afiliasi 25% untuk penghasilan berlipat ganda!`
    }
  ]
};
