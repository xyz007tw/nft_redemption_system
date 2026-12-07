# Antigravity (AGY) - 微享 NFT 眾籌發行平台 核心憲法

本文件 (GEMINI.md) 為全代理矩陣之最高指導原則。所有子代理 (Subagents) 與主代理在執行任何腳本修改、產線發佈或除錯時，**必須絕對遵守**以下守則。

---

## 🚫 1. 基礎設施不可變更原則 (CRITICAL RULE)
> **Timestamp:** 2026-09-25

* **絕對守則**：原本已設置好的「微享 NFT (WeiXiang NFT)」基礎功能及程序（包含智能合約互動、PayUni 統一金流、Supabase 資料庫結構、雙引擎極差分潤機制）**皆不改變**。
* **變更核准機制**：若未來任何擴充開發 (如 Phase 2 的 AI 客服、線上家教系統) 需變更或動用到原生基礎部分，**必須提前向總指揮官 (User) 報告，並獲得明確的「同意執行」指示後，方能進行修改**。嚴禁代理擅自重構核心底層。

## 🏗️ 2. 系統架構與技術約定
* **前端框架**：Next.js App Router (使用 TypeScript, TailwindCSS)。
* **Web3 互動**：Wagmi / Viem (嚴禁降級為舊版 ethers.js)。
* **金流系統**：PayUni 信用卡一次性付清 (Credit: 1)。
* **資料庫**：Supabase (所有 API Route 初始化時必須使用 Placeholder Fallback，避免 Next.js 靜態編譯 `status 1` 崩潰)。
* **部署環境**：Render ($7/month Starter) - 確保修改後不會超出 512MB 記憶體編譯限制。

## 🛡️ 3. 新功能擴充備忘 (Phase 2 Backlog)
1. **AI 客服系統**：需使用 `gemini-2.5-flash` 與 Supabase pgvector。
2. **線上家教系統 (Token-Gated)**：需使用 Cloudflare R2 存放資源 (免 Egress Fee)，並遵循「Netflix 全斷模式」的權限管理，搭配「滴水式解鎖 (Drip Content)」與「動態 NFT 憑證變化」。


---

## 🚀 4. 三大 AI SaaS 商業引擎與 PDCA 總體守則 (2026-12-07 正式上線)
1. **第一套｜AI-ATM 電子書出版與自動交付系統 (`/#author-coop` / `/ebook-store` / `/studio`)**：首年 \$990（3 本書＋100% 倒抵）／次年 \$450（100% 倒抵），3 版語系母檔下載與雙站聯合展售，書審 3–7 天與 10 大禁書零退費鐵律。
2. **第二套｜萬商自助廣告協播系統 (`/sponsor` / `/ad-studio`)**：依託 32 ➔ 100 座 WordPress 站群每日自動發佈 100～300 篇多語系 SEO/GEO 長文與可串接導購視頻，商家廣告直接輪播於所有文內；\$15/月、\$120/年 等 5 級方案，到期 1 秒停播，金額 100% 計入買家級差升等業績。
3. **第三套｜AI 群伙同盟批量複製 SaaS (`/alliance` / `/alliance/claim` / `/alliance/studio` / `/go/[code]`)**：\$29（5 套）／\$150（30 套＋領袖 1 年廣告）／\$600（50 套＋領袖 1 年黃金廣告＋每套子系統送 1 個月廣告體驗）；PayPal + USDT 雙金流發卡並持久化於 Supabase（ID `990996`）。
4. **AI 客服統一 `gemini-2.5-flash-lite` ＋ 私人型 API 專屬制**：主站客服統一使用 `gemini-2.5-flash-lite`（關閉 Thinking Tokens）；同盟 `/go/[code]` 採團隊長「私人型 API」切換制（AES-256-GCM 加密儲存、內建 3 步驟教學），未設定時自動隱藏 AI 客服與微享官方按鈕，詳細完整規劃載於 [PDCA_MASTER_PLAN.md](./PDCA_MASTER_PLAN.md)。
