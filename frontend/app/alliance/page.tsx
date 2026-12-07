'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import PayPalButton from '@/components/PayPalButton';
import BuyNFTButton from '@/components/BuyNFTButton';

export default function AllianceLandingPage() {
  const { lang } = useLanguage();
  const isChinese = lang.includes('zh');

  const tiers = [
    {
      pkgId: 201,
      price: 29,
      badge: isChinese ? '團隊體驗包 · 可開 5 套子系統' : 'Starter Team Pack · 5 Sub-Accounts',
      title: isChinese ? '5 套子系統批量開通組' : '5-Seat Team Duplication Pack',
      highlight: false,
      features: isChinese
        ? [
            '✓ 立刻產出 5 組「子系統開通序號」發給下線夥伴（10 秒建好 /go/代碼 預熱頁）',
            '✓ 🔑 團隊長支援「免費 Google 帳號私人 AI 客服 API」：1 人綁定全團 5 套同步啟用（未設定自動隱藏防搶客）',
            '✓ 📚 解鎖 15,000 字「團隊知識庫匯入工坊」：支援 .txt/.md 匯入、AI 一鍵精煉濃縮與即時試問測試',
            '✓ 🎯 知識共享、業績不搶單：下線預熱頁讀團隊知識，但結尾自動帶入「該下線自己的推薦網址」',
            '⚠️ 本方案不含「萬商廣告系統」；各子系統可自行斗內 $15/月 或 $120/年 接入 32➔100 站群',
          ]
        : [
            '✓ Generates 5 activation voucher codes (each rep launches /go/code in 10s)',
            '✓ 🔑 Leader Private Free Google Gemini AI API: bind once to power all 5 seats (auto-hidden when unbound)',
            '✓ 📚 Unlocks 15,000-char Knowledge Base Studio: .txt/.md upload, AI auto-condense & live test sandbox',
            '✓ 🎯 Shared team knowledge, isolated rep payouts: AI closes with each rep’s own affiliate URL',
            '⚠️ Global Ad Studio not included; sub-accounts can donate $15/mo or $120/yr anytime',
          ],
    },
    {
      pkgId: 202,
      price: 150,
      badge: isChinese ? '⭐ 最多團隊長選擇 · 可開 30 套＋自用 1 年廣告' : '⭐ Most Popular · 30 Seats + 1-Yr Leader Ads',
      title: isChinese ? '30 套批發組＋自己 1 年萬商廣告' : '30-Seat Wholesale + 1-Yr Global Ads',
      highlight: true,
      features: isChinese
        ? [
            '✓ 立刻產出 30 組「子系統開通序號」（平均每套僅 $5，含私人 AI 知識庫同步與專屬戰報）',
            '✓ 🔑 領袖用免費 Google 帳號綁定私人 API ➔ 一鍵解鎖 15,000 字知識庫匯入工坊＋30 套 AI 談單同步',
            '✓ 🎁 領袖本人直接開通「萬商廣告系統 1 年（365 天 · 3x 權重）」',
            '✓ 📢 廣告直嵌 32➔100 座 WordPress 每日 100～300 篇 SEO/GEO 長文與導購視頻內輪播！',
            '✓ 其餘 30 套子系統隨時可自行斗內 $15/月 或 $120/年 接入萬商廣告，並享 25% 聯盟分潤',
          ]
        : [
            '✓ Generates 30 activation voucher codes ($5/seat) with synced team AI knowledge base',
            '✓ 🔑 Bind a free Google Gemini API key once to unlock 15k Knowledge Base Studio & AI closing for all 30 reps',
            '✓ 🎁 Leader receives 1 full year (365 days · 3x weight) of Global Ad Studio!',
            '✓ 📢 Ads rotate directly inside 100–300 daily SEO/GEO posts & shoppable videos across 32→100 WP sites',
            '✓ Sub-accounts donate $15/mo or $120/yr anytime for ads + 25% affiliate commissions',
          ],
    },
    {
      pkgId: 203,
      price: 600,
      badge: isChinese ? '👑 旗艦團隊長包 · 開 50 套＋全送 1 個月廣告' : '👑 Flagship Leader · 50 Seats + 1-Mo Ad Trials',
      title: isChinese ? '50 套旗艦組＋自己 1 年＋子套全送 1 月廣告' : '50-Seat Flagship + All Sub-Accounts 1-Mo Ads',
      highlight: false,
      features: isChinese
        ? [
            '✓ 一次開通 50 組「子系統開通序號」供整團複製搶用，領袖一鍵發群 10 秒上線',
            '✓ 🔑 領袖私人 API 驅動全體 50 套：15,000 字 .txt 匯入＋AI 一鍵濃縮知識庫全軍共用、推薦連結各自歸戶',
            '✓ 🎁 領袖本人享「萬商廣告系統黃金版 1 年（8x 高權重）」',
            '✓ 🚀 50 套子系統啟用即各送 1 個月（30 天）萬商廣告體驗（期滿自由斗內 $15/月 或 $120/年 續跑）',
            '✓ 💰 自消費達 $600，系統自動晉升 3% 推廣級差資格',
          ]
        : [
            '✓ Generates 50 activation voucher codes for rapid organization duplication',
            '✓ 🔑 Leader Private Free Google API powers all 50 seats with 15k .txt Knowledge Base & AI auto-condense',
            '✓ 🎁 Leader receives 1-year Gold Global Ad Studio (8x weight)',
            '✓ 🚀 All 50 sub-accounts receive a 1-month (30-day) ad trial on claim (renew $15/mo or $120/yr)',
            '✓ 💰 Instant 3% Affiliate Tier qualification ($600)',
          ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white font-sans">
      <nav className="sticky top-0 z-50 bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-2">
          <Link href="/" className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
            WeiXiang AI
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/go/demo" className="hidden sm:inline-block text-xs sm:text-sm font-bold text-cyan-300 hover:text-cyan-200">
              {isChinese ? '👀 示範頁' : '👀 Demo'}
            </Link>
            <Link
              href="/alliance/claim"
              className="px-3 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 text-xs sm:text-sm font-bold hover:bg-cyan-500/30"
            >
              {isChinese ? '🎟️ 輸入序號開通' : '🎟️ Claim Code'}
            </Link>
            <Link
              href="/alliance/studio"
              className="px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-xs sm:text-sm font-bold hover:bg-emerald-500/30"
            >
              {isChinese ? '🔐 會員工作台' : '🔐 Studio'}
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-12 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-black mb-5">
          {isChinese ? '🤝 適用全球所有傳銷／聯盟分潤團隊 · 批量發卡複製 AI SaaS' : '🤝 UNIVERSAL TEAM DUPLICATION AI SAAS · BATCH LICENSING'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black mb-5 leading-tight">
          {isChinese ? (
            <>
              領袖一次批發 <span className="text-emerald-400">5～50 套同盟子系統</span>，
              <br />
              新人 10 秒貼上推薦網址即刻啟動開發
            </>
          ) : (
            <>
              Unlock <span className="text-emerald-400">5 to 50 Team Sub-Accounts</span>,
              <br />
              Launch Every Rep in 10 Seconds with 1 Referral Link
            </>
          )}
        </h1>
        <p className="text-gray-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed mb-8">
          {isChinese
            ? '專為直銷領袖與聯盟團隊打造的批量複製引擎！購買後立即發放 5～50 組開通序號，下線 10 秒貼上推薦網址即建立專屬預熱頁（/go/代碼），全頁自動隱藏平台按鈕絕不搶客。團隊長只需用「免費 Google 帳號」申請 Gemini API Key（免綁卡可測試）貼入工作台，立刻解鎖「15,000 字知識庫匯入工坊（.txt/.md 上傳＋AI 一鍵濃縮＋即時試問）」並讓全團同步開啟 24H 專屬 AI 談單客服；還可串接 32 ➔ 100 站群 WordPress 萬商廣告，於每日 100～300 篇 SEO／GEO 文案與導購視頻中精準輪播曝光！'
            : 'Built for team leaders and affiliate networks. Issue 5–50 voucher codes so reps launch a clean /go/code funnel in 10 seconds (all platform buttons hidden so zero lead leakage). Leaders simply plug in a free Google Gmail Gemini API key (no credit card needed to test) to unlock a 15,000-char Knowledge Base Studio (.txt/.md import, AI auto-condense & live test sandbox) and switch on 24/7 AI closing across all 5–50 sub-accounts—plus optional Global Ad Studio rotation inside 100–300 daily SEO/GEO posts & shoppable videos across 32→100 WP sites!'}
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <a
            href="#alliance-plans"
            className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-black text-base hover:scale-105 transition-transform"
          >
            {isChinese ? '🚀 選擇團隊批發方案 ($29/$150/$600)' : '🚀 Choose Batch Plan ($29/$150/$600)'}
          </a>
          <Link
            href="/alliance/claim"
            className="px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 font-bold text-base"
          >
            {isChinese ? '🎟️ 已有序號？點此 10 秒開通' : '🎟️ Have a Voucher? Claim Now'}
          </Link>
        </div>

        {/* 4 Core Competitive Advantages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          <div className="rounded-2xl bg-white/[0.04] border border-emerald-400/30 p-5">
            <div className="text-lg font-black text-emerald-300 mb-1.5">
              {isChinese ? '🆓 免費 Google API 即開測' : '🆓 Free Google API Ready'}
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              {isChinese
                ? '領袖用一般免費 Gmail 即可至 Google AI Studio 取得金鑰，3 步驟完成測試啟用（AES-256 加密），未綁定時自動隱藏 AI 按鈕零風險。'
                : 'Use any free Gmail account to get a Gemini API key in 3 steps (AES-256 encrypted). AI widget auto-hides when unbound.'}
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.04] border border-amber-400/30 p-5">
            <div className="text-lg font-black text-amber-300 mb-1.5">
              {isChinese ? '📚 15,000 字知識庫匯入工坊' : '📚 15k Knowledge Base Studio'}
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              {isChinese
                ? '支援 .txt/.md 檔案上傳、4 段黃金話術範本、AI 一鍵精煉濃縮，並附後台即時試問測試窗，導入完馬上檢驗 AI 談單準確率。'
                : 'Upload .txt/.md manuals, use 4-part templates, run AI auto-condense, and verify answers inside the built-in live test sandbox.'}
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.04] border border-cyan-400/30 p-5">
            <div className="text-lg font-black text-cyan-300 mb-1.5">
              {isChinese ? '🛡️ 知識共享・推薦不搶單' : '🛡️ Shared KB, Zero Lead Leak'}
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              {isChinese
                ? '領袖改一次知識庫全團 5～50 套即時同步，但每位下線的 /go/代碼 皆自動隱藏微享官網鈕，且 AI 結尾必帶下線自己的推薦網址！'
                : 'Leader updates sync to all 5–50 reps instantly, while /go/code hides platform links and closes exclusively to each rep’s referral URL.'}
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.04] border border-purple-400/30 p-5">
            <div className="text-lg font-black text-purple-300 mb-1.5">
              {isChinese ? '📢 32➔100 站群萬商廣告' : '📢 32→100 WP Site Ad Pool'}
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              {isChinese
                ? '可無縫串接微享 32➔100 座 WordPress 每日 100～300 篇 SEO/GEO 文案與導購視頻內嵌輪播廣告（$15/月・$120/年），自動補水曝光。'
                : 'Optional plug-in to Global Ad Studio ($15/mo or $120/yr): ads rotate inside 100–300 daily SEO/GEO posts & shoppable videos across 32→100 WP sites.'}
            </p>
          </div>
        </div>
      </section>

      {/* 3 Tiers */}
      <section id="alliance-plans" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.pkgId}
              className={`rounded-3xl p-8 flex flex-col justify-between ${
                tier.highlight
                  ? 'bg-gradient-to-b from-emerald-950/70 via-slate-900 to-slate-950 border-2 border-emerald-400 shadow-[0_0_45px_rgba(16,185,129,0.22)]'
                  : 'bg-white/[0.03] border border-white/10'
              }`}
            >
              <div>
                <div className="text-xs font-black uppercase tracking-wider text-emerald-300 mb-2">
                  {tier.badge}
                </div>
                <h2 className="text-2xl font-black mb-3">{tier.title}</h2>
                <div className="flex items-baseline gap-2 my-5">
                  <span className="text-4xl sm:text-5xl font-black text-white">${tier.price}</span>
                  <span className="text-xs text-gray-400">USD / {isChinese ? '一次開通' : 'one-time'}</span>
                </div>
                <ul className="space-y-3 text-sm text-gray-200 mb-8">
                  {tier.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3">
                <PayPalButton
                  packageId={tier.pkgId}
                  priceInUSDT={tier.price}
                  productType="ALLIANCE_SAAS"
                  productName={`AI 群伙同盟批量版 - ${tier.title} ($${tier.price})`}
                />
                <BuyNFTButton packageId={tier.pkgId} priceInUSDT={tier.price} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
