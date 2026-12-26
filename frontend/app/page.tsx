'use client';

import LanguageSwitcher from '@/components/LanguageSwitcher';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import BuyNFTButton from '@/components/BuyNFTButton';
import PayPalButton from '@/components/PayPalButton';
import TutorCourseSection from '@/components/TutorCourseSection';
import VideoShoppableSection from '@/components/VideoShoppableSection';
import FeaturedEBookShowcaseSection from '@/components/FeaturedEBookShowcaseSection';
import { OfficialBlogShowcaseSection } from '@/components/OfficialBlogShowcaseSection';
import { useState, useEffect } from 'react';

export default function Home() {
  const { lang } = useLanguage();
  const isChinese = lang.includes('zh');
  const [packages, setPackages] = useState<any[]>([]);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const refCode = params.get('ref');
    if (refCode) {
      localStorage.setItem('weixiang_referrer', refCode);
    }
  }, []);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch('/api/admin/packages');
        const data = await res.json();
        if (data.success && data.packages && data.packages.length > 0) {
          setPackages(data.packages);
        }
      } catch (e) {
        console.error('Failed to fetch dynamic packages', e);
      }
    };
    fetchPackages();
  }, []);

  const isUserFacingPackage = (p: any) => {
    if (!p) return false;
    if (p.is_active === false) return false;
    if (typeof p.id === 'number' && p.id >= 900000) return false;
    if (typeof p.name_zh === 'string' && p.name_zh.startsWith('__')) return false;
    if (typeof p.discount_text === 'string' && p.discount_text.includes('SYSTEM_')) return false;
    if (typeof p.roi_text === 'string' && (p.roi_text.startsWith('__WX_') || p.roi_text.startsWith('__WXMETA__:'))) return false;
    return true;
  };

  const coursePackages = packages.filter(isUserFacingPackage).filter((p) => p.product_type === 'DIRECT_COURSE');
  const tutorialVideoUrl = isChinese
    ? 'https://www.youtube.com/embed/flO2mSCrSI8'
    : 'https://www.youtube.com/embed/4BfEWd2F014';

  const saasSystems = [
    {
      href: '/ebook-store',
      icon: '📚',
      title: isChinese ? 'AI-ATM 電子書系統' : 'AI-ATM E-Book System',
      desc: isChinese ? '雙語精裝出版與 3 秒自動交付店鋪' : 'Bilingual publishing & instant delivery store',
    },
    {
      href: '/sponsor',
      icon: '📢',
      title: isChinese ? '萬商自助廣告系統' : 'Global Ad Studio',
      desc: isChinese ? '32→100 站 WP 群・日發 100~300 篇 SEO/GEO 文案與導購影音內嵌輪播' : '32→100 WP sites · 100–300 daily SEO/GEO articles & shoppable video ads',
    },
    {
      href: '/alliance',
      icon: '🤝',
      title: isChinese ? 'AI 群伙同盟系統' : 'Team AI-Duplication Hub',
      desc: isChinese ? '批量開 5～50 套・免費 Google API 切換＋15,000 字團隊知識庫工坊' : '5–50 rep funnels · Free Google API switcher + 15k Team Knowledge Base',
    },
    {
      href: '/social-studio',
      icon: '📱',
      title: isChinese ? '社群轉發＋雲端短影音系統' : 'Social Auto & Cloud Reels SaaS',
      desc: isChinese ? '前 7 天免費 ➔ 第 8 天自接 Key 永久用・WP 同步＋雲端短影音直發 Reels/Shorts' : 'Free Forever (7-day AI → BYO Key) · WP Sync + Cloud Reels & YT Shorts',
    },
  ];

  const navItems = [
    { href: '#featured-ebooks', label: isChinese ? '作品範例' : 'Sample Books', external: false },
    { href: '#pricing', label: isChinese ? '方案價格' : 'Pricing', external: false },
    { href: 'https://vip.5208.uk', label: isChinese ? '免費雲教室' : 'Free Classroom', external: true },
  ];

  return (
    <main className="flex min-h-screen w-full max-w-[100vw] overflow-x-hidden flex-col items-center bg-[#0a0a0f] text-white font-sans selection:bg-emerald-500/30">
      {/* 導覽列瘦身：最多 4 個核心項目 + 語系切換 + 會員登入 */}
      <nav className="fixed top-0 left-0 right-0 w-full z-50 bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3.5">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl sm:text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
              WeiXiang AI
            </span>
          </Link>

          {/* Desktop 4-item navigation with 3-in-1 AI Revenue Suite dropdown */}
          <div className="hidden md:flex items-center gap-6">
            <div className="relative group">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-sm font-black text-emerald-300 hover:text-emerald-200 transition-colors py-1 cursor-pointer"
              >
                <span>🚀 {isChinese ? 'AI 變現引擎' : 'AI Revenue Suite'}</span>
                <span className="text-[10px] opacity-80 group-hover:rotate-180 transition-transform">▾</span>
              </button>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-0 top-full pt-2 w-80 z-50">
                <div className="rounded-2xl bg-slate-950/95 backdrop-blur-2xl border border-emerald-400/30 shadow-[0_16px_48px_rgba(0,0,0,0.75)] p-2.5 space-y-1">
                  {saasSystems.map((sys) => (
                    <Link
                      key={sys.href}
                      href={sys.href}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      <span className="text-xl leading-none mt-0.5">{sys.icon}</span>
                      <div>
                        <div className="text-sm font-black text-white">{sys.title}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{sys.desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-gray-300 hover:text-emerald-300 transition-colors"
                >
                  {item.label} ↗
                </a>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-bold text-gray-300 hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              )
            )}
            <a
              href="/social-studio"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-sky-500/20 to-emerald-500/20 hover:from-sky-500/35 hover:to-emerald-500/35 border border-sky-400/50 text-sky-300 hover:text-white text-sm font-black shadow-[0_0_18px_rgba(56,189,248,0.25)] transition-all whitespace-nowrap"
            >
              <span>📱</span>
              <span>{isChinese ? 'AI發文免錢' : 'Free AI Social'}</span>
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher />
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs sm:text-sm font-bold text-white transition-all"
            >
              {isChinese ? '會員登入' : 'Sign In'}
            </Link>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="md:hidden px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-white"
              aria-label="Toggle Menu"
            >
              {mobileNavOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="md:hidden w-full bg-[#0a0a0f]/95 backdrop-blur-2xl border-b border-white/10 px-4 py-3 flex flex-col gap-2">
            <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400 px-2 pt-1">
              🚀 {isChinese ? '四大 AI 變現引擎' : '4 AI Revenue Engines'}
            </div>
            {saasSystems.map((sys) => (
              <Link
                key={sys.href}
                href={sys.href}
                onClick={() => setMobileNavOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-sm font-bold text-emerald-100"
              >
                <span>{sys.icon}</span>
                <span>{sys.title}</span>
              </Link>
            ))}
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={() => setMobileNavOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-bold text-gray-200"
              >
                {item.label} {item.external ? '↗' : ''}
              </a>
            ))}
            <Link
              href="/dashboard"
              onClick={() => setMobileNavOpen(false)}
              className="px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-sm font-bold text-emerald-200"
            >
              {isChinese ? '會員登入 / 推廣後台' : 'Member Dashboard'}
            </Link>
          </div>
        )}
      </nav>

      {/* 1. 首屏（Hero Section）：主力聚焦 AI 頂配教材（一次買斷・拒絕月費疲勞・2026-2027 實戰變現） */}
      <section
        id="hero"
        className="w-full max-w-6xl px-4 sm:px-6 pt-28 sm:pt-36 pb-16 sm:pb-20 flex flex-col items-center text-center relative"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] md:w-[760px] md:h-[760px] bg-emerald-500/15 rounded-full blur-[120px] pointer-events-none -z-10" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 mb-6 text-xs sm:text-sm font-bold text-emerald-300">
          <span>✦</span>
          <span>
            {isChinese
              ? '20 年首席架構師親授 · 2026–2027 AI-ATM 實戰頂配教材 × 四大變現 SaaS'
              : '20-Year Chief Architect · 2026–2027 AI-ATM Master Courses × 4 Revenue SaaS Engines'}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 tracking-tight leading-[1.15] max-w-4xl">
          {isChinese ? (
            <>
              一杯咖啡價 <span className="text-emerald-400">$6 起</span>，把整套
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400">
                AI 頂配實戰教材與 24H 自動變現系統
              </span>{' '}
              搬回家
            </>
          ) : (
            <>
              Start From <span className="text-emerald-400">$6</span> — Own the Complete
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400">
                AI Master Courses &amp; 24/7 Monetization Stack
              </span>
            </>
          )}
        </h1>

        <p className="text-base sm:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
          {isChinese
            ? '拒絕月費訂閱疲勞！全站 10 門實戰課＋4 語系精裝 PDF＋完整源碼「一次買斷、終身擁有」；買全套直接加贈 1～3 年「萬商廣告系統」開跑曝光，付款 3 秒自動開通雲教室！'
            : 'No monthly subscription fatigue! Unlock 10 practical AI courses + 4-language PDFs + source code with one-time lifetime access — plus 1–3 years of Global Ad Studio included in bundles, auto-unlocked in 3 seconds!'}
        </p>

        {/* Primary CTA focused on AI Master Courses */}
        <div className="flex flex-col items-center gap-4">
          <a
            href="#pricing"
            className="px-9 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-lg shadow-[0_0_35px_rgba(16,185,129,0.45)] transition-all transform hover:scale-105"
          >
            {isChinese ? '🎓 立即選購 AI 頂配教材（$6–$19 / $198 / $600） →' : '🎓 Explore AI Master Courses ($6–$19 / $198 / $600) →'}
          </a>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
            <a
              href="https://vip.5208.uk/courses/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 hover:text-cyan-200 transition-colors underline underline-offset-4"
            >
              {isChinese
                ? '🏫 先去雲教室免費試讀 10 門課第 1 講 ↗'
                : '🏫 Preview Lesson 1 Free in Cloud Classroom ↗'}
            </a>
            <span className="text-gray-600">|</span>
            <a
              href="#featured-ebooks"
              className="text-gray-400 hover:text-emerald-300 transition-colors underline underline-offset-4"
            >
              {isChinese
                ? '📚 逛全球名家雙語電子書專售區 →'
                : '📚 Browse Global Curated E-Books →'}
            </a>
          </div>
        </div>

        {/* Quick social proof bar */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl text-center">
          {[
            { num: '$6 起', label: isChinese ? '無痛破冰單門買斷' : 'Starter From $6' },
            { num: '10 門課', label: isChinese ? '49 講＋4 語系 PDF' : '49 Lessons + 4-Lang PDFs' },
            { num: '3 秒', label: isChinese ? '付款自動開通雲教室' : 'Instant Classroom Unlock' },
            { num: '4 大 SaaS', label: isChinese ? '出版・廣告・同盟・社群' : '4 Ready SaaS Engines' },
          ].map((stat) => (
            <div key={stat.label} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-xl sm:text-2xl font-black text-emerald-400">{stat.num}</div>
              <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. 主力變現區（附圖 1 優先）：AI 頂配教材三欄定價（$6-$19 / $198 Most Popular / $600 終身通） */}
      <section id="pricing" className="w-full max-w-7xl px-4 sm:px-6 py-20 border-t border-white/10 scroll-mt-24">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-bold mb-4">
            {isChinese ? '透明定價 · 一次買斷終身使用 · 拒絕月費綁約' : 'TRANSPARENT PRICING · ONE-TIME LIFETIME ACCESS'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black mb-4">
            {isChinese ? '選擇適合你的 AI 頂配教材與自動變現方案' : 'Choose Your AI Master Course & Monetization Plan'}
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            {isChinese
              ? '從 $6 入門單課無痛體驗開始，或直接解鎖 $198 全套旗艦合輯（含熱銷旗艦課＋前面 10 門實戰課終身觀看＋送 1 年萬商廣告）。'
              : 'Start risk-free with a $6–$19 single course, or unlock the $198 Pro Lifetime Bundle including all 10 master courses + 1-year Global Ad Studio.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Plan A: Starter ($6 - $19) */}
          <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-8 flex flex-col justify-between hover:border-white/25 transition-all">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
                {isChinese ? '入門體驗版 · Starter' : 'Starter · Tripwire'}
              </div>
              <h3 className="text-2xl font-black mb-2">
                {isChinese ? '單門實戰課＋電子書' : 'Single Master Course'}
              </h3>
              <div className="flex items-baseline gap-1 my-5">
                <span className="text-4xl sm:text-5xl font-black text-white">$6–$19</span>
                <span className="text-sm text-gray-400">USD / {isChinese ? '單門買斷' : 'one-time'}</span>
              </div>
              <p className="text-sm text-gray-400 mb-6">
                {isChinese
                  ? '適合初次體驗的創作者，用一杯咖啡的價格親身驗證 AI 自動出版與雲教室交付品質。'
                  : 'Perfect for first-time buyers to experience instant automated classroom delivery and bilingual e-book quality.'}
              </p>
              <ul className="space-y-3 text-sm text-gray-300 mb-8">
                <li>✓ {isChinese ? '任選 1 門雲教室實戰課（終身觀看）' : 'Any 1 Cloud Classroom course (Lifetime)'}</li>
                <li>✓ {isChinese ? '附贈該課 4 國語系精裝 PDF 電子書' : 'Includes 4-language PDF e-books'}</li>
                <li>✓ {isChinese ? '線上雙語互動閱讀器＋隨堂源碼包' : 'Interactive bilingual reader + source ZIP'}</li>
                <li>✓ {isChinese ? '付款後 3 秒自動寄信一鍵免密進教室' : 'Instant 3-sec email magic login'}</li>
              </ul>
            </div>
            <a
              href="#tutor-courses"
              className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-center font-bold text-white transition-all"
            >
              {isChinese ? '挑選 $6～$19 單門課程 →' : 'Browse $6–$19 Courses →'}
            </a>
          </div>

          {/* Plan B: Pro ($198 Most Popular) */}
          <div className="rounded-3xl bg-gradient-to-b from-emerald-950/70 via-slate-900 to-slate-950 border-2 border-emerald-400 p-8 flex flex-col justify-between relative shadow-[0_0_50px_rgba(16,185,129,0.22)]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 text-xs font-black tracking-wide uppercase shadow-lg whitespace-nowrap">
              ⭐ {isChinese ? '最多創作者選擇 · Most Popular' : 'Most Popular · Best Value'}
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 mt-2">
                {isChinese ? '創作者主力版 · Pro AI-ATM' : 'Pro · AI-ATM Master Bundle'}
              </div>
              <h3 className="text-2xl font-black mb-2">
                {isChinese ? '熱銷旗艦課＋全部 10 門課全套' : 'Flagship Course + All 10 Courses'}
              </h3>
              <div className="flex items-baseline gap-2 my-5">
                <span className="text-5xl font-black text-emerald-400">$198</span>
                <span className="text-sm text-gray-400 line-through">$389</span>
                <span className="text-xs text-emerald-300 font-bold">USD / {isChinese ? '終身買斷' : 'Lifetime'}</span>
              </div>
              <p className="text-sm text-gray-300 mb-6">
                {isChinese
                  ? '一次解鎖全套 AI-ATM 出版與自動變現體系：含熱銷旗艦新書＋前面 10 門完整實戰課（共 49 講）。'
                  : 'Unlock the complete AI-ATM publishing & monetization stack: bestselling flagship book + all 10 courses (49 lessons).'}
              </p>
              <ul className="space-y-3 text-sm text-gray-200 mb-8">
                <li>✓ <strong>{isChinese ? '全部 10 門實戰課（49 講）終身解鎖' : 'All 10 master courses (49 lessons) lifetime'}</strong></li>
                <li>✓ <strong>{isChinese ? '全套 40 冊 4 語系 PDF 電子書＋10 套源碼' : 'All 40 multilingual PDFs + 10 source packs'}</strong></li>
                <li>✓ <strong>{isChinese ? '🎁 加贈「萬商自助廣告系統」1 年（365 天）使用權' : '🎁 Bonus: 1-Year (365-Day) Global Ad Studio Access'}</strong></li>
                <li>✓ {isChinese ? '熱銷旗艦教材完整版＋自動開通 25% 聯盟分潤' : 'Bestselling flagship book + 25% affiliate eligibility'}</li>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <PayPalButton
                packageId={100}
                priceInUSDT={198}
                productType="DIRECT_COURSE"
                productName={
                  isChinese
                    ? '🏆 全套 10 門課 VIP 終身旗艦合輯 ($198)'
                    : 'VIP 100 | All 10 Courses + Flagship Bundle ($198)'
                }
              />
              <BuyNFTButton packageId={100} priceInUSDT={198} />
            </div>
          </div>

          {/* Plan C: All-Access Lifetime Pass ($600 Set 12) */}
          <div className="rounded-3xl bg-white/[0.03] border border-purple-400/40 p-8 flex flex-col justify-between hover:border-purple-400/70 transition-all">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-purple-300 mb-2">
                {isChinese ? '第 12 套 · 永久免再付費通行證' : 'Set 12 · All-Access Lifetime Pass'}
              </div>
              <h3 className="text-2xl font-black mb-2">
                {isChinese ? '終身全站課程 VIP 通行證' : 'All-Access Lifetime Pass'}
              </h3>
              <div className="flex items-baseline gap-2 my-5">
                <span className="text-4xl sm:text-5xl font-black text-purple-300">$600</span>
                <span className="text-sm text-gray-400">USD / {isChinese ? '一次買斷・永不續費' : 'One-time Forever'}</span>
              </div>
              <p className="text-sm text-gray-300 mb-6">
                {isChinese
                  ? '把 20 年首席架構師現在與未來所有的 AI 實戰課一次買斷！未來全站新課永久免費解鎖。'
                  : 'Never pay for another course again — unlock every current and future AI course, e-book, and source pack forever.'}
              </p>
              <ul className="space-y-3 text-sm text-gray-200 mb-8">
                <li>✓ <strong>{isChinese ? '♾️ 未來雲教室所有新課與新教材永久免費解鎖' : '♾️ All future courses & e-books unlocked free forever'}</strong></li>
                <li>✓ <strong>{isChinese ? '🚀 加贈「萬商自助廣告系統」3 年（1,095 天）高權重曝光' : '🚀 Bonus: 3-Year (1,095-Day) Global Ad Studio (Gold)'}</strong></li>
                <li>✓ {isChinese ? '立即全解鎖現有 10 門課（49 講）＋ 40 冊 PDF ＋ 源碼' : 'Instant access to all 10 current courses & 40 PDFs'}</li>
                <li>✓ <strong>{isChinese ? '💰 自消費達 $600，系統自動晉升 3% 推廣級差資格' : '💰 Instant 3% Affiliate Tier qualification ($600)'}</strong></li>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <PayPalButton
                packageId={112}
                priceInUSDT={600}
                productType="DIRECT_COURSE"
                productName={
                  isChinese
                    ? '👑 教材 12｜終身全站課程 VIP 通行證 ($600)'
                    : 'VIP 112 | All-Access Lifetime Pass ($600)'
                }
              />
              <BuyNFTButton packageId={112} priceInUSDT={600} />
            </div>
          </div>
        </div>
      </section>

      {/* 完整 10 門課 ($6-$19) 與 $198 全套旗艦合輯選課互動區 */}
      <TutorCourseSection courses={coursePackages} />

      {/* 3. 眼見為憑區（附圖 2）：全球名家電子書專售區 ＋「第一套 SaaS：AI-ATM」引導 */}
      <FeaturedEBookShowcaseSection />

      {/* 4. 信任背書區（創辦人故事 + 實戰影音 + 國際金流與安心保障） */}
      <section className="w-full max-w-6xl px-4 sm:px-6 py-20 border-t border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold mb-4">
              {isChinese ? '👑 20 年首席架構師 · 真實系統驗證' : '👑 20-YEAR CHIEF ARCHITECT · PROVEN IN PRODUCTION'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mb-5 leading-tight">
              {isChinese
                ? '為什麼這套系統能幫你把「1 份時間，平行賣向全球」？'
                : 'Built to Turn Your Knowledge into a 24/7 Global Revenue Engine'}
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4 text-sm sm:text-base">
              {isChinese
                ? '我是總工程師 SEN，擁有 20 年商業自動化系統架構經驗。傳統創作者最痛的不是沒有內容，而是「寫完沒人看、有人看沒金流、收了錢還要人工發貨」。'
                : 'I am Chief Architect SEN with 20 years of experience building automated commercial systems. Creators do not fail from lack of ideas — they fail from broken traffic, checkout, and delivery loops.'}
            </p>
            <p className="text-gray-400 leading-relaxed mb-6 text-sm sm:text-base">
              {isChinese
                ? '我們把「AI 出版、多語系 SEO 站群、24H AI 客服與自動化金流發貨」全部整合成一套零門檻系統——無論你在睡覺或上班，AI 員工都在全球幫你成交並秒級交付。'
                : 'We unified AI publishing, multilingual SEO, 24/7 AI support, and automated global checkout into one zero-code system that sells and delivers while you sleep.'}
            </p>

            {/* 金流與保障標章 */}
            <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="px-3 py-1 rounded-lg bg-sky-500/20 border border-sky-400/40 text-sky-200">
                  🅿️ PayPal 全球刷卡
                </span>
                <span className="px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200">
                  💎 Web3 USDT 即時結帳
                </span>
              </div>
              <p className="text-xs text-emerald-300 font-semibold">
                🛡️ {isChinese
                  ? '付款成功 3 秒自動開通雲教室與下載權限 · 7 天滿意安心保障 · 24H AI 客服與專人支援'
                  : 'Instant 3-second automated unlock · 7-day satisfaction guarantee · 24/7 AI & founder support'}
              </p>
            </div>
          </div>

          <div className="w-full aspect-video rounded-3xl overflow-hidden border border-cyan-500/30 shadow-[0_0_40px_rgba(6,182,212,0.2)] bg-black/50">
            <iframe
              width="100%"
              height="100%"
              src={tutorialVideoUrl}
              title="WeiXiang AI Practical Operation Guide"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* 4B. 斗內支持 × 全球百站廣告協播回饋專區（取代原眾籌區塊） */}
      <section
        id="donate-support"
        className="w-full max-w-6xl px-4 sm:px-6 py-20 border-t border-white/10 scroll-mt-24"
      >
        <div className="rounded-3xl bg-gradient-to-br from-rose-950/60 via-slate-900 to-purple-950/60 border border-rose-400/35 p-8 sm:p-12 shadow-[0_0_50px_rgba(244,63,94,0.18)] relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-rose-500/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="relative z-10 text-center max-w-3xl mx-auto mb-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs font-black tracking-wide mb-4">
              {isChinese ? '💖 斗內一下・回您一把｜支持 AI 研發即時回饋計畫' : '💖 DONATE & GET INSTANT GLOBAL EXPOSURE'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mb-4 leading-tight">
              {isChinese
                ? '支持 AI 研發，系統 0 秒回饋您「24H 全球百站廣告協播」'
                : 'Support AI R&D & Unlock 24/7 Global Ad Broadcasting Instantly'}
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              {isChinese
                ? '隨手斗內支持總工程師 SEN 開發免費 AI 工具，系統 0 秒回饋您「萬商自助廣告系統」：目前線上 32 座 WordPress 站群（擴編邁向 100 站 WordPress），每日自動發佈 100～300 篇 SEO／GEO 文案與導購視頻（影片同步串接成導購文案），讓您的輪播廣告直接呈現在每篇被搜尋與 AI 引用的文案之中！'
                : 'Sponsor our free AI tools and unlock Global Ad Studio: 32 live WordPress sites expanding to 100 WP sites, auto-publishing 100–300 daily SEO/GEO articles & shoppable video posts with your native ad cards rotating directly inside every article!'}
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="rounded-2xl bg-black/35 border border-white/10 p-6">
              <div className="text-2xl mb-3">☕</div>
              <h3 className="text-lg font-black text-white mb-2">
                {isChinese ? '$3+ 隨喜請喝珍奶' : '$3+ Buy Us a Boba'}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {isChinese
                  ? '純支持總工程師持續打造零門檻 AI 工具，金額 100% 計入您個人的「級差升等累積業績」，輕鬆累積升級資格。'
                  : 'Pure community support for free AI tools — 100% counts toward your personal affiliate tier qualification.'}
              </p>
            </div>
            <div className="rounded-2xl bg-black/35 border border-rose-400/40 p-6">
              <div className="text-2xl mb-3">🚀</div>
              <h3 className="text-lg font-black text-rose-200 mb-2">
                {isChinese ? '$15 起・0 秒開通萬商廣告' : '$15+ Instant Ad Studio'}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {isChinese
                  ? '付款完成 0 秒自動寄發專屬帳號密碼，立即自助上架多語系廣告卡，直接內嵌進 32→100 座 WordPress 每日 100～300 篇 SEO／GEO 文案與導購影片中輪播曝光！'
                  : 'Zero-second automated activation — rotate multilingual ad cards inside 100–300 daily SEO/GEO articles & shoppable videos across 32→100 WP sites!'}
              </p>
            </div>
            <div className="rounded-2xl bg-black/35 border border-white/10 p-6">
              <div className="text-2xl mb-3">👑</div>
              <h3 className="text-lg font-black text-amber-200 mb-2">
                {isChinese ? '3x～50x SEO/GEO 霸屏曝光' : '3x–50x SEO/GEO Priority'}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {isChinese
                  ? '從星火體驗到萬商至尊型皆可自由選擇，支援 PayPal 全球刷卡與 USDT，廣告原生融入搜尋與 AI 生成推薦長文內，一次斗內立刻啟動。'
                  : 'Flexible tiers from Spark to Supreme placement inside SEO/GEO articles. Supports PayPal and USDT with instant activation.'}
              </p>
            </div>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/sponsor"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-white font-black text-base sm:text-lg shadow-[0_0_30px_rgba(244,63,94,0.45)] transition-all transform hover:scale-105"
            >
              {isChinese ? '💖 立即前往斗內支持・開啟全球曝光 →' : '💖 Go to Donate & Sponsor Hub →'}
            </Link>
          </div>
        </div>
      </section>

      {/* Agency 客製建置與需求單專區 */}
      <VideoShoppableSection />

      {/* 官方 SEO 實戰專欄 */}
      <OfficialBlogShowcaseSection />

      {/* 5. 尾頁引導收口區（附圖 3）：三大 AI SaaS 商業引擎完整分類介紹與直達連結 */}
      <section
        id="saas-hub-footer"
        className="w-full max-w-7xl px-4 sm:px-6 py-20 border-t border-white/10 scroll-mt-24"
      >
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-black tracking-wide mb-4">
            {isChinese
              ? '🚀 四大 AI SaaS 商業引擎總覽 · 2026–2027 全自動快速變現矩陣'
              : '🚀 4 AI SAAS REVENUE ENGINES · 2026–2027 AUTOMATED MONETIZATION SUITE'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-3 leading-tight">
            {isChinese
              ? '學完教材想直接開跑？依需求選擇你的 AI 自動變現系統'
              : 'Ready to Deploy? Choose Your Automated AI Revenue Engine'}
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            {isChinese
              ? '全系列皆採正規商業 SaaS 授權、單一帳號統一歸戶於會員總後台 (/dashboard)，各自獨立開通與付費，完整串聯全站 25% 聯盟分潤飛輪！'
              : 'All 4 SaaS engines unify under one /dashboard account with independent pay-as-you-unlock activation and 25% partner commission eligibility.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* SaaS 01: AI-ATM 知識自動販賣機 */}
          <div className="rounded-3xl bg-gradient-to-b from-pink-950/40 via-slate-900/90 to-slate-950 border border-pink-400/35 p-7 flex flex-col justify-between hover:border-pink-400/70 transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black px-3 py-1 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/40">
                  {isChinese ? '第一套 SaaS · 出版變現' : 'SaaS #1 · Publishing'}
                </span>
                <span className="text-2xl">🏪</span>
              </div>
              <h3 className="text-xl font-black text-white mb-2">
                {isChinese ? 'AI-ATM 知識自動販賣機' : 'AI-ATM Knowledge Vending SaaS'}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-5">
                {isChinese
                  ? '免寫程式、免苦敲鍵盤！AI 一鍵產出 25+ 頁中/英/日 3 版雙語精裝專書，享「微享官網 × 雲教室」雙站聯展與單書 25% 聯盟帶貨；首年 $990（含 3 本書）／次年 $450 全享 100% 倒抵系統費，抵用期每筆實拿 75%！'
                  : 'Generate 25+ page bilingual e-books in 3 editions, list across nft1314.party & vip.5208.uk, and enjoy 100% fee-credit offset ($990 Yr 1 / $450 Yr 2) keeping 75% net!'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10 text-xs font-black">
              <a
                href="#author-coop"
                className="px-3.5 py-2 rounded-xl bg-pink-500 hover:bg-pink-400 text-white transition-colors"
              >
                {isChinese ? '開設 AI-ATM →' : 'Launch AI-ATM →'}
              </a>
              <Link
                href="/ebook-store"
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-pink-200 transition-colors"
              >
                {isChinese ? '雙語書城' : 'Bookstore'}
              </Link>
              <Link
                href="/studio"
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-gray-200 transition-colors"
              >
                {isChinese ? '創作者後台' : 'Studio'}
              </Link>
            </div>
          </div>

          {/* SaaS 02: 萬商自助廣告協播系統 */}
          <div className="rounded-3xl bg-gradient-to-b from-amber-950/40 via-slate-900/90 to-slate-950 border border-amber-400/35 p-7 flex flex-col justify-between hover:border-amber-400/70 transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black px-3 py-1 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/40">
                  {isChinese ? '第二套 SaaS · SEO/GEO 曝光' : 'SaaS #2 · SEO/GEO Ads'}
                </span>
                <span className="text-2xl">📢</span>
              </div>
              <h3 className="text-xl font-black text-white mb-2">
                {isChinese ? '萬商自助廣告協播系統' : 'Global Ad Studio (32→100 WP)'}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-5">
                {isChinese
                  ? '搶佔 2027 AI 搜尋（GEO）紅利！依託 32 ➔ 100 座 WordPress 站群每日自動發佈 100～300 篇多語系文案與導購視頻，您的輪播廣告直嵌在所有 SEO/GEO 文章內容中！斗內 $15/月 或 $120/年（買 8 送 4）0 秒開通、到期自動停播絕不偷扣卡。'
                  : 'Tap 2027 GEO & SEO discovery! Ads rotate directly inside 100–300 daily multilingual articles & shoppable videos across 32→100 WP sites. From $15/mo or $120/yr with zero auto-renewal traps.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10 text-xs font-black">
              <Link
                href="/sponsor"
                className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors"
              >
                {isChinese ? '斗內開通曝光 →' : 'Sponsor & Launch →'}
              </Link>
              <Link
                href="/ad-studio"
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 transition-colors"
              >
                {isChinese ? '萬商廣告後台' : 'Ad Studio'}
              </Link>
            </div>
          </div>

          {/* SaaS 03: AI 群伙同盟批量複製系統 */}
          <div className="rounded-3xl bg-gradient-to-b from-emerald-950/45 via-slate-900/90 to-slate-950 border border-emerald-400/40 p-7 flex flex-col justify-between hover:border-emerald-400/80 transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">
                  {isChinese ? '第三套 SaaS · 團隊批量裂變' : 'SaaS #3 · Team Duplication'}
                </span>
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-black text-white mb-2">
                {isChinese ? 'AI 群伙同盟批量複製系統' : 'Team AI-Duplication SaaS'}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-5">
                {isChinese
                  ? '$29 開 5 套、$150 開 30 套（領袖送 1 年廣告）、$600 開 50 套（每套再送 30 天廣告）！新人 10 秒建好防搶客預熱頁；領袖用免費 Google 帳號 API 即解鎖 15,000 字知識庫工坊（.txt 匯入＋AI 濃縮＋試問窗），全團共用知識不搶業績！'
                  : '$29 (5 seats), $150 (30 seats + 1-yr leader ads), $600 (50 seats + 30-day ad trials each). Free Google API unlocks the 15k Knowledge Base Studio powering all reps with zero lead leakage!'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10 text-xs font-black">
              <Link
                href="/alliance"
                className="px-3.5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 transition-colors"
              >
                {isChinese ? '查看批量方案 →' : 'View Batch Plans →'}
              </Link>
              <Link
                href="/alliance/claim"
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-emerald-200 transition-colors"
              >
                {isChinese ? '序號開通' : 'Claim Code'}
              </Link>
              <Link
                href="/alliance/studio"
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-gray-200 transition-colors"
              >
                {isChinese ? '領袖工作台' : 'Leader Studio'}
              </Link>
            </div>
          </div>

          {/* SaaS 04: 社群轉發小幫手＋雲端短影音暫放區 */}
          <div className="rounded-3xl bg-gradient-to-b from-sky-950/50 via-slate-900/90 to-slate-950 border border-sky-400/40 p-7 flex flex-col justify-between hover:border-sky-400/80 transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-black px-3 py-1 rounded-full bg-sky-500/20 text-sky-200 border border-sky-400/40">
                  {isChinese ? '第四套 SaaS · 站內養粉' : 'SaaS #4 · Social Auto'}
                </span>
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-black text-white mb-2">
                {isChinese ? '社群轉發＋雲端短影音小幫手' : 'Social Auto & Cloud Reels SaaS'}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-5">
                {isChinese
                  ? '前 7 天本家 AI 免費體驗 ➔ 第 8 天自接免費 Google Key 永久免費！付費 $9/月・$95/年解鎖自有 WP 同步與去微享化；$129/年與 $299 多站版內建雲端極速短影音暫放區（1 日自動清），直發 FB/IG Reels 與 YT Shorts！'
                  : 'Free Forever (7-day managed AI → Day 8+ BYO Google Key). Unlock WP sync ($95/yr), Cloud 24h Reels/Shorts staging ($129/yr), or 5-site Business ($299/yr).'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10 text-xs font-black">
              <a
                href="/social-studio"
                className="px-3.5 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 transition-colors"
              >
                {isChinese ? '免費開通 / 試剪 →' : 'Start Free / Try →'}
              </a>
              <Link
                href="/dashboard"
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-200 transition-colors"
              >
                {isChinese ? '統一總後台' : 'Unified Hub'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 結構化頁尾收納區（Footer）：清楚分類連結全站所有業務區塊 */}
      <footer className="w-full bg-white/[0.03] border-t border-white/10 py-14 pb-24 md:pb-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 mb-3">
              WeiXiang AI
            </div>
            <p className="text-xs text-gray-400 leading-relaxed mb-3">
              {isChinese
                ? 'AI 頂配實戰教材 × 四大自動化變現 SaaS 引擎，單一總後台統一歸戶、各自獨立開通，支援 PayPal 全球刷卡與 USDT 即時交付。'
                : 'AI Master Courses × 4 Automated Monetization SaaS Engines. Unified /dashboard hub with instant PayPal & USDT activation.'}
            </p>
            <div className="text-[11px] text-gray-500 space-y-1">
              <div>CTO SEN · xyz007tw@gmail.com</div>
              <div>LINE / WeChat: ceo1314home</div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">{isChinese ? '🎓 AI 頂配教材與學習' : '🎓 Courses & Classroom'}</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#pricing" className="hover:text-emerald-300">{isChinese ? '方案定價（$6–$19 / $198 / $600）' : 'Pricing ($6–$19 / $198 / $600)'}</a></li>
              <li><a href="#tutor-courses" className="hover:text-emerald-300">{isChinese ? '10 門 AI 實戰課程選課區' : 'All 10 Practical AI Courses'}</a></li>
              <li><a href="https://vip.5208.uk/courses/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300">{isChinese ? '免費 AI 雲教室（第 1 講試讀）↗' : 'Free AI Cloud Classroom (Ch.1) ↗'}</a></li>
              <li><a href="https://vip.5208.uk/learning-zone/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300">{isChinese ? '🧭 AI-ATM 實戰百科中心 ↗' : '🧭 AI-ATM Master Encyclopedia ↗'}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">{isChinese ? '🚀 四大 AI SaaS 系統' : '🚀 4 AI SaaS Engines'}</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#author-coop" className="hover:text-pink-300">{isChinese ? '🏪 01｜AI-ATM 電子書自動販賣機' : '🏪 01 | AI-ATM E-Book Vending'}</a></li>
              <li><Link href="/sponsor" className="hover:text-amber-300">{isChinese ? '📢 02｜萬商自助廣告系統 (32➔100站)' : '📢 02 | Global Ad Studio (32→100 WP)'}</Link></li>
              <li><Link href="/alliance" className="hover:text-emerald-300">{isChinese ? '🤝 03｜AI 群伙同盟批量系統' : '🤝 03 | Team AI-Duplication SaaS'}</Link></li>
              <li><a href="/social-studio" className="hover:text-sky-300">{isChinese ? '📱 04｜社群轉發＋雲端短影音小幫手' : '📱 04 | Social Studio + Cloud Reels'}</a></li>
              <li><Link href="/ebook-store" className="hover:text-emerald-300">{isChinese ? '📚 全球名家雙語電子書城' : '📚 Global Bilingual Bookstore'}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">{isChinese ? '💼 分潤、客製與後台' : '💼 Affiliate, Custom & Hub'}</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><Link href="/dashboard" className="hover:text-emerald-300">{isChinese ? '💰 會員中心 / 25% 聯盟分潤' : '💰 Member & 25% Affiliate Hub'}</Link></li>
              <li><a href="#video-shoppable-service" className="hover:text-emerald-300">{isChinese ? '🛠️ AI 系統客製開發與協播專區' : '🛠️ Custom AI Development & Agency'}</a></li>
              <li><Link href="/blog" className="hover:text-emerald-300">{isChinese ? '📝 創客實戰專欄 (/blog)' : '📝 Creator Blog (/blog)'}</Link></li>
              <li><Link href="/redeem" className="hover:text-emerald-300">{isChinese ? '🔑 數位授權序號啟用中心 (/redeem)' : '🔑 License Activation Hub (/redeem)'}</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-white/10 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} WeiXiang AI-ATM · All rights reserved.
        </div>
      </footer>
    </main>
  );
}
