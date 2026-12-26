'use client';

import { useState, useEffect, useRef } from 'react';
import { useLanguage, Lang } from '@/lib/LanguageContext';
import { LIVEGOOD_PROMO_HTML } from '@/lib/livegoodPromoHtml';
import { AI_FREE365_PROMO_HTML } from '@/lib/aiFree365PromoHtml';
import CustomArchitectureSection from './CustomArchitectureSection';
import HuadryBeautySection from './HuadryBeautySection';
import PayPalButton from './PayPalButton';
import BuyNFTButton from './BuyNFTButton';
import Link from 'next/link';

export default function VideoShoppableSection() {
  const { lang, setLang } = useLanguage();
  const isZh = lang.includes('zh');
  const [copyToast, setCopyToast] = useState<string | null>(null);
  const [activeServiceTab, setActiveServiceTab] = useState<'architecture' | 'shoppable' | 'livegood' | 'free365' | 'beauty'>('architecture');
  const livegoodContainerRef = useRef<HTMLDivElement | null>(null);
  const free365ContainerRef = useRef<HTMLDivElement | null>(null);

  const handleSelectTab = (tab: 'architecture' | 'shoppable' | 'livegood' | 'free365' | 'beauty') => {
    setActiveServiceTab(tab);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/#video-shoppable-service?tab=${tab}`);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleSwitchTab = (e: any) => {
      const targetTab = e?.detail?.tab;
      if (
        targetTab === 'architecture' ||
        targetTab === 'shoppable' ||
        targetTab === 'livegood' ||
        targetTab === 'free365' ||
        targetTab === 'beauty'
      ) {
        setActiveServiceTab(targetTab);
        window.history.replaceState(null, '', `/#video-shoppable-service?tab=${targetTab}`);
      }
    };
    window.addEventListener('weixiang-switch-service-tab', handleSwitchTab);

    // 支援從轉址、外部廣告、短網址跳轉時透過 search 參數或 hash 帶入預設 tab
    const hash = window.location.hash.toLowerCase();
    const params = new URLSearchParams(window.location.search);
    const tabParam = (params.get('tab') || params.get('service') || '').toLowerCase();

    let initialTab: 'architecture' | 'shoppable' | 'livegood' | 'free365' | 'beauty' | null = null;

    if (
      tabParam === 'beauty' ||
      tabParam === 'huadry' ||
      tabParam === '04' ||
      tabParam === 'p01' ||
      hash.includes('beauty') ||
      hash.includes('huadry') ||
      hash.includes('service-04') ||
      hash.includes('tab=beauty')
    ) {
      initialTab = 'beauty';
    } else if (
      tabParam === 'livegood' ||
      tabParam === '02' ||
      hash.includes('livegood') ||
      hash.includes('service-02') ||
      hash.includes('tab=livegood')
    ) {
      initialTab = 'livegood';
    } else if (
      tabParam === 'free365' ||
      tabParam === '03' ||
      hash.includes('free365') ||
      hash.includes('service-03') ||
      hash.includes('tab=free365')
    ) {
      initialTab = 'free365';
    } else if (
      tabParam === 'shoppable' ||
      tabParam === '01' ||
      hash.includes('shoppable') ||
      hash.includes('service-01') ||
      hash.includes('tab=shoppable')
    ) {
      initialTab = 'shoppable';
    } else if (
      tabParam === 'architecture' ||
      hash.includes('tab=architecture') ||
      hash.includes('intake') ||
      hash.includes('architecture')
    ) {
      initialTab = 'architecture';
    }

    if (initialTab) {
      setActiveServiceTab(initialTab);
      // 若帶有參數跳轉進來，自動平滑滾動至該服務區塊
      setTimeout(() => {
        const el = document.getElementById('video-shoppable-service');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 350);
    }

    return () => window.removeEventListener('weixiang-switch-service-tab', handleSwitchTab);
  }, []);

  useEffect(() => {
    const container =
      activeServiceTab === 'livegood'
        ? livegoodContainerRef.current
        : activeServiceTab === 'free365'
        ? free365ContainerRef.current
        : null;
    if (!container) return;

    const scripts = Array.from(container.querySelectorAll('script'));
    scripts.forEach((oldScript) => {
      const newScript = document.createElement('script');
      Array.from(oldScript.attributes).forEach((attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });
      newScript.text = oldScript.textContent || '';
      oldScript.parentNode?.replaceChild(newScript, oldScript);
    });
  }, [activeServiceTab, lang]);

  const langOptions: { code: Lang; name: string }[] = [
    { code: 'zh-TW', name: '繁體中文' },
    { code: 'zh-CN', name: '简体中文' },
    { code: 'en-US', name: 'English' },
    { code: 'ja-JP', name: '日本語' },
    { code: 'ko-KR', name: '한국어' },
    { code: 'vi-VN', name: 'Tiếng Việt' }
  ];

  const handleCopyId = (idText: string, platformName: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(idText).catch(() => {});
    }
    setCopyToast(
      isZh
        ? `✅ 已成功複製 ${platformName} ID：【${idText}】，請直接開啟 App 貼上搜尋加好友！`
        : `✅ Copied ${platformName} ID: [${idText}] to clipboard!`
    );
    setTimeout(() => setCopyToast(null), 5000);
  };

  return (
    <section id="video-shoppable-service" className="w-full max-w-7xl px-3 sm:px-6 py-10 md:py-12 scroll-mt-24 overflow-hidden">
      <div className="bg-[#f8fafc] text-[#1e293b] rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(2,132,199,0.25)] border-2 border-[#0284c7]">
        {/* 頂部導覽工具列 */}
        <div className="bg-[#0f172a] px-6 py-3.5 flex flex-wrap justify-between items-center gap-3 border-b border-white/15">
          <span className="text-[#38bdf8] text-xs md:text-sm font-extrabold tracking-wider">
            ⚡ CTO SEN ARCHITECTURE · CUSTOM SERVICES HUB
          </span>
          <div className="flex items-center gap-3">
            <a
              href="#custom-intake-form"
              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-sky-600 text-white text-xs font-extrabold shadow-md hover:opacity-95 transition-all"
            >
              {lang === 'zh-TW' ? '💬 立即接洽規劃' :
               lang === 'zh-CN' ? '💬 立即接洽规划' :
               lang === 'ja-JP' ? '💬 導入相談・お問い合わせ' :
               lang === 'ko-KR' ? '💬 맞춤형 구축 상담' :
               lang === 'vi-VN' ? '💬 Liên hệ Tư vấn' :
               '💬 Contact CTO'}
            </a>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/25">
              <span className="text-xs">🌐</span>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                aria-label="Select Language"
                className="bg-transparent text-white text-xs font-bold cursor-pointer focus:outline-none"
              >
                {langOptions.map((opt) => (
                  <option key={opt.code} value={opt.code} className="bg-slate-900 text-white">
                    {opt.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 客製化服務三主題切換頁籤 (服務 01：AI影片導購系統 / 服務 02：LiveGood 會員訂閱與 AI 自動化協播 / 服務 03：AI尋客365天攏免錢 $600 全包辦) */}
        <div className="bg-slate-900 px-4 sm:px-6 py-5 border-b border-slate-700">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mb-3">
              <span className="text-xs md:text-sm font-extrabold text-sky-300 flex items-center gap-2">
                <span>🛠️</span>
                {lang === 'zh-TW' ? '請點選欲了解的「客製化建置與合作協播」服務方案：' :
                 lang === 'zh-CN' ? '请点选欲了解的「客制化建置与合作协播」服务方案：' :
                 lang === 'ja-JP' ? 'ご希望の「カスタム構築＆AI自動協播」サービスを選択してください：' :
                 lang === 'ko-KR' ? '원하시는 「맞춤형 구축 및 AI 자동 홍보」 서비스를 선택하세요:' :
                 lang === 'vi-VN' ? 'Chọn dịch vụ 「Xây dựng Tùy chỉnh & Hợp tác AI」:' :
                 'Select a Custom Service or Co-Broadcasting Plan:'}
              </span>
              <span className="text-[11px] font-bold text-amber-300 bg-amber-500/15 border border-amber-400/30 px-3 py-0.5 rounded-full">
                {isZh ? '✨ 點擊下方卡片即可切換服務詳情' : '✨ Click a tab to switch service details'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
              {/* Tab 0: 👑 20年首席架構師 · AI-ATM 自動商業變現系統客製接案 */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => handleSelectTab('architecture')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectTab('architecture')}
                className={`w-full text-left cursor-pointer rounded-2xl p-3.5 border transition-all flex flex-col justify-between gap-2.5 min-w-0 overflow-hidden whitespace-normal ${
                  activeServiceTab === 'architecture'
                    ? 'bg-gradient-to-br from-sky-950 via-indigo-950 to-purple-950 border-sky-400 shadow-[0_0_25px_rgba(56,189,248,0.45)]'
                    : 'bg-slate-800/70 border-slate-700 hover:border-sky-400/50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                      activeServiceTab === 'architecture' ? 'bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950' : 'bg-slate-700 text-slate-300'
                    }`}>
                      {isZh ? '👑 20年首席架構師' : '👑 Chief Architect'}
                    </span>
                    <span className="text-[11px] font-bold text-sky-300">
                      {isZh ? 'AI-ATM 變現接案' : 'AI-ATM Bespoke'}
                    </span>
                  </div>
                  <div className="font-black text-white text-sm leading-snug break-words whitespace-normal">
                    {lang === 'zh-TW' ? 'AI-ATM 自動商業變現系統客製接案' :
                     lang === 'zh-CN' ? 'AI-ATM 自动商业变现系统客制接案' :
                     lang === 'ja-JP' ? 'AI-ATM 自動収益化システム構築・受託開発' :
                     lang === 'ko-KR' ? 'AI-ATM 자동 수익화 시스템 맞춤형 수주 개발' :
                     lang === 'vi-VN' ? 'Kiến Trúc Tự Động AI-ATM & Nhận Dự Án Tùy Chỉnh' :
                     'AI-ATM Bespoke Monetization System & Custom Development'}
                  </div>
                </div>
                <div className="w-full pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm font-black text-amber-300">
                    {isZh ? '專案客製' : 'Bespoke'}
                  </div>
                  <div className="text-[11px] text-sky-300 font-bold">
                    {activeServiceTab === 'architecture' ? (isZh ? '👁️ 當前顯示' : '👁️ Viewing') : (isZh ? '點擊切換 →' : 'View →')}
                  </div>
                </div>
              </div>

              {/* Tab 1: AI 影片導購系統 */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => handleSelectTab('shoppable')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectTab('shoppable')}
                className={`w-full text-left cursor-pointer rounded-2xl p-3.5 border transition-all flex flex-col justify-between gap-2.5 min-w-0 overflow-hidden whitespace-normal ${
                  activeServiceTab === 'shoppable'
                    ? 'bg-gradient-to-br from-sky-900/90 to-blue-900/90 border-sky-400 shadow-[0_0_25px_rgba(56,189,248,0.35)]'
                    : 'bg-slate-800/70 border-slate-700 hover:border-sky-500/50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                      activeServiceTab === 'shoppable' ? 'bg-sky-400 text-slate-950' : 'bg-slate-700 text-slate-300'
                    }`}>
                      {isZh ? '🛒 客製服務 01' : '🛒 Service 01'}
                    </span>
                    <span className="text-[11px] font-bold text-sky-300">
                      {isZh ? 'YT 影分身導購' : 'Shadow Shoppable'}
                    </span>
                  </div>
                  <div className="font-black text-white text-sm leading-snug break-words whitespace-normal">
                    {lang === 'zh-TW' ? '新開發 AI「影片導購系統」客製化建置' :
                     lang === 'zh-CN' ? '新开发 AI「影片导购系统」客制化建置' :
                     lang === 'ja-JP' ? '新開発 AI「動画コマース導線システム」カスタム構築' :
                     lang === 'ko-KR' ? '신규 개발 AI 「비디오 쇼핑 전환 시스템」 맞춤형 구축' :
                     lang === 'vi-VN' ? 'Xây dựng Hệ thống AI 「Video Mua sắm Tự động」' :
                     'Custom AI Video Shoppable System Service'}
                  </div>
                </div>
                <div className="w-full pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm font-black text-amber-400">
                    {isZh ? '$300 USD 起' : 'From $300'}
                  </div>
                  <div className="text-[11px] text-slate-300 font-bold">
                    {activeServiceTab === 'shoppable' ? (isZh ? '👁️ 當前顯示' : '👁️ Viewing') : (isZh ? '點擊切換 →' : 'View →')}
                  </div>
                </div>
              </div>

              {/* Tab 2: LiveGood 會員訂閱與 AI 自動化協播 */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => handleSelectTab('livegood')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectTab('livegood')}
                className={`w-full text-left cursor-pointer rounded-2xl p-3.5 border transition-all flex flex-col justify-between gap-2.5 min-w-0 overflow-hidden whitespace-normal ${
                  activeServiceTab === 'livegood'
                    ? 'bg-gradient-to-br from-purple-900/90 to-indigo-900/90 border-amber-400 shadow-[0_0_25px_rgba(168,85,247,0.4)]'
                    : 'bg-slate-800/70 border-slate-700 hover:border-purple-400/50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                      activeServiceTab === 'livegood' ? 'bg-amber-400 text-slate-950' : 'bg-slate-700 text-slate-300'
                    }`}>
                      {isZh ? '⚡ 客製與協辦 02' : '⚡ Service 02'}
                    </span>
                    <span className="text-[11px] font-bold text-purple-300">
                      {isZh ? '自辦 / 專人協辦' : 'Self / Concierge'}
                    </span>
                  </div>
                  <div className="font-black text-white text-sm leading-snug break-words whitespace-normal">
                    {lang === 'zh-TW' ? 'AI 訂閱制全球商隊｜自動協播與 30 套同盟系統' :
                     lang === 'zh-CN' ? 'AI 订阅制全球商队｜自动协播与 30 套同盟系统' :
                     lang === 'ja-JP' ? 'AI 購読型グローバル展開｜自動協播＆30枠同盟システム' :
                     lang === 'ko-KR' ? 'AI 구독형 글로벌 수익화｜자동 홍보 & 30계정 동맹' :
                     lang === 'vi-VN' ? 'Hệ Thống Đăng Ký Toàn Cầu｜AI Tự Động & 30 Tài Khoản' :
                     'Global Subscription Funnel | AI Co-Broadcasting & 30-Seat Alliance'}
                  </div>
                </div>
                <div className="w-full pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm font-black text-amber-400">
                    $150 批發 / $139.95
                  </div>
                  <div className="text-[11px] text-slate-300 font-bold">
                    {activeServiceTab === 'livegood' ? (isZh ? '👁️ 當前顯示' : '👁️ Viewing') : (isZh ? '點擊切換 →' : 'View →')}
                  </div>
                </div>
              </div>

              {/* Tab 3: AI尋客365天攏免錢 ($660 全包辦) */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => handleSelectTab('free365')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectTab('free365')}
                className={`w-full text-left cursor-pointer rounded-2xl p-3.5 border transition-all flex flex-col justify-between gap-2.5 min-w-0 overflow-hidden whitespace-normal ${
                  activeServiceTab === 'free365'
                    ? 'bg-gradient-to-br from-emerald-900/95 to-teal-900/95 border-emerald-400 shadow-[0_0_25px_rgba(20,184,166,0.45)]'
                    : 'bg-slate-800/70 border-slate-700 hover:border-emerald-400/50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                      activeServiceTab === 'free365' ? 'bg-emerald-400 text-slate-950' : 'bg-slate-700 text-slate-300'
                    }`}>
                      {isZh ? '🚀 客製與協辦 03' : '🚀 Service 03'}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-300">
                      {isZh ? '送$198教材+25%分潤' : 'Incl. $198 Course'}
                    </span>
                  </div>
                  <div className="font-black text-white text-sm leading-snug break-words whitespace-normal">
                    {lang === 'zh-TW' ? 'AI尋客365天攏免錢｜全球網購連鎖店計劃' :
                     lang === 'zh-CN' ? 'AI寻客365天拢免钱｜全球网购连锁店计划' :
                     lang === 'ja-JP' ? 'AI集客365日完全無料｜グローバル連鎖店計画' :
                     lang === 'ko-KR' ? 'AI 모객 365일 무료｜글로벌 체인점 플랜' :
                     lang === 'vi-VN' ? 'AI Tìm Khách 365 Ngày｜Chuỗi Cửa Hàng Toàn Cầu' :
                     'AI 365-Day Free Lead Gen | Global Chain Store Plan'}
                  </div>
                </div>
                <div className="w-full pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm font-black text-amber-400">
                    $660 USD
                  </div>
                  <div className="text-[11px] text-slate-300 font-bold">
                    {activeServiceTab === 'free365' ? (isZh ? '👁️ 當前顯示' : '👁️ Viewing') : (isZh ? '點擊切換 →' : 'View →')}
                  </div>
                </div>
              </div>

              {/* Tab 4: 💄 萬商客集 · AI 全球美業 (花緹生技 × 60天AI純服務陪跑) */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => handleSelectTab('beauty')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSelectTab('beauty')}
                className={`w-full text-left cursor-pointer rounded-2xl p-3.5 border transition-all flex flex-col justify-between gap-2.5 min-w-0 overflow-hidden whitespace-normal ${
                  activeServiceTab === 'beauty'
                    ? 'bg-gradient-to-br from-pink-900/95 via-fuchsia-900/95 to-rose-900/95 border-pink-400 shadow-[0_0_25px_rgba(236,72,153,0.45)]'
                    : 'bg-slate-800/70 border-slate-700 hover:border-pink-400/50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                      activeServiceTab === 'beauty' ? 'bg-pink-400 text-slate-950' : 'bg-slate-700 text-slate-300'
                    }`}>
                      {isZh ? '💄 客製與協辦 04' : '💄 Service 04'}
                    </span>
                    <span className="text-[11px] font-bold text-pink-300">
                      {isZh ? '60天AI純服務+$15協播' : '60-Day AI + $15 Ad'}
                    </span>
                  </div>
                  <div className="font-black text-white text-sm leading-snug break-words whitespace-normal">
                    {lang === 'zh-TW' ? '萬商客集・AI全球美業｜美麗又有全球副業收入' :
                     lang === 'zh-CN' ? '万商客集・AI全球美业｜美丽又有全球副业收入' :
                     lang === 'ja-JP' ? '万商客集・AIグローバル美容｜美しさと世界副業収入' :
                     lang === 'ko-KR' ? '만상객집 · AI 글로벌 뷰티｜아름다움과 글로벌 부업' :
                     lang === 'vi-VN' ? 'AI Làm Đẹp Toàn Cầu｜Đẹp & Thu Nhập Phụ Toàn Cầu' :
                     'Global AI Beauty | Look Great & Earn Global Side Income'}
                  </div>
                </div>
                <div className="w-full pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm font-black text-amber-400">
                    {isZh ? '$0 免費入會' : '$0 Free Join'}
                  </div>
                  <div className="text-[11px] text-pink-200 font-bold">
                    {activeServiceTab === 'beauty' ? (isZh ? '👁️ 當前顯示' : '👁️ Viewing') : (isZh ? '點擊切換 →' : 'View →')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 👑 旗艦服務：20年首席架構師 · AI-ATM 自動商業變現系統客製接案專區 */}
        {activeServiceTab === 'architecture' && (
          <div className="p-4 sm:p-8 bg-slate-100/90">
            <CustomArchitectureSection />
          </div>
        )}

        {/* 主標題區 (客製化服務定位 - 僅在選擇服務 01 時顯示) */}
        {activeServiceTab === 'shoppable' && (
          <>
            <div
              className="text-center px-6 py-10 text-white border-b-4 border-[#0284c7]"
              style={{ background: 'radial-gradient(circle at 50% 0%, #1e293b 0%, #0f172a 85%)' }}
            >
          <div className="inline-block bg-gradient-to-r from-amber-500 to-amber-600 text-white px-4 py-1.5 rounded-full text-xs font-extrabold shadow-lg mb-4">
            {lang === 'zh-TW' ? '企業/品牌客製化建置服務 · 專人架構對接' :
             lang === 'zh-CN' ? '企业/品牌客制化建置服务 · 专人架构对接' :
             lang === 'ja-JP' ? '企業・ブランド向けカスタム開発サービス · 専任アーキテクト対応' :
             lang === 'ko-KR' ? '기업/브랜드 맞춤형 구축 서비스 · 수석 아키텍트 직접 설계' :
             lang === 'vi-VN' ? 'Dịch vụ Xây dựng Hệ thống Tùy chỉnh · Kỹ sư trưởng Trực tiếp Tư vấn' :
             'Custom Enterprise Implementation · Direct CTO Consultation'}
          </div>

          <h2 className="text-2xl md:text-4xl font-black text-white mb-4 leading-tight">
            {lang === 'zh-TW' ? (
              <>
                新開發 AI「<span className="text-[#38bdf8]">影片導購系統</span>」客製化建置
              </>
            ) : lang === 'zh-CN' ? (
              <>
                新开发 AI「<span className="text-[#38bdf8]">影片导购系统</span>」客制化建置
              </>
            ) : lang === 'ja-JP' ? (
              <>
                新開発 AI「<span className="text-[#38bdf8]">動画コマース導線システム</span>」カスタム構築
              </>
            ) : lang === 'ko-KR' ? (
              <>
                신규 개발 AI 「<span className="text-[#38bdf8]">비디오 쇼핑 전환 시스템</span>」 맞춤형 구축
              </>
            ) : lang === 'vi-VN' ? (
              <>
                Xây dựng Hệ thống AI 「<span className="text-[#38bdf8]">Video Mua sắm Tự động</span>」
              </>
            ) : (
              <>
                Custom AI <span className="text-[#38bdf8]">Video Shoppable System</span> Service
              </>
            )}
          </h2>

          <p className="text-sm md:text-base text-slate-300 max-w-3xl mx-auto mb-6 leading-relaxed">
            {lang === 'zh-TW'
              ? '觀看影片直接讓訪客點選，無縫直達您的官網、商城消費或聯盟推薦網址！由 20 年系統架構總工程師團隊為您量身整合官方 YouTube Data API v3，打造全自動化的超強流量變現閉環。'
              : lang === 'zh-CN'
              ? '观看影片直接让访客点选，无缝直达您的官网、商城消费或联盟推荐网址！由 20 年系统架构总工程师团队为您量身整合官方 YouTube Data API v3，打造全自动化的超强流量变现闭环。'
              : lang === 'ja-JP'
              ? '動画視聴中に商品を直接クリックさせ、公式サイト・ECショップ・アフィリエイトリンクへシームレスに誘導！20年の経験を持つシステムアーキテクトチームが公式 YouTube Data API v3 を統合し、24時間全自動の収益化ループを構築します。'
              : lang === 'ko-KR'
              ? '영상을 시청하는 방문자가 화면에서 바로 클릭하여 공식 웹사이트, 쇼핑몰 또는 제휴 링크로 즉시 이동하도록 연결합니다! 20년 경력의 수석 시스템 아키텍트 팀이 공식 YouTube Data API v3를 맞춤형으로 통합하여 24시간 전자동 수익화 루프를 구축해 드립니다.'
              : lang === 'vi-VN'
              ? 'Cho phép người xem nhấp trực tiếp vào sản phẩm ngay trong video để đến thẳng website, cửa hàng hoặc link tiếp thị liên kết của bạn! Đội ngũ Kiến trúc sư 20 năm kinh nghiệm tích hợp YouTube Data API v3 chính thức, xây dựng vòng lặp chuyển đổi tự động 24/7.'
              : 'Turn viewers into customers with direct in-video clicks to your store, website, or affiliate links. Custom-engineered with official YouTube Data API v3 for complete 24/7 marketing automation.'}
          </p>

          {/* 數據亮點標籤列 */}
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-7">
            <div className="bg-white/10 border border-sky-400/30 px-4 py-1.5 rounded-full text-xs md:text-sm text-sky-100">
              {isZh ? (
                <>
                  ⚡ <strong className="text-[#38bdf8]">24H</strong> 自動化導購產線
                </>
              ) : (
                <>
                  ⚡ <strong className="text-[#38bdf8]">24/7</strong> Automated Production
                </>
              )}
            </div>
            <div className="bg-white/10 border border-sky-400/30 px-4 py-1.5 rounded-full text-xs md:text-sm text-sky-100">
              {isZh ? (
                <>
                  🔗 官方 <strong className="text-[#38bdf8]">YouTube Data API v3</strong>
                </>
              ) : (
                <>
                  🔗 Official <strong className="text-[#38bdf8]">YouTube Data API v3</strong>
                </>
              )}
            </div>
            <div className="bg-white/10 border border-sky-400/30 px-4 py-1.5 rounded-full text-xs md:text-sm text-sky-100">
              {isZh ? (
                <>
                  🎯 <strong className="text-[#38bdf8]">1變多</strong> 影分身導購閉環
                </>
              ) : (
                <>
                  🎯 <strong className="text-[#38bdf8]">1-to-Many</strong> Shoppable Loops
                </>
              )}
            </div>
          </div>

          {/* 頂部接洽 CTA 按鈕組 */}
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#shoppable-contact-hub"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-sky-600 text-white font-extrabold text-sm md:text-base shadow-[0_6px_20px_rgba(16,185,129,0.35)] hover:-translate-y-0.5 transition-all border border-emerald-400"
            >
              {isZh
                ? '🤝 預約總工程師客製化評估 (Line / 微信 / 電郵)'
                : '🤝 Book Custom Architecture Consultation'}
            </a>
            <a
              href="#shoppable-custom-plans"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/30 transition-all"
            >
              {isZh ? '📋 查看客製化導入方案規格 ↓' : '📋 View Implementation Tiers ↓'}
            </a>
          </div>
        </div>

        {/* 內容主容器 */}
        <div className="max-w-5xl mx-auto p-6 md:p-10 space-y-10">
          {/* 1. 視頻展示區塊 (16:9 黃金比例) */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-sm text-center">
            <h3 className="text-lg md:text-xl font-extrabold text-slate-900 mb-3">
              {isZh ? '📺 系統實戰運作示範（點擊播放）' : '📺 Live System Demo (Watch Below)'}
            </h3>
            <div className="max-w-2xl mx-auto aspect-video rounded-xl overflow-hidden shadow-lg bg-black">
              <iframe
                width="100%"
                height="100%"
                src={
                  isZh
                    ? 'https://www.youtube.com/embed/PP4LAivRrHY'
                    : 'https://www.youtube.com/embed/9evL1vOMIVc'
                }
                title="AI Video Shoppable System Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* 2. 20年總工程師專業剖析區塊 */}
          <div className="bg-white border-2 border-[#0284c7] rounded-2xl p-6 md:p-8 shadow-md">
            <div className="border-b border-slate-200 pb-4 mb-5">
              <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-2">
                {isZh
                  ? '開口即成片！為您的品牌量身打造 24 小時全自動短影音導購產線'
                  : 'Custom-Built 24/7 Automated AI Video Shoppable Pipeline for Your Brand'}
              </h3>
              <span className="inline-block bg-sky-100 text-[#0369a1] text-xs font-bold px-3 py-1 rounded-md">
                {isZh
                  ? '★ 20年跨領域系統架構與首席工程實戰研發'
                  : '★ Engineered by 20-Year Veteran Chief System Architect'}
              </span>
            </div>

            <p className="text-sm md:text-base text-slate-700 mb-6 leading-relaxed">
              {isZh ? (
                <>
                  本客製化服務將最複雜的自動化底層邏輯（API 調度、自動化工作流、分散式分流）為您的商品量身封裝成「一鍵落地」的商業變現系統。
                  <strong className="text-slate-900">核心思維：不靠單點運氣，靠系統工程！</strong>{' '}
                  就像幫您的網路生意鋪設一條「24小時自動運轉的數位高鐵」，底層程式與伺服器架構由我們幫您規劃建置，您只需專注收單與服務客戶。
                </>
              ) : (
                <>
                  Our custom implementation service encapsulates complex low-level engineering (API orchestration, automated workflows, distributed routing) into a turn-key monetization machine tailored to your products.{' '}
                  <strong className="text-slate-900">
                    Core philosophy: Success is not about algorithmic luck; it&apos;s about system engineering.
                  </strong>{' '}
                  Like a 24/7 high-speed digital railway, we build the backend pipelines so you can focus on closing sales.
                </>
              )}
            </p>

            {/* 深度技術模組說明 */}
            <div className="space-y-4 mb-6">
              {/* 技術 1 */}
              <div className="bg-slate-50 border border-slate-200 border-l-4 border-l-[#0284c7] rounded-xl p-5">
                <h4 className="font-extrabold text-slate-900 text-base md:text-lg mb-2">
                  {isZh
                    ? '🚀 雙軌流量引擎（Shorts + WP-SEO）雙重灌入機制'
                    : '🚀 Dual-Track Traffic Engine (Shorts + WP-SEO)'}
                </h4>
                {isZh ? (
                  <div className="text-sm text-slate-600 space-y-1.5">
                    <p>
                      • <strong className="text-slate-800">軌道一（AI 短影音矩陣）</strong>：快速抓住演算法紅利，瞬間拉高曝光與觸及，在極短時間內將泛流量導入目標頻道。
                    </p>
                    <p>
                      • <strong className="text-slate-800">軌道二（WordPress 自動化 SEO 站群）</strong>：透過 AI 自動產出多語系高品質內容，卡位 Google 等搜尋引擎關鍵字，帶來源源不絕的被動長尾流量。
                    </p>
                    <div className="mt-2.5 bg-blue-50 border border-dashed border-blue-300 rounded-lg p-3 text-blue-900 text-xs md:text-sm">
                      💡 <strong>白話解析：</strong>短影音是「短跑衝刺」（瞬間吸客），WP-SEO 是「馬拉松長跑」（天天有被動流量），兩者合力把精準買家像開水龍頭一樣灌入您的導購頁面！
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-slate-600 space-y-1.5">
                    <p>
                      • <strong className="text-slate-800">Track 1 (AI Shorts Matrix):</strong> Captures immediate algorithmic surges to funnel massive broad traffic to your channel.
                    </p>
                    <p>
                      • <strong className="text-slate-800">Track 2 (WordPress Automated SEO Sites):</strong> AI generates multilingual high-value articles ranking on Google, delivering relentless passive long-tail leads.
                    </p>
                    <div className="mt-2.5 bg-blue-50 border border-dashed border-blue-300 rounded-lg p-3 text-blue-900 text-xs md:text-sm">
                      💡 <strong>In Plain English:</strong> Shorts is your sprint (instant eyeballs), WP-SEO is your marathon (evergreen search traffic). Together, they turn your traffic faucet on full blast.
                    </div>
                  </div>
                )}
              </div>

              {/* 技術 2 */}
              <div className="bg-slate-50 border border-slate-200 border-l-4 border-l-[#0284c7] rounded-xl p-5">
                <h4 className="font-extrabold text-slate-900 text-base md:text-lg mb-2">
                  {isZh
                    ? '🛡️ 外部協流技術：徹底破解 YouTube 限流，加速通過 YPP 獲利門檻'
                    : '🛡️ External Traffic Coordination: Bypass Algorithmic Limits & Fast-Track YPP'}
                </h4>
                {isZh ? (
                  <div className="text-sm text-slate-600 space-y-1.5">
                    <p>
                      • <strong className="text-slate-800">痛點破解</strong>：傳統創作者常因頻道權重不足、受眾標籤混亂，被演算法直接打入冷宮限流。
                    </p>
                    <p>
                      • <strong className="text-slate-800">協流技術突破</strong>：系統透過外部高權重 SEO 與多平台短影音雙向「協流」，將外部真實搜尋意圖與活躍流量精準注入頻道，重新喚醒演算法信任，以穩定數據迅速跨過 YPP 門檻，提早啟動官方廣告分潤！
                    </p>
                  </div>
                ) : (
                  <div className="text-sm text-slate-600 space-y-1.5">
                    <p>
                      • <strong className="text-slate-800">The Problem:</strong> Low channel authority and muddled audience tags trap creators in algorithmic view suppression.
                    </p>
                    <p>
                      • <strong className="text-slate-800">The Fix:</strong> We inject high-authority SEO search intent and multi-platform views back into YouTube. This resets algorithmic trust, rapidly accumulating watch hours to smash YPP thresholds fast.
                    </p>
                  </div>
                )}
              </div>

              {/* 技術 3 */}
              <div className="bg-slate-50 border border-slate-200 border-l-4 border-l-[#0284c7] rounded-xl p-5">
                <h4 className="font-extrabold text-slate-900 text-base md:text-lg mb-2">
                  {isZh
                    ? '⚡ 獨家首創「YT 影分身流」：單一內容 1變多裂變導購技術'
                    : '⚡ Proprietary "YT Shadow Clone Flow": 1-to-Many Shoppable Multiplication'}
                </h4>
                {isZh ? (
                  <div className="text-sm text-slate-600 space-y-1.5">
                    <p>
                      • <strong className="text-slate-800">裂變技術</strong>：利用自動化機制將單一核心內容裂變為多視角、多切角的影分身節點，全面覆蓋不同受眾的搜尋路徑。
                    </p>
                    <p>
                      • <strong className="text-slate-800">多重變現閉環</strong>：突破單一廣告分潤，直接在影分身中無縫嵌入：1. <strong>影片導購（E-commerce）</strong>、2. <strong>官網/購物車引流</strong>、3. <strong>聯盟行銷（Affiliate Links）</strong>。
                    </p>
                    <div className="mt-2.5 bg-blue-50 border border-dashed border-blue-300 rounded-lg p-3 text-blue-900 text-xs md:text-sm">
                      💡 <strong>白話解析：</strong>就像鳴人的影分身術，派出幾十個分身同時幫您在網路上各角落發傳單、展示商品並導流到收銀機，24 小時多管道自動導購！
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-slate-600 space-y-1.5">
                    <p>
                      • <strong className="text-slate-800">Multiplying Reach:</strong> Transforms 1 piece of core content into multi-angle shadow clone nodes covering countless search pathways.
                    </p>
                    <p>
                      • <strong className="text-slate-800">Monetization Loop:</strong> Breaks free from ad pennies by integrating: 1. Video Shoppable Links, 2. Storefront Direct Funnels, 3. High-Ticket Affiliate URLs.
                    </p>
                    <div className="mt-2.5 bg-blue-50 border border-dashed border-blue-300 rounded-lg p-3 text-blue-900 text-xs md:text-sm">
                      💡 <strong>In Plain English:</strong> Like Naruto&apos;s Shadow Clone jutsu—dozens of automated clones distribute flyers and drive checkout clicks 24/7 across every corner of the web!
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 對比方塊 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-red-50 border border-red-200 border-l-4 border-l-red-500 rounded-r-xl p-5">
                <span className="font-extrabold text-red-700 text-sm md:text-base block mb-2">
                  {isZh ? '❌ 傳統自建團隊困境' : '❌ In-House Bottlenecks'}
                </span>
                <ul className="list-disc pl-5 text-xs md:text-sm text-slate-700 space-y-1">
                  {isZh ? (
                    <>
                      <li>
                        <strong>剪輯成本高昂：</strong>聘請剪輯師或逐字調字幕找素材，耗盡預算與精力。
                      </li>
                      <li>
                        <strong>冷宮限流：</strong>頻道缺乏權重，發布幾十支短影音播放量依舊個位數。
                      </li>
                      <li>
                        <strong>無法直接帶貨：</strong>觀眾看完影片不知去哪買，白白流失黃金購買衝動。
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <strong>High Editing Overhead:</strong> Endless hours and budget lost to manual cutting.
                      </li>
                      <li>
                        <strong>Zero Impressions:</strong> Unranked channels suffer zero-view shadowbans.
                      </li>
                      <li>
                        <strong>Broken Conversion:</strong> Viewers watch but have no direct clickable path to buy.
                      </li>
                    </>
                  )}
                </ul>
              </div>

              <div className="bg-green-50 border border-green-200 border-l-4 border-l-green-600 rounded-r-xl p-5">
                <span className="font-extrabold text-green-800 text-sm md:text-base block mb-2">
                  {isZh ? '✅ 總工程師客製化建置方案' : '✅ Our Custom Engineered Solution'}
                </span>
                <ul className="list-disc pl-5 text-xs md:text-sm text-green-900 space-y-1">
                  {isZh ? (
                    <>
                      <li>
                        <strong>專人代建置與調校：</strong>依您的商品特性量身配置 AI 導購與自動化管線。
                      </li>
                      <li>
                        <strong>雙軌破限流：</strong>Shorts 爆發力 + WP-SEO 長尾流量，快速匯聚精準買家。
                      </li>
                      <li>
                        <strong>影分身秒級導購：</strong>影片畫面直接點選商品跳轉官網結帳，轉化率倍增！
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <strong>Turn-Key Custom Setup:</strong> Tailored to your exact product catalog and URLs.
                      </li>
                      <li>
                        <strong>Dual-Track Flow:</strong> Shorts velocity + SEO endurance to beat shadowbans.
                      </li>
                      <li>
                        <strong>Direct Shoppable Loops:</strong> Viewers click products inside the video to checkout!
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>

          {/* 3. 核心技術優勢雙卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 border-t-4 border-t-[#0284c7] shadow-sm">
              <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                {isZh ? '🚀 官方 API 深度客製串接' : '🚀 Official YouTube API v3 Integration'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isZh
                  ? '完整提供官方 YouTube Data API v3 專案串接，支援自動化影片上傳、精確配置自訂標題、多語標籤與商品導購錨點設定，解放您的行銷人力。'
                  : 'Fully certified YouTube Data API v3 integration enabling hands-off automatic uploads, multilingual metadata, and high-converting shoppable product hooks.'}
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 border-t-4 border-t-[#0284c7] shadow-sm">
              <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                {isZh ? '🎁 專案贈送 13 個月 AI 自來客系統' : '🎁 Bonus 13-Month AI Autopilot Service'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isZh
                  ? '凡委託客製化導入方案，即享高達 13 個月（一年期加贈 1 個月）「AI-自來客系統服務」，全天候自動化排程發佈，持續放大您的自然搜尋長尾流量。'
                  : 'Every custom implementation plan includes 13 full months of our AI Autopilot System service, keeping your brand active and pumping in consistent organic leads.'}
              </p>
            </div>
          </div>

          {/* 4. 客製化導入方案與預算參考 */}
          <div id="shoppable-custom-plans" className="scroll-mt-24">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 text-center mb-2">
              {isZh ? '客製化導入方案與預算參考' : 'Custom Implementation Tiers & Budget Guide'}
            </h3>
            <p className="text-xs md:text-sm text-slate-500 text-center mb-6">
              {isZh
                ? '※ 本服務採「專人一對一需求評估與客製建置」，請依您欲上線的導購商品數量選擇適合規模並聯繫總工程師接洽：'
                : '※ All plans are custom-configured for your brand. Select a tier below to schedule a direct consultation with our Chief Architect:'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* 啟動方案 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between text-center hover:-translate-y-1 transition-all">
                <div>
                  <h4 className="text-lg font-extrabold text-slate-900">
                    {isZh ? '啟動客製方案' : 'Startup Custom Plan'}
                  </h4>
                  <div className="text-2xl font-black text-slate-900 my-3">
                    {isZh ? '$8,880 TWD' : '$300 USD'}
                    <div className="text-xs font-normal text-slate-500 mt-0.5">
                      {isZh ? '(約 $300 USD)' : '($8,880 TWD)'}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 font-semibold mb-3">
                    {isZh ? '首次含系統建置費 $2,880 ($96) + 1件導購商品' : 'Includes $96 Setup + 1 Shoppable Product'}
                  </p>
                  <p className="text-xs text-slate-600">
                    {isZh ? (
                      <>
                        後續擴充單件：<br />
                        <strong>$6,000 TWD ($198 USD)</strong> / 件
                      </>
                    ) : (
                      <>
                        Additional items:<br />
                        <strong>$198 USD ($6,000 TWD)</strong> / item
                      </>
                    )}
                  </p>
                </div>
                <a
                  href="#shoppable-contact-hub"
                  className="mt-4 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-[#0284c7] text-white text-xs font-bold transition-colors block"
                >
                  {isZh ? '💬 接洽此方案' : '💬 Inquire Startup Plan'}
                </a>
              </div>

              {/* 超值方案 */}
              <div className="bg-white p-6 rounded-2xl border-2 border-[#0284c7] shadow-md flex flex-col justify-between text-center relative hover:-translate-y-1 transition-all">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0284c7] text-white text-[11px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap">
                  {isZh ? '★ 免收建置費' : '★ Free Setup'}
                </span>
                <div>
                  <h4 className="text-lg font-extrabold text-slate-900">
                    {isZh ? '超值客製方案 (6件)' : 'Value Plan (6 Items)'}
                  </h4>
                  <div className="text-2xl font-black text-slate-900 my-3">
                    {isZh ? '$30,000 TWD' : '$990 USD'}
                    <div className="text-xs font-normal text-slate-500 mt-0.5">
                      {isZh ? '(約 $990 USD)' : '($30,000 TWD)'}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 font-semibold mb-3">
                    {isZh ? '平均單件僅：$5,000 TWD ($168 USD)' : 'Only $168 USD ($5,000 TWD) / item'}
                  </p>
                  <p className="text-xs font-bold text-[#0284c7]">
                    {isZh ? '★ 滿額免收 $96 (2,880元) 建置費' : '★ $96 Setup Fee Fully Waived'}
                  </p>
                </div>
                <a
                  href="#shoppable-contact-hub"
                  className="mt-4 w-full py-2.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold transition-colors block"
                >
                  {isZh ? '🔥 預約超值方案評估' : '🔥 Inquire Value Plan'}
                </a>
              </div>

              {/* 專業方案 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between text-center hover:-translate-y-1 transition-all">
                <div>
                  <h4 className="text-lg font-extrabold text-slate-900">
                    {isZh ? '專業客製方案 (20件)' : 'Pro Plan (20 Items)'}
                  </h4>
                  <div className="text-2xl font-black text-slate-900 my-3">
                    {isZh ? '$90,000 TWD' : '$2,880 USD'}
                    <div className="text-xs font-normal text-slate-500 mt-0.5">
                      {isZh ? '(約 $2,880 USD)' : '($90,000 TWD)'}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 font-semibold mb-3">
                    {isZh ? '單件大幅降至：$4,500 TWD ($150 USD)' : 'Reduced to $150 USD ($4,500 TWD) / item'}
                  </p>
                  <p className="text-xs font-bold text-[#0284c7]">
                    {isZh ? '★ 滿額免收 $96 (2,880元) 建置費' : '★ $96 Setup Fee Fully Waived'}
                  </p>
                </div>
                <a
                  href="#shoppable-contact-hub"
                  className="mt-4 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-[#0284c7] text-white text-xs font-bold transition-colors block"
                >
                  {isZh ? '💬 接洽專業方案' : '💬 Inquire Pro Plan'}
                </a>
              </div>

              {/* 企業買斷 */}
              <div className="bg-white p-6 rounded-2xl border-2 border-amber-500 shadow-sm flex flex-col justify-between text-center hover:-translate-y-1 transition-all">
                <div>
                  <h4 className="text-lg font-extrabold text-amber-600">
                    {isZh ? '企業旗艦專案 (100件)' : 'Enterprise (100 Items)'}
                  </h4>
                  <div className="text-2xl font-black text-slate-900 my-3">
                    {isZh ? '$300,000 TWD' : '$9,900 USD'}
                    <div className="text-xs font-normal text-slate-500 mt-0.5">
                      {isZh ? '(約 $9,900 USD)' : '($300,000 TWD)'}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 font-semibold mb-3">
                    {isZh ? '成本極致價：每件 $3,000 TWD ($99 USD)' : 'Ultimate Cost: $99 USD ($3,000 TWD) / item'}
                  </p>
                  <p className="text-xs font-bold text-[#0284c7]">
                    {isZh ? '★ 滿額免收 $96 (2,880元) 建置費' : '★ $96 Setup Fee Fully Waived'}
                  </p>
                </div>
                <a
                  href="#shoppable-contact-hub"
                  className="mt-4 w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors block"
                >
                  {isZh ? '👑 預約企業專案接洽' : '👑 Inquire Enterprise'}
                </a>
              </div>
            </div>
          </div>

          {/* 5. 彈性升級與合約權益保障 */}
          <div className="bg-blue-50 border border-blue-200 border-l-4 border-l-[#0284c7] rounded-r-xl p-6 text-sm text-slate-700">
            <h4 className="font-extrabold text-slate-900 text-base mb-2">
              {isZh ? '📜 客製化彈性升級與合約權益保障' : '📜 Flexible Upgrades & Service Guarantees'}
            </h4>
            <ul className="list-disc pl-5 space-y-1.5">
              {isZh ? (
                <>
                  <li>
                    <strong>一個月彈性調整：</strong>系統上線 1 個月內可隨時更換或擴充「上線導購商品數」，僅需補足差額即可無痛升級。
                  </li>
                  <li>
                    <strong>客製頻率升級：</strong>可依您的行業特性與業務需求，量身商議升級「AI 自來客系統」的每日排程發布頻率。
                  </li>
                  <li>
                    <strong>超值 13 個月上線期：</strong>合約基本期為一年，我們主動延長贈送 1 個月系統調校與運行期，<strong>實際可上線運作時間長達 13 個月</strong>！
                  </li>
                  <li>
                    <strong>建置費減免規則：</strong>一般首次設置費為 2,880 元 ($96 美元)。凡單次委託達 3 萬元 ($990 美元) 以上方案即享有「免收建置費」優惠。
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <strong>1-Month Flexibility:</strong> Adjust or expand your active product slots within the first month by simply paying the tier difference.
                  </li>
                  <li>
                    <strong>Custom Posting Cadence:</strong> Upgrade your AI Autopilot System publishing frequency through tailored consultation.
                  </li>
                  <li>
                    <strong>Extended 13-Month Term:</strong> Although nominally a 1-year contract, you receive <strong>13 full months of live operational uptime</strong>.
                  </li>
                  <li>
                    <strong>Setup Fee Policy:</strong> Standard setup is $96 USD ($2,880 TWD). Custom plans at or above $990 USD ($30,000 TWD) <strong>fully waive this setup fee</strong>.
                  </li>
                </>
              )}
            </ul>
          </div>
          </div>
          </>
        )}

        {/* 服務 02：全球網購訂閱制商隊 + $150 AI 群伙同盟系統 (保留 ?tab=livegood 相容性) */}
        {activeServiceTab === 'livegood' && (
          <div id="livegood" className="p-4 md:p-8 bg-slate-100 scroll-mt-24 space-y-6">
            {/* 🚀 優化宣傳文案 + $150 AI 群伙同盟批量版 (開 30 套 + 自用 1 年萬商廣告) 直接開通卡 */}
            <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 text-white p-6 sm:p-8 border-2 border-amber-400 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-3">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black">
                    {isZh
                      ? '🤝 專屬團長加速｜只需 1 個推薦網址，整團 30 人自動獲客'
                      : '🤝 Team Leader Accelerator | 30 Sub-Accounts + 1-Yr Leader Ads'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black leading-tight">
                    {isZh
                      ? '$150 AI 群伙同盟批量系統｜開 30 套子系統 ＋ 自己免費享 1 年萬商廣告'
                      : '$150 Team Wholesale Pack | 30 Sub-Accounts + 1-Year Global Ad Studio'}
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {isZh
                      ? '經營全球網購會員訂閱或聯盟事業，自己單打獨鬥太慢！立刻啟動 $150 批發組：產出 30 組序號讓每位下線 10 秒建好防搶客預熱頁；領袖只需用「免費 Google 帳號」貼上 Gemini API Key，即解鎖 15,000 字團隊知識庫工坊（.txt/.md 上傳＋AI 一鍵濃縮＋即時試問），讓 30 位夥伴共用組織知識庫卻各自綁定自己的推薦網址不搶單！另直接贈送領袖「萬商廣告系統 1 年（365 天）」——於 32➔100 座 WordPress 每日 100～300 篇 SEO／GEO 文案與導購視頻內全天候輪播吸客！'
                      : 'Unlock 30 rep vouchers ($5/seat) plus 1-year Global Ad Studio (32→100 WP sites publishing 100–300 daily SEO/GEO posts & shoppable videos). Bind a free Google account Gemini API key once to unlock the 15,000-char Knowledge Base Studio (.txt upload, AI auto-condense & live test) synced across all 30 reps while preserving each rep’s own affiliate link!'}
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs font-bold text-amber-200">
                    <span className="px-3 py-1 rounded-lg bg-white/10">✓ 30 套預熱頁（防搶客不漏單）</span>
                    <span className="px-3 py-1 rounded-lg bg-white/10">✓ 免費 Google API ＋ 15k 知識庫匯入</span>
                    <span className="px-3 py-1 rounded-lg bg-white/10">✓ 領袖自用 1 年萬商廣告 (365天)</span>
                    <span className="px-3 py-1 rounded-lg bg-white/10">✓ 子系統自由斗內 $15/月・$120/年</span>
                  </div>
                </div>
                <div className="lg:col-span-5 bg-black/45 border border-white/15 rounded-2xl p-5 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-bold text-amber-300">Pkg 202｜30 套批發同盟系統</span>
                    <span className="text-3xl font-black text-white">$150 <span className="text-xs font-normal text-gray-400">USD</span></span>
                  </div>
                  <PayPalButton
                    packageId={202}
                    priceInUSDT={150}
                    productType="ALLIANCE_SAAS"
                    productName="AI 群伙同盟批量版 - 30 套批發組 + 自用1年萬商廣告 ($150)"
                  />
                  <BuyNFTButton packageId={202} priceInUSDT={150} />
                  <Link
                    href="/alliance"
                    className="block text-center text-xs font-bold text-cyan-300 hover:underline pt-1"
                  >
                    比較 $29 (5套) / $150 (30套) / $600 (50套全送廣告) →
                  </Link>
                </div>
              </div>
            </div>

            {/* 02 專屬廣告指向網址工具列 (直達複製) */}
            <div className="max-w-4xl mx-auto mb-6 p-4 bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 rounded-2xl border border-amber-400/80 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-white">
              <div className="flex items-center gap-3">
                <span className="text-2xl sm:text-3xl">⚡</span>
                <div>
                  <div className="text-xs sm:text-sm font-black text-amber-300 flex items-center gap-2">
                    <span>【客製與協辦 02】LiveGood × AI 協播 專屬廣告指向網址</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/40">可直接轉址</span>
                  </div>
                  <div className="text-xs text-sky-200 font-mono mt-0.5 select-all break-all">
                    https://nft1314.party/#video-shoppable-service?tab=livegood
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const url = 'https://nft1314.party/#video-shoppable-service?tab=livegood';
                  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
                    navigator.clipboard.writeText(url).catch(() => {});
                  }
                  setCopyToast('✅ 已複製「02 協播專案」專屬廣告直達網址！可直接貼在短網址、廣告轉址或各社群。');
                  setTimeout(() => setCopyToast(null), 4000);
                }}
                className="w-full sm:w-auto px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs font-black shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>📋</span>
                <span>點擊複製此區塊轉址</span>
              </button>
            </div>

            <div
              ref={livegoodContainerRef}
              className="w-full"
              dangerouslySetInnerHTML={{ __html: LIVEGOOD_PROMO_HTML }}
            />
          </div>
        )}

        {/* 服務 03：AI尋客365天攏免錢 - 全球網購連鎖店計劃 ($660 USD 全包辦・送 $198 頂配教材 + 享 25% 聯盟分潤) */}
        {activeServiceTab === 'free365' && (
          <div className="bg-[#0b0f19]">
            <div
              ref={free365ContainerRef}
              className="w-full"
              dangerouslySetInnerHTML={{ __html: AI_FREE365_PROMO_HTML }}
            />
          </div>
        )}

        {/* 服務 04：萬商客集 · AI 全球美業（花緹生技免費加入 × 60天AI純服務輔導 × $15萬商廣告協播） */}
        {activeServiceTab === 'beauty' && <HuadryBeautySection />}

        {/* 共用底部聯絡中心與免責聲明 */}
        <div className="max-w-5xl mx-auto p-6 md:p-10 space-y-8">
          {/* 6. 🤝 專屬客製化接洽聯絡中心 (電郵 + Line + 微信) */}
          <div
            id="shoppable-contact-hub"
            className="rounded-2xl p-6 md:p-8 text-center text-white border-2 border-[#38bdf8] shadow-xl scroll-mt-24"
            style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}
          >
            <h3 className="text-xl md:text-2xl font-black text-white mb-2">
              {isZh
                ? '🤝 立即接洽總工程師 SEN・預約客製化建置與專人協辦'
                : '🤝 Contact Chief Architect SEN for Custom Setup & Concierge'}
            </h3>
            <p className="text-xs md:text-sm text-slate-300 max-w-2xl mx-auto mb-6 leading-relaxed">
              {isZh
                ? '無論是「01｜AI 影片導購系統客製化導入」、「02｜LiveGood $180 專人協辦方案」或「03｜AI尋客365天攏免錢 $660 全包辦旗艦方案」，皆可透過下方任一管道直接聯繫總工程師一對一辦理：'
                : 'Whether inquiring about 01 Custom AI Video Shoppable, 02 $180 LiveGood Concierge Setup, or 03 $660 AI 365-Day Free Lead Gen Flagship Plan, reach out directly via Email, LINE, or WeChat:'}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {/* 電郵 Email */}
              <div className="bg-white/5 border border-white/15 hover:border-[#38bdf8] rounded-xl p-5 flex flex-col justify-between items-center transition-all">
                <div>
                  <div className="text-3xl mb-2">📧</div>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider">
                    {isZh ? '商務與技術諮詢信箱' : 'Business & CTO Email'}
                  </div>
                  <div className="text-sm md:text-base font-extrabold text-[#38bdf8] my-2 break-all">
                    xyz007tw@gmail.com
                  </div>
                </div>
                <a
                  href="mailto:xyz007tw@gmail.com?subject=%E3%80%90%E5%AE%A2%E8%A3%BD%E5%8C%96%E6%9C%8D%E5%8B%99%E6%B4%BD%E8%A9%A2%E3%80%91AI%E5%BD%B1%E7%89%87%E5%B0%8E%E8%B3%BC%E7%B3%BB%E7%B5%B1%E8%88%87%E9%9B%99%E8%BB%8C%E6%B5%81%E9%87%8F%E5%B0%88%E6%A1%88"
                  className="mt-2 w-full py-2.5 px-4 rounded-lg bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-extrabold transition-colors"
                >
                  {isZh ? '✉️ 一鍵發送接洽電郵' : '✉️ Send Inquiry Email'}
                </a>
              </div>

              {/* LINE */}
              <div className="bg-white/5 border border-white/15 hover:border-[#38bdf8] rounded-xl p-5 flex flex-col justify-between items-center transition-all">
                <div>
                  <div className="text-3xl mb-2">💚</div>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider">
                    {isZh ? 'LINE 官方專人接洽 ID' : 'Official LINE ID'}
                  </div>
                  <div className="text-base font-extrabold text-[#38bdf8] my-2">ceo1314home</div>
                </div>
                <a
                  href="https://line.me/ti/p/~ceo1314home"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleCopyId('ceo1314home', 'LINE')}
                  className="mt-2 w-full py-2.5 px-4 rounded-lg bg-[#06c755] hover:bg-[#05a847] text-white text-xs font-extrabold transition-colors"
                >
                  {isZh ? '📲 點擊加 LINE 好友洽詢' : '📲 Add on LINE (ceo1314home)'}
                </a>
              </div>

              {/* WeChat */}
              <div className="bg-white/5 border border-white/15 hover:border-[#38bdf8] rounded-xl p-5 flex flex-col justify-between items-center transition-all">
                <div>
                  <div className="text-3xl mb-2">💬</div>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider">
                    {isZh ? '微信 (WeChat) 專人接洽 ID' : 'WeChat Official ID'}
                  </div>
                  <div className="text-base font-extrabold text-[#38bdf8] my-2">ceo1314home</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyId('ceo1314home', 'WeChat / 微信')}
                  className="mt-2 w-full py-2.5 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold cursor-pointer transition-colors"
                >
                  {isZh ? '📋 一鍵複製微信 ID 加好友' : '📋 Copy WeChat ID: ceo1314home'}
                </button>
              </div>
            </div>

            {copyToast && (
              <div className="mt-4 inline-block px-4 py-2 rounded-lg bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-bold">
                {copyToast}
              </div>
            )}
          </div>

          {/* 免責聲明 */}
          <div className="text-center text-xs text-slate-400 border-t border-slate-200 pt-4">
            {isZh
              ? '【客製化技術服務聲明】本專案專注提供「獨家 YT 影分身工作流」、「AI 影片導購錨點」及雙軌流量架構之客製化系統工程建置服務。工具旨在協助企業與品牌達成全自動化運營與官方 API 對接，本團隊不干預亦不負擔客戶終端商品實際銷售之盈虧責任。'
              : '【Technical Service Disclaimer】This custom service exclusively covers system architecture implementation for the proprietary "YT Shadow Clone Workflow" and automated shoppable video hooks. We do not assume liability for external retail profit or loss resulting from client operations.'}
          </div>
        </div>
      </div>
    </section>
  );
}
