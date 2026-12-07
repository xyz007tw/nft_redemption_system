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
            '✓ 立刻產出 5 組「子系統開通序號」發給下線夥伴',
            '✓ 每位下線輸入推薦網址 10 秒建好專屬預熱頁 (/go/代碼)',
            '✓ 支援團隊長切換「私人型 AI 客服 API」（附 3 步驟申請教學，未綁定時自動隱藏）',
            '⚠️ 本方案不含「萬商廣告系統」32 站群協播權限',
            '💡 各子系統皆可自行斗內 $15(1個月) / $120(1年) 啟用全網推流',
          ]
        : [
            '✓ Generates 5 activation voucher codes for your team members',
            '✓ Each member launches a custom bridge page (/go/code) in 10s',
            '✓ Supports Leader Private AI Chatbot API (BYOK with 3-step guide; hidden until bound)',
            '⚠️ Global Ad Studio 32-site rotation not included by default',
            '💡 Each sub-account can independently donate $15/mo or $120/yr for ads',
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
            '✓ 立刻產出 30 組「子系統開通序號」（平均每套僅 $5）',
            '✓ 🎁 領袖本人直接開通「萬商廣告系統 1 年（365 天）」！',
            '✓ 自己推薦頁優先上 32 站群 24H 協播（3x 權重）',
            '✓ 其餘 30 套子系統皆可自行斗內 $15/月 或 $120/年 串接萬商廣告',
            '✓ 享官網 25% 聯盟推廣分潤資格（推薦團隊長再賺獎金）',
          ]
        : [
            '✓ Generates 30 activation voucher codes ($5/seat average)',
            '✓ 🎁 Leader receives 1 full year (365 days) of Global Ad Studio!',
            '✓ 3x priority exposure for leader across 32 WP self-media sites',
            '✓ Sub-accounts unlock 32-site ads anytime via $15/mo or $120/yr donation',
            '✓ Eligible for 25% partner commissions',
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
            '✓ 一次開通 50 組「子系統開通序號」供整團複製搶用',
            '✓ 🎁 領袖本人享「萬商廣告系統黃金版 1 年（8x 高權重）」',
            '✓ 🚀 50 套子系統啟用即各送 1 個月（30 天）萬商廣告體驗！',
            '✓ 期滿後子系統只需自行斗內 $15(1個月) / $120(1年) 即可續跑',
            '✓ 💰 自消費達 $600，系統自動晉升 3% 推廣級差資格',
          ]
        : [
            '✓ Generates 50 activation voucher codes for large teams',
            '✓ 🎁 Leader receives 1-year Gold Global Ad Studio (8x weight)',
            '✓ 🚀 All 50 sub-accounts receive a 1-month (30-day) ad trial on claim!',
            '✓ After trial, sub-accounts renew independently ($15/mo or $120/yr)',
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
            ? '專為直銷領袖與聯盟團隊打造的批量複製引擎！購買後立即發放多組開通序號，下線 10 秒建立專屬預熱頁（/go/代碼），團隊長可於工作台依 3 步驟切換自己的「私人型 Google Gemini AI 客服 API」（未設定時自動隱藏，不抽成、零平台限制）；並可透過 $15/月 或 $120/年 接入「萬商廣告系統」——透過目前 32 座 WordPress 站群（持續擴編至 100 站 WordPress），每日全自動發佈 100～300 篇文案與可串接導購的視頻，讓您的廣告輪播直接呈現在每一篇 SEO／GEO 文案內容中！'
            : 'Built for team leaders and affiliate networks. Issue vouchers so reps launch their own /go/code funnel in 10 seconds, and leaders can switch on their own Private Google Gemini AI Chatbot API in 3 easy steps (auto-hidden when unbound). Plus plug into Global Ad Studio ($15/mo or $120/yr): 32 WordPress sites scaling to 100 WP sites, publishing 100–300 daily SEO/GEO articles & shoppable video posts with your ads rotating directly inside every article!'}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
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
