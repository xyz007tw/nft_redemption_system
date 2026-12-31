import type { EBookProject } from '@/lib/ebookEngine';

/**
 * 名家電子書 #14（滿 10 套後進階專書：$198 不可解鎖，僅限 $600+ 方案自動解鎖）
 * 定價：原價 $15 ｜ 2027/01/31 前優惠價 $9（2027/02/01 00:00+08:00 自動恢復原價 $15）
 */
export const AGY_PROMPT_PACK_EBOOK: EBookProject = {
  id: 'ebook-agy-prompt-pack-001',
  author_wallet: '0xea693e358f1527f8aa6563c9f6ebd42e37ee14fc',
  author_name: 'CTO SEN (20年總工程師)',
  author_email: 'xyz007tw@gmail.com',
  author_cta_url: 'https://aitutor.vip/waia',
  author_line_id: 'xyz007tw',
  title_zh: 'AI 提示詞終極工具包：各行業 100 組實戰 Prompt 寶典（ChatGPT × Gemini × Claude 通用）',
  title_zh_cn: 'AI 提示词终极工具包：各行业 100 组实战 Prompt 宝典（ChatGPT × Gemini × Claude 通用）',
  title_en: 'The Ultimate AI Prompt Pack: 100 Copy-Paste Pro Prompts Across Every Industry (ChatGPT, Gemini & Claude)',
  title_ja: 'AIプロンプト究極ツールパック：全業種100選の実践プロンプト辞典（ChatGPT・Gemini・Claude対応）',
  title_vi: 'Bộ Công Cụ AI Prompt Đỉnh Cao: 100 Câu Lệnh Thực Chiến Cho Mọi Ngành Nghề (ChatGPT, Gemini & Claude)',
  title_id: 'Paket Prompt AI Terbaik: 100 Prompt Profesional Siap Pakai Untuk Semua Industri (ChatGPT, Gemini & Claude)',
  subtitle_zh: '滿 10 套後進階專書｜第 1~2 章免費試閱・僅限 $600+ 方案自動解鎖（$198 不含）',
  subtitle_zh_cn: '满 10 套后进阶专书｜第 1~2 章免费试阅・仅限 $600+ 方案自动解锁（$198 不含）',
  subtitle_en: 'Post-10 Advanced Edition | Free Ch. 1-2 · $600+ Exclusive Auto-Unlock (Not in $198)',
  subtitle_ja: '10冊達成後の上級専書｜第1〜2章無料・$600+限定自動解放（$198対象外）',
  subtitle_vi: 'Ấn Bản Nâng Cao Sau 10 Cuốn | Miễn phí Chương 1-2 · Chỉ mở khóa ở gói $600+ (Không gồm $198)',
  subtitle_id: 'Edisi Lanjutan Pasca 10 Buku | Gratis Bab 1-2 · Eksklusif $600+ (Tidak termasuk $198)',
  lang_pair: 'ZH_EN',
  theme_id: 'tech_blue',
  bilingual_mode: true,
  price_single_usdt: 9,
  price_original_usdt: 15,
  promo_until: '2027-02-01T00:00:00+08:00',
  promo_label_zh: '🔥 2027/01/31前優惠 $9',
  promo_label_en: '🔥 Until 2027/01/31 $9',
  price_monthly_sub_usdt: 15,
  free_preview_chapters: 2,
  status: 'APPROVED_PUBLISHED',
  cover_image_url: '/images/ebooks/agy-prompt-pack/cover.png',
  r2_published_urls: {
    primary_url: 'https://nft1314.party/api/ebook/reader?bookId=ebook-agy-prompt-pack-001',
    mirror_url: 'https://nft1314.party/ebook-store?book=ebook-agy-prompt-pack-001',
    uploaded_at: '2026-12-31T17:25:00Z'
  },
  submitted_at: '2026-12-31T17:24:00Z',
  reviewed_at: '2026-12-31T17:25:00Z',
  review_note: '名家第 14 套（滿 10 套後進階專書）：$198 不可解鎖，僅限 $600+ 方案自動解鎖。',
  edit_count: 1,
  edit_quota_max: 30,
  created_at: '2026-12-31T17:24:00Z',
  updated_at: '2026-12-31T17:25:00Z',
  chapters: [
    {
      id: 'ch-1',
      title_zh: '第 1 章（免費試閱）：為什麼 95% 人用 AI 只發揮 10% 實力？萬能 R-C-T-F 提示詞 4 要素',
      title_zh_cn: '第 1 章（免费试阅）：为什么 95% 人用 AI 只发挥 10% 实力？万能 R-C-T-F 提示词 4 要素',
      title_en: 'Chapter 1 (Free Preview): Why 95% Underuse AI — The Universal R-C-T-F Prompt Formula',
      title_ja: '第1章（無料公開）：なぜ95%の人はAIの実力の10%しか引き出せないのか？万能R-C-T-F構造',
      title_vi: 'Chương 1 (Đọc Thử Miễn Phí): Vì Sao 95% Người Dùng Chỉ Khai Thác 10% Sức Mạnh AI? Công Thức R-C-T-F',
      title_id: 'Bab 1 (Gratis): Mengapa 95% Pengguna Hanya Memakai 10% Kekuatan AI? Rumus R-C-T-F',
      image_url: '/images/ebooks/agy-prompt-pack/ch1.png',
      image_caption: '圖解 1：Role + Context + Task + Format —— 讓 ChatGPT / Gemini / Claude 輸出瞬間升級 5 倍',
      content_zh: `多數人對 AI 只會說「幫我寫一篇貼文」或「幫我整理一下」，結果得到的都是平庸、充滿機器人味的廢話。真正的高手永遠只套用一套萬能四要素 **R-C-T-F**：

1. **Role（角色）**：指定 AI 扮演「20 年國際行銷總監」或「資深財務長」，立刻鎖定專業視角。
2. **Context（背景）**：提供受眾痛點、產品優勢與使用場景。
3. **Task（任務與邊界）**：明確限制字數、步驟、語氣與禁止使用的空泛字眼。
4. **Format（輸出格式）**：強制要求輸出 Markdown 表格、條列步驟或可直接複製的 JSON / Email。

掌握這個結構，本書收錄的 100 組各行業 Prompt 不論貼到 ChatGPT、Gemini 或 Claude 都能直接產出專家級成品！`,
      content_zh_cn: `多数人对 AI 只会说「帮我写一篇贴文」或「帮我整理一下」，结果得到的都是平庸、充满机器人味的废话。真正的高手永远只套用一套万能四要素 **R-C-T-F**：

1. **Role（角色）**：指定 AI 扮演「20 年国际营销总监」或「资深财务长」，立刻锁定专业视角。
2. **Context（背景）**：提供受众痛点、产品优势与使用场景。
3. **Task（任务与边界）**：明确限制字数、步骤、语气与禁止使用的空泛字眼。
4. **Format（输出格式）**：强制要求输出 Markdown 表格、条列步骤或可直接复制的 JSON / Email。

掌握这个结构，本书收录的 100 组各行业 Prompt 不论贴到 ChatGPT、Gemini 或 Claude 都能直接产出专家级成品！`,
      content_en: `Most people type vague requests like "write a post" and get robotic fluff. Top performers use one universal formula — **R-C-T-F**: Role (expert persona), Context (audience & goal), Task (constraints & tone), and Format (table, checklist, or copy-ready email). Every single one of the 100 prompts in this book works across ChatGPT, Gemini, and Claude!`,
      content_ja: `曖昧な指示では平凡な回答しか返りません。Role（役割）・Context（背景）・Task（制約）・Format（出力形式）のR-C-T-F構造を使えば、どのAIでも専門家品質の出力が得られます。`,
      content_vi: `Đừng ra lệnh chung chung cho AI. Hãy áp dụng công thức 4 bước R-C-T-F (Vai trò - Bối cảnh - Nhiệm vụ - Định dạng) để biến mọi AI thành chuyên gia thực thụ!`,
      content_id: `Jangan memberi perintah kabur. Gunakan rumus R-C-T-F (Peran, Konteks, Tugas, Format) agar ChatGPT, Gemini, dan Claude menghasilkan karya setara ahli!`
    },
    {
      id: 'ch-2',
      title_zh: '第 2 章（免費試閱）：職場與日常效率 20 組必殺 Prompt（開會紀要 / 商務信 / 簡報秒搞定）',
      title_zh_cn: '第 2 章（免费试阅）：职场与日常效率 20 组必杀 Prompt（开会纪要 / 商务信 / 简报秒搞定）',
      title_en: 'Chapter 2 (Free Preview): 20 Office & Executive Prompts — Meetings, Bilingual Emails & Decks in Seconds',
      title_ja: '第2章（無料公開）：業務効率20選 —— 議事録・英語メール・企画書を数秒で完成',
      title_vi: 'Chương 2 (Đọc Thử Miễn Phí): 20 Prompt Văn Phòng Đỉnh Cao — Biên Bản Họp, Email & Slide Trong Vài Giây',
      title_id: 'Bab 2 (Gratis): 20 Prompt Kantor & Eksekutif — Rapat, Email Bisnis & Presentasi Instan',
      image_url: '/images/ebooks/agy-prompt-pack/ch2.png',
      image_caption: '圖解 2：每天幫上班族省下 2 小時加班的 20 組高頻辦公即戰力指令',
      content_zh: `上班族每天耗費最多時間的三件事：整理會議紀錄、寫外語商務信、做主管簡報。直接複製以下精選模板（Prompt #01~#20）：

- **【#01 會議紀要變待辦表】**：「請扮演資深專案經理，將以下逐字稿濃縮為 3 欄表格：決議事項 / 負責人 / 截止日，並在最後列出 2 個潛在風險。」
- **【#05 高情商婉拒/催辦信】**：「請扮演跨國商務顧問，用禮貌但堅定的繁中/英文雙語寫一封催交檔案的 Email，字數 150 字內，避免指責語氣。」
- **【#12 10 秒簡報骨架】**：「把這份 3,000 字報告轉成 6 頁高管簡報大綱，每頁附 1 句核心標題、3 個數據重點與 30 秒口頭講稿。」

解鎖第 3~6 章，一次帶走其餘 80 組行銷銷售、電商財務 HR、零程式自動化與 Prompt 變現打包全套秘笈！`,
      content_zh_cn: `上班族每天耗费最多时间的三件事：整理会议纪录、写外语商务信、做主管简报。直接复制以下精选模板（Prompt #01~#20）：

- **【#01 会议纪要变待办表】**：「请扮演资深项目经理，将以下逐字稿浓缩为 3 栏表格：决议事项 / 负责人 / 截止日，并在最后列出 2 个潜在风险。」
- **【#05 高情商婉拒/催办信】**：「请扮演跨国商务顾问，用礼貌但坚定的中英双语写一封催交档案的 Email，字数 150 字内，避免指责语气。」
- **【#12 10 秒简报骨架】**：「把这份 3,000 字报告转成 6 页高管简报大纲，每页附 1 句核心标题、3 个数据重点与 30 秒口头讲稿。」

解锁第 3~6 章，一次带走其余 80 组营销销售、电商财务 HR、零程序自动化与 Prompt 变现打包全套秘笈！`,
      content_en: `Save 2 hours every workday with Prompts #01-#20: turn raw meeting transcripts into Action-Owner-Deadline tables, draft polite bilingual business emails under 150 words, and convert 3,000-word docs into 6-slide executive decks with speaker notes!`,
      content_ja: `議事録のアクション表化・丁寧な日英メール作成・6枚構成の経営会議スライド骨子など、毎日2時間の残業を削減する20選を収録。`,
      content_vi: `Tiết kiệm 2 giờ mỗi ngày với 20 câu lệnh tóm tắt cuộc họp, viết email song ngữ lịch sự và dựng dàn ý slide thuyết trình trong 10 giây!`,
      content_id: `Hemat 2 jam kerja tiap hari dengan 20 prompt rangkuman rapat, email bisnis dwibahasa, dan kerangka presentasi eksekutif!`
    },
    {
      id: 'ch-3',
      title_zh: '第 3 章（付費解鎖）：行銷、爆款社群與高轉換銷售 30 組印鈔 Prompt（#21~#50）',
      title_zh_cn: '第 3 章（付费解锁）：营销、爆款社群与高转换销售 30 组印钞 Prompt（#21~#50）',
      title_en: 'Chapter 3: 30 Marketing, Viral Social & High-Converting Sales Prompts (#21-#50)',
      title_ja: '第3章：マーケティング・バズSNS・高成約セールス30選（#21〜#50）',
      title_vi: 'Chương 3: 30 Prompt Marketing, Mạng Xã Hội Viral & Chốt Đơn Đỉnh Cao (#21-#50)',
      title_id: 'Bab 3: 30 Prompt Pemasaran, Konten Viral & Penjualan Konversi Tinggi (#21-#50)',
      image_url: '/images/ebooks/agy-prompt-pack/ch3.png',
      image_caption: '圖解 3：AIDA/PAS 銷售頁 × 前 3 秒鉤子 × 異議處理話術 × 6 語系母語改寫',
      content_zh: `涵蓋國際行銷最賺錢的 30 組指令（#21~#50）：AIDA / PAS 銷售頁一鍵生成、Threads / IG / Shorts 前 3 秒反直覺鉤子、針對「太貴／沒時間／怕太難」的 10 套私訊成交話術，以及內建「去 AI 味過濾規則」的 6 語系母語改寫咒語！`,
      content_zh_cn: `涵盖国际营销最赚钱的 30 组指令（#21~#50）：AIDA / PAS 销售页一键生成、Threads / IG / Shorts 前 3 秒反直觉钩子、针对「太贵／没时间／怕太难」的 10 套私讯成交话术，以及内建「去 AI 味过滤规则」的 6 语系母语改写咒语！`,
      content_en: `Prompts #21-#50 cover AIDA/PAS sales pages, 3-second viral social hooks, 10 DM objection-handling scripts, and anti-robot-tone 6-language transcreation prompts!`,
      content_ja: `AIDA/PASセールスページ、冒頭3秒フック、反論処理スクリプト、機械翻訳臭を消す6言語改稿プロンプト30選を完全収録。`,
      content_vi: `30 câu lệnh vàng viết trang bán hàng AIDA/PAS, câu mở đầu 3 giây, kịch bản xử lý từ chối và chuyển ngữ 6 ngôn ngữ tự nhiên!`,
      content_id: `30 prompt terbaik untuk landing page AIDA/PAS, hook 3 detik, skrip penanganan keberatan, dan transkreasi 6 bahasa!`
    },
    {
      id: 'ch-4',
      title_zh: '第 4 章（付費解鎖）：電商、財務、人資與中小老闆 25 組營運決策 Prompt（#51~#75）',
      title_zh_cn: '第 4 章（付费解锁）：电商、财务、人资与中小老板 25 组营运决策 Prompt（#51~#75）',
      title_en: 'Chapter 4: 25 E-Commerce, Finance, HR & Founder Decision Prompts (#51-#75)',
      title_ja: '第4章：EC・財務・HR・経営者向け25選（#51〜#75）',
      title_vi: 'Chương 4: 25 Prompt Thương Mại Điện Tử, Tài Chính, Nhân Sự & Chủ Doanh Nghiệp (#51-#75)',
      title_id: 'Bab 4: 25 Prompt E-Commerce, Keuangan, HR & Pemilik Bisnis (#51-#75)',
      image_url: '/images/ebooks/agy-prompt-pack/ch4.png',
      image_caption: '圖解 4：毛利漏洞健檢 × 商品頁 SEO 批量生成 × 新人 7 天 SOP × 客訴降溫',
      content_zh: `專為中小企業主與部門主管設計的 25 組決策指令（#51~#75）：財務報表異常健檢、電商商品頁高點擊標題與 5 大賣點、HR 徵才 JD 與新人 7 天培訓手冊，以及把一星負評危機化解成五星回購的標準公關回覆！`,
      content_zh_cn: `专为中小企业主与部门主管设计的 25 组决策指令（#51~#75）：财务报表异常健检、电商商品页高点击标题与 5 大卖点、HR 征才 JD 与新人 7 天培训手册，以及把一星负评危机化解成五星回购的标准公关回复！`,
      content_en: `Prompts #51-#75 empower founders with margin leak audits, high-CTR e-commerce listings, 7-day employee onboarding SOPs, and 5-star complaint de-escalation templates!`,
      content_ja: `粗利分析、EC商品SEO、新人7日間SOP、クレーム鎮静化など経営者必携の25選。`,
      content_vi: `25 câu lệnh kiểm toán lợi nhuận, tối ưu SEO sản phẩm, xây SOP đào tạo nhân viên và xử lý khiếu nại chuyên nghiệp!`,
      content_id: `25 prompt audit margin, SEO produk e-commerce, SOP pelatihan karyawan, dan peredam komplain pelanggan!`
    },
    {
      id: 'ch-5',
      title_zh: '第 5 章（付費解鎖）：零程式自動化、除錯與極速自學 25 組超級槓桿 Prompt（#76~#100）',
      title_zh_cn: '第 5 章（付费解锁）：零程序自动化、除错与极速自学 25 组超级杠杆 Prompt（#76~#100）',
      title_en: 'Chapter 5: 25 Zero-Code Builder, Debugging & Rapid Learning Prompts (#76-#100)',
      title_ja: '第5章：ノーコード自動化・デバッグ・高速学習25選（#76〜#100）',
      title_vi: 'Chương 5: 25 Prompt Tự Động Hóa Không Cần Mã, Sửa Lỗi & Học Nhanh (#76-#100)',
      title_id: 'Bab 5: 25 Prompt Otomatisasi Tanpa Kode, Debugging & Belajar Cepat (#76-#100)',
      image_url: '/images/ebooks/agy-prompt-pack/ch5.png',
      image_caption: '圖解 5：AGY 專案需求單 × 貼紅字秒修 Bug × 費曼學習法 × 提示詞進化元指令',
      content_zh: `最後 25 組壓箱寶（#76~#100）：用白話指揮 AGY 寫出自動整理檔案與 Excel 腳本的標準需求單、貼上報錯紅字瞬間修復的除錯咒語、3 分鐘聽懂任何新領域的費曼學習教練，以及「讓 AI 幫你寫出更強 Prompt」的終極元指令！`,
      content_zh_cn: `最后 25 组压箱宝（#76~#100）：用白话指挥 AGY 写出自动整理档案与 Excel 脚本的标准需求单、贴上报错红字瞬间修复的除错咒语、3 分钟听懂任何新领域的费曼学习教练，以及「让 AI 帮你写出更强 Prompt」的终极元指令！`,
      content_en: `Prompts #76-#100 unlock zero-code AGY project specs, instant error-log debugging, Feynman rapid learning coaches, and the Meta-Prompt that upgrades any weak prompt automatically!`,
      content_ja: `AGY自動化仕様書、エラー即修正、ファインマン学習法、プロンプト自動改善メタプロンプトの25選。`,
      content_vi: `25 câu lệnh tối thượng điều khiển AGY không cần viết mã, sửa lỗi tức thì và Meta-Prompt tự nâng cấp mọi câu lệnh!`,
      content_id: `25 prompt pamungkas untuk membangun skrip otomatis di AGY, perbaikan error instan, dan Meta-Prompt peningkat kualitas!`
    },
    {
      id: 'ch-6',
      title_zh: '第 6 章（付費解鎖）：把提示詞庫打包成商品賣全球 ＋ $600+ 尊榮生態放大',
      title_zh_cn: '第 6 章（付费解锁）：把提示词库打包成商品卖全球 ＋ $600+ 尊荣生态放大',
      title_en: 'Chapter 6: Package Vertical Prompt Packs for Global Sales & The $600+ Exclusive Ecosystem',
      title_ja: '第6章：業種特化プロンプトパックの世界販売＆$600+限定エコシステム',
      title_vi: 'Chương 6: Đóng Gói Bán Bộ Prompt Theo Ngách Toàn Cầu & Hệ Sinh Thái $600+',
      title_id: 'Bab 6: Kemas & Jual Paket Prompt Vertikal Global Bersama Ekosistem $600+',
      image_url: '/images/ebooks/agy-prompt-pack/ch6.png',
      image_caption: '圖解 6：垂直職業 Prompt 包單價翻 3 倍 × 本書為滿 10 套後 $600+ 尊榮專屬專書',
      content_zh: `「房仲專用 50 組 Prompt」比泛用包貴 3 倍！把你最熟悉的單一職業整理成 Notion / PDF 專屬指令包上架 Gumroad 與 Etsy（$9~$29），並善用微享 $600+ 全套尊榮書庫、+$298 尊榮 SaaS 加購與 25% 聯盟分潤放大長期睡後收入！`,
      content_zh_cn: `「房仲专用 50 组 Prompt」比泛用包贵 3 倍！把你最熟悉的单一职业整理成 Notion / PDF 专属指令包上架 Gumroad 与 Etsy（$9~$29），并善用微享 $600+ 全套尊荣书库、+$298 尊荣 SaaS 加购与 25% 联盟分润放大长期睡后收入！`,
      content_en: `Niche prompt packs (e.g., 50 Real Estate Prompts) sell for 3x more than generic packs. Package into Notion/PDF for $9-$29 and plug into the $600+ exclusive library and 25% affiliate loop!`,
      content_ja: `特定業種特化パックは汎用版の3倍の価格で売れます。Notion/PDFで世界販売し、25%アフィリエイトと掛け合わせましょう。`,
      content_vi: `Bộ Prompt chuyên sâu từng ngành bán giá gấp 3 lần bản đại trà — đóng gói bán toàn cầu và nhân bản với hoa hồng 25%!`,
      content_id: `Paket prompt khusus satu profesi laku 3x lebih mahal — jual global dan gandakan lewat afiliasi 25%!`
    }
  ]
};
