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
      price: 139.95,
      badge: isChinese ? '入門同盟版 · 1x 權重' : 'Starter Alliance · 1x Weight',
      title: isChinese ? '基礎群伙同盟年費版' : 'Starter Affiliate Traffic Plan',
      highlight: false,
      features: isChinese
        ? [
            '✓ 1 組專屬聯盟推薦網址（適用任何傳銷／聯盟連結）',
            '✓ 自動生成個人多語系預熱中繼頁 (/go/你的代碼)',
            '✓ 接入 32 個自媒體 WP 站群文內推薦卡輪播（1x 權重）',
            '✓ 預熱頁內建 24H AI 客服幫你自動談單',
            '✓ 即時曝光與點擊戰報儀表板（365 天使用權）',
          ]
        : [
            '✓ 1 Affiliate / Referral URL (Universal for any program)',
            '✓ Auto-generated multilingual bridge page (/go/your-code)',
            '✓ 32-Site WP native article ad rotation (1x weight)',
            '✓ Built-in 24/7 AI Sales Chatbot on your bridge page',
            '✓ Live Views & Clicks analytics dashboard (365 days)',
          ],
    },
    {
      pkgId: 202,
      price: 180,
      badge: isChinese ? '⭐ 最多團隊選用 · 3x 權重' : '⭐ Most Popular · 3x Weight',
      title: isChinese ? '進階協播同盟年費版' : 'Pro Team Duplication Plan',
      highlight: true,
      features: isChinese
        ? [
            '✓ 可設定 2 組不同聯盟推薦網址輪播測試',
            '✓ 32 個自媒體 WP 站群優先曝光權重（3x 加速）',
            '✓ 專屬預熱頁支援自訂 YouTube 影音＋個人聯絡方式',
            '✓ 同步開通「萬商自助廣告系統」365 天使用權',
            '✓ 享官網 25% 聯盟推廣分潤資格（推薦團隊再賺獎金）',
          ]
        : [
            '✓ Up to 2 affiliate / referral URLs for split testing',
            '✓ 3x priority rotation across 32 WP self-media sites',
            '✓ Custom YouTube embed + personal contact on bridge page',
            '✓ Includes 365-day Global Ad Studio account access',
            '✓ Eligible for 25% software affiliate commissions',
          ],
    },
    {
      pkgId: 203,
      price: 660,
      badge: isChinese ? '👑 領袖霸屏版 · 12x 權重' : '👑 Leader Supreme · 12x Weight',
      title: isChinese ? '旗艦多站霸屏領袖版' : 'Leader Network Supreme Plan',
      highlight: false,
      features: isChinese
        ? [
            '✓ 可同時掛載 5 組聯盟推薦網址（多事業線並進）',
            '✓ 32 站群高頻置頂原生推薦卡（12x 霸屏權重）',
            '✓ 同步開通「萬商自助廣告系統」黃金高階版 365 天',
            '✓ 💰 自消費滿 $600，系統自動晉升 3% 推廣級差資格',
            '✓ 適合傳銷／聯盟團隊長快速複製整團新人業績',
          ]
        : [
            '✓ Up to 5 affiliate URLs across multiple income streams',
            '✓ 12x high-frequency native placement across 32 WP sites',
            '✓ Includes 365-day Gold-tier Global Ad Studio access',
            '✓ 💰 Instant 3% Affiliate Tier qualification ($600+)',
            '✓ Built for team leaders scaling duplication across new reps',
          ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white font-sans">
      <nav className="sticky top-0 z-50 bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <Link href="/" className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
            WeiXiang AI
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/go/demo" className="text-xs sm:text-sm font-bold text-cyan-300 hover:text-cyan-200">
              {isChinese ? '👀 預覽示範頁' : '👀 Live Demo'}
            </Link>
            <Link
              href="/alliance/studio"
              className="px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-xs sm:text-sm font-bold hover:bg-emerald-500/30"
            >
              {isChinese ? '🔐 同盟會員工作台' : '🔐 Member Studio'}
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-12 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-black mb-5">
          {isChinese ? '🤝 適用全球所有傳銷／聯盟分潤制 · AI 群伙同盟獲客 SaaS' : '🤝 UNIVERSAL AFFILIATE & TEAM DUPLICATION AI SAAS'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black mb-5 leading-tight">
          {isChinese ? (
            <>
              只需填入 <span className="text-emerald-400">1 個推薦網址</span>，
              <br />
              立即啟動 32 站群協播＋24H AI 幫你談單
            </>
          ) : (
            <>
              Paste <span className="text-emerald-400">1 Referral Link</span>,
              <br />
              Launch 32-Site Traffic + 24/7 AI Closing
            </>
          )}
        </h1>
        <p className="text-gray-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed mb-8">
          {isChinese
            ? '專為全球訂閱制電商、直銷團隊與聯盟推廣者打造的通用型 AI 複製系統。付款後 0 秒自動開通專屬預熱頁（/go/你的代碼），並將您的推薦連結同步接入微享 32 個自媒體 WP 站群原生推薦卡輪播！'
            : 'Built for affiliate marketers and referral teams worldwide. Paste any referral URL to launch your multilingual bridge page (/go/code) with 24/7 AI chat and automated native ad rotation across 32 WordPress sites.'}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#alliance-plans"
            className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-black text-base hover:scale-105 transition-transform"
          >
            {isChinese ? '🚀 立即選擇同盟方案' : '🚀 Choose Alliance Plan'}
          </a>
          <Link
            href="/go/demo"
            className="px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 font-bold text-base"
          >
            {isChinese ? '👀 先看專屬預熱頁示範 (/go/demo)' : '👀 Preview Demo Bridge Page'}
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
                  <span className="text-xs text-gray-400">USD / {isChinese ? '年 (365天)' : 'year'}</span>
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
                  productName={`AI 群伙同盟 SaaS - ${tier.title} ($${tier.price})`}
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
