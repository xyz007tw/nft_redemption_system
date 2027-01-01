export const BIGMONEY_PROMO_HTML_ZH = `<!-- === BIGMONEY.AI 旗艦教材宣傳文案 (中文版・25%分潤制度・USDT與信用卡雙軌結帳) === -->
<div id="bigmoney-wrapper" class="zylvie-embed-container text-left font-sans" style="background-color: #090d16; color: #f8fafc; padding: 28px 20px; border-radius: 20px; margin: 0 auto; max-width: 960px; line-height: 1.6; border: 1px solid rgba(16, 185, 129, 0.3);">

    <style>
        #bigmoney-wrapper * { box-sizing: border-box; }
        #bigmoney-wrapper .glow-card {
            background: #111827 !important;
            border: 1px solid #334155 !important;
            border-radius: 12px;
            padding: 20px;
        }
        #bigmoney-wrapper .high-contrast-text {
            color: #cbd5e1 !important;
        }
        #bigmoney-wrapper .high-contrast-desc {
            color: #f1f5f9 !important;
        }
        #bigmoney-wrapper .text-gradient-gold {
            background: linear-gradient(135deg, #34d399 0%, #38bdf8 50%, #facc15 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        #bigmoney-wrapper .checkout-hint-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: rgba(16, 185, 129, 0.18);
            border: 1px solid #10b981;
            color: #6ee7b7;
            padding: 12px 22px;
            border-radius: 12px;
            font-size: 14px;
            font-weight: 800;
            text-decoration: none !important;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 0 20px rgba(16, 185, 129, 0.25);
        }
        #bigmoney-wrapper .checkout-hint-badge:hover {
            background: rgba(16, 185, 129, 0.3);
            transform: translateY(-2px);
        }
        /* Shorts 專用 9:16 沉浸式比例容器 */
        #bigmoney-wrapper .video-container-shorts {
            position: relative;
            width: 100%;
            max-width: 340px;
            margin: 0 auto;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
            border: 1px solid #334155;
            background: #000;
        }
        #bigmoney-wrapper .video-container-shorts::after {
            display: block;
            content: "";
            padding-top: 177.77%;
        }
        #bigmoney-wrapper .video-container-shorts iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border: 0;
        }
        /* 統計卡片 */
        #bigmoney-wrapper .stat-box {
            background: rgba(15, 23, 42, 0.8);
            border: 1px solid #1e293b;
            border-radius: 10px;
            padding: 14px 16px;
        }
        /* 眾籌專用文字發光按鈕 */
        #bigmoney-wrapper .nft-crowdfund-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            background: linear-gradient(135deg, #10b981 0%, #0284c7 100%);
            color: #ffffff !important;
            text-decoration: none !important;
            font-weight: 800;
            font-size: 14px;
            padding: 12px 24px;
            border-radius: 8px;
            border: 1px solid #38bdf8;
            box-shadow: 0 4px 14px rgba(56, 189, 248, 0.25);
            transition: all 0.2s ease-in-out;
            cursor: pointer;
        }
        #bigmoney-wrapper .nft-crowdfund-btn:hover {
            opacity: 0.95;
            transform: translateY(-1px);
            box-shadow: 0 6px 20px rgba(56, 189, 248, 0.4);
        }

        /* 5大作品集輪播模組專用樣式 */
        #bigmoney-wrapper .bm-carousel-wrapper {
            position: relative;
            display: flex;
            align-items: center;
            margin: 0 auto;
            max-width: 840px;
        }
        #bigmoney-wrapper .bm-carousel-track-container {
            overflow: hidden;
            width: 100%;
            border-radius: 14px;
        }
        #bigmoney-wrapper .bm-carousel-track {
            display: flex;
            transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);
            gap: 16px;
        }
        #bigmoney-wrapper .bm-slide-card {
            flex: 0 0 100%;
            background: #111827;
            border: 1px solid #334155;
            border-radius: 12px;
            overflow: hidden;
            text-decoration: none !important;
            display: flex;
            flex-direction: column;
            transition: transform 0.2s ease, border-color 0.2s ease;
        }
        @media (min-width: 640px) {
            #bigmoney-wrapper .bm-slide-card {
                flex: 0 0 calc(50% - 8px);
            }
        }
        #bigmoney-wrapper .bm-slide-card:hover {
            border-color: #38bdf8;
            transform: translateY(-2px);
        }
        #bigmoney-wrapper .bm-slide-img-box {
            position: relative;
            width: 100%;
            height: 190px;
            background: #0b1120;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            border-bottom: 1px solid #1e293b;
        }
        #bigmoney-wrapper .bm-slide-img-box img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: top center;
            display: block;
        }
        #bigmoney-wrapper .bm-slide-tag {
            position: absolute;
            top: 10px;
            left: 10px;
            background: rgba(15, 23, 42, 0.85);
            border: 1px solid #38bdf8;
            color: #38bdf8;
            font-size: 11px;
            font-weight: 700;
            padding: 3px 8px;
            border-radius: 6px;
            backdrop-filter: blur(4px);
        }
        #bigmoney-wrapper .bm-slide-info {
            padding: 14px 16px;
            text-align: left;
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        #bigmoney-wrapper .bm-slide-title {
            font-size: 14px;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 4px;
            line-height: 1.4;
        }
        #bigmoney-wrapper .bm-slide-desc {
            font-size: 12px;
            color: #94a3b8;
            line-height: 1.5;
            margin-bottom: 8px;
        }
        #bigmoney-wrapper .bm-slide-link-hint {
            font-size: 11px;
            color: #34d399;
            font-weight: 700;
        }
        #bigmoney-wrapper .bm-carousel-nav {
            background: rgba(15, 23, 42, 0.9);
            border: 1px solid #334155;
            color: #38bdf8;
            font-size: 18px;
            width: 38px;
            height: 38px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 2;
            transition: all 0.2s ease;
            flex-shrink: 0;
        }
        #bigmoney-wrapper .bm-carousel-nav:hover {
            background: #1e293b;
            color: #34d399;
            border-color: #34d399;
        }
        #bigmoney-wrapper .bm-prev { margin-right: 10px; }
        #bigmoney-wrapper .bm-next { margin-left: 10px; }
        #bigmoney-wrapper .bm-carousel-dots {
            display: flex;
            justify-content: center;
            gap: 6px;
            margin-top: 14px;
        }
        #bigmoney-wrapper .bm-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #334155;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        #bigmoney-wrapper .bm-dot.active {
            background: #38bdf8;
            width: 22px;
            border-radius: 4px;
        }
    </style>

    <!-- 頂部導航與 6 國語系切換列 -->
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; border-bottom: 1px solid #1e293b; padding-bottom: 14px; margin-bottom: 28px;">
        <div style="font-weight: 800; font-size: 18px; letter-spacing: 0.05em; color: #f8fafc;">
            BIGMONEY<span style="color: #34d399;">.AI</span> · <span style="font-size: 13px; color: #38bdf8;" data-bm="brand_sub">AI頂配實戰教材</span>
        </div>
        <div style="display: flex; align-items: center; gap: 6px; background: #1e293b; border: 1px solid #334155; padding: 5px 12px; border-radius: 20px;">
            <span style="font-size: 12px;">🌐</span>
            <select id="bmLangSelect" aria-label="Language" style="background: transparent; color: #34d399; border: none; font-size: 12px; font-weight: 700; cursor: pointer; outline: none;">
                <option value="zh-TW" style="background: #0f172a; color: #f8fafc;">繁體中文</option>
                <option value="zh-CN" style="background: #0f172a; color: #f8fafc;">简体中文</option>
                <option value="en-US" style="background: #0f172a; color: #f8fafc;">English</option>
                <option value="ja-JP" style="background: #0f172a; color: #f8fafc;">日本語</option>
                <option value="ko-KR" style="background: #0f172a; color: #f8fafc;">한국어</option>
                <option value="vi-VN" style="background: #0f172a; color: #f8fafc;">Tiếng Việt</option>
            </select>
        </div>
    </div>

    <!-- Hero 標題區 -->
    <div style="text-align: center; margin-bottom: 32px;">
        <div style="display: inline-block; background: rgba(6, 78, 59, 0.6); border: 1px solid #059669; color: #34d399; font-size: 12px; font-weight: 700; padding: 4px 14px; border-radius: 999px; margin-bottom: 16px;" data-bm="hero_badge">
            🛡️ 20 年系統架構總工程師 親手打造
        </div>
        <h1 style="font-size: 28px; font-weight: 900; line-height: 1.35; margin: 0 0 16px 0; color: #ffffff;">
            <span data-bm="hero_title_1">你的一個好點子，</span><br>
            <span class="text-gradient-gold" data-bm="hero_title_2">到底值多少錢？</span>
        </h1>
        <p class="high-contrast-desc" style="font-size: 15px; max-width: 680px; margin: 0 auto 20px auto;" data-bm="hero_desc">
            告別手動苦力！結合「AI 影分身流 ＋ 全自動收款發貨 ＋ 區塊鏈抗通膨協議」，讓靈感轉化為 24 小時為你打工的被動收益飛輪。
        </p>

        <!-- 引導至下方 USDT 與信用卡雙軌結帳面板 -->
        <div style="margin-bottom: 20px;">
            <a href="#course-checkout-box" class="checkout-hint-badge">
                <span>👇</span> <span data-bm="hero_direct_hint">請於下方「STEP 1 結帳面板」選擇【信用卡/ATM 刷卡】或【Web3 USDT】即刻解鎖完整教材</span>
            </a>
        </div>

        <!-- 承諾標籤 -->
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; font-size: 12px; color: #94a3b8;">
            <span style="color: #cbd5e1;">✔ <span data-bm="trust_1">即刻下載 3 份實戰落地手冊 ＋ 一鍵轉發電郵</span></span>
            <span style="color: #cbd5e1;">✔ <span data-bm="trust_2">贈「萬商廣告系統」1 年 (365 天全球曝光)</span></span>
            <span style="color: #cbd5e1;">✔ <span data-bm="trust_3">納入 25% 聯盟推廣分潤 (10%級差+10%對等+5%全球分紅)</span></span>
        </div>
    </div>

    <!-- 動態 Shorts 影音展示區 -->
    <div style="margin-bottom: 36px;">
        <div style="text-align: center; margin-bottom: 14px;">
            <span style="color: #34d399; font-size: 11px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase;">▶ 60 SEC SYSTEM PREVIEW</span>
            <h2 style="font-size: 18px; font-weight: 800; color: #ffffff; margin: 4px 0 0 0;" data-bm="video_title">
                60 秒看懂：AI 雙引擎如何全自動運作
            </h2>
        </div>
        <div class="video-container-shorts">
            <iframe id="bmShortsFrame" src="https://www.youtube.com/embed/Xe9IwB5Y0TU" title="AI Revenue Engine Shorts Preview" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
        </div>
        <div style="text-align: center; margin-top: 10px; font-size: 11px; color: #94a3b8;" data-bm="video_tip">
            ※ 上方影片隨語系切換自動播放中/英雙語版
        </div>
    </div>

    <!-- 總工程師的同知相惜：利潤透明化與生態飛輪 -->
    <div class="glow-card" style="margin-bottom: 36px; border-left: 4px solid #34d399 !important; background: linear-gradient(180deg, #111827 0%, #0b1120 100%) !important;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
            <span style="font-size: 18px;">🤝</span>
            <h3 style="font-weight: 800; font-size: 18px; color: #ffffff; margin: 0;" data-bm="sympathy_title">
                總工程師的同知相惜：與你打造全球 AI-ATM
            </h3>
        </div>
        <div style="color: #34d399; font-size: 11px; font-family: monospace; margin-bottom: 14px;">
            CHIEF ENGINEER PROTOCOL & 25% AFFILIATE ALLOCATION
        </div>
        
        <p class="high-contrast-desc" style="font-size: 13px; line-height: 1.75; margin-bottom: 16px;" data-bm="sympathy_p1">
            學習 AI 非一日可及，本 AI頂配教材 能使你快速進化，讓 AI 真正助你「省煩、省力、省時」來賺錢不封頂！更重要的是，在此「學習＋實作＋試營」的過程中，我們直接為你注入最強資產底氣 —— 本專案特別加贈「萬商自助廣告系統」1 年（365 天）使用權，付款後 0 秒自動開通並寄送帳號密碼，讓系統自動幫你拓客！推廣本教材更全面納入微享「25% 聯盟推廣分潤制度（10% 無限代級差 ＋ 10% 對等匹配 ＋ 5% 全球領袖分紅）」，一起打造我們的全球 AI-ATM。
        </p>

        <!-- 專屬 NFT 眾籌說明按鈕區塊 -->
        <div style="background: rgba(15, 23, 42, 0.9); border: 1px dashed #38bdf8; border-radius: 10px; padding: 16px; margin-bottom: 18px; text-align: center;">
            <div style="font-size: 13px; color: #facc15; font-weight: 700; margin-bottom: 10px;" data-bm="nft_badge_notice">
                🚀 限時重磅升級：贈「萬商自助廣告系統」1 年（365 天全球百站協播曝光）
            </div>
            <a href="https://aitutor.vip/waia" target="_blank" rel="noopener noreferrer" class="nft-crowdfund-btn" data-bm="nft_btn_text">
                🔥 查看萬商自助廣告系統・32 站群協播細節 →
            </a>
            <div style="font-size: 11px; color: #94a3b8; margin-top: 8px;" data-bm="nft_btn_sub">
                ※ 付款成功後 0 秒自動解鎖全套課程，並同步電郵寄發「萬商廣告系統 1 年」專屬開通信
            </div>
        </div>

        <!-- 成本與 25% 分潤機制透明卡片 -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; margin-top: 14px;">
            <div class="stat-box" style="border-left: 3px solid #38bdf8;">
                <div style="font-size: 11px; color: #94a3b8; margin-bottom: 4px;" data-bm="cost_label">本系統底層運營與算力支撐</div>
                <div style="font-size: 22px; font-weight: 900; color: #38bdf8;">24H 全自動</div>
                <div class="high-contrast-text" style="font-size: 12px; margin-top: 4px;" data-bm="cost_desc">
                    涵蓋高效雲端伺服器、AI 矩陣產線、自動化多語系 SEO 工具庫與雙軌金流秒級發貨架構。
                </div>
            </div>
            <div class="stat-box" style="border-left: 3px solid #facc15;">
                <div style="font-size: 11px; color: #94a3b8; margin-bottom: 4px;" data-bm="fuel_label">學員推廣裂變分潤提撥</div>
                <div style="font-size: 22px; font-weight: 900; color: #facc15;">25% 聯盟分潤</div>
                <div class="high-contrast-text" style="font-size: 12px; margin-top: 4px;" data-bm="fuel_desc">
                    推廣教材與系統皆享最高 25% 聯盟分潤（10% 級差 + 10% 對等 + 5% 全球領袖分紅），成為你源源不絕的創業燃料！
                </div>
            </div>
        </div>
    </div>

    <!-- 流程架構區 (Pipeline) -->
    <div style="background: #0d1322; border: 1px solid #1e293b; border-radius: 14px; padding: 24px 18px; margin-bottom: 36px;">
        <div style="text-align: center; margin-bottom: 24px;">
            <h2 style="font-size: 20px; font-weight: 800; color: #ffffff; margin: 0 0 8px 0;" data-bm="pipe_title">
                一鍵看懂：全自動雙引擎運作架構
            </h2>
            <p style="color: #94a3b8; font-size: 13px; margin: 0;" data-bm="pipe_subtitle">
                無需複雜程式碼，3 步驟完成被動獲利閉環
            </p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;">
            <div class="glow-card">
                <div style="color: #34d399; font-size: 22px; font-weight: 900; margin-bottom: 6px;">01</div>
                <div style="font-weight: 800; font-size: 15px; color: #f8fafc; margin-bottom: 6px;" data-bm="pipe_s1_t">流量端：AI 影分身流</div>
                <div class="high-contrast-text" style="font-size: 12px; line-height: 1.6;" data-bm="pipe_s1_d">
                    透過自動化多語系影音與 SEO 批次產製系統，搭配自來客管線，24 小時不間斷捕捉全球公域流量。
                </div>
            </div>
            <div class="glow-card">
                <div style="color: #38bdf8; font-size: 22px; font-weight: 900; margin-bottom: 6px;">02</div>
                <div style="font-weight: 800; font-size: 15px; color: #f8fafc; margin-bottom: 6px;" data-bm="pipe_s2_t">轉化端：USDT 與信用卡秒級發貨</div>
                <div class="high-contrast-text" style="font-size: 12px; line-height: 1.6;" data-bm="pipe_s2_d">
                    全面支援信用卡/ATM 刷卡與 Web3 USDT 雙軌收款！客戶下單秒級自動寄送教材信件，並支援首頁一鍵轉發電郵。
                </div>
            </div>
            <div class="glow-card">
                <div style="color: #facc15; font-size: 22px; font-weight: 900; margin-bottom: 6px;">03</div>
                <div style="font-weight: 800; font-size: 15px; color: #f8fafc; margin-bottom: 6px;" data-bm="pipe_s3_t">複利端：區塊鏈護城河</div>
                <div class="high-contrast-text" style="font-size: 12px; line-height: 1.6;" data-bm="pipe_s3_d">
                    結合萬商自助廣告系統 1 年全球曝光與 25% 聯盟分潤飛輪，讓系統 24H 幫您自動獲客。
                </div>
            </div>
        </div>
    </div>

    <!-- 交付物清單 -->
    <div style="margin-bottom: 36px;">
        <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="font-size: 20px; font-weight: 800; color: #ffffff; margin: 0 0 6px 0;" data-bm="deliver_title">實戰交付物：所見即所得</h2>
            <p style="color: #94a3b8; font-size: 13px; margin: 0;" data-bm="deliver_subtitle">付款 3 秒自動開通雲教室、4 語系下載包、前 10 套名家書與 1 年萬商廣告，絕無虛假包裝</p>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px;">
            <div class="glow-card">
                <div style="color: #34d399; font-weight: 800; font-size: 13px; margin-bottom: 4px;" data-bm="d1_tag">[雲教室＋4 語系下載包 01]</div>
                <div style="font-weight: 800; font-size: 14px; color: #ffffff; margin-bottom: 4px;" data-bm="d1_t">AI 頂配 10 大實戰課程（85 講）</div>
                <div style="color: #94a3b8; font-size: 11px; margin-bottom: 8px;" data-bm="d1_m">85 講終身觀看 · 4 語系 PDF / HTML / 源碼 .zip</div>
                <div class="high-contrast-text" style="font-size: 12px;" data-bm="d1_d">付款 3 秒自動開通 VIP 雲教室終身觀看，並於會員中心一鍵下載繁/簡/英/日 4 語系實戰手冊、互動網頁與實戰源碼資產包。</div>
            </div>
            <div class="glow-card">
                <div style="color: #f472b6; font-weight: 800; font-size: 13px; margin-bottom: 4px;" data-bm="d2_tag">[名家書櫃自動解鎖 02]</div>
                <div style="font-weight: 800; font-size: 14px; color: #ffffff; margin-bottom: 4px;" data-bm="d2_t">前 10 套官方名家雙語電子書</div>
                <div style="color: #94a3b8; font-size: 11px; margin-bottom: 8px;" data-bm="d2_m">10 套專書永久閱讀 · 支援專屬浮水印 PDF 匯出</div>
                <div class="high-contrast-text" style="font-size: 12px;" data-bm="d2_d">購買 $198 合輯立即於電子書城自動解鎖前 10 套精裝專書（含 Excel 印鈔機、Notion×Canva、AI 短影音、SEO 站群、LINE 貼圖等）。</div>
            </div>
            <div class="glow-card">
                <div style="color: #fbbf24; font-weight: 800; font-size: 13px; margin-bottom: 4px;" data-bm="d3_tag">[流量引擎同步開通 03]</div>
                <div style="font-weight: 800; font-size: 14px; color: #ffffff; margin-bottom: 4px;" data-bm="d3_t">萬商廣告系統 1 年權限（365 天）</div>
                <div style="color: #94a3b8; font-size: 11px; margin-bottom: 8px;" data-bm="d3_m">365 天 3x 權重 · 32 ➔ 100 站群文內輪播</div>
                <div class="high-contrast-text" style="font-size: 12px;" data-bm="d3_d">系統 0 秒同步開通萬商自助廣告通行證並寄送至信箱，學完馬上把自己的商品、服務或推廣連結推上全球站群 24H 自動曝光。</div>
            </div>
        </div>
    </div>

    <!-- 常見問答 (FAQ) -->
    <div style="margin-bottom: 36px;">
        <h3 style="font-size: 18px; font-weight: 800; color: #ffffff; text-align: center; margin-bottom: 18px;" data-bm="faq_title">常見問題解答 (FAQ)</h3>
        <div style="display: flex; flex-direction: column; gap: 10px;">
            <div class="glow-card" style="padding: 14px 18px;">
                <div style="font-weight: 800; font-size: 13px; color: #38bdf8; margin-bottom: 4px;" data-bm="q1">我沒有深厚程式背景，也能跑得動這套系統嗎？</div>
                <div class="high-contrast-text" style="font-size: 12px;" data-bm="a1">可以。教材包含專為新手設計的避坑清單，核心管線皆模組化，照手冊設定即可跑通。</div>
            </div>
            <div class="glow-card" style="padding: 14px 18px;">
                <div style="font-weight: 800; font-size: 13px; color: #38bdf8; margin-bottom: 4px;" data-bm="q_nft">贈送的「萬商廣告系統 1 年使用權」如何開通與使用？</div>
                <div class="high-contrast-text" style="font-size: 12px;" data-bm="a_nft">購買  旗艦合輯後，系統 0 秒自動為您開通 365 天「萬商自助廣告系統」帳號並寄送登入密碼至您的信箱，立即即可自助上架多語系廣告全球曝光！</div>
            </div>
            <div class="glow-card" style="padding: 14px 18px;">
                <div style="font-weight: 800; font-size: 13px; color: #38bdf8; margin-bottom: 4px;" data-bm="q2">25% 聯盟推廣分潤權如何啟用？</div>
                <div class="high-contrast-text" style="font-size: 12px;" data-bm="a2">完成教材或系統購買後，即可透過「會員中心 (Dashboard)」取得您的專屬推廣連結（支援信箱免密碼登入或錢包登入），享有 10% 無限代級差 ＋ 10% 對等匹配 ＋ 5% 全球領袖分紅（合計 25% 推廣分潤）！</div>
            </div>
            <div class="glow-card" style="padding: 14px 18px;">
                <div style="font-weight: 800; font-size: 13px; color: #38bdf8; margin-bottom: 4px;" data-bm="q3">購買後如何下載教材與尋求技術諮詢？</div>
                <div class="high-contrast-text" style="font-size: 12px;" data-bm="a3">支援「信用卡/ATM 刷卡」與「Web3 USDT」雙軌付款！付款成功後系統會自動寄送教材雲端連結至您的信箱，您亦可直接在本區下方「STEP 2」輸入購買信箱一鍵解鎖下載或轉發電郵；同時提供總工程師輔導支援信箱（xyz007tw@gmail.com）協助解答。</div>
            </div>
        </div>
    </div>

    <!-- 5大實戰作品集輪播展示區 (Portfolio Showcase) -->
    <div style="margin-bottom: 36px;">
        <div style="text-align: center; margin-bottom: 18px;">
            <div style="display: inline-block; background: rgba(56, 189, 248, 0.15); border: 1px solid #0284c7; color: #38bdf8; font-size: 11px; font-weight: 800; letter-spacing: 0.1em; padding: 3px 12px; border-radius: 999px; margin-bottom: 6px; text-transform: uppercase;">
                ▶ SYSTEM ARCHITECTURE & PROOFS
            </div>
            <h2 style="font-size: 20px; font-weight: 800; color: #ffffff; margin: 4px 0 6px 0;" data-bm="portfolio_title">
                總工程師實戰成果：5 大商務自動化作品集
            </h2>
            <p style="color: #94a3b8; font-size: 13px; margin: 0;" data-bm="portfolio_sub">
                線上真實營運站點檢驗・點擊任一卡片即可直達線上環境實測
            </p>
        </div>

        <!-- 輪播視窗主體 -->
        <div class="bm-carousel-wrapper">
            <button class="bm-carousel-nav bm-prev" id="bmPortPrev" type="button" aria-label="Previous">❮</button>
            <div class="bm-carousel-track-container">
                <div class="bm-carousel-track" id="bmPortTrack">
                    
                    <!-- 作品 1 -->
                    <a href="https://aitutor.vip/waia" target="_blank" rel="noopener noreferrer" class="bm-slide-card">
                        <div class="bm-slide-img-box">
                            <span class="bm-slide-tag" data-bm="port_t1_tag">萬商自助廣告系統</span>
                            <img src="https://api.microlink.io/?url=https%3A%2F%2Faitutor.vip%2Fwaia&screenshot=true&meta=false&embed=screenshot.url" alt="微享萬商自助廣告系統" loading="lazy" />
                        </div>
                        <div class="bm-slide-info">
                            <div>
                                <div class="bm-slide-title" data-bm="port_t1_title">微享萬商自助廣告系統</div>
                                <div class="bm-slide-desc" data-bm="port_t1_desc">32 站群多語系原生廣告輪播、0 秒自動開通與 365 天全球協播曝光。</div>
                            </div>
                            <div class="bm-slide-link-hint" data-bm="port_link_hint">點擊檢驗線上站點 ↗</div>
                        </div>
                    </a>

                    <!-- 作品 2 -->
                    <a href="https://zylvie.com/1314520/p/free123" target="_blank" rel="noopener noreferrer" class="bm-slide-card">
                        <div class="bm-slide-img-box">
                            <span class="bm-slide-tag" data-bm="port_t2_tag">自來客流量管線</span>
                            <img src="https://api.microlink.io/?url=https%3A%2F%2Fzylvie.com%2F1314520%2Fp%2Ffree123&screenshot=true&meta=false&embed=screenshot.url" alt="AI自來客系統-廣告業配" loading="lazy" />
                        </div>
                        <div class="bm-slide-info">
                            <div>
                                <div class="bm-slide-title" data-bm="port_t2_title">AI自來客系統・廣告業配</div>
                                <div class="bm-slide-desc" data-bm="port_t2_desc">高轉換著陸頁面與自動化篩選過濾器，自動捕捉精準潛在商務商機。</div>
                            </div>
                            <div class="bm-slide-link-hint" data-bm="port_link_hint">點擊檢驗線上站點 ↗</div>
                        </div>
                    </a>

                    <!-- 作品 3 -->
                    <a href="https://zylvie.com/1314520/p/99" target="_blank" rel="noopener noreferrer" class="bm-slide-card">
                        <div class="bm-slide-img-box">
                            <span class="bm-slide-tag" data-bm="port_t3_tag">影音生成引擎</span>
                            <img src="https://api.microlink.io/?url=https%3A%2F%2Fzylvie.com%2F1314520%2Fp%2F99&screenshot=true&meta=false&embed=screenshot.url" alt="AI自編自導自剪短視頻系統" loading="lazy" />
                        </div>
                        <div class="bm-slide-info">
                            <div>
                                <div class="bm-slide-title" data-bm="port_t3_title">AI自編自導自剪短視頻系統</div>
                                <div class="bm-slide-desc" data-bm="port_t3_desc">文案生成、素材配對與短影音程式化剪輯閉環，釋放全自動內容生產力。</div>
                            </div>
                            <div class="bm-slide-link-hint" data-bm="port_link_hint">點擊檢驗線上站點 ↗</div>
                        </div>
                    </a>

                    <!-- 作品 4 -->
                    <a href="https://zylvie.com/1314520/p/168" target="_blank" rel="noopener noreferrer" class="bm-slide-card">
                        <div class="bm-slide-img-box">
                            <span class="bm-slide-tag" data-bm="port_t4_tag">秒級收款與生息</span>
                            <img src="https://api.microlink.io/?url=https%3A%2F%2Fzylvie.com%2F1314520%2Fp%2F168&screenshot=true&meta=false&embed=screenshot.url" alt="AI自來客/收款即發貨/區塊鏈穩生息" loading="lazy" />
                        </div>
                        <div class="bm-slide-info">
                            <div>
                                <div class="bm-slide-title" data-bm="port_t4_title">AI自來客／收款即發貨／穩生息</div>
                                <div class="bm-slide-desc" data-bm="port_t4_desc">全自動化金流、秒級商品發送與 Web3 穩定幣理財協議整合實例。</div>
                            </div>
                            <div class="bm-slide-link-hint" data-bm="port_link_hint">點擊檢驗線上站點 ↗</div>
                        </div>
                    </a>

                    <!-- 作品 5 -->
                    <a href="https://zylvie.com/1314520/p/288" target="_blank" rel="noopener noreferrer" class="bm-slide-card">
                        <div class="bm-slide-img-box">
                            <span class="bm-slide-tag" data-bm="port_t5_tag">雙軌矩陣流量</span>
                            <img src="https://api.microlink.io/?url=https%3A%2F%2Fzylvie.com%2F1314520%2Fp%2F288&screenshot=true&meta=false&embed=screenshot.url" alt="YT影分身流+WP-SEO雙軌流量" loading="lazy" />
                        </div>
                        <div class="bm-slide-info">
                            <div>
                                <div class="bm-slide-title" data-bm="port_t5_title">YT影分身流＋WP-SEO雙軌流量</div>
                                <div class="bm-slide-desc" data-bm="port_t5_desc">YouTube 多語系矩陣搭配 WordPress 深度 SEO 站群，打造雙向公域護城河。</div>
                            </div>
                            <div class="bm-slide-link-hint" data-bm="port_link_hint">點擊檢驗線上站點 ↗</div>
                        </div>
                    </a>

                </div>
            </div>
            <button class="bm-carousel-nav bm-next" id="bmPortNext" type="button" aria-label="Next">❯</button>
        </div>

        <!-- 輪播分頁指示點 -->
        <div class="bm-carousel-dots" id="bmPortDots"></div>
    </div>

    <!-- 底部結帳指引卡片 -->
    <div style="text-align: center; padding: 24px 16px; background: #0f172a; border-radius: 14px; border: 1px solid #334155;">
        <h3 style="font-size: 20px; font-weight: 800; color: #ffffff; margin: 0 0 10px 0;" data-bm="cta_bottom_t">用系統的槓桿，放大好點子的價值</h3>
        <p style="color: #94a3b8; font-size: 13px; margin: 0 0 16px 0;" data-bm="cta_bottom_d">支援【信用卡/ATM 刷卡】與【Web3 USDT】雙軌結帳（含萬商廣告系統 1 年贈送＋雙引擎系統教材＋25% 推廣分潤權）</p>
        <a href="#course-checkout-box" class="checkout-hint-badge" style="margin: 0 auto;">
            <span>👇</span> <span data-bm="footer_direct_hint">立即前往下方 STEP 1 選擇 USDT 或信用卡刷卡完成開通</span>
        </a>
    </div>

</div>

<!-- 雙語切換與輪播互動腳本 -->
<script>
(function() {
    const shortsVideos = {
        zh: "https://www.youtube.com/embed/Xe9IwB5Y0TU",
        en: "https://www.youtube.com/embed/mEN6xEVKnRA"
    };

    const dict = {
        zh: {
            btn_toggle: "🌐 Switch to English",
            hero_badge: "🛡️ 20 年系統架構總工程師 親手打造",
            hero_title_1: "你的一個好點子，",
            hero_title_2: "到底值多少錢？",
            hero_desc: "告別手動苦力！結合「AI 影分身流 ＋ 全自動收款發貨 ＋ 區塊鏈抗通膨協議」，讓靈感轉化為 24 小時為你打工的被動收益飛輪。",
            hero_direct_hint: "請於下方「STEP 1 結帳面板」選擇【信用卡/ATM 刷卡】或【Web3 USDT】即刻解鎖完整教材",
            trust_1: "即刻下載 3 份實戰落地手冊 ＋ 一鍵轉發電郵",
            trust_2: "贈「萬商廣告系統」1 年 (365 天全球曝光)",
            trust_3: "納入 25% 聯盟推廣分潤 (10%級差+10%對等+5%全球分紅)",
            video_title: "60 秒看懂：AI 雙引擎如何全自動運作",
            video_tip: "※ 上方影片隨語系切換自動播放中/英雙語版",
            sympathy_title: "總工程師的同知相惜：與你打造全球 AI-ATM",
            sympathy_p1: "學習 AI 非一日可及，本 AI頂配教材 能使你快速進化，讓 AI 真正助你「省煩、省力、省時」來賺錢不封頂！更重要的是，在此「學習＋實作＋試營」的過程中，我們直接為你注入最強資產底氣 —— 本專案特別加贈「萬商自助廣告系統」1 年（365 天）使用權，付款後 0 秒自動開通並寄送帳號密碼，讓系統自動幫你拓客！推廣本教材更全面納入微享「25% 聯盟推廣分潤制度（10% 無限代級差 ＋ 10% 對等匹配 ＋ 5% 全球領袖分紅）」，一起打造我們的全球 AI-ATM。",
            nft_badge_notice: "🚀 限時重磅升級：贈「萬商自助廣告系統」1 年（365 天全球百站協播曝光）",
            nft_btn_text: "🔥 查看萬商自助廣告系統・32 站群協播細節 →",
            nft_btn_sub: "※ 付款成功後 0 秒自動解鎖全套課程，並同步電郵寄發「萬商廣告系統 1 年」專屬開通信",
            cost_label: "本系統底層運營與算力支撐",
            cost_desc: "涵蓋高效雲端伺服器、AI 矩陣產線、自動化多語系 SEO 工具庫與雙軌金流秒級發貨架構。",
            fuel_label: "學員推廣裂變分潤提撥",
            fuel_desc: "推廣教材與系統皆享最高 25% 聯盟分潤（10% 級差 + 10% 對等 + 5% 全球領袖分紅），成為你源源不絕的創業燃料！",
            pipe_title: "一鍵看懂：全自動雙引擎運作架構",
            pipe_subtitle: "無需複雜程式碼，3 步驟完成被動獲利閉環",
            pipe_s1_t: "流量端：AI 影分身流",
            pipe_s1_d: "透過自動化多語系影音與 SEO 批次產製系統，搭配自來客管線，24 小時不間斷捕捉全球公域流量。",
            pipe_s2_t: "轉化端：USDT 與信用卡秒級發貨",
            pipe_s2_d: "全面支援信用卡/ATM 刷卡與 Web3 USDT 雙軌收款！客戶下單秒級自動寄送教材信件，並支援首頁一鍵轉發電郵。",
            pipe_s3_t: "複利端：區塊鏈護城河",
            pipe_s3_d: "結合萬商自助廣告系統 1 年全球曝光與 25% 聯盟分潤飛輪，讓系統 24H 幫您自動獲客。",
            deliver_title: "實戰交付物：所見即所得",
            deliver_subtitle: "付款 3 秒自動開通雲教室、4 語系下載包、前 10 套名家書與 1 年萬商廣告，絕無虛假包裝",
            d1_tag: "[雲教室＋4 語系下載包 01]",
            d1_t: "AI 頂配 10 大實戰課程（85 講）",
            d1_m: "85 講終身觀看 · 4 語系 PDF / HTML / 源碼 .zip",
            d1_d: "付款 3 秒自動開通 VIP 雲教室終身觀看，並於會員中心一鍵下載繁/簡/英/日 4 語系實戰手冊、互動網頁與實戰源碼資產包。",
            d2_tag: "[名家書櫃自動解鎖 02]",
            d2_t: "前 10 套官方名家雙語電子書",
            d2_m: "10 套專書永久閱讀 · 支援專屬浮水印 PDF 匯出",
            d2_d: "購買 $198 合輯立即於電子書城自動解鎖前 10 套精裝專書（含 Excel 印鈔機、Notion×Canva、AI 短影音、SEO 站群、LINE 貼圖等）。",
            d3_tag: "[流量引擎同步開通 03]",
            d3_t: "萬商廣告系統 1 年權限（365 天）",
            d3_m: "365 天 3x 權重 · 32 ➔ 100 站群文內輪播",
            d3_d: "系統 0 秒同步開通萬商自助廣告通行證並寄送至信箱，學完馬上把自己的商品、服務或推廣連結推上全球站群 24H 自動曝光。",
            faq_title: "常見問題解答 (FAQ)",
            q1: "我沒有深厚程式背景，也能跑得動這套系統嗎？",
            a1: "可以。教材包含專為新手設計的避坑清單，核心管線皆模組化，照手冊設定即可跑通。",
            q_nft: "贈送的「萬商廣告系統 1 年使用權」如何開通與使用？",
            a_nft: "購買  旗艦合輯後，系統 0 秒自動為您開通 365 天「萬商自助廣告系統」帳號並寄送登入密碼至您的信箱，立即即可自助上架多語系廣告全球曝光！",
            q2: "25% 聯盟推廣分潤權如何啟用？",
            a2: "完成教材或系統購買後，即可透過「會員中心 (Dashboard)」取得您的專屬推廣連結（支援信箱免密碼登入或錢包登入），享有 10% 無限代級差 ＋ 10% 對等匹配 ＋ 5% 全球領袖分紅（合計 25% 推廣分潤）！",
            q3: "購買後如何下載教材與尋求技術諮詢？",
            a3: "支援「信用卡/ATM 刷卡」與「Web3 USDT」雙軌付款！付款成功後系統會自動寄送教材雲端連結至您的信箱，您亦可直接在本區下方「STEP 2」輸入購買信箱一鍵解鎖下載或轉發電郵；同時提供總工程師輔導支援信箱（xyz007tw@gmail.com）協助解答。",
            portfolio_title: "總工程師實戰成果：5 大商務自動化作品集",
            portfolio_sub: "線上真實營運站點檢驗・點擊任一卡片即可直達線上環境實測",
            port_link_hint: "點擊檢驗線上站點 ↗",
            port_t1_tag: "萬商自助廣告系統",
            port_t1_title: "微享萬商自助廣告系統",
            port_t1_desc: "32 站群多語系原生廣告輪播、0 秒自動開通與 365 天全球協播曝光。",
            port_t2_tag: "自來客流量管線",
            port_t2_title: "AI自來客系統・廣告業配",
            port_t2_desc: "高轉換著陸頁面與自動化篩選過濾器，自動捕捉精準潛在商務商機。",
            port_t3_tag: "影音生成引擎",
            port_t3_title: "AI自編自導自剪短視頻系統",
            port_t3_desc: "文案生成、素材配對與短影音程式化剪輯閉環，釋放全自動內容生產力。",
            port_t4_tag: "秒級收款與生息",
            port_t4_title: "AI自來客／收款即發貨／穩生息",
            port_t4_desc: "全自動化金流、秒級商品發送與 Web3 穩定幣理財協議整合實例。",
            port_t5_tag: "雙軌矩陣流量",
            port_t5_title: "YT影分身流＋WP-SEO雙軌流量",
            port_t5_desc: "YouTube 多語系矩陣搭配 WordPress 深度 SEO 站群，打造雙向公域護城河。",
            cta_bottom_t: "用系統的槓桿，放大好點子的價值",
            cta_bottom_d: "支援【信用卡/ATM 刷卡】與【Web3 USDT】雙軌結帳（含萬商廣告系統 1 年贈送＋雙引擎系統教材＋25% 推廣分潤權）",
            footer_direct_hint: "立即前往下方 STEP 1 選擇 USDT 或信用卡刷卡完成開通"
        },
        en: {
            btn_toggle: "🌐 切換繁體中文",
            hero_badge: "🛡️ Built by 20-Year Chief Software Architect",
            hero_title_1: "How Much Is Your",
            hero_title_2: "Best Idea Really Worth?",
            hero_desc: "Say goodbye to manual grind. Turn your inspiration into a 24/7 automated revenue engine powered by AI Video Pipeline, Instant Checkout, and Web3 Compounding.",
            hero_direct_hint: "Scroll down to 'STEP 1 Checkout Panel' below to pay via Credit Card or Web3 USDT",
            trust_1: "Instant Access to 3 Practical Manuals + 1-Click Email Forwarding",
            trust_2: "Bonus: 1-Year Global Ad Studio Access (365 Days)",
            trust_3: "Eligible for 25% Viral Affiliate Commission (10% Diff + 10% Match + 5% Pool)",
            video_title: "60-Second Demo: How the AI Dual-Engine Works",
            video_tip: "※ Video dynamically switches between English and Chinese versions",
            sympathy_title: "Chief Engineer's Manifesto: Building the Global AI-ATM Together",
            sympathy_p1: "Mastering AI is a journey. This AI Master Material accelerates your progress to save hassle, effort, and time while unlocking uncapped revenue! To back you with tangible value, this release includes 2 complimentary 'Micro-Share NFTs'. Each NFT provides 180 days of automated AI Inbound System privileges (360 days total), plus full eligibility for our 25% Affiliate Commission Plan (10% Differential + 10% Matching + 5% Global Pool) to fuel your scalable AI-ATM.",
            nft_badge_notice: "🚀 Exclusive Bonus: 1-Year Global Ad Studio Included (365-Day Multilingual Exposure)",
            nft_btn_text: "🔥 Explore Global Ad Studio & 32-Site Network →",
            nft_btn_sub: "※ Instant automated unlock of all 10 courses + 1-year Global Ad Studio credentials sent via email",
            cost_label: "Underlying Operating & Compute Power",
            cost_desc: "Covers cloud servers, AI video matrix pipelines, multilingual SEO automation, and dual-rail instant checkout.",
            fuel_label: "Affiliate Viral Commission Allocation",
            fuel_desc: "Earn up to 25% affiliate commissions (10% Differential + 10% Matching + 5% Global Pool) to power your growth!",
            pipe_title: "Understand the Dual-Engine Architecture",
            pipe_subtitle: "Zero coding hurdles. Close the passive revenue loop in 3 steps.",
            pipe_s1_t: "Traffic: AI Video Pipeline",
            pipe_s1_d: "Automated video generation via Multilingual SEO pipelines, capturing global traffic across 6+ languages 24/7.",
            pipe_s2_t: "Conversion: Credit Card & USDT Instant Delivery",
            pipe_s2_d: "Supports both Credit Card/ATM and Web3 USDT checkout! Instant email delivery upon payment plus 1-click email forwarding.",
            pipe_s3_t: "Compounding: Blockchain Moat",
            pipe_s3_d: "Combined with 1-year Global Ad Studio placement and 25% affiliate commissions for 24/7 compounding growth.",
            deliver_title: "What You'll Get: Tangible Deliverables",
            deliver_subtitle: "Instant 3-second unlock for Cloud Classroom (85 lessons), 4-lang downloads, Top 10 Authority E-Books & 1-Yr Global Ad Studio.",
            d1_tag: "[CLASSROOM + 4-LANG PACK 01]",
            d1_t: "10 Practical AI Master Courses (85 Lessons)",
            d1_m: "Lifetime Access · 4-Lang PDFs / HTML / Source .zip",
            d1_d: "Auto-unlocks VIP Cloud Classroom in 3 seconds plus 1-click downloads of ZH-TW/ZH-CN/EN/JA manuals, interactive readers & source code bundles.",
            d2_tag: "[E-BOOK VAULT UNLOCK 02]",
            d2_t: "Top 10 Official Bilingual Authority E-Books",
            d2_m: "10 Books Lifetime Read · Watermarked PDF Export",
            d2_d: "Instantly unlocks the first 10 flagship bilingual e-books (Excel Money Machine, Notion×Canva, AI Video, SEO Matrix, LINE Stickers & more).",
            d3_tag: "[TRAFFIC ENGINE INCLUDED 03]",
            d3_t: "1-Year Global Ad Studio License (365 Days)",
            d3_m: "365 Days · 3x Priority · 32→100 WP Sites Rotation",
            d3_d: "Zero-second auto-activation emailed straight to you—publish your own products, services or referral links across our global WP network 24/7.",
            faq_title: "Frequently Asked Questions",
            q1: "Do I need a strong coding background to deploy this?",
            a1: "No. The system includes step-by-step troubleshooting guides and ready-made commercial deployment templates.",
            q_nft: "How does the complimentary 1-Year Global Ad Studio access work?",
            a_nft: "Upon purchase, you will receive instructions to claim 2 Micro-Share NFTs. Each unlocks 180 days of AI Inbound System advantages (360 days combined) plus tokenized community rights.",
            q2: "How does the 25% Affiliate Commission Plan work?",
            a2: "Once you purchase, log in to the Member Dashboard (via email or wallet) to grab your referral link and earn up to 25% commissions (10% Differential + 10% Matching + 5% Global Pool).",
            q3: "How do I download the materials and get technical support?",
            a3: "Pay via Credit Card or Web3 USDT! The download link is automatically emailed to you, and you can also unlock or forward it in STEP 2 below. Priority engineer support is available at xyz007tw@gmail.com.",
            portfolio_title: "Architect's Production Case Studies: 5 Automated Systems",
            portfolio_sub: "Live production environments. Click any card to inspect the real deployment.",
            port_link_hint: "Inspect Live Deployment ↗",
            port_t1_tag: "Web3 Crowdfunding",
            port_t1_title: "Global Ad Studio Network",
            port_t1_desc: "Automated multilingual ad broadcasting across 32+ sites with 365-day access.",
            port_t2_tag: "Inbound Funnel",
            port_t2_title: "AI Inbound System & Sponsorships",
            port_t2_desc: "High-conversion landing pages and smart filters, qualifying leads 24/7 on autopilot.",
            port_t3_tag: "Video Engine",
            port_t3_title: "AI Autonomous Video Production",
            port_t3_desc: "End-to-end script generation, asset sourcing & automated rendering pipelines.",
            port_t4_tag: "Instant Delivery",
            port_t4_title: "Inbound / Checkout / Yield Protocol",
            port_t4_desc: "Automated payment routing, sub-second delivery, and Web3 stablecoin yield allocation.",
            port_t5_tag: "Dual Traffic",
            port_t5_title: "YT Video Array + WP SEO Engines",
            port_t5_desc: "Multi-language YouTube channel array coupled with WordPress SEO cluster.",
            cta_bottom_t: "Leverage Systems to Scale Your Value",
            cta_bottom_d: "Supports Credit Card/ATM & Web3 USDT Checkout (Includes 1-Year Global Ad Studio + Dual-Engine Blueprint + 25% Affiliate Rights)",
            footer_direct_hint: "Proceed to STEP 1 below to checkout via USDT or Credit Card"
        }
    };

    const localeHeaderOverrides = {
        'zh-TW': { brand_sub: "AI頂配實戰教材" },
        'zh-CN': {
            brand_sub: "AI顶配实战教材",
            hero_badge: "🛡️ 20 年系统架构总工程师 亲手打造",
            hero_title_1: "你的一个好点子，",
            hero_title_2: "到底值多少钱？",
            hero_desc: "告别手动苦力！结合「AI 影分身流 ＋ 全自动收款发货 ＋ 区块链抗通胀协议」，让灵感转化为 24 小时为你打工的被动收益飞轮。",
            hero_direct_hint: "请于下方「STEP 1 结账面板」选择【信用卡/ATM 刷卡】或【Web3 USDT】即刻解锁完整教材",
            trust_1: "即刻下载 3 份实战落地手册 ＋ 一键转发电邮",
            trust_2: "赠「万商广告系统」1 年 (365 天全球曝光)",
            trust_3: "纳入 25% 联盟推广分润 (10%级差+10%对等+5%全球分红)",
            video_title: "60 秒看懂：AI 双引擎如何全自动运作"
        },
        'en-US': { brand_sub: "AI Master Practical Materials" },
        'ja-JP': {
            brand_sub: "AIマスター実践教材",
            hero_badge: "🛡️ 20年システムアーキテクト総責任者が開発",
            hero_title_1: "あなたの優れたアイデアは、",
            hero_title_2: "一体いくらの価値がありますか？",
            hero_desc: "手作業から解放！「AI動画分身ストリーム ＋ 全自動決済・納品 ＋ Web3複利プロトコル」で24時間自動収益システムを構築。",
            hero_direct_hint: "下の「STEP 1 決済パネル」から【クレジットカード】または【Web3 USDT】で今すぐ教材を解放",
            trust_1: "3冊の実践マニュアル即時ダウンロード ＋ ワンクリックメール転送",
            trust_2: "万商広告システム 1 年分贈呈 (365日利用権)",
            trust_3: "25% アフィリエイト報酬対象 (10%差額+10%マッチング+5%世界分配)",
            video_title: "60秒でわかる：AIデュアルエンジンの全自動稼働"
        },
        'ko-KR': {
            brand_sub: "AI 마스터 실전 교재",
            hero_badge: "🛡️ 20년 경력 수석 시스템 아키텍트 직접 설계",
            hero_title_1: "당신의 훌륭한 아이디어 하나,",
            hero_title_2: "과연 얼마의 가치가 있을까요?",
            hero_desc: "수작업은 이제 그만! 「AI 영상 분신 스트림 + 전자동 결제·발송 + 블록체인 복리 프로토콜」로 24시간 자동 수익 파이프라인을 구축하세요.",
            hero_direct_hint: "아래 「STEP 1 결제 패널」에서 【신용카드】 또는 【Web3 USDT】를 선택해 즉시 교재를 잠금 해제하세요",
            trust_1: "실전 매뉴얼 3종 즉시 다운로드 + 원클릭 이메일 전달",
            trust_2: "글로벌 광고 시스템 1년 이용권 증정 (365일)",
            trust_3: "25% 제휴 마케팅 커미션 포함 (10% 차등+10% 매칭+5% 글로벌 풀)",
            video_title: "60초 핵심 요약: AI 듀얼 엔진 전자동 작동 원리"
        },
        'vi-VN': {
            brand_sub: "Giáo trình Thực chiến AI",
            hero_badge: "🛡️ Được xây dựng bởi Kiến trúc sư trưởng 20 năm kinh nghiệm",
            hero_title_1: "Một ý tưởng tuyệt vời của bạn,",
            hero_title_2: "thực sự đáng giá bao nhiêu?",
            hero_desc: "Tạm biệt làm việc thủ công! Kết hợp 'Luồng Video AI Phân thân + Thanh toán & Giao hàng Tự động + Giao thức Web3', biến ý tưởng thành cỗ máy thu nhập thụ động 24/7.",
            hero_direct_hint: "Chọn 【Thẻ Tín dụng/ATM】 hoặc 【Web3 USDT】 tại Bảng Thanh toán STEP 1 bên dưới để mở khóa ngay",
            trust_1: "Tải ngay 3 Sổ tay Thực chiến + Chuyển tiếp Email 1-Click",
            trust_2: "Tặng 1 năm Hệ thống Quảng cáo Toàn cầu (365 ngày)",
            trust_3: "Hưởng 25% Hoa hồng Liên kết (10% Chênh lệch + 10% Đối ứng + 5% Toàn cầu)",
            video_title: "60 Giây Hiểu Ngay: Cách Hệ thống AI Kép Tự động Vận hành"
        }
    };

    const root = document.getElementById('bigmoney-wrapper');
    if (!root) return;

    function getGlobalLocale() {
        return window.__WEIXIANG_LANG__ || localStorage.getItem('lang') || document.documentElement.lang || 'zh-TW';
    }

    let curLocale = getGlobalLocale();

    function apply(localeCode) {
        curLocale = localeCode || 'zh-TW';
        const isZhLocale = String(curLocale).toLowerCase().includes('zh');
        const baseKey = isZhLocale ? 'zh' : 'en';
        const baseData = dict[baseKey] || dict.zh;
        const overrides = localeHeaderOverrides[curLocale] || {};
        const merged = Object.assign({}, baseData, overrides);

        root.querySelectorAll('[data-bm]').forEach(function(el) {
            const k = el.getAttribute('data-bm');
            if (k && merged[k]) el.textContent = merged[k];
        });

        const selectEl = document.getElementById('bmLangSelect');
        if (selectEl && selectEl.value !== curLocale) {
            selectEl.value = curLocale;
        }

        const iframe = document.getElementById('bmShortsFrame');
        if (iframe && shortsVideos[baseKey]) {
            if (iframe.getAttribute('src') !== shortsVideos[baseKey]) {
                iframe.setAttribute('src', shortsVideos[baseKey]);
            }
        }
    }

    function setupCarousel() {
        const track = document.getElementById('bmPortTrack');
        const prevBtn = document.getElementById('bmPortPrev');
        const nextBtn = document.getElementById('bmPortNext');
        const dotsBox = document.getElementById('bmPortDots');
        if (!track || !prevBtn || !nextBtn || !dotsBox) return;

        const slides = Array.from(track.children);
        let currentIndex = 0;

        function getVisibleCount() {
            return window.innerWidth >= 640 ? 2 : 1;
        }

        function maxIndex() {
            return Math.max(0, slides.length - getVisibleCount());
        }

        function updateDots() {
            dotsBox.innerHTML = '';
            const totalDots = maxIndex() + 1;
            for (let i = 0; i < totalDots; i++) {
                const dot = document.createElement('div');
                dot.className = 'bm-dot' + (i === currentIndex ? ' active' : '');
                dot.addEventListener('click', function() { goTo(i); });
                dotsBox.appendChild(dot);
            }
        }

        function goTo(index) {
            currentIndex = Math.max(0, Math.min(index, maxIndex()));
            if (!slides[0]) return;
            const slideWidth = slides[0].getBoundingClientRect().width + 16;
            track.style.transform = 'translateX(-' + (currentIndex * slideWidth) + 'px)';
            updateDots();
        }

        prevBtn.onclick = function() {
            goTo(currentIndex === 0 ? maxIndex() : currentIndex - 1);
        };

        nextBtn.onclick = function() {
            goTo(currentIndex >= maxIndex() ? 0 : currentIndex + 1);
        };

        window.addEventListener('resize', function() {
            goTo(Math.min(currentIndex, maxIndex()));
        });

        updateDots();
    }

    setTimeout(function() {
        apply(getGlobalLocale());
        setupCarousel();
        const selectEl = document.getElementById('bmLangSelect');
        if (selectEl) {
            selectEl.onchange = function(e) {
                const chosen = e.target.value;
                apply(chosen);
                window.dispatchEvent(new CustomEvent('weixiang-select-lang', { detail: { lang: chosen } }));
            };
        }
        window.addEventListener('weixiang-lang-change', function(e) {
            if (e && e.detail && e.detail.lang) {
                apply(e.detail.lang);
            }
        });
    }, 60);
})();
</script>
<!-- === BIGMONEY.AI 旗艦教材宣傳文案結束 === -->`;

export const BIGMONEY_PROMO_HTML_EN = BIGMONEY_PROMO_HTML_ZH;
