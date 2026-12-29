import type { EBookProject } from '@/lib/ebookEngine';

/**
 * 全球上班族與小老闆爆款教材：The $1 Excel & Sheets Money Machine (自動記帳 / 進銷存 / 數據儀表板賣遍全球)
 * 定價：原價 $5 ｜ 2027 年前破冰價 $1（2027/01/01 00:00+08:00 自動恢復原價 $5）｜ VIP 全館月訂閱 $15/月
 * 自動解鎖權益：同步免費收錄於 AI 頂配教材 $198 終身合輯，且同步自動解鎖於 $600 方案！
 * 試閱機制：第 1~2 章免費完整開放（含 AGY 對話截圖圖解），第 3~6 章付費解鎖
 */
export const AGY_EXCEL_EBOOK: EBookProject = {
  id: 'ebook-agy-excel-001',
  author_wallet: '0xea693e358f1527f8aa6563c9f6ebd42e37ee14fc',
  author_name: 'CTO SEN (20年總工程師)',
  author_email: 'xyz007tw@gmail.com',
  author_cta_url: 'https://aitutor.vip/waia',
  author_line_id: 'xyz007tw',
  title_zh: '$1 啟動 Excel 印鈔機！不背函數不寫程式，用聊天打造「自動記帳 / 進銷存 / 數據儀表板」賣遍全球',
  title_zh_cn: '$1 启动 Excel 印钞机！不背函数不写程序，用聊天打造「自动记账 / 进销存 / 数据仪表板」卖遍全球',
  title_en: 'The $1 Excel & Sheets Money Machine: Build Automated Trackers, Dashboards & Sellable Templates Using Only Plain Chat',
  title_ja: '$1で始めるExcel収益マシン：関数暗記ゼロ！チャットだけで「自動家計簿・在庫管理・ダッシュボード」を作って世界販売',
  title_vi: 'Cỗ Máy Kiếm Tiền Excel $1: Không Cần Thuộc Hàm, Tạo File Quản Lý & Dashboard Bán Toàn Cầu Chỉ Bằng Hội Thoại AGY',
  title_id: 'Mesin Uang Excel & Sheets $1: Buat Pelacak Otomatis, Dasbor & Template Siap Jual Global Hanya Dengan Obrolan AGY',
  subtitle_zh: 'AGY 實戰對話截圖 × 圖表解說｜第 1~2 章免費試閱・$198 合輯與 $600 方案自動解鎖',
  subtitle_zh_cn: 'AGY 实战对话截图 × 图表解说｜第 1~2 章免费试阅・$198 合辑与 $600 方案自动解锁',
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
  cover_image_url: '/images/ebooks/agy-excel/cover.png',
  r2_published_urls: {
    primary_url: 'https://nft1314.party/api/ebook/reader?bookId=ebook-agy-excel-001',
    mirror_url: 'https://nft1314.party/ebook-store?book=ebook-agy-excel-001',
    uploaded_at: '2026-12-26T15:30:00Z'
  },
  submitted_at: '2026-12-26T15:23:00Z',
  reviewed_at: '2026-12-26T15:30:00Z',
  review_note: 'Excel/Sheets 自動化模板變現教材審核通過：原生態 6 大語系＋7 張 AGY 對話圖解＋第 1~2 章免費試閱，同步自動解鎖於 $198 合輯與 $600 方案。',
  edit_count: 1,
  edit_quota_max: 30,
  created_at: '2026-12-26T15:23:00Z',
  updated_at: '2026-12-26T15:30:00Z',
  chapters: [
    {
      id: 'ch-1',
      title_zh: '第 1 章（免費試閱）：為什麼全球人瘋買 Excel / Sheets 模板？揭秘 4 步零庫存變現架構',
      title_zh_cn: '第 1 章（免费试阅）：为什么全球人疯买 Excel / Sheets 模板？揭秘 4 步零库存变现架构',
      title_en: 'Chapter 1 (Free Preview): Why Global Buyers Love Excel & Google Sheets Templates — The 4-Step Profit Blueprint',
      title_ja: '第1章（無料公開）：なぜ世界中の人がExcel/スプレッドシートのテンプレートを買うのか？4ステップ収益化図解',
      title_vi: 'Chương 1 (Đọc Thử Miễn Phí): Vì Sao Khách Toàn Cầu Sẵn Sàng Mua Template Excel & Google Sheets?',
      title_id: 'Bab 1 (Gratis): Mengapa Template Excel & Google Sheets Laris Manis Di Seluruh Dunia?',
      image_url: '/images/ebooks/agy-excel/ch1_excel_overview.png',
      image_caption: '圖解 1：買家買的不是函數，而是「省下 10 小時的時間」—— 4 步打造全球零庫存試算表印鈔機',
      content_zh: `在 Etsy 與 Gumroad 上，一份設計精美的個人記帳表、中小企業進銷存、或財務 KPI 儀表板，單份售價常常高達 $5 至 $39 美金，且累積銷量動輒破萬單！原因非常簡單：全球數億上班族、小老闆與自由工作者，買的不是複雜的函數知識，而是「打開就能直接省下 10 小時的現成工具」。

過去想做商業級試算表，必須精通 XLOOKUP、SUMIFS 甚至 VBA 巨集。現在只要打開 AGY 對話框，完全不背函數、不寫程式，4 步就能啟動你的 Excel 印鈔機：

1. 痛點選品定位：鎖定高剛需的記帳、薪資表、進銷存與商業儀表板。
2. 白話對話自動建表：直接口述需求，由 AGY 自動生成完整欄位與公式的 .xlsx 檔案。
3. 儀表板視覺升級：加入紅綠燈預警、KPI 數字大卡片與公式防誤刪保護。
4. 上架全球零庫存收錢：製作 6 語系版本上架 Etsy / Gumroad，睡覺也能收全球訂單！`,
      content_zh_cn: `在 Etsy 与 Gumroad 上，一份设计精美的个人记账表、中小企业进销存、或财务 KPI 仪表板，单份售价常常高达 $5 至 $39 美金，且累积销量动辄破万单！原因非常简单：全球数亿上班族、小老板与自由工作者，买的不是复杂的函数知识，而是「打开就能直接省下 10 小时的现成工具」。

过去想做商业级试算表，必须精通 XLOOKUP、SUMIFS 甚至 VBA 宏。现在只要打开 AGY 对话框，完全不背函数、不写程序，4 步就能启动你的 Excel 印钞机：

1. 痛点选品定位：锁定高刚需的记账、薪资表、进销存与商业仪表板。
2. 白话对话自动建表：直接口述需求，由 AGY 自动生成完整字段与公式的 .xlsx 文件。
3. 仪表板视觉升级：加入红绿灯预警、KPI 数字大卡片与公式防误删保护。
4. 上架全球零库存收钱：制作 6 语系版本上架 Etsy / Gumroad，睡觉也能收全球订单！`,
      content_en: `On Etsy and Gumroad, clean Excel and Google Sheets templates for budgeting, inventory, payroll, and KPI dashboards regularly sell for $5 to $39 USD — with thousands of sales and virtually zero support overhead. Buyers are not paying for formulas; they are paying to save 10 hours of headache.

With AGY plain-chat automation, you do not need to memorize XLOOKUP or VBA. Build sellable spreadsheets in 4 steps:

1. Pick High-Demand Pain Points: Budgeting, invoicing, inventory tracking, and small-business P&L dashboards.
2. Prompt AGY to Build .xlsx: Describe your columns and KPIs in plain English; AGY writes and validates the spreadsheet automatically.
3. Upgrade to SaaS-Grade Dashboards: Add KPI summary cards, conditional color alerts, and locked formula cells.
4. Sell Worldwide Zero-Inventory: Package in 6 languages for Etsy & Gumroad and earn passive royalties 24/7!`,
      content_ja: `EtsyやGumroadでは、美しい家計簿・在庫管理・KPIダッシュボードのExcel/スプレッドシートが1点$5〜$39ドルで飛ぶように売れています。購入者が求めているのは関数の知識ではなく「10時間の作業を節約できる完成品」です。

AGYを使えば、関数暗記もVBAも不要で4ステップ構築できます：

1. 高需要テーマ選定：家計簿・請求書・在庫管理・売上ダッシュボード。
2. チャットで自動生成：希望を話すだけでAGYが完成版.xlsxを作成。
3. ダッシュボード装飾：KPIカード・色分け警告・数式保護を自動設定。
4. 世界販売：在庫ゼロ・発送不要で24時間自動収益化！`,
      content_vi: `Trên Etsy và Gumroad, các file mẫu Excel & Google Sheets quản lý tài chính, kho hàng, KPI thường bán với giá $5-$39 USD và mang lại biên lợi nhuận gần như 100%.

Chỉ cần trò chuyện với AGY, bạn không cần thuộc hàm XLOOKUP hay VBA mà vẫn tạo được sản phẩm chuyên nghiệp qua 4 bước:

1. Chọn chủ đề nhu cầu cao: Sổ thu chi, quản lý kho, bảng lương, báo cáo doanh thu.
2. Nhắn AGY tự động xuất file .xlsx kèm đầy đủ công thức.
3. Nâng cấp giao diện Dashboard KPI sang trọng và khóa công thức chống xóa nhầm.
4. Đóng gói 6 ngôn ngữ bán toàn cầu trên Etsy & Gumroad 24/7!`,
      content_id: `Di Etsy dan Gumroad, template Excel & Google Sheets untuk anggaran, stok barang, dan dasbor KPI terjual seharga $5-$39 USD dengan margin hampir 100%.

Cukup mengobrol dengan AGY tanpa menghafal rumus atau VBA dalam 4 langkah:

1. Pilih topik kebutuhan tinggi: Keuangan pribadi, stok usaha, gaji, dan dasbor bisnis.
2. Minta AGY membuat file .xlsx lengkap dengan rumus otomatis.
3. Percantik tampilan dasbor KPI dengan peringatan warna dan perlindungan rumus.
4. Jual ke seluruh dunia dalam 6 bahasa di Etsy & Gumroad tanpa stok!`
    },
    {
      id: 'ch-2',
      title_zh: '第 2 章（免費試閱）：不背函數開場白！AGY 對話截圖：3 句白話生成「高顏值自動記帳儀表板」',
      title_zh_cn: '第 2 章（免费试阅）：不背函数开场白！AGY 对话截图：3 句白话生成「高颜值自动记账仪表板」',
      title_en: 'Chapter 2 (Free Preview): Zero-Formula Kickoff — Generate a Budget & KPI Dashboard in 3 Prompts',
      title_ja: '第2章（無料公開）：関数ゼロの第一歩！3つの会話指示で「高機能家計簿ダッシュボード」を自動生成',
      title_vi: 'Chương 2 (Đọc Thử Miễn Phí): Tạo File Thu Chi & Dashboard Tự Động Chỉ Với 3 Câu Lệnh Trong AGY',
      title_id: 'Bab 2 (Gratis): Hasilkan Pelacak Keuangan & Dasbor Otomatis Hanya Dalam 3 Perintah AGY',
      image_url: '/images/ebooks/agy-excel/ch2_formula_prompt.png',
      image_caption: '圖解 2：AGY 對話框實戰截圖 —— 口述需求直接自動產出含下拉選單、SUMIFS 公式與圓餅圖的 .xlsx',
      content_zh: `很多新手以為做表格必須自己一格一格拉公式。其實在 AGY 對話框裡，直接貼上以下白話指令，AI 就會自動用 Python 幫你產出完整 .xlsx 成品：

【可直接複製的 AGY 開場指令】
「請幫我用 Python (openpyxl) 生成一份高質感的 Excel 個人與副業記帳表 budget_master_2027.xlsx，包含 3 個工作表：1. [收支明細]（含分類下拉選單與日期欄）、2. [年度總覽]（自動用 SUMIFS 彙總每月收入、支出、淨存與儲蓄率）、3. [視覺儀表板]（自動產生收支長條圖與支出佔比圓餅圖），請確認所有公式在 Excel 與 Google Sheets 都正常不報錯！」

按下 Enter，不到 10 秒鐘，一份打開就能直接用的高顏值試算表就誕生了！接下來第 3~6 章，我們將解鎖把免費表格升級 $29 精品商業儀表板的秘技、Google Apps Script 自動寄週報、Etsy 全球上架 SEO 與 B2B 企業客製放大！`,
      content_zh_cn: `很多新手以为做表格必须自己一格一格拉公式。其实在 AGY 对话框里，直接贴上以下白话指令，AI 就会自动用 Python 帮你产出完整 .xlsx 成品：

【可直接复制的 AGY 开场指令】
「请帮我用 Python (openpyxl) 生成一份高质感的 Excel 个人与副业记账表 budget_master_2027.xlsx，包含 3 个工作表：1. [收支明细]（含分类下拉菜单与日期栏）、2. [年度总览]（自动用 SUMIFS 汇总每月收入、支出、净存与储蓄率）、3. [视觉仪表板]（自动产生收支长条图与支出占比圆饼图），请确认所有公式在 Excel 与 Google Sheets 都正常不报错！」

按下 Enter，不到 10 秒钟，一份打开就能直接用的高颜值试算表就诞生了！接下来第 3~6 章，我们将解锁把免费表格升级 $29 精品商业仪表板的秘技、Google Apps Script 自动寄周报、Etsy 全球上架 SEO 与 B2B 企业定制放大！`,
      content_en: `Stop dragging formulas cell by cell. Paste this plain prompt into AGY and let Python generate a polished .xlsx workbook in seconds:

[Copy-Paste AGY Starter Prompt]
"Use Python (openpyxl) to create budget_master_2027.xlsx with 3 tabs: 1. [Transactions] with category dropdowns, 2. [Annual Summary] using SUMIFS for monthly income, expenses, net savings, and savings rate, and 3. [Dashboard] with bar and pie charts. Verify zero formula errors in both Excel and Google Sheets!"

Unlock Chapters 3 to 6 to master SaaS-grade styling, automated Google Apps Script email digests, 6-language Etsy listing kits, and $300-$1,500 B2B custom spreadsheet projects!`,
      content_ja: `セルごとに手作業で数式を入れる時代は終わりました。AGYに以下を貼り付けるだけで完成します：

【そのままコピーできるAGY指示文】
「Python (openpyxl) を使って budget_master_2027.xlsx を作成してください。シートは3枚：1.[収支明細]（カテゴリ下拉選択付き）、2.[年間集計]（SUMIFSで月次収支・貯蓄率を自動計算）、3.[ダッシュボード]（棒グラフと円グラフを自動配置）。ExcelとGoogleスプレッドシート両方でエラーが出ないよう確認してください。」

第3〜6章では、$29で売れるデザイン術、Apps Script自動メール配信、世界販売SEO、法人向け高単価案件の獲得法を公開します！`,
      content_vi: `Hãy ngừng kéo công thức thủ công. Dán câu lệnh sau vào AGY để AI tự xuất file .xlsx hoàn chỉnh trong vài giây:

[Câu lệnh mẫu AGY]
"Dùng Python (openpyxl) tạo file budget_master_2027.xlsx gồm 3 trang: 1. [Thu Chi] có danh sách thả xuống, 2. [Tổng Kết Năm] dùng SUMIFS tự tính lãi ròng và tỷ lệ tiết kiệm, 3. [Dashboard] có biểu đồ cột và tròn. Đảm bảo không lỗi công thức trên cả Excel lẫn Google Sheets!"

Mở khóa Chương 3 đến 6 để học cách nâng cấp giao diện bán giá $29, tự động gửi báo cáo qua Apps Script và nhận dự án doanh nghiệp $300-$1,500!`,
      content_id: `Berhenti menulis rumus manual satu per satu. Tempel perintah berikut di AGY:

[Prompt Pemula AGY]
"Gunakan Python (openpyxl) untuk membuat budget_master_2027.xlsx berisi 3 tab: 1. [Transaksi] dengan dropdown kategori, 2. [Ringkasan Tahunan] dengan rumus SUMIFS otomatis, 3. [Dasbor] dengan grafik batang dan lingkaran. Pastikan bebas error di Excel maupun Google Sheets!"

Buka Bab 3 sampai 6 untuk menguasai desain kelas $29, skrip laporan email otomatis, dan penjualan global di Etsy!`
    },
    {
      id: 'ch-3',
      title_zh: '第 3 章（付費解鎖）：讓免費表格秒變 $29 精品！SaaS 級視覺儀表板與防誤刪設計術',
      title_zh_cn: '第 3 章（付费解锁）：让免费表格秒变 $29 精品！SaaS 级视觉仪表板与防误删设计术',
      title_en: 'Chapter 3: Turn Basic Sheets Into $29 Bestsellers — SaaS Dashboard Styling & Formula Protection',
      title_ja: '第3章：普通の表を$29のプレミアム商品へ！SaaS風ダッシュボード装飾と数式保護術',
      title_vi: 'Chương 3: Biến Bảng Tính Thường Thành Sản Phẩm $29 — Thiết Kế Dashboard SaaS & Khóa Công Thức',
      title_id: 'Bab 3: Ubah Tabel Biasa Menjadi Produk $29 — Gaya Dasbor SaaS & Perlindungan Rumus',
      image_url: '/images/ebooks/agy-excel/ch3_dashboard_design.png',
      image_caption: '圖解 3：隱藏格線 × 4 大 KPI 數字卡 × 紅綠燈條件式預警 × 鎖定核心公式儲存格',
      content_zh: `同樣是記帳表，為什麼有人賣 $1 沒人要，有人賣 $29 卻天天爆單？秘密就在「第一眼軟體質感」與「防呆體驗」：

1. 隱藏多餘格線＋高對比商業配色：採用深海藍或翡翠綠主色，留下乾淨呼吸感，打開瞬間就像 $99/月的 SaaS 系統。
2. 頂部置放 4 張 KPI 大卡片：總營收、淨利、毛利率、預算達成率，讓老闆 3 秒看懂本月賺賠。
3. 條件式格式紅綠燈預警：庫存低於安全值或預算超支自動變紅燈，達標自動變綠燈。
4. 鎖定公式防誤刪：只開放輸入欄位給買家填寫，徹底避免買家不小心改壞公式來問客服！`,
      content_zh_cn: `同样是记账表，为什么有人卖 $1 没人要，有人卖 $29 却天天爆单？秘密就在「第一眼软件质感」与「防呆体验」：

1. 隐藏多余格线＋高对比商业配色：采用深海蓝或翡翠绿主色，留下干净呼吸感，打开瞬间就像 $99/月的 SaaS 系统。
2. 顶部置放 4 张 KPI 大卡片：总营收、净利、毛利率、预算达成率，让老板 3 秒看懂本月赚赔。
3. 条件式格式红绿灯预警：库存低于安全值或预算超支自动变红灯，达标自动变绿灯。
4. 锁定公式防误删：只开放输入栏位给买家填写，彻底避免买家不小心改坏公式来问客服！`,
      content_en: `Why do some budget sheets struggle at $1 while others sell daily at $29? Instant SaaS-level polish and foolproof UX:

1. Hide Default Gridlines & Pick a Cohesive Palette: Clean white space with deep navy or emerald accents makes a sheet feel like $99/month software.
2. Add 4 Top KPI Cards: Revenue, Net Profit, Margin %, and Goal Progress so owners read business health in 3 seconds.
3. Traffic-Light Conditional Formatting: Turn low stock or overspent budgets bright red automatically.
4. Protect Formula Cells: Lock calculations so buyers only edit input fields — cutting support tickets to nearly zero.`,
      content_ja: `同じ家計簿でも$29で毎日売れる理由は「見た目の高級感」と「誤操作防止」にあります：

1. 不要な枠線を消し、ネイビーやエメラルド基調の美しいSaaS風配色に統一。
2. 上部に売上・利益・利益率・達成率の4大KPIカードを配置。
3. 在庫不足や予算超過を自動で赤く警告する条件付き書式を設定。
4. 数式セルをロックし、入力欄だけ編集可能にしてサポート問い合わせをゼロに！`,
      content_vi: `Bí quyết bán một file bảng tính với giá $29 nằm ở trải nghiệm phần mềm chuyên nghiệp:

1. Ẩn lưới ô mặc định và phối màu xanh đậm/ngọc lục bảo sang trọng.
2. Đặt 4 thẻ KPI lớn ở đầu trang giúp chủ shop nắm bắt lời lỗ trong 3 giây.
3. Định dạng màu cảnh báo tự động đỏ/xanh khi sắp hết hàng hoặc vượt ngân sách.
4. Khóa các ô chứa công thức để khách hàng không thể vô tình xóa nhầm.`,
      content_id: `Rahasia menjual template seharga $29 terletak pada tampilan setara aplikasi SaaS:

1. Sembunyikan garis kisi bawaan dan gunakan palet warna biru gelap atau zamrud yang bersih.
2. Pasang 4 kartu KPI utama di bagian atas agar kondisi bisnis terbaca dalam 3 detik.
3. Gunakan warna peringatan merah/hijau otomatis saat stok menipis atau anggaran berlebih.
4. Kunci sel rumus agar pembeli hanya mengisi kolom input tanpa risiko merusak hitungan.`
    },
    {
      id: 'ch-4',
      title_zh: '第 4 章（付費解鎖）：不用學程式！Google Apps Script 讓試算表自己寄週報與庫存警報',
      title_zh_cn: '第 4 章（付费解锁）：不用学程序！Google Apps Script 让试算表自己寄周报与库存警报',
      title_en: 'Chapter 4: Hands-Free Automation — Google Apps Script for Weekly Email Digests & Low-Stock Alerts',
      title_ja: '第4章：コード暗記不要！Google Apps Scriptで週次レポート自動送信と在庫アラートを実装',
      title_vi: 'Chương 4: Tự Động Hóa Hoàn Toàn — Dùng Google Apps Script Gửi Báo Cáo Tuần & Cảnh Báo Hết Hàng',
      title_id: 'Bab 4: Otomatisasi Penuh — Google Apps Script Untuk Laporan Email Mingguan & Peringatan Stok',
      image_url: '/images/ebooks/agy-excel/ch4_apps_script.png',
      image_caption: '圖解 4：讓靜態模板升級為 $29~$99「企業級自動化工具」的關鍵一招',
      content_zh: `只要在模板裡加上一段「會自己發信的 Google Apps Script」，你的商品立刻從 $9 靜態表跳升成 $29~$99 自動化解決方案！

在 AGY 對話框貼上需求：
「請幫我寫一段 Google Apps Script，每週一早上 9 點自動讀取表格裡的本週總營收、熱賣前 3 名與庫存低於 5 件的商品，整理成漂亮的 HTML 商業週報寄到指定信箱，並附 3 步小白貼上設定教學！」

買家收到模板後只要照著 3 步設定 Trigger，表格每個星期一就會像秘書一樣自動發送商業摘要，口碑與回購率瞬間飆升！`,
      content_zh_cn: `只要在模板里加上一段「会自己发信的 Google Apps Script」，你的商品立刻从 $9 静态表跳升成 $29~$99自动化解决方案！

在 AGY 对话框贴上需求：
「请帮我写一段 Google Apps Script，每周一早上 9 点自动读取表格里的本周总营收、热卖前 3 名与库存低于 5 件的商品，整理成漂亮的 HTML 商业周报寄到指定邮箱，并附 3 步小白贴上设定教学！」

买家收到模板后只要照着 3 步设定 Trigger，表格每个星期一就会像秘书一样自动发送商业摘要，口碑与回购率瞬间飙升！`,
      content_en: `Adding a short Google Apps Script instantly upgrades your product from a $9 static sheet to a $29-$99 automated business tool!

Simply ask AGY:
"Write a Google Apps Script that runs every Monday at 9 AM, summarizes weekly revenue, top 3 products, and items with stock under 5, and emails a clean HTML report — plus a 3-step beginner setup guide!"

Buyers love feeling like their spreadsheet works like a personal executive assistant!`,
      content_ja: `Google Apps Scriptを少し追加するだけで、$9の表が$29〜$99の業務自動化ツールに化けます！

AGYに「毎週月曜9時に週間売上・売れ筋TOP3・在庫5個未満の商品をHTMLメールで自動送信するスクリプトと3ステップ設定手順を作って」と頼むだけで完成します！`,
      content_vi: `Chỉ cần thêm một đoạn Google Apps Script ngắn, file $9 của bạn lập tức nâng tầm thành công cụ tự động giá $29-$99:

Hãy nhờ AGY viết sẵn kịch bản tự động tổng hợp doanh thu tuần, top 3 sản phẩm bán chạy và danh sách sắp hết hàng để gửi email báo cáo vào 9 giờ sáng thứ Hai kèm hướng dẫn cài đặt 3 bước siêu dễ!`,
      content_id: `Menambahkan sedikit Google Apps Script langsung menaikkan nilai produk Anda dari $9 menjadi $29-$99!

Minta AGY membuatkan skrip yang setiap Senin pukul 09.00 otomatis merangkum pendapatan mingguan, 3 produk terlaris, dan stok menipis ke dalam email HTML rapi lengkap dengan panduan 3 langkah!`
    },
    {
      id: 'ch-5',
      title_zh: '第 5 章（付費解鎖）：上架全球賺美金！Etsy / Gumroad / 6 語系交付包裝與 SEO 公式',
      title_zh_cn: '第 5 章（付费解锁）：上架全球赚美金！Etsy / Gumroad / 6 语系交付包装与 SEO 公式',
      title_en: 'Chapter 5: Sell Worldwide — 6-Language Packaging, Etsy SEO Tags & Instant PDF Delivery Cards',
      title_ja: '第5章：世界へ出品して外貨獲得！6言語パッケージ化・Etsy SEOタグ・PDF納品カード作成法',
      title_vi: 'Chương 5: Bán Ra Toàn Cầu — Đóng Gói 6 Ngôn Ngữ, SEO Etsy & Thẻ Giao Hàng PDF Tức Thì',
      title_id: 'Bab 5: Jual Ke Seluruh Dunia — Kemasan 6 Bahasa, SEO Etsy & Kartu Pengiriman PDF Instan',
      image_url: '/images/ebooks/agy-excel/ch5_global_selling.png',
      image_caption: '圖解 5：買家付款 1 秒取得 PDF 導引卡 ➔ 點擊複製 Google Sheets / 下載 Excel，零物流全自動交付',
      content_zh: `數位模板最迷人的地方在於「零物流、零庫存、全自動發貨」。上架 Etsy 或 Gumroad 時，只要準備好這 4 樣東西就能吃下全球訂單：

1. 1 頁高質感 PDF 交付導引卡：內含「點擊此處一鍵複製 Google Sheets 模板」按鈕與 Excel 下載連結，並附簡短使用說明。
2. 6 語系在地化介面與貨幣支援：除了英文主打歐美，同步提供繁中、簡中、日文、越文、印尼文版本，輕鬆避開紅海競爭。
3. 13 組 Etsy 高搜尋長尾標籤：讓 AGY 幫你產出如 Small Business Inventory Tracker、Monthly Budget Spreadsheet 等高轉換關鍵字。
4. 授權聲明：明確標註 Personal / Single Business Use Only，保護你的原創心血。`,
      content_zh_cn: `数字模板最迷人的地方在于「零物流、零库存、全自动发货」。上架 Etsy 或 Gumroad 时，只要准备好这 4 样东西就能吃下全球订单：

1. 1 页高质感 PDF 交付导引卡：内含「点击此处一键复制 Google Sheets 模板」按钮与 Excel 下载链接，并附简短使用说明。
2. 6 语系在地化界面与货币支持：除了英文主打欧美，同步提供简中、繁中、日文、越文、印尼文版本，轻松避开红海竞争。
3. 13 组 Etsy 高搜寻长尾标签：让 AGY 帮你产出如 Small Business Inventory Tracker、Monthly Budget Spreadsheet 等高转换关键字。
4. 授权声明：明确标注 Personal / Single Business Use Only，保护你的原创心血。`,
      content_en: `Selling spreadsheets globally means zero shipping and instant fulfillment. Prepare these 4 essentials:

1. 1-Page PDF Delivery Card: Contains a direct "Make a Copy" link for Google Sheets plus the Excel download and quick-start tips.
2. 6-Language & Multi-Currency Variants: Stand out in low-competition Japanese, Chinese, Vietnamese, and Indonesian niches alongside English.
3. 13 High-Intent Etsy SEO Tags: Let AGY generate buyer-ready search terms like Small Business Bookkeeping & Automated Budget Dashboard.
4. Clear License Notice: Protect your work with Personal / Single Business Use terms.`,
      content_ja: `デジタルテンプレートは在庫も発送も不要です。出品時は以下の4点を揃えましょう：

1. 1ページのPDF納品カード：Googleスプレッドシートのコピー用リンクとExcelファイルを分かりやすく案内。
2. 6言語＆多通貨対応：英語だけでなく日本・アジア市場でもライバルの少ないブルーオーシャンを獲得。
3. Etsyの13個SEOタグ：AGYに検索ボリュームの高い購入意図キーワードを作成させる。
4. 利用ライセンス明記：再販・無断転載防止の規約を添えてブランドを守ります。`,
      content_vi: `Bán template toàn cầu không cần kho bãi hay vận chuyển. Chỉ cần chuẩn bị 4 thứ:

1. Thẻ giao hàng PDF 1 trang chứa nút sao chép Google Sheets và file Excel tải về tức thì.
2. Phiên bản 6 ngôn ngữ & đa tiền tệ để chiếm lĩnh các thị trường ngách ít cạnh tranh.
3. 13 thẻ SEO Etsy nhắm đúng từ khóa khách hàng đang tìm mua.
4. Ghi chú bản quyền rõ ràng bảo vệ công sức sáng tạo của bạn.`,
      content_id: `Menjual template secara global bebas ongkos kirim dan stok. Siapkan 4 hal ini:

1. Kartu PDF 1 halaman berisi tautan salin Google Sheets dan unduhan Excel instan.
2. Variasi 6 bahasa & multi-mata uang untuk menguasai pasar yang minim pesaing.
3. 13 tag SEO Etsy yang tepat sasaran sesuai kata kunci pembeli.
4. Catatan lisensi resmi agar karya Anda aman dari penyalahgunaan.`
    },
    {
      id: 'ch-6',
      title_zh: '第 6 章（付費解鎖）：從賣 $9 模板升級月入數千美金 —— B2B 企業客製與 $198 生態放大',
      title_zh_cn: '第 6 章（付费解锁）：从卖 $9 模板升级月入数千美金 —— B2B 企业定制与 $198 生态放大',
      title_en: 'Chapter 6: Scale From $9 Templates to $300-$1,500 B2B Custom Projects & The 25% Affiliate Loop',
      title_ja: '第6章：$9テンプレ販売から法人高単価案件＆25%アフィリエイトで月収数千ドルへ拡大',
      title_vi: 'Chương 6: Mở Rộng Từ File $9 Lên Dự Án Doanh Nghiệp $300-$1,500 & Hệ Sinh Thái 25%',
      title_id: 'Bab 6: Skala Dari Template $9 Ke Proyek Kustom Bisnis $300-$1.500 & Afiliasi 25%',
      image_url: '/images/ebooks/agy-excel/ch6_excel_scale.png',
      image_caption: '圖解 6：入門評價引流 ➔ 企業套組 $49~$79 ➔ B2B 客製 $300+ ➔ $198/$600 與 25% 人脈複利',
      content_zh: `當你上架 5 套 Excel / Sheets 模板並開始穩定出單後，只需啟動這 3 層放大器，就能把收入從零用錢升級為長期現金流：

1. 打包「創業者全套禮包」拉高客單價：把記帳、進銷存、報價單、CRM 與 KPI 儀表板打包合賣 $49~$79 美金，買家覺得超級划算，你的毛利直接翻倍！
2. 順勢承接高單價 B2B 企業客製單：在 PDF 說明頁底部加上「需要針對貴公司客製專屬報表與自動化嗎？歡迎聯繫！」每一筆客製案收費 $300~$1,500 美金，用 AGY 幾天就能交件。
3. 接入微享全自動變現生態：搭配《$1 社群發文》＋《$9 短影音》免費引流，並升級 $198 頂配教材合輯 / $600 方案（全套 Zero-Code 暢銷書自動解鎖＋萬商廣告系統一年），同步開啟 25% 聯盟分潤滾動全球收益！`,
      content_zh_cn: `当你上架 5 套 Excel / Sheets 模板并开始稳定出单后，只需启动这 3 层放大器，就能把收入从零用钱升级为长期现金流：

1. 打包「创业者全套礼包」拉高客单价：把记账、进销存、报价单、CRM 与 KPI 仪表板打包合卖 $49~$79 美金，买家觉得超级划算，你的毛利直接翻倍！
2. 顺势承接高单价 B2B 企业定制单：在 PDF 说明页底部加上「需要针对贵公司定制专属报表与自动化吗？欢迎联系！」每一笔定制案收费 $300~$1,500 美金，用 AGY 几天就能交件。
3. 接入微享全自动变现生态：搭配《$1 社群发文》＋《$9 短视频》免费引流，并升级 $198 顶配教材合辑 / $600 方案（全套 Zero-Code 畅销书自动解锁＋万商广告系统一年），同步开启 25% 联盟分润滚动全球收益！`,
      content_en: `Once your first 5 templates start selling, activate these 3 growth multipliers:

1. Create a $49-$79 Business Bundle: Combine budgeting, invoicing, CRM, and inventory into one irresistible all-in-one pack to double your average order value.
2. Win $300-$1,500 B2B Custom Orders: Place a subtle "Need a custom version for your business?" link on your PDF delivery card — AGY lets you deliver tailored dashboards in days.
3. Plug Into the Full Ecosystem: Pair with our $1 social autopilot & $9 video factory for free traffic, unlock everything inside the $198 / $600 plans, and earn 25% compounding affiliate commissions globally!`,
      content_ja: `最初の5テンプレートが売れ始めたら、次の3ステップで収益を桁違いに拡大できます：

1. $49〜$79の起業家フルセット化：複数テンプレをまとめ買いパックにして顧客単価を倍増。
2. $300〜$1,500の法人カスタム受注：PDF案内書に窓口を記載するだけで高単価案件が舞い込みます。
3. 25%アフィリエイト＆自動集客連携：$1自動投稿・$9動画・$198全集と結びつけ、世界中の収益を複利化！`,
      content_vi: `Khi 5 mẫu đầu tiên đã có đơn, hãy kích hoạt 3 đòn bẩy tăng trưởng:

1. Đóng gói trọn bộ $49-$79 cho chủ doanh nghiệp nhỏ để nhân đôi giá trị đơn hàng.
2. Nhận đơn thiết kế bảng biểu riêng ($300-$1,500/dự án) ngay từ link liên hệ trong file PDF giao hàng.
3. Kết nối cùng gói $198 / $600 và hoa hồng liên kết 25% để xây dựng nguồn thu nhập thụ động bền vững!`,
      content_id: `Begitu 5 template pertama mulai terjual, aktifkan 3 pengali pendapatan:

1. Buat Paket Bundel Bisnis $49-$79 untuk menggandakan nilai transaksi rata-rata.
2. Terima proyek kustom B2B seharga $300-$1.500 langsung dari tautan kontak di PDF pengiriman.
3. Hubungkan dengan ekosistem $198 / $600 dan komisi afiliasi 25% untuk pertumbuhan jangka panjang!`
    }
  ]
};
