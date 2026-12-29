import type { EBookProject } from '@/lib/ebookEngine';

/**
 * 方案 A 全球破冰實戰教材：The $1 24/7 AI Sales Closer (6 語系 AI 自動客服 × 睡後導購成交系統)
 * 定價：原價 $5 ｜ 2027 年前破冰價 $1（2027/01/01 00:00+08:00 自動恢復原價 $5）｜ VIP 全館月訂閱 $15/月
 * 自動解鎖權益：同步免費收錄於 AI 頂配教材 $198 終身合輯，且同步自動解鎖於 $600 方案！
 * 試閱機制：第 1~2 章免費完整開放（含 AGY 對話截圖圖解），第 3~6 章付費解鎖
 */
export const AGY_CLOSER_EBOOK: EBookProject = {
  id: 'ebook-agy-closer-001',
  author_wallet: '0xea693e358f1527f8aa6563c9f6ebd42e37ee14fc',
  author_name: 'CTO SEN (20年總工程師)',
  author_email: 'xyz007tw@gmail.com',
  author_cta_url: 'https://aitutor.vip/waia',
  author_line_id: 'ceo1314home',
  title_zh: '$1 打造 24H 全球超級業務員！用聊天建出「6 語系 AI 自動客服 × 睡後導購成交系統」：AGY 小白實戰',
  title_zh_cn: '$1 打造 24H 全球超级业务员！用聊天建出「6 语系 AI 自动客服 × 睡后导购成交系统」：AGY 小白实战',
  title_en: 'The $1 24/7 AI Sales Closer: Build a 6-Language Customer Support & Auto-Checkout Bot Using Only Plain Chat',
  title_ja: '$1で作る24時間グローバルAI営業マン：チャットだけで「6言語自動接客×自動成約システム」を構築するAGY実践入門',
  title_vi: 'Nhân Viên Kinh Doanh AI 24/7 Chỉ Với $1: Xây Dựng Hệ Thống Chăm Sóc Khách Hàng & Chốt Đơn Tự Động 6 Ngôn Ngữ Bằng AGY',
  title_id: 'Sales AI 24/7 Hanya $1: Bangun Customer Service & Sistem Closing Otomatis 6 Bahasa Hanya Dengan Obrolan AGY',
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
  cover_image_url: '/images/ebooks/agy-closer/cover.png',
  r2_published_urls: {
    primary_url: 'https://nft1314.party/api/ebook/reader?bookId=ebook-agy-closer-001',
    mirror_url: 'https://nft1314.party/ebook-store?book=ebook-agy-closer-001',
    uploaded_at: '2026-12-21T17:00:00Z'
  },
  submitted_at: '2026-12-21T16:56:00Z',
  reviewed_at: '2026-12-21T17:00:00Z',
  review_note: '24H 全球超級業務員實戰教材審核通過：原生態 6 大語系＋7 張 AGY 對話圖解＋第 1~2 章免費試閱，同步自動解鎖於 $198 合輯與 $600 方案。',
  edit_count: 1,
  edit_quota_max: 30,
  created_at: '2026-12-21T16:56:00Z',
  updated_at: '2026-12-21T17:00:00Z',
  chapters: [
    {
      id: 'ch-1',
      title_zh: '第 1 章（免費試閱）：為什麼流量來了卻沒成交？揭秘「AI 24H 全球超級業務員」總架構',
      title_zh_cn: '第 1 章（免费试阅）：为什么流量来了却没成交？揭秘「AI 24H 全球超级业务员」总架构',
      title_en: 'Chapter 1 (Free Preview): Why Traffic Fails to Convert — The 24/7 AI Sales Closer Architecture',
      title_ja: '第1章（無料公開）：集客できても売れない理由とは？24時間AI営業マンの全体設計図',
      title_vi: 'Chương 1 (Đọc Thử Miễn Phí): Vì Sao Có Lưu Lượng Nhưng Không Ra Đơn? Kiến Trúc Nhân Viên AI 24/7',
      title_id: 'Bab 1 (Gratis): Mengapa Trafik Tidak Berubah Jadi Penjualan? Arsitektur Sales AI 24/7',
      image_url: '/images/ebooks/agy-closer/ch1_closer_overview.png',
      image_caption: '圖解 1：補齊尋客後的最後一哩路 —— 6 語系自動接待 × 秒級查知識庫 × 自動派發結帳頁',
      content_zh: `許多創作者與小老闆好不容易靠短影音、社群貼文或 SEO 帶來了全球訪客，卻白白流失了 80% 以上的訂單！原因很現實：歐美客戶在凌晨 3 點私訊問價格時你在睡覺；日本、越南或印尼客戶用母語提問時你看不懂。

在本書對應的實戰系統中，我們透過 AGY（Antigravity）自然語言對話框，不寫一行程式碼，就能建出 4 步「24H 全球 AI 超級業務員」：

1. 結構化知識庫：把商品售價、優惠規則與常見 FAQ 餵給 AI，杜絕胡言亂語。
2. 6 語系母語即時接待：訪客打日文就回道地日文敬語，打英文就回專業商務口吻。
3. 精準導購與派單：根據客戶需求推薦最適合方案，自動附上結帳頁與 25% 推薦碼。
4. 巡檢不斷線控本：鎖定 gemini-2.5-flash 與自動備援鏈，全年無休且單次對話成本趨近 $0！`,
      content_zh_cn: `许多创作者与小老板好不容易靠短视频、社群贴文或 SEO 带来了全球访客，却白白流失了 80% 以上的订单！原因很现实：欧美客户在凌晨 3 点私信问价格时你在睡觉；日本、越南或印尼客户用母语提问时你看不懂。

在本书对应的实战系统中，我们透过 AGY（Antigravity）自然语言对话框，不写一行代码，就能建出 4 步「24H 全球 AI 超级业务员」：

1. 结构化知识库：把商品售价、优惠规则与常见 FAQ 喂给 AI，杜绝胡言乱语。
2. 6 语系母语即时接待：访客打日文就回地道日文敬语，打英文就回专业商务口吻。
3. 精准导购与派单：根据客户需求推荐最适合方案，自动附上结账页与 25% 推荐码。
4. 巡检不断线控本：锁定 gemini-2.5-flash 与自动备援链，全年无休且单次对话成本趋近 $0！`,
      content_en: `Thousands of creators generate global traffic via short videos and SEO, yet lose over 80% of potential sales. Why? When a US buyer asks a question at 3 AM, you are asleep; when a Japanese or Vietnamese buyer writes in their native tongue, language barriers kill the sale.

Using plain conversation inside AGY, you can build a 4-step 24/7 AI Sales Closer without writing a single line of code:

1. Zero-Hallucination Knowledge Base: Feed exact pricing, bundles, and FAQs into structured memory.
2. Instant 6-Language Native Reply: Automatically matches the visitor's language and cultural tone.
3. Smart Checkout Routing: Recommends the right tier and sends direct checkout links with affiliate refCode intact.
4. Self-Healing $0 Cost Control: Powered by gemini-2.5-flash with automatic fallback chains for nonstop 24/7 uptime.`,
      content_ja: `せっかくSNSや動画で世界中の見込み客を集めても、80%以上の注文を逃している発信者は少なくありません。時差で返信が遅れたり、多言語対応ができないことが原因です。

AGYのチャット欄を使えば、コードを書かずに4ステップの「24時間グローバルAI営業マン」を構築できます：

1. 正確な知識ベース：価格・特典・FAQを構造化し、AIの誤回答を完全防止。
2. 6言語ネイティブ即答：日本語なら丁寧な敬語、英語ならスマートなビジネス表現で即返信。
3. 自動決済リンク案内：最適なプランを提案し、紹介コード付きの決済ページへ誘導。
4. 無停止＆超低コスト運用：gemini-2.5-flash と自動切替機能で年中無休稼働を実現！`,
      content_vi: `Rất nhiều nhà sáng tạo kéo được lượng truy cập toàn cầu nhưng lại đánh mất hơn 80% đơn hàng vì lệch múi giờ và rào cản ngôn ngữ.

Chỉ với hội thoại tự nhiên trong AGY, bạn có thể xây dựng Nhân Viên Kinh Doanh AI 24/7 gồm 4 bước mà không cần biết lập trình:

1. Kho tri thức chống bịa đặt: Nạp chính xác bảng giá, ưu đãi và câu hỏi thường gặp.
2. Tiếp đón bản địa 6 ngôn ngữ: Khách hỏi ngôn ngữ nào, AI trả lời tự nhiên bằng ngôn ngữ đó trong 1 giây.
3. Dẫn link thanh toán thông minh: Tự động gửi link mua hàng kèm mã giới thiệu 25%.
4. Vận hành 24/7 siêu tiết kiệm: Khóa mô hình gemini-2.5-flash và tự động chuyển dự phòng không bao giờ sập.`,
      content_id: `Banyak kreator berhasil mendatangkan trafik global namun kehilangan lebih dari 80% penjualan karena perbedaan zona waktu dan bahasa.

Cukup lewat obrolan biasa di AGY tanpa menulis kode, Anda bisa membangun Sales AI 24/7 dalam 4 langkah:

1. Basis Pengetahuan Akurat: Memasukkan daftar harga dan FAQ agar AI tidak mengarang jawaban.
2. Respon Instan 6 Bahasa: Menjawab pelanggan global dalam bahasa ibu mereka secara otomatis.
3. Pengiriman Tautan Checkout: Merekomendasikan paket tepat lengkap dengan kode afiliasi 25%.
4. Biaya Mendekati $0 & Anti-Down: Menggunakan gemini-2.5-flash dengan mekanisme patroli cadangan otomatis.`
    },
    {
      id: 'ch-2',
      title_zh: '第 2 章（免費試閱）：零程式開場白！AGY 對話截圖：3 句白話建好「AI 專屬銷售大腦」',
      title_zh_cn: '第 2 章（免费试阅）：零程序开场白！AGY 对话截图：3 句白话建好「AI 专属销售大脑」',
      title_en: 'Chapter 2 (Free Preview): Zero-Code Kickoff — Turn Your Product FAQ Into a Sales Brain in 3 Prompts',
      title_ja: '第2章（無料公開）：コード不要の第一歩！3つの会話指示で「AI専用営業ブレイン」を完成',
      title_vi: 'Chương 2 (Đọc Thử Miễn Phí): Biến Bảng Giá & FAQ Thành Bộ Não Bán Hàng AI Chỉ Với 3 Câu Lệnh',
      title_id: 'Bab 2 (Gratis): Ubah Daftar Harga & FAQ Menjadi Otak Penjualan AI Dalam 3 Perintah Obrolan',
      image_url: '/images/ebooks/agy-closer/ch2_rag_prompt.png',
      image_caption: '圖解 2：AGY 對話框實戰截圖 —— 直接複製白話指令，打造 100% 準確不胡編的銷售知識庫',
      content_zh: `很多新手不敢用 AI 客服，最怕 AI 亂開折扣或胡說八道。在 AGY 對話框裡，只要貼上這段「防幻覺開場指令」，就能把你的商品資料變成銅牆鐵壁的銷售大腦：

【可直接複製的 AGY 開場指令】
「請幫我建立一份銷售知識庫 SYSTEM_KNOWLEDGE，把我的 4 大主力產品售價、優惠截止日與 10 個常見問題整理進去。嚴格規定 AI 只能引用知識庫內的事實回答，絕對不可自行編造折扣；遇到客製化大單時，自動提供真人總工程師的 Email 與 LINE 聯絡窗口。寫完後請用 5 個刁鑽問題幫我實測！」

按下 Enter，AGY 會立刻建立好知識庫檔案並跑完 5 題壓力測試。接下來第 3~6 章，我們將帶你解鎖 6 語系異議處理話術、自動帶 refCode 結帳派單、模型停用巡檢防斷線與完整 AI-ATM 閉環！`,
      content_zh_cn: `很多新手不敢用 AI 客服，最怕 AI 乱开折扣或胡说八道。在 AGY 对话框里，只要贴上这段「防幻觉开场指令」，就能把你的商品资料变成铜墙铁壁的销售大脑：

【可直接复制的 AGY 开场指令】
「请帮我建立一份销售知识库 SYSTEM_KNOWLEDGE，把我的 4 大主力产品售价、优惠截止日与 10 个常见问题整理进去。严格规定 AI 只能引用知识库内的事实回答，绝对不可自行编造折扣；遇到定制化大单时，自动提供真人总工程师的 Email 与微信联络窗口。写完后请用 5 个刁钻问题帮我实测！」

按下 Enter，AGY 会立刻建立好知识库档案并跑完 5 题压力测试。接下来第 3~6 章，我们将带你解锁 6 语系异议处理话术、自动带 refCode 结账派单、模型停用巡检防断线与完整 AI-ATM 闭环！`,
      content_en: `Beginners often avoid AI customer support because they fear AI might invent fake discounts. Inside AGY, simply paste this Anti-Hallucination Prompt:

[Copy-Paste AGY Starter Prompt]
"Create a structured SYSTEM_KNOWLEDGE module containing my exact product prices, promo deadlines, and top 10 FAQs. Enforce strict grounding: never invent discounts or features outside this knowledge base. For enterprise custom orders, hand off to our human CTO contact. Then stress-test it with 5 tough buyer questions!"

Unlock Chapters 3 to 6 to master 6-language objection handling, affiliate-safe checkout links, self-healing model patrol, and the complete AI-ATM revenue loop!`,
      content_ja: `「AIが勝手に割引を約束したら怖い」という悩みは、AGYへ以下の指示を出すだけで解決します：

【そのままコピーできるAGY指示文】
「私の主力商品の価格・キャンペーン期限・FAQ10件をまとめた SYSTEM_KNOWLEDGE を作成してください。記載外の割引や特典は絶対に創作しないルールを厳守し、法人カスタム案件は人間の担当者窓口へ案内してください。作成後、意地悪な質問5件でテストしてください。」

第3〜6章では、6言語の反論処理スクリプト、紹介コード付き自動決済案内、無停止パトロール設計、AI-ATM完全連携を解説します！`,
      content_vi: `Nỗi sợ lớn nhất khi dùng AI chăm sóc khách hàng là AI tự bịa khuyến mãi. Hãy dán câu lệnh mẫu sau vào AGY:

[Câu lệnh mẫu AGY]
"Hãy tạo kho tri thức SYSTEM_KNOWLEDGE chứa chính xác bảng giá, thời hạn ưu đãi và 10 câu hỏi thường gặp của tôi. Cấm tuyệt đối AI tự bịa giảm giá ngoài dữ liệu này; nếu khách hỏi dự án riêng, hãy chuyển sang liên hệ kỹ sư trưởng. Xong hãy kiểm thử với 5 câu hỏi khó!"

Mở khóa Chương 3 đến 6 để làm chủ xử lý từ chối 6 ngôn ngữ, gửi link thanh toán kèm mã giới thiệu 25% và vận hành $0!`,
      content_id: `Ketakutan terbesar memakai AI CS adalah AI mengarang diskon palsu. Cukup tempel perintah berikut di AGY:

[Prompt Pemula AGY]
"Buatkan modul SYSTEM_KNOWLEDGE berisi daftar harga resmi, batas promo, dan 10 FAQ produk saya. Wajibkan AI hanya menjawab berdasarkan fakta di dalamnya tanpa mengarang diskon. Untuk pesanan kustom besar, arahkan ke kontak CTO manusia. Lalu uji dengan 5 pertanyaan sulit!"

Buka Bab 3 sampai 6 untuk menguasai penanganan keberatan 6 bahasa, tautan checkout berafiliasi, dan sistem AI-ATM lengkap!`
    },
    {
      id: 'ch-3',
      title_zh: '第 3 章（付費解鎖）：跨時區零語言障礙 —— 6 語系母語級接待與三大異議處理心法',
      title_zh_cn: '第 3 章（付费解锁）：跨时区零语言障碍 —— 6 语系母语级接待与三大异议处理心法',
      title_en: 'Chapter 3: Zero Language Barriers — 6-Language Native Hosting & Objection Handling Scripts',
      title_ja: '第3章：時差と言語の壁を突破 —— 6言語ネイティブ接客と3大反論処理メソッド',
      title_vi: 'Chương 3: Xóa Bỏ Rào Cản Ngôn Ngữ — Tiếp Đón 6 Ngôn Ngữ & Nghệ Thuật Xử Lý Từ Chối',
      title_id: 'Bab 3: Tanpa Batas Bahasa — Pelayanan 6 Bahasa Alami & Skrip Penanganan Keberatan',
      image_url: '/images/ebooks/agy-closer/ch3_6lang_objection.png',
      image_caption: '圖解 3：自動語系偵測 × 針對「嫌貴、怕太難、沒時間」三大異議的降維成交話術',
      content_zh: `頂尖業務員跟普通客服最大的差別，在於「異議處理 (Objection Handling)」。當全球訪客猶豫時，只要在 AGY 替 AI 設定這 3 套黃金話術，轉換率立刻翻 3 倍：

1. 訪客說「我是小白，怕不會寫程式」：AI 先同理安撫，接著強調全程採用自然語言對話＋截圖照抄，連 1 行程式都不必背，並立刻送上第 1~2 章免費試閱。
2. 訪客說「價格有點猶豫」：AI 不硬推高價，改採「降維切入法」，先推薦 $1 破冰體驗書建立信任，再自然帶出 $198 終身合輯（10 門課＋全套電子書＋萬商廣告一年）的超高 CP 值。
3. 文化語氣自動切換：系統偵測到日文自動啟用禮貌敬語；英文採簡潔俐落 ROI 數據風格；東南亞語系採親切熱情口吻，讓每國客戶都像在跟當地王牌顧問聊天！`,
      content_zh_cn: `顶尖业务员跟普通客服最大的差别，在于「异议处理 (Objection Handling)」。当全球访客犹豫时，只要在 AGY 替 AI 设定这 3 套黄金话术，转换率立刻翻 3 倍：

1. 访客说「我是小白，怕不会写程序」：AI 先同理安抚，接着强调全程采用自然语言对话＋截图照抄，连 1 行代码都不必背，并立刻送上第 1~2 章免费试阅。
2. 访客说「价格有点犹豫」：AI 不硬推高价，改采「降维切入法」，先推荐 $1 破冰体验书建立信任，再自然带出 $198 终身合辑（10 门课＋全套电子书＋万商广告一年）的超高 CP 值。
3. 文化语气自动切换：系统侦测到日文自动启用礼貌敬语；英文采简洁利落 ROI 数据风格；东南亚语系采亲切热情口吻，让每国客户都像在跟当地王牌顾问聊天！`,
      content_en: `What separates a top closer from a basic chatbot is Objection Handling. Configure these 3 golden scripts in AGY to triple your conversion rate:

1. "I am not technical": AI empathizes immediately, highlights the plain-chat screenshot method, and invites them to read Chapters 1-2 for free.
2. "Not sure about the price": Instead of pushing high-ticket items cold, AI pivots smoothly to the $1 tripwire e-book to build trust, while anchoring the massive value of the $198 Master Bundle.
3. Native Cultural Tone: Polite keigo for Japanese, concise ROI-driven copy for English, and warm conversational guidance for Chinese, Vietnamese, and Indonesian visitors.`,
      content_ja: `一流の営業マンと普通のチャットボットの違いは「反論処理」です。AGYで以下の3ルールを設定するだけで成約率が3倍になります：

1.「初心者でコードが書けない」→ 会話とスクリーンショットだけで完結することを伝え、第1〜2章の無料試読へ案内。
2.「価格を迷っている」→ 高額商品を押し売りせず、まず$1入門書で体験してもらいつつ、$198全集の圧倒的コスパを提示。
3. 文化に寄り添う口調：日本語は丁寧な敬語、英語は論理的ROI重視、東南アジア言語は親しみやすいトーンに自動適応します。`,
      content_vi: `Điểm khác biệt giữa nhân viên chốt đơn xuất sắc và chatbot thông thường nằm ở nghệ thuật xử lý từ chối:

1. Khách lo "không biết lập trình": AI trấn an ngay, nhấn mạnh cách làm bằng hội thoại kèm ảnh chụp màn hình và tặng đọc thử miễn phí Chương 1-2.
2. Khách đắn đo về giá: AI không ép mua gói lớn ngay mà gợi ý sách trải nghiệm $1 để tạo niềm tin, đồng thời nêu bật giá trị vượt trội của gói $198.
3. Ngữ điệu bản địa chuẩn xác: Lịch sự kiểu Nhật, súc tích kiểu Mỹ và thân thiện gần gũi cho khách Việt Nam & Indonesia.`,
      content_id: `Perbedaan utama sales hebat dan chatbot biasa adalah penanganan keberatan pelanggan:

1. "Saya pemula dan tidak bisa coding": AI langsung menenangkan, menjelaskan metode obrolan polos plus tangkapan layar, lalu memberikan pratinjau gratis Bab 1-2.
2. "Masih ragu dengan harga": AI menawarkan buku perkenalan $1 terlebih dahulu untuk membangun kepercayaan sebelum memperkenalkan nilai besar Paket $198.
3. Gaya Bahasa Lokal Otomatis: Sopan untuk Jepang, ringkas berbasis ROI untuk Inggris, dan hangat untuk Indonesia serta Vietnam.`
    },
    {
      id: 'ch-4',
      title_zh: '第 4 章（付費解鎖）：自動化導購派單 —— 對話中精準發送結帳頁並永久綁定 25% 推薦碼',
      title_zh_cn: '第 4 章（付费解锁）：自动化导购派单 —— 对话中精准发送结账页并永久绑定 25% 推荐码',
      title_en: 'Chapter 4: Automated Checkout Routing — Send Direct Payment Links & Preserve 25% Affiliate RefCodes',
      title_ja: '第4章：自動決済ルーティング —— チャット内で直接購入リンクと25%紹介コードを確実に引き継ぐ',
      title_vi: 'Chương 4: Gửi Link Thanh Toán Tự Động — Chốt Đơn Ngay Trong Khung Chat & Bảo Toàn Hoa Hồng 25%',
      title_id: 'Bab 4: Pengiriman Tautan Checkout Otomatis — Closing Di Obrolan & Menjaga Kode Afiliasi 25%',
      image_url: '/images/ebooks/agy-closer/ch4_checkout_cta.png',
      image_caption: '圖解 4：意圖偵測 ➔ 直達結帳頁 ➔ refCode 永久綁定 ➔ PayUni / PayPal 秒級開通權限',
      content_zh: `聊得再開心，如果沒有把「結帳按鈕」送到客戶眼前，訂單一樣會飛走！在 AGY 對話框裡，你可以請 AI 幫客服加上智慧派單引擎：

1. 意圖精準配對：客戶問短影音就推送 $9 書結帳頁、問貼圖就推 $1 貼圖書、問全套學習就直推 $198 合輯或 $600 方案。
2. 永久綁定 refCode（防漏單鐵律）：AI 產出的每一個結帳連結，都必須自動繼承網址上的推薦碼參數；即使訪客是無推薦碼的自然流量，系統也會依微享 25% 聯盟鐵律自動歸戶，絕不漏發一分錢分潤！
3. 秒級自動交付：買家透過 PayUni 刷卡或 PayPal 付款完成後，系統回呼自動解鎖全書章節並寄送閱讀連結，全程零人工介入。`,
      content_zh_cn: `聊得再开心，如果没有把「结账按钮」送到客户眼前，订单一样会飞走！在 AGY 对话框里，你可以请 AI 帮客服加上智慧派单引擎：

1. 意图精准配对：客户问短视频就推送 $9 书结账页、问贴图就推 $1 贴图书、问全套学习就直推 $198 合辑或 $600 方案。
2. 永久绑定 refCode（防漏单铁律）：AI 产出的每一个结账链接，都必须自动继承网址上的推荐码参数；即使访客是无推荐码的自然流量，系统也会依微享 25% 联盟铁律自动归户，绝不漏发一分钱分润！
3. 秒级自动交付：买家透过 PayUni 刷卡或 PayPal 付款完成后，系统回调自动解锁全书章节并寄送阅读链接，全程零人工介入。`,
      content_en: `Great conversations mean zero revenue if you fail to place the checkout button right in front of the buyer. Inside AGY, add a Smart Checkout Router:

1. Intent Matching: Automatically send the exact checkout link matching what the visitor asked for ($1, $9, $27, $49, $198, or $600).
2. Unbreakable Affiliate Tracking: Every link preserves the referrer's refCode so your 25% affiliate commission engine never drops a single referral.
3. Instant Digital Delivery: Once PayUni or PayPal confirms payment, the webhook automatically unlocks chapters and emails the reader link with zero manual work.`,
      content_ja: `会話が盛り上がっても、決済リンクを即座に出せなければ注文は流れます。AGYでスマート決済ルーターを組み込みましょう：

1. 意図マッチング：質問内容に応じて最適な商品（$1・$9・$27・$49・$198・$600）の直通リンクを提示。
2. 紹介コードの完全継承：URLのrefCodeを自動引き継ぎし、25%アフィリエイト報酬の取りこぼしをゼロに。
3. 即時自動納品：PayUniやPayPal決済完了と同時に電子書籍の全章を自動解放します。`,
      content_vi: `Trò chuyện hay đến đâu mà không đưa nút thanh toán ngay trước mắt khách thì vẫn mất đơn. Hãy thêm bộ định tuyến thông minh trong AGY:

1. Đúng nhu cầu, đúng link: Tự động gửi link thanh toán tương ứng với sản phẩm khách quan tâm.
2. Giữ nguyên mã refCode 25%: Mọi link thanh toán đều tự động kế thừa mã giới thiệu để bảo vệ hoa hồng đối tác.
3. Giao hàng tức thì: Ngay khi PayUni hoặc PayPal xác nhận thanh toán, hệ thống tự động mở khóa toàn bộ sách.`,
      content_id: `Percakapan ramah tidak menghasilkan uang jika tombol checkout tidak langsung diberikan. Tambahkan Smart Checkout Router di AGY:

1. Pencocokan Niat: Kirim tautan checkout tepat sesuai produk yang ditanyakan pengunjung.
2. Pelacakan Afiliasi 25%: Setiap tautan mempertahankan refCode agar komisi mitra tidak pernah hilang.
3. Pengiriman Digital Instan: Begitu pembayaran PayUni atau PayPal sukses, seluruh bab otomatis terbuka tanpa kerja manual.`
    },
    {
      id: 'ch-5',
      title_zh: '第 5 章（付費解鎖）：24H 永不斷線控本術 —— gemini-2.5-flash 鎖定與模型停用自動巡檢切換',
      title_zh_cn: '第 5 章（付费解锁）：24H 永不断线控本术 —— gemini-2.5-flash 锁定与模型停用自动巡检切换',
      title_en: 'Chapter 5: Unstoppable $0 Cost Control — gemini-2.5-flash Locking & Self-Healing Model Patrol',
      title_ja: '第5章：24時間無停止＆超低コスト運用 —— gemini-2.5-flash固定とモデル自動巡回切替',
      title_vi: 'Chương 5: Vận Hành 24/7 Không Gián Đoạn — Khóa gemini-2.5-flash & Cơ Chế Tự Chuyển Đổi Dự Phòng',
      title_id: 'Bab 5: Kontrol Biaya $0 Tanpa Henti — Kunci gemini-2.5-flash & Patroli Model Cadangan Otomatis',
      image_url: '/images/ebooks/agy-closer/ch5_model_patrol.png',
      image_caption: '圖解 5：微享憲法級 CP_VALUE_MODEL_CHAIN —— 避開高價推理模型、4 組 Key 輪替、遇停用自動降級備援',
      content_zh: `官網 AI 客服屬於「高併發、快速查事實」的場景，最忌諱兩件事：一是誤用昂貴推理模型導致月底帳單暴漲 3 倍；二是模型未來停用導致客服直接當機！

我們在 my_video202605 實戰架構中，建立了一套「模型巡檢自動備援鏈 (CP_VALUE_MODEL_CHAIN)」：
1. 唯一主力指定 gemini-2.5-flash：反應不到 1 秒、成本極低，嚴格避開會產生大量 Thinking Tokens 的高價推理模型。
2. 停用自動無縫切換：當主力模型遇到官方停用 (404) 或服務異常時，巡檢代理自動切換至 gemini-2.5-flash-lite ➔ gemini-2.0-flash，客戶完全無感！
3. 4 組 API Key 自動輪替：遇 429 限流立即切換下一組 Key，讓你的 24 小時全球客服全年穩如泰山。`,
      content_zh_cn: `官网 AI 客服属于「高并发、快速查事实」的场景，最忌讳两件事：一是误用昂贵推理模型导致月底账单暴涨 3 倍；二是模型未来停用导致客服直接宕机！

我们在 my_video202605 实战架构中，建立了一套「模型巡检自动备援链 (CP_VALUE_MODEL_CHAIN)」：
1. 唯一主力指定 gemini-2.5-flash：反应不到 1 秒、成本极低，严格避开会产生大量 Thinking Tokens 的高价推理模型。
2. 停用自动无缝切换：当主力模型遇到官方停用 (404) 或服务异常时，巡检代理自动切换至 gemini-2.5-flash-lite ➔ gemini-2.0-flash，客户完全无感！
3. 4 组 API Key 自动轮替：遇 429 限流立即切换下一组 Key，让你的 24 小时全球客服全年稳如泰山。`,
      content_en: `High-concurrency customer support has two fatal traps: accidentally using expensive reasoning models that triple your bill, or suffering downtime when an API model gets deprecated.

Our battle-tested CP_VALUE_MODEL_CHAIN solves both forever:
1. Primary Engine Locked to gemini-2.5-flash: Sub-second replies at rock-bottom cost, avoiding bloated thinking-token bills.
2. Automatic Deprecation Patrol: If the primary model returns 404 or outage errors, the patrol agent fails over seamlessly to gemini-2.5-flash-lite -> gemini-2.0-flash with zero downtime.
3. 4-Key Rate-Limit Rotation: Automatically rotates across 4 keys whenever a 429 limit hits, keeping your 24/7 closer online all year.`,
      content_ja: `24時間AI接客で絶対に避けたい落とし穴は「高額な推論モデルによる請求爆発」と「モデル廃止による停止」の2つです。

my_video202605の巡回パトロール設計（CP_VALUE_MODEL_CHAIN）が両方解決します：
1. 主力は gemini-2.5-flash に固定：1秒未満の高速応答と最安コストを両立。
2. 自動フェイルオーバー：万が一404や障害が起きても gemini-2.5-flash-lite → gemini-2.0-flash へ無停止切替。
3. 4本のAPIキー自動ローテーション：アクセス集中時も429制限を回避し年中無休で稼働します。`,
      content_vi: `Hệ thống CSKH AI cần tránh hai bẫy lớn: dùng nhầm mô hình suy luận đắt đỏ làm tăng hóa đơn gấp 3 lần, và bị sập khi mô hình cũ ngừng hỗ trợ.

Chuỗi tự động bảo vệ CP_VALUE_MODEL_CHAIN giải quyết triệt để:
1. Khóa chặt gemini-2.5-flash: Phản hồi dưới 1 giây với chi phí thấp nhất.
2. Tự động chuyển dự phòng khi có lỗi 404: Chuyển mượt sang gemini-2.5-flash-lite -> gemini-2.0-flash không gián đoạn.
3. Xoay vòng 4 khóa API: Vượt qua giới hạn 429 an toàn suốt 365 ngày.`,
      content_id: `CS AI 24/7 harus menghindari dua jebakan: tagihan membengkak karena model penalaran mahal, dan sistem mati saat model lama dihentikan.

Rantai patroli CP_VALUE_MODEL_CHAIN mengatasi keduanya:
1. Kunci utama di gemini-2.5-flash: Respon di bawah 1 detik dengan biaya terendah.
2. Patroli cadangan otomatis: Jika terjadi error 404, sistem langsung beralih mulus ke gemini-2.5-flash-lite -> gemini-2.0-flash.
3. Rotasi 4 Kunci API: Menghindari batas 429 agar sales AI Anda tetap online sepanjang tahun.`
    },
    {
      id: 'ch-6',
      title_zh: '第 6 章（付費解鎖）：打造一人全球化 AI-ATM —— 把自動客服與前 4 本流量引擎串成印鈔閉環',
      title_zh_cn: '第 6 章（付费解锁）：打造一人全球化 AI-ATM —— 把自动客服与前 4 本流量引擎串成印钞闭环',
      title_en: 'Chapter 6: Complete the One-Person Global AI-ATM — Unify Traffic, 24/7 AI Closer & 25% Affiliate Loop',
      title_ja: '第6章：1人グローバルAI-ATMの完成 —— 集客×24時間接客×自動納品×25%複利ループ',
      title_vi: 'Chương 6: Hoàn Thiện Cỗ Máy AI-ATM Toàn Cầu — Hợp Nhất Lưu Lượng, Chốt Đơn AI & Hoa Hồng 25%',
      title_id: 'Bab 6: Sempurnakan AI-ATM Global Satu Orang — Satukan Trafik, Sales AI 24/7 & Afiliasi 25%',
      image_url: '/images/ebooks/agy-closer/ch6_ai_atm_loop.png',
      image_caption: '圖解 6：尋客（短文/短影音/SEO）＋接洽（24H 6 語系 AI 客服）＋交付（$198/$600 自動解鎖與 25% 分潤）',
      content_zh: `恭喜你！當你把這套「24H 6 語系 AI 超級業務員」部署完成，你就正式補齊了 20 年首席架構師 AI-ATM 自動變現系統的三大閉環：

1. 尋客閉環（流量端）：由《$1 全球熱點發文》、《$9 短影音工廠》、《$27 SEO/GEO 長文》與《$49 雙軸矩陣》24 小時從全球免費吸客。
2. 接洽閉環（成交端）：由本書打造的「6 語系 AI 超級業務員」跨時區秒回疑問、化解異議並送上專屬結帳連結。
3. 交付與裂變閉環（複利端）：付款秒開通 $198 頂配教材合輯或 $600 旗艦方案（全套 Zero-Code 暢銷書自動解鎖＋贈送萬商廣告系統一年），再透過 25% 聯盟分潤（10% 級差＋10% 對等＋5% 全球領袖分紅），讓你的生意在全世界像無人自動販賣機一樣 24 小時滾雪球運轉！`,
      content_zh_cn: `恭喜你！当你把这套「24H 6 语系 AI 超级业务员」部署完成，你就正式补齐了 20 年首席架构师 AI-ATM 自动变现系统的三大闭环：

1. 寻客闭环（流量端）：由《$1 全球热点发文》、《$9 短视频工厂》、《$27 SEO/GEO 长文》与《$49 双轴矩阵》24 小时从全球免费吸客。
2. 接洽闭环（成交端）：由本书打造的「6 语系 AI 超级业务员」跨时区秒回疑问、化解异议并送上专属结账链接。
3. 交付与裂变闭环（复利端）：付款秒开通 $198 顶配教材合辑或 $600 旗舰方案（全套 Zero-Code 畅销书自动解锁＋赠送万商广告系统一年），再透过 25% 联盟分润（10% 级差＋10% 对等＋5% 全球领袖分红），让你的生意在全世界像无人自动贩卖机一样 24 小时滚雪球运转！`,
      content_en: `Congratulations! With your 24/7 6-Language AI Sales Closer live, you have completed all three pillars of the One-Person Global AI-ATM:

1. Automated Traffic: Powered 24/7 by your $1 Trend-to-Post, $9 Viral Video, $27 SEO/GEO, and $49 Matrix engines.
2. Automated Closing: Powered by this book's 6-language AI Closer answering questions and routing checkout links worldwide.
3. Automated Delivery & Compounding: Instant digital unlock for $198 Master Bundle and $600 Plan buyers (including 1-Year Global Ad Network), amplified by the 25% affiliate loop (10% differential + 10% matching + 5% global pool).`,
      content_ja: `おめでとうございます！24時間6言語AI営業マンが完成し、1人グローバルAI-ATMの3大ループがすべて繋がりました：

1. 自動集客：SNS・短尺動画・SEO・マトリクスで世界中から毎日見込み客を獲得。
2. 自動接客成約：本書の6言語AI営業マンが時差ゼロで疑問を解消し決済へ誘導。
3. 自動納品＆複利拡大：$198全集・$600プランで全書籍自動解放＆万商広告1年分を自動付与し、25%アフィリエイトで世界へ雪だるま式に拡大します！`,
      content_vi: `Chúc mừng bạn! Với Nhân Viên Kinh Doanh AI 24/7, bạn đã hoàn thiện trọn vẹn 3 vòng khép kín của hệ thống AI-ATM toàn cầu:

1. Tự động hút khách: Từ chuỗi bài đăng, video ngắn, SEO và ma trận đa kênh.
2. Tự động chốt đơn: AI 6 ngôn ngữ giải đáp thắc mắc xuyên múi giờ và gửi link thanh toán.
3. Tự động giao hàng & nhân bản: Tự động mở khóa trọn bộ sách trong gói $198 / $600 kèm mạng lưới quảng cáo 1 năm và hoa hồng liên kết 25% toàn cầu!`,
      content_id: `Selamat! Dengan aktifnya Sales AI 24/7 6 Bahasa ini, Anda resmi menyatukan 3 pilar utama AI-ATM Global:

1. Trafik Otomatis: Mesin posting sosial, video pendek, SEO, dan matriks 24 jam.
2. Closing Otomatis: Sales AI 6 bahasa menjawab pertanyaan dan mengirim tautan checkout lintas zona waktu.
3. Pengiriman & Penggandaan Otomatis: Akses instan untuk paket $198 & $600 (termasuk 1 Tahun Jaringan Iklan Global) ditambah komisi afiliasi 25% yang terus berkembang!`
    }
  ]
};
