'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';

function renderMessageContent(content: string) {
  const parts = [];
  const regex = /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)|(https?:\/\/[^\s\)\]<]+)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      parts.push(content.slice(lastIndex, match.index));
    }
    if (match[1] && match[2]) {
      parts.push(
        <a
          key={match.index}
          href={match[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-400 hover:text-sky-300 font-bold underline"
        >
          {match[1]}
        </a>
      );
    } else if (match[3]) {
      parts.push(
        <a
          key={match.index}
          href={match[3]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-400 hover:text-sky-300 font-bold underline break-all"
        >
          {match[3]}
        </a>
      );
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < content.length) {
    parts.push(content.slice(lastIndex));
  }
  return parts.length > 0 ? parts : content;
}

export default function ChatWidget() {
  const pathname = usePathname();
  const goMatch = pathname?.match(/^\/go\/([a-z0-9_-]+)/i);
  const tenantCode = goMatch ? goMatch[1].toLowerCase() : null;

  const [tenantState, setTenantState] = useState<{
    checked: boolean;
    aiEnabled: boolean;
    displayName: string;
  }>({ checked: false, aiEnabled: false, displayName: '' });

  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);
  const desktopMenuRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<{role: 'user'|'ai', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();

  useEffect(() => {
    if (!tenantCode) {
      setTenantState({ checked: true, aiEnabled: false, displayName: '' });
      return;
    }
    let cancelled = false;
    setTenantState({ checked: false, aiEnabled: false, displayName: '' });
    setMessages([]);
    setIsOpen(false);
    fetch(`/api/alliance?code=${encodeURIComponent(tenantCode)}`)
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return;
        if (d.success && d.profile) {
          setTenantState({
            checked: true,
            aiEnabled: Boolean(d.profile.aiEnabled),
            displayName: d.profile.displayName || '團隊專屬',
          });
        } else {
          setTenantState({ checked: true, aiEnabled: false, displayName: '' });
        }
      })
      .catch(() => {
        if (!cancelled) setTenantState({ checked: true, aiEnabled: false, displayName: '' });
      });
    return () => {
      cancelled = true;
    };
  }, [tenantCode]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const defaultWelcomeMessage = lang === 'zh-TW' ? '您好！我是微享 AI 專屬客服 🤖 歡迎諮詢 25% 分潤、$990 電子書自動販賣機，或點擊參觀全新成立的【AI 雲教室 / 微享商學院】(https://vip.5208.uk/courses/) 免費試讀第 1 講與【🧭 AI-ATM實戰百科】(https://vip.5208.uk/learning-zone/)！請問有什麼可以協助您？' :
                         lang === 'zh-CN' ? '您好！我是微享 AI 专属客服 🤖 欢迎咨询 25% 分润、$990 电子书自动贩卖机，或点击参观全新成立的【AI 云教室 / 微享商学院】(https://vip.5208.uk/courses/) 免费试读第 1 讲与【🧭 AI-ATM实战百科】(https://vip.5208.uk/learning-zone/)！请问有什么可以协助您？' :
                         lang === 'en-US' ? 'Hello! I am the WeiXiang AI Assistant 🤖 Ask me about our 25% Affiliate Program, E-Book SaaS, or visit our newly launched [AI Cloud Classroom](https://vip.5208.uk/courses/) (Lesson 1 Free Preview!) and [🧭 AI-ATM Master Hub](https://vip.5208.uk/learning-zone/). How can I help you today?' :
                         lang === 'ja-JP' ? 'こんにちは！WeiXiang AIアシスタントです 🤖 25%アフィリエイトや電子書籍SaaSのご相談、または新設の【AIクラウド教室】(https://vip.5208.uk/courses/)（第1講無料試読）＆【🧭 AI-ATM実践百科】(https://vip.5208.uk/learning-zone/)へぜひお越しください！' :
                         lang === 'ko-KR' ? '안녕하세요! WeiXiang AI 어시스턴트입니다 🤖 25% 제휴 프로그램, $990 지식 자판기 AI-ATM 또는 [AI 클라우드 클래스룸](https://vip.5208.uk/courses/) (제1강 무료 시독) 및 [🧭 AI-ATM 실전 백과](https://vip.5208.uk/learning-zone/)에 대해 무엇이든 물어보세요!' :
                         lang === 'id-ID' ? 'Halo! Saya Asisten AI WeiXiang 🤖 Tanyakan tentang Komisi Afiliasi 25%, Mesin Penjual E-Book $990, atau kunjungi [Kelas Cloud AI](https://vip.5208.uk/courses/) (Bab 1 Gratis!) dan [🧭 Ensiklopedia AI-ATM](https://vip.5208.uk/learning-zone/). Ada yang bisa saya bantu?' :
                         'Xin chào! Tôi là Trợ lý AI WeiXiang 🤖 Hãy hỏi tôi về Hoa hồng 25%, Máy bán E-Book $990 hoặc ghé thăm [Lớp Học Đám Mây AI](https://vip.5208.uk/courses/) và [🧭 Bách Khoa Thực Chiến AI-ATM](https://vip.5208.uk/learning-zone/)!';

  const welcomeMessage = tenantCode
    ? `👋 您好！我是【${tenantState.displayName}】專屬 24H AI 談單客服 🤖 有任何關於本團隊方案或加入流程的問題，都歡迎隨時提問！`
    : defaultWelcomeMessage;

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const handleOpenChat = (e: any) => {
      setIsOpen(true);
      if (messages.length === 0) {
        setMessages([{ role: 'ai', content: welcomeMessage }]);
      }
      const query = e?.detail?.query || e?.detail?.question;
      if (query) {
        setInput(query);
      }
    };
    window.addEventListener('open-ai-chat', handleOpenChat);
    window.addEventListener('wx-open-ai-chat', handleOpenChat);

    const handleClickOutside = (event: MouseEvent) => {
      if (desktopMenuRef.current && !desktopMenuRef.current.contains(event.target as Node)) {
        setDesktopMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('open-ai-chat', handleOpenChat);
      window.removeEventListener('wx-open-ai-chat', handleOpenChat);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [messages, welcomeMessage]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setDesktopMenuOpen(false);
    if (!isOpen && messages.length === 0) {
      setMessages([{ role: 'ai', content: welcomeMessage }]);
    }
  };

  const handleJumpToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    serviceTab?: 'architecture' | 'shoppable' | 'livegood' | 'free365' | 'beauty'
  ) => {
    setDesktopMenuOpen(false);
    setMobileMenuOpen(false);
    setIsOpen(false);
    if (typeof window === 'undefined') return;

    if (serviceTab) {
      window.dispatchEvent(new CustomEvent('weixiang-switch-service-tab', { detail: { tab: serviceTab } }));
    }

    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `/#${sectionId}`);
    } else if (serviceTab) {
      window.location.href = `/#${sectionId}?tab=${serviceTab}`;
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: messages,
          language: lang,
          ...(tenantCode ? { tenantCode } : {}),
        })
      });

      if (!response.ok) throw new Error('Network response was not ok');

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.reply }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'ai', content: '⚠️ 系統繁忙中，請稍後再試。 (System busy, please try again later.)' }]);
    } finally {
      setIsLoading(false);
    }
  };

  // 🔐 大陸乾淨接觸頁 (/cn) 隱私隔離守則：不渲染全域懸浮按鈕，維持 100% 純淨無敏感字眼
  if (pathname === '/cn' || pathname?.startsWith('/cn/')) {
    return null;
  }

  // 🔐 同盟預熱頁 (/go/[code]) 私人 API 隱私隔離守則：
  // 1. 若團隊長尚未設定自己的私人 Gemini API Key -> 直接完全隱藏 AI 客服與所有微享官方懸浮鈕！
  // 2. 若團隊長已設定私人 API Key -> 僅顯示該團隊專屬 AI 談單客服按鈕（絕不顯示微享官方導流按鈕防搶客）
  if (tenantCode) {
    if (!tenantState.checked || !tenantState.aiEnabled) {
      return null;
    }
    return (
      <>
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3">
          {!isOpen && (
            <div className="hidden sm:block relative animate-bounce">
              <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 px-4 py-2 rounded-2xl shadow-lg font-black text-xs whitespace-nowrap">
                💬 {tenantState.displayName} AI 客服
              </div>
            </div>
          )}
          <button
            onClick={toggleChat}
            className="w-14 h-14 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.5)] hover:scale-110 transition-transform shrink-0 cursor-pointer"
            aria-label="Open Team AI Chat"
          >
            {isOpen ? <span className="text-2xl font-black">×</span> : <span className="text-2xl">💬</span>}
          </button>
        </div>

        {isOpen && (
          <div className="fixed bottom-20 right-3 left-3 sm:left-auto sm:bottom-24 sm:right-6 sm:w-96 h-[460px] sm:h-[500px] bg-[#0F172A] border border-emerald-400/30 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden backdrop-blur-xl">
            <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 p-3.5 flex items-center justify-between">
              <h3 className="text-white font-bold flex items-center gap-2 text-sm truncate">
                <span className="animate-pulse">🤖</span> {tenantState.displayName} AI 客服
              </h3>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white text-sm font-black px-2 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[82%] p-3 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-emerald-500 text-slate-950 font-medium rounded-tr-none'
                        : 'bg-white/10 text-gray-200 rounded-tl-none'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{renderMessageContent(msg.content)}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none flex gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="p-3 bg-white/5 border-t border-white/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="輸入您想了解的問題..."
                  className="flex-1 bg-black/30 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-400"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || isLoading}
                  className="bg-emerald-500 hover:bg-emerald-400 disabled:bg-gray-600 text-slate-950 font-black px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  ➤
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      {/* 1. 電腦版 (md 以上) 維持右下角懸浮按鈕堆疊 (AI客製服務 + AI頂配教材 + AI客服) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-50 flex-col items-end gap-2.5">
        {/* AI 客製服務 Floating Pill + 點擊展開子選單 (位於 AI 頂配教材正上方) */}
        {!isOpen && (
          <div ref={desktopMenuRef} className="relative flex flex-col items-end">
            {/* 點擊「AI客製服務」才展開之服務快速跳轉氣泡，未點擊前不佔用任何空間，絕不誤遮擋右側卡片 */}
            {desktopMenuOpen && (
              <div className="mb-2 p-2.5 rounded-2xl bg-slate-950/95 border border-sky-400/60 shadow-[0_0_30px_rgba(0,0,0,0.85)] backdrop-blur-xl flex flex-col items-end gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-150">
                <div className="w-full flex items-center justify-between pb-1 border-b border-white/10 px-1 gap-2">
                  <span className="text-[11px] font-black text-sky-300">
                    {lang.includes('zh') ? '🛠️ 點擊直達方案：' : '🛠️ Select Solution:'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDesktopMenuOpen(false)}
                    className="text-xs text-slate-400 hover:text-white font-black px-1 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              {/* 🏪 旗艦項目：知識自動販賣機 AI-ATM */}
              <a
                href="/#author-coop"
                onClick={(e) => handleJumpToSection(e, 'author-coop')}
                className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-950 via-purple-950 to-indigo-950 hover:from-pink-800 hover:to-purple-800 text-pink-200 hover:text-white border-2 border-pink-400/80 text-xs font-black shadow-[0_0_18px_rgba(236,72,153,0.45)] whitespace-nowrap transition-all flex items-center gap-1.5 hover:scale-105"
              >
                <span>🏪</span>
                <span>
                  {lang === 'zh-TW' ? '知識自動販賣機｜首年$990 AI-ATM' :
                   lang === 'zh-CN' ? '知识自动贩卖机｜首年$990 AI-ATM' :
                   lang === 'ja-JP' ? '知識の自動販売機｜初年度$990 AI-ATM' :
                   lang === 'ko-KR' ? '지식 자판기｜$990 AI-ATM' :
                   lang === 'vi-VN' ? 'Máy Bán Tri Thức｜$990 AI-ATM' :
                   lang === 'id-ID' ? 'Mesin Penjual Pengetahuan｜$990 AI-ATM' :
                   'Knowledge Vending | $990 AI-ATM'}
                </span>
                <span className="text-[10px] bg-pink-500 text-white px-1.5 py-0.2 rounded-full font-black animate-pulse">
                  HOT
                </span>
              </a>
              {/* 👑 旗艦首選：總工程師20年資歷 · AI-ATM變現接案 */}
              <a
                href="/#video-shoppable-service"
                onClick={(e) => handleJumpToSection(e, 'video-shoppable-service', 'architecture')}
                className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-sky-950 via-indigo-950 to-purple-950 hover:from-sky-800 hover:to-indigo-700 text-amber-300 hover:text-white border-2 border-amber-400/80 text-xs font-black shadow-[0_0_18px_rgba(250,204,21,0.45)] whitespace-nowrap transition-all flex items-center gap-1.5 hover:scale-105"
              >
                <span>👑</span>
                <span>
                  {lang === 'zh-TW' ? '總工程師20年資歷｜AI-ATM變現接案' :
                   lang === 'zh-CN' ? '总工程师20年资历｜AI-ATM变现接案' :
                   lang === 'ja-JP' ? '20年の実績｜AI-ATM受託開発' :
                   lang === 'ko-KR' ? '20년 경력｜AI-ATM 맞춤개발' :
                   lang === 'vi-VN' ? '20 Năm Kinh Nghiệm｜AI-ATM' :
                   lang === 'id-ID' ? 'Arsitek 20 Tahun｜Kustom AI-ATM' :
                   '20-Yr Architect | AI-ATM Bespoke'}
                </span>
                <span className="text-[10px] bg-amber-400 text-slate-950 px-1.5 py-0.2 rounded-full font-black animate-pulse">
                  NEW
                </span>
              </a>
              <a
                href="/#video-shoppable-service"
                onClick={(e) => handleJumpToSection(e, 'video-shoppable-service', 'shoppable')}
                className="px-3.5 py-1.5 rounded-full bg-slate-900/95 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-400/60 text-xs font-extrabold shadow-lg whitespace-nowrap transition-all"
              >
                {lang === 'zh-TW' ? '🛒 01｜AI影片導購系統' :
                 lang === 'zh-CN' ? '🛒 01｜AI影片导购系统' :
                 lang === 'ja-JP' ? '🛒 01｜AI動画コマース構築' :
                 lang === 'ko-KR' ? '🛒 01｜AI 영상 쇼핑 시스템' :
                 lang === 'vi-VN' ? '🛒 01｜Video Mua sắm AI' :
                 lang === 'id-ID' ? '🛒 01｜Video Belanja AI' :
                 '🛒 01 | AI Video Shoppable'}
              </a>
              <a
                href="/#video-shoppable-service"
                onClick={(e) => handleJumpToSection(e, 'video-shoppable-service', 'livegood')}
                className="px-3.5 py-1.5 rounded-full bg-slate-900/95 hover:bg-purple-600 text-purple-200 hover:text-white border border-purple-400/60 text-xs font-extrabold shadow-lg whitespace-nowrap transition-all"
              >
                {lang === 'zh-TW' ? '⚡ 02｜LiveGood 協辦與 AI協播' :
                 lang === 'zh-CN' ? '⚡ 02｜LiveGood 协办与 AI协播' :
                 lang === 'ja-JP' ? '⚡ 02｜LiveGood 代行＆AI協播' :
                 lang === 'ko-KR' ? '⚡ 02｜LiveGood 대행 & AI홍보' :
                 lang === 'vi-VN' ? '⚡ 02｜LiveGood & AI Tự động' :
                 lang === 'id-ID' ? '⚡ 02｜LiveGood & Siaran AI' :
                 '⚡ 02 | LiveGood & AI Co-Broadcast'}
              </a>
              <a
                href="/#video-shoppable-service"
                onClick={(e) => handleJumpToSection(e, 'video-shoppable-service', 'free365')}
                className="px-3.5 py-1.5 rounded-full bg-slate-900/95 hover:bg-emerald-600 text-emerald-200 hover:text-white border border-emerald-400/60 text-xs font-extrabold shadow-lg whitespace-nowrap transition-all"
              >
                {lang === 'zh-TW' ? '🚀 03｜AI尋客365天免錢 ($660)' :
                 lang === 'zh-CN' ? '🚀 03｜AI寻客365天免钱 ($660)' :
                 lang === 'ja-JP' ? '🚀 03｜AI集客365日無料 ($660)' :
                 lang === 'ko-KR' ? '🚀 03｜AI 모객 365일 무료 ($660)' :
                 lang === 'vi-VN' ? '🚀 03｜AI Tìm Khách 365 Ngày ($660)' :
                 lang === 'id-ID' ? '🚀 03｜AI Cari Klien 365 Hari ($660)' :
                 '🚀 03 | AI 365-Day Free Plan ($660)'}
              </a>
              <a
                href="/#video-shoppable-service"
                onClick={(e) => handleJumpToSection(e, 'video-shoppable-service', 'beauty')}
                className="px-3.5 py-1.5 rounded-full bg-slate-900/95 hover:bg-pink-600 text-pink-200 hover:text-white border border-pink-400/60 text-xs font-extrabold shadow-lg whitespace-nowrap transition-all flex items-center gap-1.5"
              >
                <span>
                  {lang === 'zh-TW' ? '💄 04｜萬商客集・AI全球美業 ($0入會)' :
                   lang === 'zh-CN' ? '💄 04｜万商客集・AI全球美业 ($0入会)' :
                   lang === 'ja-JP' ? '💄 04｜AIグローバル美容 ($0無料登録)' :
                   lang === 'ko-KR' ? '💄 04｜AI 글로벌 뷰티 ($0 무료가입)' :
                   lang === 'vi-VN' ? '💄 04｜AI Làm Đẹp Toàn Cầu ($0)' :
                   lang === 'id-ID' ? '💄 04｜Kecantikan AI Global ($0)' :
                   '💄 04 | Global AI Beauty ($0 Join)'}
                </span>
                <span className="text-[9px] bg-pink-500 text-white px-1 rounded font-black">NEW</span>
              </a>
              <a
                href="/blog"
                className="px-3.5 py-1.5 rounded-full bg-slate-900/95 hover:bg-amber-600 text-amber-200 hover:text-white border border-amber-400/60 text-xs font-extrabold shadow-lg whitespace-nowrap transition-all"
              >
                {lang === 'zh-TW' ? '📝 創客實戰部落格 (每日SEO專欄)' :
                 lang === 'zh-CN' ? '📝 创客实战部落格 (每日SEO专栏)' :
                 lang === 'ja-JP' ? '📝 クリエイター実践ブログ (SEO)' :
                 lang === 'ko-KR' ? '📝 크리에이터 실전 블로그 (SEO)' :
                 lang === 'vi-VN' ? '📝 Blog Thực Chiến SEO' :
                 lang === 'id-ID' ? '📝 Blog Praktis Kreator (SEO)' :
                 '📝 Creator SEO Blog (Daily)'}
              </a>
              </div>
            )}

            <button
              type="button"
              onClick={() => setDesktopMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 text-white font-black px-4 py-2.5 rounded-full shadow-[0_0_25px_rgba(56,189,248,0.6)] border border-white/40 hover:scale-105 transition-all duration-300 text-sm whitespace-nowrap cursor-pointer"
            >
              <span className="text-base">🛠️</span>
              <span>
                {lang === 'zh-TW' ? 'AI客製服務' :
                 lang === 'zh-CN' ? 'AI客制服务' :
                 lang === 'ja-JP' ? 'AIカスタム開発' :
                 lang === 'ko-KR' ? 'AI 맞춤 서비스' :
                 lang === 'vi-VN' ? 'Dịch vụ AI Tùy chỉnh' :
                 lang === 'id-ID' ? 'Layanan Kustom AI' :
                 'AI Custom Services'}
              </span>
              <span className="text-xs text-sky-200 font-bold">
                {desktopMenuOpen ? '✕' : '▲'}
              </span>
            </button>
          </div>
        )}

        {/* AI來客免錢 Floating Pill (直達 https://nft1314.party/sponsor 免費試播與斗內專區) */}
        {!isOpen && (
          <a
            href="https://nft1314.party/sponsor"
            onClick={() => {
              setDesktopMenuOpen(false);
              setMobileMenuOpen(false);
            }}
            className="group flex items-center gap-2 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-white font-black px-4 py-2.5 rounded-full shadow-[0_0_25px_rgba(244,63,94,0.6)] border border-white/40 hover:scale-105 transition-all duration-300 text-sm whitespace-nowrap"
          >
            <span className="text-base">🚀</span>
            <span>
              {lang === 'zh-TW' ? 'AI來客免錢' :
               lang === 'zh-CN' ? 'AI来客免钱' :
               lang === 'ja-JP' ? '無料AI集客' :
               lang === 'ko-KR' ? '무료 AI 집객' :
               lang === 'vi-VN' ? 'AI Khách Miễn Phí' :
               lang === 'id-ID' ? 'AI Traffic Gratis' :
               'Free AI Traffic'}
            </span>
          </a>
        )}

        {/* AI 客服按鈕與氣泡 */}
        <div className="flex items-center gap-4">
          {/* Animated Tooltip Bubble */}
          {!isOpen && (
            <div className="relative animate-bounce">
              <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-2xl shadow-[0_0_15px_rgba(244,63,94,0.5)] font-bold text-sm whitespace-nowrap border border-white/20">
                {lang === 'en-US' ? 'Chat with us ✨' :
                 lang === 'ja-JP' ? 'チャットする ✨' :
                 lang === 'ko-KR' ? '채팅하기 ✨' :
                 lang === 'vi-VN' ? 'Trò chuyện ✨' :
                 lang === 'id-ID' ? 'Ngobrol Yuk ✨' :
                 lang === 'zh-CN' ? '欢迎聊聊 ✨' :
                 '歡迎聊聊 ✨'}
              </div>
              {/* Arrow pointing right */}
              <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 border-[6px] border-transparent border-l-rose-500"></div>
            </div>
          )}

          <button
            onClick={toggleChat}
            className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:scale-110 transition-transform shrink-0"
          >
            {isOpen ? (
              <span className="text-2xl font-bold">×</span>
            ) : (
              <span className="text-2xl">💬</span>
            )}
          </button>
        </div>
      </div>

      {/* 2. 手機版 (md 以下) 專屬「底部橫向置底快捷列 (Bottom Bar)」：完全不遮擋右側主畫面閱讀空間 */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        {/* 若點擊「AI客製」展開上方四合一快選抽屜 */}
        {mobileMenuOpen && !isOpen && (
          <div className="mx-3 mb-2 p-2.5 rounded-2xl bg-slate-950/95 border border-sky-400/50 shadow-[0_-8px_30px_rgba(0,0,0,0.75)] backdrop-blur-xl flex flex-col gap-1.5 max-h-[75vh] overflow-y-auto">
            <div className="flex items-center justify-between px-2 pb-1 border-b border-white/10">
              <span className="text-[11px] font-black text-sky-300">
                {lang === 'zh-TW' ? '🛠️ 選擇欲前往的 AI 客製與協辦方案：' :
                 lang === 'zh-CN' ? '🛠️ 选择欲前往的 AI 客制与协办方案：' :
                 lang === 'ja-JP' ? '🛠️ ご希望のAIカスタム＆協播プランを選択：' :
                 lang === 'ko-KR' ? '🛠️ 이동할 AI 맞춤 솔루션을 선택하세요:' :
                 lang === 'vi-VN' ? '🛠️ Chọn gói giải pháp AI tùy chỉnh:' :
                 lang === 'id-ID' ? '🛠️ Pilih Paket Layanan Kustom AI:' :
                 '🛠️ Select AI Custom / Concierge Plan:'}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs text-slate-400 hover:text-white font-bold px-1.5"
              >
                ✕
              </button>
            </div>
            {/* 🏪 旗艦項目：知識自動販賣機 AI-ATM */}
            <a
              href="/#author-coop"
              onClick={(e) => handleJumpToSection(e, 'author-coop')}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-pink-950 via-purple-950 to-indigo-950 text-pink-200 border-2 border-pink-400/80 text-xs font-black flex items-center justify-between shadow-lg"
            >
              <div className="flex items-center gap-1.5">
                <span>🏪</span>
                <span>
                  {lang === 'zh-TW' ? '知識自動販賣機 AI-ATM' :
                   lang === 'zh-CN' ? '知识自动贩卖机 AI-ATM' :
                   lang === 'ja-JP' ? '知識の自動販売機 AI-ATM' :
                   lang === 'ko-KR' ? '지식 자판기 AI-ATM' :
                   lang === 'vi-VN' ? 'Máy Bán Tri Thức AI-ATM' :
                   lang === 'id-ID' ? 'Mesin Penjual Pengetahuan AI-ATM' :
                   'Knowledge Vending AI-ATM'}
                </span>
                <span className="text-[9px] bg-pink-500 text-white px-1 rounded font-black">HOT</span>
              </div>
              <span className="text-amber-300 font-black text-[11px]">$990 →</span>
            </a>
            {/* 👑 旗艦首選：總工程師20年資歷 · AI-ATM變現接案 */}
            <a
              href="/#video-shoppable-service"
              onClick={(e) => handleJumpToSection(e, 'video-shoppable-service', 'architecture')}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-sky-950 via-indigo-950 to-purple-950 hover:bg-sky-800 text-amber-300 border-2 border-amber-400/80 text-xs font-black flex items-center justify-between shadow-md"
            >
              <div className="flex items-center gap-1.5">
                <span>👑</span>
                <span>
                  {lang === 'zh-TW' ? '總工程師20年資歷｜AI-ATM變現接案' :
                   lang === 'zh-CN' ? '总工程师20年资历｜AI-ATM变现接案' :
                   lang === 'ja-JP' ? '20年の実績｜AI-ATM受託開発' :
                   lang === 'ko-KR' ? '20년 경력｜AI-ATM 맞춤개발' :
                   lang === 'vi-VN' ? '20 Năm Kinh Nghiệm｜AI-ATM' :
                   lang === 'id-ID' ? 'Arsitek 20 Thn｜Kustom AI-ATM' :
                   '20-Yr Architect | AI-ATM Bespoke'}
                </span>
                <span className="text-[9px] bg-amber-400 text-slate-950 px-1 rounded font-black">NEW</span>
              </div>
              <span className="text-sky-300 font-black text-[11px]">
                {lang.includes('zh') ? '專案客製 →' :
                 lang === 'ja-JP' ? '詳細 →' :
                 'Bespoke →'}
              </span>
            </a>
            <a
              href="/#video-shoppable-service"
              onClick={(e) => handleJumpToSection(e, 'video-shoppable-service', 'shoppable')}
              className="px-3 py-2 rounded-xl bg-sky-950/80 hover:bg-sky-600 text-sky-200 border border-sky-400/40 text-xs font-extrabold flex items-center justify-between"
            >
              <span>
                {lang === 'zh-TW' ? '🛒 01｜AI影片導購系統' :
                 lang === 'zh-CN' ? '🛒 01｜AI影片导购系统' :
                 lang === 'ja-JP' ? '🛒 01｜AI動画コマース構築' :
                 lang === 'ko-KR' ? '🛒 01｜AI 영상 쇼핑 시스템' :
                 lang === 'vi-VN' ? '🛒 01｜Video Mua sắm AI' :
                 lang === 'id-ID' ? '🛒 01｜Video Belanja AI' :
                 '🛒 01 | AI Video Shoppable'}
              </span>
              <span className="text-amber-300 font-black text-[11px]">$300 →</span>
            </a>
            <a
              href="/#video-shoppable-service"
              onClick={(e) => handleJumpToSection(e, 'video-shoppable-service', 'livegood')}
              className="px-3 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-600 text-purple-200 border border-purple-400/40 text-xs font-extrabold flex items-center justify-between"
            >
              <span>
                {lang === 'zh-TW' ? '⚡ 02｜LiveGood 協辦與 AI協播' :
                 lang === 'zh-CN' ? '⚡ 02｜LiveGood 协办与 AI协播' :
                 lang === 'ja-JP' ? '⚡ 02｜LiveGood 代行＆AI協播' :
                 lang === 'ko-KR' ? '⚡ 02｜LiveGood 대행 & AI홍보' :
                 lang === 'vi-VN' ? '⚡ 02｜LiveGood & AI Tự động' :
                 lang === 'id-ID' ? '⚡ 02｜LiveGood & Siaran AI' :
                 '⚡ 02 | LiveGood & AI'}
              </span>
              <span className="text-amber-300 font-black text-[11px]">$139.95 / $180 →</span>
            </a>
            <a
              href="/#video-shoppable-service"
              onClick={(e) => handleJumpToSection(e, 'video-shoppable-service', 'free365')}
              className="px-3 py-2 rounded-xl bg-emerald-950/80 hover:bg-emerald-600 text-emerald-200 border border-emerald-400/40 text-xs font-extrabold flex items-center justify-between"
            >
              <span>
                {lang === 'zh-TW' ? '🚀 03｜AI尋客365天免錢' :
                 lang === 'zh-CN' ? '🚀 03｜AI寻客365天免钱' :
                 lang === 'ja-JP' ? '🚀 03｜AI集客365日無料' :
                 lang === 'ko-KR' ? '🚀 03｜AI 모객 365일 무료' :
                 lang === 'vi-VN' ? '🚀 03｜AI Tìm Khách 365 Ngày' :
                 lang === 'id-ID' ? '🚀 03｜AI Cari Klien 365 Hari' :
                 '🚀 03 | AI 365-Day Free'}
              </span>
              <span className="text-amber-300 font-black text-[11px]">$660 USD →</span>
            </a>
            <a
              href="/#video-shoppable-service"
              onClick={(e) => handleJumpToSection(e, 'video-shoppable-service', 'beauty')}
              className="px-3 py-2 rounded-xl bg-pink-950/80 hover:bg-pink-600 text-pink-200 border border-pink-400/40 text-xs font-extrabold flex items-center justify-between"
            >
              <span>
                {lang === 'zh-TW' ? '💄 04｜萬商客集・AI全球美業' :
                 lang === 'zh-CN' ? '💄 04｜万商客集・AI全球美业' :
                 lang === 'ja-JP' ? '💄 04｜万商客集・AIグローバル美容' :
                 lang === 'ko-KR' ? '💄 04｜AI 글로벌 뷰티' :
                 lang === 'vi-VN' ? '💄 04｜AI Làm Đẹp Toàn Cầu' :
                 lang === 'id-ID' ? '💄 04｜Kecantikan AI Global' :
                 '💄 04 | Global AI Beauty'}
              </span>
              <span className="text-amber-300 font-black text-[11px]">$0 FREE →</span>
            </a>
            <a
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl bg-amber-950/80 hover:bg-amber-600 text-amber-200 border border-amber-400/40 text-xs font-extrabold flex items-center justify-between"
            >
              <span>
                {lang === 'zh-TW' ? '📝 創客實戰部落格｜每日SEO專欄' :
                 lang === 'zh-CN' ? '📝 创客实战部落格｜每日SEO专栏' :
                 lang === 'ja-JP' ? '📝 クリエイター実践ブログ' :
                 lang === 'ko-KR' ? '📝 크리에이터 실전 블로그' :
                 lang === 'vi-VN' ? '📝 Blog Thực Chiến SEO' :
                 lang === 'id-ID' ? '📝 Blog Praktis Kreator' :
                 '📝 Creator SEO Blog'}
              </span>
              <span className="text-amber-300 font-black text-[11px]">→</span>
            </a>
          </div>
        )}

        {/* 底部橫向三合一導覽列 */}
        <div className="bg-slate-950/95 backdrop-blur-xl border-t border-white/15 px-2.5 py-2 shadow-[0_-4px_25px_rgba(0,0,0,0.65)] grid grid-cols-3 gap-2">
          {/* 左：AI來客免錢（直達 https://nft1314.party/sponsor） */}
          <a
            href="https://nft1314.party/sponsor"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsOpen(false);
            }}
            className="flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white font-black text-xs shadow-md whitespace-nowrap"
          >
            <span>🚀</span>
            <span>
              {lang === 'zh-TW' ? 'AI來客免錢' :
               lang === 'zh-CN' ? 'AI来客免钱' :
               lang === 'ja-JP' ? '無料AI集客' :
               lang === 'ko-KR' ? '무료AI집객' :
               lang === 'vi-VN' ? 'AI Miễn Phí' :
               lang === 'id-ID' ? 'AI Gratis' :
               'Free AI Traffic'}
            </span>
          </a>

          {/* 中：AI 客製服務 (點擊展開/收合 01/02/03 選單並可跳轉) */}
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setMobileMenuOpen((prev) => !prev);
            }}
            className="flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 text-white font-black text-xs shadow-md border border-white/25 whitespace-nowrap"
          >
            <span>🛠️</span>
            <span>
              {lang === 'zh-TW' ? 'AI客製服務' :
               lang === 'zh-CN' ? 'AI客制服务' :
               lang === 'ja-JP' ? 'AIカスタム' :
               lang === 'ko-KR' ? 'AI맞춤' :
               lang === 'vi-VN' ? 'Dịch vụ AI' :
               lang === 'id-ID' ? 'Kustom AI' :
               'AI Services'}
            </span>
            <span className="text-[10px] opacity-90">{mobileMenuOpen ? '▼' : '▲'}</span>
          </button>

          {/* 右：AI 客服聊聊 */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              toggleChat();
            }}
            className="flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-black text-xs shadow-md border border-white/25 whitespace-nowrap"
          >
            <span>{isOpen ? '✕' : '💬'}</span>
            <span>
              {isOpen
                ? (lang === 'zh-TW' ? '關閉客服' : lang === 'zh-CN' ? '关闭客服' : 'Close')
                : lang === 'en-US' ? 'AI Chat ✨' :
                  lang === 'ja-JP' ? 'AI相談 ✨' :
                  lang === 'ko-KR' ? 'AI상담 ✨' :
                  lang === 'vi-VN' ? 'Tư vấn ✨' :
                  lang === 'id-ID' ? 'Chat AI ✨' :
                  lang === 'zh-CN' ? 'AI客服 ✨' :
                  'AI客服 ✨'}
            </span>
          </button>
        </div>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-16 right-3 left-3 sm:left-auto sm:bottom-24 sm:right-6 sm:w-96 h-[460px] sm:h-[500px] bg-[#0F172A] border border-white/10 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden backdrop-blur-xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3.5 flex items-center justify-between">
            <h3 className="text-white font-bold flex items-center gap-2 text-sm">
              <span className="animate-pulse">🤖</span> WeiXiang AI Agent
            </h3>
            <a
              href="https://nft1314.party/#video-shoppable-service"
              onClick={(e) => handleJumpToSection(e, 'video-shoppable-service')}
              className="text-[11px] font-black bg-white/20 hover:bg-white/30 text-white px-2.5 py-1 rounded-full border border-white/30 transition-all whitespace-nowrap"
            >
              {lang === 'zh-TW' ? '🌍 全球化作品展示區 →' : lang === 'zh-CN' ? '🌍 全球化作品展示区 →' : '🌍 Global Showcase →'}
            </a>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-blue-500 text-white rounded-tr-none' 
                    : 'bg-white/10 text-gray-200 rounded-tl-none'
                }`}>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{renderMessageContent(msg.content)}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none flex gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-75"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white/5 border-t border-white/10">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Type your message..."
                className="flex-1 bg-black/30 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || isLoading}
                className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 text-white p-2 rounded-xl transition-colors"
              >
                ➤
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
