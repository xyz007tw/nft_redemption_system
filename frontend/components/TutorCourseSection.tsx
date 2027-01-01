'use client';

import { useState, useEffect, useRef } from 'react';
import { useAccount } from 'wagmi';
import { useLanguage, Lang } from '@/lib/LanguageContext';
import PayUniButton from './PayUniButton';
import PayPalButton from './PayPalButton';
import { BIGMONEY_PROMO_HTML_ZH, BIGMONEY_PROMO_HTML_EN } from '@/lib/bigmoneyPromoHtml';
import { SAAS_AVME_PROMO_HTML_ZH, SAAS_AVME_PROMO_HTML_EN } from '@/lib/saasAvmePromoHtml';

interface TutorCourseSectionProps {
  courses: any[];
}

export default function TutorCourseSection({ courses }: TutorCourseSectionProps) {
  const { lang, setLang } = useLanguage();
  const { address } = useAccount();
  const isChinese = lang.includes('zh');
  const promoContainerRef = useRef<HTMLDivElement | null>(null);
  const langOptions: { code: Lang; name: string }[] = [
    { code: 'zh-TW', name: '繁體中文' },
    { code: 'zh-CN', name: '简体中文' },
    { code: 'en-US', name: 'English' },
    { code: 'ja-JP', name: '日本語' },
    { code: 'ko-KR', name: '한국어' },
    { code: 'vi-VN', name: 'Tiếng Việt' }
  ];

  const fallbackCourses = [
    {
      id: 101,
      name_zh: '教材 01｜20年首席架構師 · AI-ATM 自動商業變現大師班',
      name_en: 'Course 01 | 20-Year Chief Architect · AI-ATM Commercial Monetization Masterclass',
      amount: 1,
      price: 19,
      discount_text: isChinese ? '🔥 20年老兵底層思維・限時體驗價 $19・享25%分潤' : '🔥 20y Chief Architect · Starter $19 · 25% Affiliate',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/wp-content/uploads/ebooks/material_101_ai_atm.pdf',
      promo_html_zh: BIGMONEY_PROMO_HTML_ZH,
      promo_html_en: BIGMONEY_PROMO_HTML_EN
    },
    {
      id: 102,
      name_zh: '教材 02｜SaaS-AVME 3.0 雙引擎 AI 短影音自動化大師手冊',
      name_en: 'Course 02 | SaaS-AVME 3.0 Dual-Engine AI Short Video Master Manual',
      amount: 1,
      price: 15,
      discount_text: isChinese ? '⚡ 開口即成片・雙引擎無頭渲染・體驗價 $15' : '⚡ Speak It into Video · Starter $15 · 25% Affiliate',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/wp-content/uploads/ebooks/material_102_saas_avme.pdf',
      promo_html_zh: SAAS_AVME_PROMO_HTML_ZH,
      promo_html_en: SAAS_AVME_PROMO_HTML_EN
    },
    {
      id: 103,
      name_zh: '教材 03｜WordPress 多語系自動化 SEO 站群變現術',
      name_en: 'Course 03 | WordPress Multilingual Automated SEO Network Monetization',
      amount: 1,
      price: 15,
      discount_text: isChinese ? '🌐 12站被動長尾流量・自動造血・體驗價 $15' : '🌐 12-Site SEO Network · Starter $15 · 25% Affiliate',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/wp-content/uploads/ebooks/material_103_wp_seo.pdf',
      promo_html_zh: '',
      promo_html_en: ''
    },
    {
      id: 104,
      name_zh: '教材 04｜24H 零人工看守：AI Agent 智慧客服搭建與 RAG 實戰',
      name_en: 'Course 04 | 24/7 Zero-Staff AI Agent Support & Enterprise RAG Masterclass',
      amount: 1,
      price: 19,
      discount_text: isChinese ? '🤖 私有知識庫・多語系自適應・體驗價 $19' : '🤖 RAG Knowledge Base · Starter $19 · 25% Affiliate',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/wp-content/uploads/ebooks/material_104_ai_agent.pdf',
      promo_html_zh: '',
      promo_html_en: ''
    },
    {
      id: 105,
      name_zh: '教材 05｜25% 聯盟裂變與全球金流自動交付系統深度解密',
      name_en: 'Course 05 | 25% Viral Affiliate Engine & Global Automated Payment Architecture',
      amount: 1,
      price: 19,
      discount_text: isChinese ? '💰 10%級差+10%對等+5%全球分紅・體驗價 $19' : '💰 25% Viral Commission System · Starter $19',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/wp-content/uploads/ebooks/material_105_affiliate_25.pdf',
      promo_html_zh: '',
      promo_html_en: ''
    },
    {
      id: 106,
      name_zh: '教材 06｜全球電子書自動交付與 100% 倒抵 SaaS 系統架構',
      name_en: 'Course 06 | Global EBook Automated Delivery & 100% Offset SaaS Architecture',
      amount: 1,
      price: 19,
      discount_text: isChinese ? '📖 數位資產SaaS・秒級交付・體驗價 $19' : '📖 Digital Asset SaaS · Starter $19 · 25% Affiliate',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/wp-content/uploads/ebooks/material_106_ebook_saas.pdf',
      promo_html_zh: '',
      promo_html_en: ''
    },
    {
      id: 107,
      name_zh: '教材 07｜LINE 貼圖 AI 批量生圖與全自動裁切上架實戰',
      name_en: 'Course 07 | LINE Sticker AI Batch Generation & Automated Publishing Masterclass',
      amount: 1,
      price: 6,
      discount_text: isChinese ? '🎨 圖文輕創業・破冰入門價 $6・享25%分潤' : '🎨 Graphic Creative Moat · Tripwire $6 · 25% Affiliate',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/wp-content/uploads/ebooks/material_107_line_sticker.pdf',
      promo_html_zh: '',
      promo_html_en: ''
    },
    {
      id: 108,
      name_zh: '教材 08｜全球網購訂閱型變現與AI協播自動化系統',
      name_en: 'Course 08 | Global E-Commerce Subscription Monetization & AI Broadcasting Matrix',
      amount: 1,
      price: 12,
      discount_text: isChinese ? '⚡ 國際訂閱制漏斗・自動協播・體驗價 $12' : '⚡ Global Subscription Funnel · Starter $12',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/wp-content/uploads/ebooks/material_108_livegood_ai.pdf',
      promo_html_zh: '',
      promo_html_en: ''
    },
    {
      id: 109,
      name_zh: '教材 09｜零成本獲客：AI 尋客 365 天自動拓客實操指南',
      name_en: 'Course 09 | Zero-Cost Traffic Moat: 365-Day AI Automated Prospecting Manual',
      amount: 1,
      price: 9,
      discount_text: isChinese ? '🔍 爬蟲熱門採集・去重造血・破冰價 $9' : '🔍 365-Day AI Prospecting · Tripwire $9 · 25% Affiliate',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/wp-content/uploads/ebooks/material_109_ai_traffic.pdf',
      promo_html_zh: '',
      promo_html_en: ''
    },
    {
      id: 110,
      name_zh: '教材 10｜區塊鏈數位版權與自動化合約支付實戰',
      name_en: 'Course 10 | Digital Copyright & Automated Smart-Contract Checkout',
      amount: 1,
      price: 19,
      discount_text: isChinese ? '💎 鏈上版權驗證・自動化支付・體驗價 $19' : '💎 On-Chain IP & Auto-Checkout · Starter $19',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/wp-content/uploads/ebooks/material_110_web3_nft.pdf',
      promo_html_zh: '',
      promo_html_en: ''
    },
    {
      id: 100,
      name_zh: '🏆 教材 11｜全套 10 門核心課 VIP 買斷合輯（49講重磅擴充至85講！＋前10套名家書＋萬商廣告1年）',
      name_en: 'VIP 100 | All 10 Core Courses (Expanded to 85 Lessons!) + First 10 Master E-Books + 1-Year Ad Studio',
      amount: 1,
      price: 198,
      discount_text: isChinese
        ? '📢 教案擴充期維持 $198（未來將調漲至 $248）・含 10 門課 85 講＋前 10 套名家書＋萬商廣告 1 年'
        : '📢 Price Locking at $198 (Increasing to $248 after expansion) · 10 Courses (85 Lessons) + First 10 Books + 1-Yr Ads',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/dashboard/',
      promo_html_zh: BIGMONEY_PROMO_HTML_ZH,
      promo_html_en: BIGMONEY_PROMO_HTML_EN
    },
    {
      id: 111,
      name_zh: '🚀 教材 12｜進階持續課 VIP 升級方案（$198 舊生補差價 $200｜享 +$398 加購原價 $990 SaaS 自產書系統特權）',
      name_en: 'VIP 111 | Continuous Advanced Courses Pass ($200 Upgrade from $198 · Unlocks +$398 Add-On for $990 E-Book SaaS)',
      amount: 1,
      price: 398,
      discount_text: isChinese
        ? '🔥 $198 舊生可補差價 $200 升級・含持續進階課＋萬商廣告 1 年・另享 +$398 加購原價 $990 SaaS 系統特權'
        : '🔥 $200 Diff Upgrade from $198 · Continuous Advanced Courses + 1-Yr Ads · Unlocks +$398 Add-On for $990 SaaS',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/dashboard/',
      promo_html_zh: BIGMONEY_PROMO_HTML_ZH,
      promo_html_en: BIGMONEY_PROMO_HTML_EN
    },
    {
      id: 112,
      name_zh: '👑 教材 13｜終身全站尊榮通行證（全站新課＋13套名家書全解鎖＋萬商廣告 3 年｜享 +$298 加購 $990 SaaS 特權）',
      name_en: 'VIP 112 | All-Access Lifetime Pass (All Courses + 13+ Master Books + 3-Yr Ads · Unlocks +$298 Add-On for $990 SaaS)',
      amount: 1,
      price: 600,
      discount_text: isChinese
        ? '♾️ 全站新課＋滿10套後全部名家書自動解鎖＋3年廣告＋直升3%級差・獨享尊榮 +$298 加購 $990 SaaS 系統'
        : '♾️ All Future Courses & 13+ Books Free + 3-Yr Ads + 3% Tier · Exclusive +$298 Add-On for $990 E-Book SaaS',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://vip.5208.uk/dashboard/',
      promo_html_zh: BIGMONEY_PROMO_HTML_ZH,
      promo_html_en: BIGMONEY_PROMO_HTML_EN
    },
    {
      id: 113,
      name_zh: '💎 VIP 加購（限 $398 學員）｜+$398 自動開通原價 $990 電子書 SaaS 自產書系統（享 $990 等值抵扣額）',
      name_en: 'VIP Add-On ($398 Members) | +$398 Full E-Book SaaS Auto-Publisher ($990 Equivalent Fee-Credit Value)',
      amount: 1,
      price: 398,
      discount_text: isChinese
        ? '🎁 限已購 $398 進階課學員專屬加購・付款自動注入 $990 10% 服務費倒抵金＋首年 3 本配額＋雙站展售'
        : '🎁 Exclusive Add-On for $398 Members · Auto-Credits $990 Fee Balance + 3-Book Quota + Dual-Site Exhibition',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://nft1314.party/studio',
      promo_html_zh: BIGMONEY_PROMO_HTML_ZH,
      promo_html_en: BIGMONEY_PROMO_HTML_EN
    },
    {
      id: 114,
      name_zh: '👑 尊榮加購（限 $600 通行證學員）｜+$298 自動開通原價 $990 電子書 SaaS 自產書系統（享 $990 等值抵扣額）',
      name_en: 'Supreme Add-On ($600 Members) | +$298 Full E-Book SaaS Auto-Publisher ($990 Equivalent Fee-Credit Value)',
      amount: 1,
      price: 298,
      discount_text: isChinese
        ? '🏆 限已購 $600 尊榮通行證學員專屬回饋・比 $398 加購再省 $100・自動注入 $990 10% 服務費倒抵金＋3 本配額'
        : '🏆 Exclusive $600 Pass Reward · Save Extra $100 · Auto-Credits $990 Fee Balance + 3-Book Quota',
      product_type: 'DIRECT_COURSE',
      course_link: 'https://nft1314.party/studio',
      promo_html_zh: BIGMONEY_PROMO_HTML_ZH,
      promo_html_en: BIGMONEY_PROMO_HTML_EN
    }
  ];

  const syncedPriceMap: Record<number, number> = {
    101: 19, 102: 15, 103: 15, 104: 19, 105: 19,
    106: 19, 107: 6, 108: 12, 109: 9, 110: 19, 100: 198, 111: 398, 112: 600, 113: 398, 114: 298,
  };
  const baseCourses = (courses && courses.length > 0 ? courses : fallbackCourses).map((c) => {
    if (c.id === 100) return { ...c, ...fallbackCourses.find((f) => f.id === 100), price: 198 };
    if (c.id === 111) return { ...c, ...fallbackCourses.find((f) => f.id === 111), price: 398 };
    if (c.id === 112) return { ...c, ...fallbackCourses.find((f) => f.id === 112), price: 600 };
    if (c.id === 113) return { ...c, ...fallbackCourses.find((f) => f.id === 113), price: 398 };
    if (c.id === 114) return { ...c, ...fallbackCourses.find((f) => f.id === 114), price: 298 };
    return syncedPriceMap[c.id] !== undefined ? { ...c, price: syncedPriceMap[c.id] } : c;
  });
  let displayCourses = baseCourses;
  for (const extraId of [111, 112, 113, 114]) {
    if (!displayCourses.some((c) => c.id === extraId)) {
      const found = fallbackCourses.find((f) => f.id === extraId);
      if (found) displayCourses = [...displayCourses, found];
    }
  }
  const [selectedCourseId, setSelectedCourseId] = useState<number>(displayCourses[0].id);
  const selectedCourse = displayCourses.find(c => c.id === selectedCourseId) || displayCourses[0];
  const selectedCourseIndex = displayCourses.findIndex(c => c.id === selectedCourse.id);

  // AI頂配教材大綱導覽卡片 (AI Master Materials Showcase - 10 Modules · 已全面擴充至 85 講)
  const lessonCountMap: Record<number, number> = {
    101: 9, 102: 9, 103: 9, 104: 8, 105: 9,
    106: 9, 107: 8, 108: 8, 109: 8, 110: 8,
  };
  const curriculumModules = [
    {
      badge: isChinese ? '教材 01 · 已擴充至 9 講' : 'Master 01 · Expanded to 9 Lessons',
      icon: '👑',
      title: isChinese ? '20年首席架構師 · AI-ATM 自動商業變現' : '20-Year Chief Architect · AI-ATM Commercial Monetization',
      desc: isChinese
        ? '徹底告別「1份時間賣1次」！結合三軌流量、AGY 6 語系獨立落地頁、PayUni/PayPal 防漏單與 $0 API 控本，打造 24H 無人自動販賣機。'
        : 'Break free from trading time for money. Triple-track traffic + AGY 6-language landing pages + $0 API cost control.',
      points: isChinese
        ? ['✓ 三軌流量引擎與平行時間多重收入', '✓ NEW：AGY 30分鐘建 6 語系銷售頁＋金流排錯', '✓ NEW：$0 API 4組Key輪替＋營運儀表板驗收']
        : ['✓ Triple-track traffic & parallel income', '✓ NEW: AGY 6-lang pages & payment troubleshooting', '✓ NEW: $0 API 4-key rotation & ops dashboard'],
      color: 'from-amber-500 to-yellow-600',
      border: 'hover:border-amber-400/60'
    },
    {
      badge: isChinese ? '教材 02 · 已擴充至 9 講' : 'Master 02 · Expanded to 9 Lessons',
      icon: '🎬',
      title: isChinese ? 'SaaS-AVME 3.0 雙引擎 AI 短影音自動化' : 'SaaS-AVME 3.0 Dual-Engine AI Short Video Matrix',
      desc: isChinese
        ? '手把手拆解 Remotion 無頭渲染＋開口即成片產線，並全新擴充「AI 不露臉 Podcast 語音播客」一魚多吃與 RTX 3060 排錯實務！'
        : 'Headless Remotion rendering + AI voiceover, now expanded with Faceless AI Podcast channels & GPU troubleshooting!',
      points: isChinese
        ? ['✓ 零剪輯 24H 自動出片＋前 3 秒爆款鉤子公式', '✓ NEW：AI 不露臉 Podcast × 有聲頻道一魚多吃', '✓ NEW：RTX 3060 顯存排錯＋多品牌分流代營運']
        : ['✓ Zero-edit 24/7 videos + 3-sec viral hooks', '✓ NEW: Faceless AI Podcast & audio channels', '✓ NEW: GPU VRAM fixes & multi-client ops'],
      color: 'from-emerald-500 to-teal-600',
      border: 'hover:border-emerald-400/60'
    },
    {
      badge: isChinese ? '教材 03 · 已擴充至 9 講' : 'Master 03 · Expanded to 9 Lessons',
      icon: '🌐',
      title: isChinese ? 'WordPress 多語系自動化 SEO 站群變現術' : 'WordPress Multilingual Automated SEO Network',
      desc: isChinese
        ? 'AI 雙大腦自動造血發布 12 獨立站，全新擴充「GEO AI 搜尋優化」、「去 AI 味母語質檢」與「AI 翻譯本地化高價接案 SOP」！'
        : 'Dual-brain automated publishing across 12 WP sites, now expanded with GEO optimization & B2B localization freelancing!',
      points: isChinese
        ? ['✓ 12 站自動造血去重＋多語系 REST API 發佈', '✓ NEW：GEO 讓 ChatGPT/Perplexity 主動推薦你', '✓ NEW：去 AI 味質檢＋多語系翻譯本地化接案']
        : ['✓ 12-site auto-publishing & deduplication', '✓ NEW: GEO optimization for AI search engines', '✓ NEW: Native transcreation QA & B2B localization'],
      color: 'from-cyan-500 to-blue-600',
      border: 'hover:border-cyan-400/60'
    },
    {
      badge: isChinese ? '教材 04 · 已擴充至 8 講' : 'Master 04 · Expanded to 8 Lessons',
      icon: '🤖',
      title: isChinese ? '24H 零人工看守：AI Agent 智慧客服與 RAG' : '24/7 Zero-Staff AI Agent Support & RAG Engine',
      desc: isChinese
        ? '將產品知識庫寫入私有 RAG，全新擴充「6 語系三大異議處理話術」、「自動帶 25% 推薦碼派單」與「模型停用自動巡檢鏈」！'
        : 'Private RAG sales bot, now expanded with 6-language objection handling, refCode checkout routing & model patrol!',
      points: isChinese
        ? ['✓ 私有防幻覺知識庫＋6 語系異議處理話術', '✓ NEW：對話中精準派發結帳頁＋保留 25% 推薦碼', '✓ NEW：模型停用自動巡檢備援鏈（月費趨近 $0）']
        : ['✓ Anti-hallucination RAG + 6-lang objection scripts', '✓ NEW: Smart checkout links with 25% refCode', '✓ NEW: Self-healing model patrol ($0-tier cost)'],
      color: 'from-purple-500 to-indigo-600',
      border: 'hover:border-purple-400/60'
    },
    {
      badge: isChinese ? '教材 05 · 已擴充至 9 講' : 'Master 05 · Expanded to 9 Lessons',
      icon: '💰',
      title: isChinese ? '25% 聯盟裂變與全球金流自動交付系統' : '25% Viral Affiliate Engine & Global Payments',
      desc: isChinese
        ? '10% 級差 + 10% 對等 + 5% 全球分紅協議！全新擴充「$1 破冰書裂變漏斗」、「B2B 客製結案尾款認列」與全球合規風控！'
        : '10% Tier + 10% Matching + 5% Global Pool, now expanded with $1 tripwire funnels & B2B custom deal settlement!',
      points: isChinese
        ? ['✓ 信用卡/PayPal/USDT 雙軌＋自然流量自動歸戶', '✓ NEW：$1 破冰書鎖客＋單書專屬 25% 推薦網', '✓ NEW：B2B 客製尾款結案分潤＋全球合規檢核']
        : ['✓ Fiat/PayPal/USDT + organic auto-binding', '✓ NEW: $1 tripwire lock-in & per-book 25% links', '✓ NEW: B2B custom deal payouts & compliance'],
      color: 'from-amber-500 to-orange-600',
      border: 'hover:border-amber-400/60'
    },
    {
      badge: isChinese ? '教材 06 · 已擴充至 9 講' : 'Master 06 · Expanded to 9 Lessons',
      icon: '📖',
      title: isChinese ? '全球電子書自動交付與 100% 倒抵 SaaS' : 'Global EBook Automated Delivery & 100% Offset SaaS',
      desc: isChinese
        ? '一次性加盟費 100% 倒抵抽成＋秒級加密交付！全新擴充「Amazon KDP / Etsy 多平台出海」、「動態跨期促銷」與 10 大禁書避坑！'
        : '100% offset SaaS + instant encrypted delivery, now expanded with Amazon KDP/Etsy multi-platform publishing!',
      points: isChinese
        ? ['✓ $990 100% 倒抵＋官網/雲教室雙站聯合展售', '✓ NEW：一稿多賣 Amazon KDP × Etsy × Gumroad', '✓ NEW：Ch 1~2 試閱＋動態多檔期促銷定價心理學']
        : ['✓ 100% fee offset + Dual-Site Exhibition', '✓ NEW: Multi-platform Amazon KDP & Etsy launch', '✓ NEW: Free preview & dynamic promo scheduling'],
      color: 'from-pink-500 to-rose-600',
      border: 'hover:border-pink-400/60'
    },
    {
      badge: isChinese ? '教材 07 · 已擴充至 8 講' : 'Master 07 · Expanded to 8 Lessons',
      icon: '🎨',
      title: isChinese ? 'LINE 貼圖 AI 批量生圖與全自動裁切上架' : 'LINE Sticker AI Batch Generation & Publishing',
      desc: isChinese
        ? '零繪畫基礎批量產出原創貼圖！全新擴充「九宮格角色不跑偏秘技」、「Etsy GoodNotes 數位貼紙包」與「$150~$500 客製接案」！'
        : 'Zero-drawing sticker factory, now expanded with character-sheet consistency, Etsy GoodNotes packs & custom orders!',
      points: isChinese
        ? ['✓ Python 10秒自動去背＋370x320 官方規格打包', '✓ NEW：九宮格角色鎖定＋Etsy 數位貼紙賣美金', '✓ NEW：寵物/店家高價客製接案＋吉祥物短影音']
        : ['✓ 10-sec Python crop & 370x320 ZIP packer', '✓ NEW: Character sheets + Etsy GoodNotes packs', '✓ NEW: $150-$500 custom orders & mascot Reels'],
      color: 'from-green-500 to-emerald-600',
      border: 'hover:border-green-400/60'
    },
    {
      badge: isChinese ? '教材 08 · 已擴充至 8 講' : 'Master 08 · Expanded to 8 Lessons',
      icon: '⚡',
      title: isChinese ? '全球網購訂閱型變現與 AI 協播自動化' : 'Global Subscription Monetization & AI Copilot',
      desc: isChinese
        ? '國際訂閱制自動協辦與 24H 無人直播！全新擴充「15 分鐘循環高轉換協播劇本」、「30 天自動留存流」與短影音預熱雙引擎！'
        : 'Global subscription funnels & 24/7 AI live-streams, expanded with looping sales scripts & 30-day retention flows!',
      points: isChinese
        ? ['✓ 跨時區無人協播＋自動綁定推薦碼防漏單', '✓ NEW：15分鐘循環互動劇本＋公屏關鍵字秒回', '✓ NEW：30天會員續訂關懷信＋短影音開播預熱']
        : ['✓ Cross-timezone live-streams + refCode lock', '✓ NEW: 15-min looping scripts & auto-replies', '✓ NEW: 30-day retention & Shorts pre-warming'],
      color: 'from-teal-500 to-cyan-600',
      border: 'hover:border-teal-400/60'
    },
    {
      badge: isChinese ? '教材 09 · 已擴充至 8 講' : 'Master 09 · Expanded to 8 Lessons',
      icon: '🔍',
      title: isChinese ? '零成本獲客：AI 尋客 365 天自動拓客' : 'Zero-Cost Traffic: 365-Day AI Prospecting Moat',
      desc: isChinese
        ? '告別昂貴廣告費！全新擴充「每日全球熱點雷達 6 語系發文」、「免費鉤子轉 $1 破冰漏斗」與「水庫 <=6 自動補水 50 條」！'
        : 'Say goodbye to ad spend! Now expanded with Global Trend Radar, $1 tripwire funnels & auto-replenishing queues!',
      points: isChinese
        ? ['✓ 跨平台客源採集＋零歷史去重防呆演算法', '✓ NEW：每日全球熱點雷達 × 6 語系自動吸客', '✓ NEW：免費鉤子轉 $1 破冰＋低水位自動補水']
        : ['✓ Cross-platform prospecting & deduplication', '✓ NEW: Global Trend Radar 6-lang social posts', '✓ NEW: Lead magnet to $1 funnel & auto-refill'],
      color: 'from-sky-500 to-blue-600',
      border: 'hover:border-sky-400/60'
    },
    {
      badge: isChinese ? '教材 10 · 已擴充至 8 講' : 'Master 10 · Expanded to 8 Lessons',
      icon: '💎',
      title: isChinese ? 'Web3 NFT 數位憑證與智能合約商務賦能' : 'Web3 Digital Licensing & Smart-Contract Checkout',
      desc: isChinese
        ? '不可篡改的數位軟體授權系統！全新擴充「無錢包法幣刷卡整合」、「實用型商業權益設計」與「企業會員忠誠度升級提案」！'
        : 'Tamper-proof licensing & smart contracts, expanded with walletless fiat onboarding & B2B loyalty programs!',
      points: isChinese
        ? ['✓ 鏈上智能合約支付與防偽授權開課', '✓ NEW：無錢包法幣刷卡確定性綁定落地術', '✓ NEW：實用型商業通行證＋企業會員忠誠度案']
        : ['✓ Smart-contract checkout & license verification', '✓ NEW: Walletless fiat-to-Web3 onboarding', '✓ NEW: Utility pass design & B2B loyalty deals'],
      color: 'from-violet-500 to-purple-600',
      border: 'hover:border-violet-400/60'
    }
  ];

  // Email forwarding & download state
  const [buyerEmail, setBuyerEmail] = useState('');
  const [targetEmail, setTargetEmail] = useState('');
  const [isForwarding, setIsForwarding] = useState(false);
  const [unlockedLink, setUnlockedLink] = useState<string | null>(null);
  const [downloadLinks, setDownloadLinks] = useState<any | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleForwardAndUnlock = async () => {
    setStatusMsg(null);
    if (!targetEmail || !targetEmail.includes('@')) {
      setStatusMsg({
        type: 'error',
        text: isChinese ? '請輸入欲接收或轉發的有效電子信箱 (Email)' : 'Please enter a valid recipient email address.'
      });
      return;
    }

    setIsForwarding(true);
    try {
      const res = await fetch('/api/course/forward', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerEmail: buyerEmail.trim() || targetEmail.trim(),
          walletAddress: address || '',
          targetEmail: targetEmail.trim(),
          packageId: selectedCourse.id
        })
      });
      const data = await res.json();
      if (data.success) {
        setUnlockedLink(data.courseLink);
        if (data.downloadLinks) setDownloadLinks(data.downloadLinks);
        setStatusMsg({
          type: 'success',
          text: isChinese
            ? `✅ 驗證成功！各語系教材與下載連結已發送至 ${targetEmail}，您也可以直接在下方點選各語系版本下載！`
            : `✅ Verified! Multi-language material links forwarded to ${targetEmail}, and unlocked below!`
        });
      } else {
        setStatusMsg({
          type: 'error',
          text: data.error || (isChinese ? '查無購買紀錄或轉發失敗' : 'Verification failed or no purchase record found.')
        });
      }
    } catch (e: any) {
      setStatusMsg({
        type: 'error',
        text: e.message || (isChinese ? '系統連線異常' : 'Network error')
      });
    } finally {
      setIsForwarding(false);
    }
  };

  // Determine default fallback HTML based on course name/price/index if not explicitly saved in DB
  const isAvmeCourse =
    selectedCourseIndex === 1 ||
    Number(selectedCourse.price) === 99 ||
    String(selectedCourse.name_zh || '').toLowerCase().includes('avme') ||
    String(selectedCourse.name_en || '').toLowerCase().includes('avme');

  const defaultHtmlZh = isAvmeCourse ? SAAS_AVME_PROMO_HTML_ZH : BIGMONEY_PROMO_HTML_ZH;
  const defaultHtmlEn = isAvmeCourse ? SAAS_AVME_PROMO_HTML_EN : BIGMONEY_PROMO_HTML_EN;

  const customPromoHtml = isChinese
    ? (selectedCourse.promo_html_zh || selectedCourse.promo_html_en || defaultHtmlZh)
    : (selectedCourse.promo_html_en || selectedCourse.promo_html_zh || defaultHtmlEn);

  // Hydrate and execute any <script> tags inside customPromoHtml (e.g. 5-project carousel & language toggle)
  useEffect(() => {
    const container = promoContainerRef.current;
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
  }, [customPromoHtml, selectedCourseId, lang]);

  return (
    <section id="tutor-courses" className="w-full max-w-7xl px-3 sm:px-6 py-10 md:py-16 scroll-mt-24 overflow-hidden">
      <div className="bg-gradient-to-br from-emerald-950/60 via-slate-900/90 to-cyan-950/60 border border-emerald-500/40 rounded-3xl p-4 sm:p-8 md:p-14 relative overflow-hidden shadow-[0_0_60px_rgba(16,185,129,0.2)]">
        {/* 背景裝飾光暈 */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-[100px] pointer-events-none" />

        {/* 1. 頂部標題導覽區 */}
        <div className="text-center mb-10 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-sm font-bold mb-5 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            <span>🎓</span>
            {isChinese ? 'AI頂配教材導覽專區・付費秒級下載 ＋ 一鍵轉發電郵' : 'AI Master Materials Guide · Instant Download & Email Forwarding'}
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-5 tracking-tight text-white drop-shadow-lg leading-tight">
            {isChinese ? '🔥 AI頂配教材導覽專區・手把手實戰秘笈' : '🔥 AI Master Materials Guide & Practical Blueprint'}
          </h2>
          <p className="text-lg md:text-xl text-emerald-100/85 max-w-4xl mx-auto leading-relaxed">
            {isChinese
              ? '從零打造您的 24H 自動化獲客系統！購買後不僅立即解鎖「AI頂配教材」高清下載、自動寄送至您的信箱，還可隨時「一鍵轉發電郵」給團隊或朋友，並全額納入 25% 聯盟推廣分潤！'
              : 'Build your 24/7 automated client acquisition system from scratch! Unlock instant AI Master Materials download, automatic inbox delivery, 1-click email forwarding to your team, and full 25% affiliate commissions!'}
          </p>
        </div>

        {/* 1.5 頂部教材快速切換頁籤 (點擊即切換下方完整宣傳頁與結帳金額) */}
        <div className="mb-8 relative z-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4">
            <h3 className="text-lg md:text-xl font-black text-white flex items-center gap-2">
              <span>📚</span>
              {lang === 'zh-TW' ? '請點選欲閱覽與選購的「AI頂配教材」專題：' :
               lang === 'zh-CN' ? '请点选欲阅览与选购的「AI顶配教材」专题：' :
               lang === 'ja-JP' ? '閲覧・購入する「AIマスター教材」を選択してください：' :
               lang === 'ko-KR' ? '열람 및 구매할 「AI 마스터 교재」를 선택하세요:' :
               lang === 'vi-VN' ? 'Chọn chuyên đề 「Giáo trình AI」 để xem & đặt mua:' :
               'Select an AI Master Material to Preview & Order:'}
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-emerald-300">🌐</span>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                aria-label="Select Language"
                className="bg-slate-900 hover:bg-slate-800 text-white border border-emerald-400/50 rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.25)]"
              >
                {langOptions.map((opt) => (
                  <option key={opt.code} value={opt.code} className="bg-slate-900 text-white">
                    {opt.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayCourses.map((course, idx) => {
              const isSelected = course.id === selectedCourse.id;
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => {
                    setSelectedCourseId(course.id);
                    setTimeout(() => {
                      document.getElementById('tutor-course-preview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 60);
                  }}
                  className={`text-left cursor-pointer rounded-2xl p-5 border transition-all duration-300 flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-gradient-to-r from-emerald-900/80 via-teal-900/70 to-cyan-900/80 border-amber-400 shadow-[0_0_30px_rgba(250,204,21,0.3)] scale-[1.01]'
                      : 'bg-black/50 border-white/15 hover:border-emerald-400/50 hover:bg-white/5'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${
                        isSelected ? 'bg-amber-400 text-black' : 'bg-white/10 text-gray-300'
                      }`}>
                        {isChinese ? `🎓 頂配教材 ${String(idx + 1).padStart(2, '0')}` : `🎓 Course ${String(idx + 1).padStart(2, '0')}`}
                      </span>
                      {lessonCountMap[course.id] && (
                        <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">
                          {isChinese ? `✨ 已擴充至 ${lessonCountMap[course.id]} 講` : `✨ ${lessonCountMap[course.id]} Lessons`}
                        </span>
                      )}
                      <span className="text-xs font-bold text-emerald-300">
                        {course.discount_text || (isChinese ? '享 25% 推廣分潤' : '25% Affiliate Eligible')}
                      </span>
                    </div>
                    <div className="font-black text-white text-base md:text-lg leading-snug">
                      {isChinese ? course.name_zh : (course.name_en || course.name_zh)}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-2xl md:text-3xl font-black font-mono text-amber-400">
                      ${course.price}
                    </div>
                    <div className="text-[11px] text-gray-300 font-bold">
                      {isSelected ? (isChinese ? '👁️ 當前預覽中' : '👁️ Viewing') : (isChinese ? '點擊切換 →' : 'View →')}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. AI頂配教材宣傳文案 HTML 或預設三大核心大綱導覽卡片 */}
        <div id="tutor-course-preview" className="mb-12 relative z-10 scroll-mt-24">
          {/* 明確的當前預覽課程提示條：切換任何教材皆立即更新標題與快速操作 */}
          <div className="mb-4 rounded-2xl bg-gradient-to-r from-emerald-950/90 via-slate-900/95 to-cyan-950/90 border border-amber-400/50 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_0_25px_rgba(250,204,21,0.18)]">
            <div className="min-w-0">
              <div className="text-[11px] font-black text-amber-300 mb-0.5">
                {isChinese
                  ? `👁️ 當前正在預覽：頂配教材 ${String(selectedCourseIndex + 1).padStart(2, '0')}${lessonCountMap[selectedCourse.id] ? `（已擴充至 ${lessonCountMap[selectedCourse.id]} 講）` : ''}`
                  : `👁️ Now Previewing: Course ${String(selectedCourseIndex + 1).padStart(2, '0')}`}
              </div>
              <div className="text-sm sm:text-base font-black text-white truncate">
                {isChinese ? selectedCourse.name_zh : (selectedCourse.name_en || selectedCourse.name_zh)}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xl font-black font-mono text-amber-400">${selectedCourse.price}</span>
              <a
                href="#course-checkout-box"
                className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition"
              >
                {isChinese ? '💳 直接結帳開通 ↓' : '💳 Checkout ↓'}
              </a>
            </div>
          </div>

          {customPromoHtml.trim() ? (
            <div
              key={`${selectedCourse.id}-${lang}`}
              ref={promoContainerRef}
              className="w-full rounded-2xl overflow-hidden"
              dangerouslySetInnerHTML={{ __html: customPromoHtml }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {curriculumModules.map((mod, idx) => (
                <div
                  key={idx}
                  className={`bg-white/5 border border-white/10 ${mod.border} rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] flex flex-col justify-between backdrop-blur-md`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/10 text-emerald-300 border border-white/10">
                        {mod.badge}
                      </span>
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-2xl shadow-lg`}>
                        {mod.icon}
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3 leading-snug">
                      {mod.title}
                    </h4>
                    <p className="text-gray-300 text-sm leading-relaxed mb-5">
                      {mod.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-1.5">
                    {mod.points.map((pt, pIdx) => (
                      <div key={pIdx} className="text-xs font-semibold text-emerald-300/90">
                        {pt}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 3. 多套教材快速切換卡片列 */}
        <div id="course-checkout-box" className="mb-10 relative z-10 scroll-mt-24">
          <h3 className="text-lg font-bold text-emerald-300 mb-4 flex items-center gap-2">
            <span>🎯</span>
            {isChinese ? '點選您要選購或領取的「AI頂配教材」方案：' : 'Select Your AI Master Materials Package:'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayCourses.map((course) => {
              const isSelected = course.id === selectedCourse.id;
              return (
                <div
                  key={course.id}
                  onClick={() => setSelectedCourseId(course.id)}
                  className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-gradient-to-r from-emerald-900/60 to-cyan-900/60 border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.35)] scale-[1.01]'
                      : 'bg-black/40 border-white/10 hover:border-emerald-500/40 hover:bg-white/5'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`w-3 h-3 rounded-full ${isSelected ? 'bg-emerald-400 animate-pulse' : 'bg-gray-600'}`} />
                      <span className="text-xs font-bold text-emerald-300">
                        {course.discount_text || (isChinese ? '享 25% 推廣分潤' : '25% Affiliate Eligible')}
                      </span>
                    </div>
                    <h4 className="font-bold text-white text-base md:text-lg">
                      {isChinese ? course.name_zh : (course.name_en || course.name_zh)}
                    </h4>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-2xl font-black font-mono text-emerald-400">
                      ${course.price}
                    </div>
                    <div className="text-[11px] text-gray-400">USDT</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. 左右雙欄：左側雙軌秒級結帳 / 右側學員下載與一鍵轉發電郵 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
          {/* 左側：教材選購結帳區 */}
          <div className="bg-gray-900/90 border border-emerald-500/30 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {isChinese ? 'STEP 1 · 立即結帳開通 AI頂配教材' : 'STEP 1 · Instant Materials Checkout'}
                </span>
                <span className="text-emerald-400 font-mono font-black text-2xl">
                  ${selectedCourse.price} USDT
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-black/50 border border-white/10 mb-6">
                <div className="text-xs text-gray-400 mb-1">
                  {isChinese ? '當前選定 AI頂配教材：' : 'Selected AI Master Materials:'}
                </div>
                <div className="text-lg font-bold text-white mb-2">
                  {isChinese ? selectedCourse.name_zh : (selectedCourse.name_en || selectedCourse.name_zh)}
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {isChinese ? '✓ 付款後自動寄送教材信件' : '✓ Auto Email Delivery'}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    {isChinese ? '✓ 計入 25% 推廣業績分潤' : '✓ 25% Affiliate Commission'}
                  </span>
                </div>
                {(selectedCourse.id === 100 || selectedCourse.id === 111 || selectedCourse.id === 112 || Number(selectedCourse.price) >= 198) && (
                  <div className="mt-3 p-3.5 rounded-xl bg-amber-500/15 border border-amber-400/50 text-xs text-amber-200 leading-relaxed space-y-2">
                    {selectedCourse.id === 100 && (
                      <>
                        <span className="font-black text-amber-300 block">
                          {isChinese
                            ? '📢 教案擴充調價預告：10 門核心課已由 49 講擴充至 85 講！現行 $198 為限時鎖價，未來將調漲至 $248。'
                            : '📢 Upcoming Price Notice: 10 core courses expanded from 49 to 85 lessons! Current $198 locks your price before increasing to $248.'}
                        </span>
                        <p className="text-amber-100/90">
                          {isChinese
                            ? '🎁 含 10 門核心課（85 講終身免費看）＋ 前 10 套官方名家電子書自動解鎖 ＋ 贈萬商廣告系統 1 年！日後想進階學習持續更新課，可直接補差價 $200 升級 $398 方案（加碼再送價值 $990 的 SaaS 自產書系統）。'
                            : '🎁 Includes 10 Core Courses (85 Lessons) + First 10 Official Master E-Books + 1-Year Ad Network! Upgrade later to $398 by paying the $200 difference (unlocks Full E-Book SaaS with $990 credit).'}
                        </p>
                      </>
                    )}
                    {selectedCourse.id === 111 && (
                      <>
                        <span className="font-black text-emerald-300 block">
                          {isChinese
                            ? '🚀 $398 進階持續課升級方案（支援 $198 舊生補差價 $200 升級！）：'
                            : '🚀 $398 Continuous Advanced Courses Pass ($198 Buyers Upgrade for $200 Diff!):'}
                        </span>
                        <p className="text-amber-100/90">
                          {isChinese
                            ? '💎 含原 10 門課（85 講）＋ 前 10 套官方名家電子書自動解鎖（與 $198 一致）＋ 後續持續進階課程 ＋ 萬商廣告系統 1 年！完成購買後，另享 VIP 專屬特權：僅需再加碼 +$398（合計 $796）即可自動開通原價 $990 的一整套電子書 SaaS 自產書系統（享 $990 等值 10% 平台服務費抵扣額）！'
                            : '💎 Includes 10 Core Courses (85 Lessons) + First 10 Official Master E-Books (same as $198) + Continuous Advanced Courses + 1-Year Ad Studio! Plus exclusive VIP add-on privilege: add just +$398 (total $796) to unlock the full $990 E-Book SaaS Auto-Publisher with $990 fee-credit value!'}
                        </p>
                      </>
                    )}
                    {selectedCourse.id === 112 && (
                      <>
                        <span className="font-black text-amber-300 block">
                          {isChinese
                            ? '👑 $600 終身全站尊榮通行證：全站所有課程永久免費 ＋ 全部 15+ 套官方名家電子書自動解鎖！'
                            : '👑 $600 All-Access Lifetime Pass: All Future Courses Free Forever + All 15+ Official Master E-Books Auto-Unlocked!'}
                        </span>
                        <p className="text-amber-100/90">
                          {isChinese
                            ? '🎁 好康大放送：加碼自動解鎖 20 年總工程師壓箱非賣品《掌控多工多 AI Agent 分工對話框實戰技能書 (SKILL)》（參考價值 $2,000，不對外單賣，凡推廣業績／直購／累積自購滿 $600 即免費解鎖）！另贈萬商廣告系統 3 年＋直升 3% 級差＋獨享 +$298 尊榮加購原價 $990 SaaS 自產書系統！'
                            : '🎁 Exclusive Bonus: Auto-unlocks our $2,000-value Not-For-Sale "Multi-Agent Commander SKILL Vault" (free at $600+ affiliate sales, direct pass, or cumulative purchases)! Plus 3-Year Global Ad Studio, Instant 3% Tier, and exclusive +$298 Add-On for $990 E-Book SaaS!'}
                        </p>
                      </>
                    )}
                    {(selectedCourse.id === 113 || selectedCourse.id === 114) && (
                      <>
                        <span className="font-black text-emerald-300 block">
                          {isChinese
                            ? selectedCourse.id === 114
                              ? '👑 $600 尊榮學員專屬加購（+$298）：付款立即自動開通原價 $990 電子書 SaaS 自產書系統！'
                              : '💎 $398 進階課學員專屬加購（+$398）：付款立即自動開通原價 $990 電子書 SaaS 自產書系統！'
                            : '💎 Exclusive VIP Add-On: Instant Activation of Full $990 E-Book SaaS Auto-Publisher!'}
                        </span>
                        <p className="text-amber-100/90">
                          {isChinese
                            ? '✨ 付款完成後系統自動注入 $990 等值 10% 平台服務費抵扣額 ＋ 首年 3 本配額 ＋ 官網與 AI 雲教室雙站聯合展售權限（不破壞原價 $990 獨立加盟商門檻）。'
                            : '✨ Auto-credits $990 equivalent 10% platform fee balance + 3-book first-year quota + Dual-Site Exhibition on nft1314.party & vip.5208.uk.'}
                        </p>
                      </>
                    )}
                    <a
                      href="/ebook-store"
                      className="inline-block text-cyan-300 hover:text-cyan-200 underline font-bold pt-1"
                    >
                      {isChinese
                        ? '📚 前往名家電子書城免費試閱第 1~2 章（優惠延長至 2027/01/31）➔'
                        : '📚 Browse All 13 Official Master E-Books (Free Ch 1-2 Preview · Promo Until 2027/01/31) ➔'}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <PayUniButton
                packageId={selectedCourse.id}
                priceInUSDT={selectedCourse.price}
                productType="DIRECT_COURSE"
                productName={isChinese ? selectedCourse.name_zh : (selectedCourse.name_en || selectedCourse.name_zh)}
              />
              <PayPalButton
                packageId={selectedCourse.id}
                priceInUSDT={selectedCourse.price}
                productType="DIRECT_COURSE"
                productName={isChinese ? selectedCourse.name_zh : (selectedCourse.name_en || selectedCourse.name_zh)}
              />
              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-gray-800"></div>
                <span className="flex-shrink-0 mx-4 text-gray-500 text-xs font-medium">OR WEB3 USDT</span>
                <div className="flex-grow border-t border-gray-800"></div>
              </div>
              <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
                <p className="font-bold text-amber-300 mb-1">
                  {isChinese
                    ? '⛓️ Web3 Polygon 智能合約自動發貨升級說明'
                    : '⛓️ Web3 Polygon Smart-Contract Fulfillment Notice'}
                </p>
                <p className="text-gray-300">
                  {isChinese
                    ? `AI 頂配教材 SKU #${selectedCourse.id} 正待 Polygon 鏈上批次啟動；如需立即自動開通與接收 4 語系下載包，請直接使用上方「PayUni 刷卡」或「PayPal」秒級結帳。若需以 USDT 轉帳購買，請聯繫總工程師 CTO SEN（LINE / 微信：ceo1314home）人工即時開通。`
                    : `AI Master Material SKU #${selectedCourse.id} is pending on-chain Polygon batch activation. Use PayUni or PayPal above for instant auto-unlock & download links, or contact CTO SEN (LINE/WeChat: ceo1314home) for direct USDT fulfillment.`}
                </p>
              </div>
            </div>
          </div>

          {/* 右側：學員下載 & 一鍵轉發電郵區 */}
          <div className="bg-gray-900/90 border border-cyan-500/30 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  {isChinese ? 'STEP 2 · AI頂配教材下載 & 轉發電郵' : 'STEP 2 · Download & Forward Email'}
                </span>
                <span className="text-xs text-gray-400">
                  {address
                    ? (isChinese ? `已連結錢包: ${address.substring(0, 6)}...` : `Wallet: ${address.substring(0, 6)}...`)
                    : (isChinese ? '支援購買信箱驗證' : 'Email Verification')}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                {isChinese ? '📤 付費學員專屬：AI頂配教材下載與轉發電郵' : '📤 Student Portal: Download & Forward via Email'}
              </h3>
              <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                {isChinese
                  ? '已完成購買之學員，請輸入您的「購買驗證信箱」（若已連接購買錢包可免填）以及「欲接收/轉發的目標信箱」，即可立即解鎖下載並將 AI頂配教材 轉寄至指定信箱！'
                  : 'Purchased students: Enter your purchase email (optional if wallet connected) and the target recipient email to immediately unlock the download link and forward the AI Master Materials via email!'}
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    {isChinese ? '1. 購買驗證信箱 (若使用信用卡購買請填寫)：' : '1. Your Purchase Email (for verification):'}
                  </label>
                  <input
                    type="email"
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder={isChinese ? '輸入您購買時填寫的 Email' : 'Your purchase email address'}
                    className="w-full bg-black border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-cyan-300 font-semibold mb-1">
                    {isChinese ? '2. 欲接收 / 轉發教材的目標電子信箱 (必填)：' : '2. Target Email to Receive / Forward Materials (Required):'}
                  </label>
                  <input
                    type="email"
                    value={targetEmail}
                    onChange={(e) => setTargetEmail(e.target.value)}
                    placeholder={isChinese ? '輸入欲接收教材的親友或個人 Email' : 'Recipient email to receive download link'}
                    className="w-full bg-black border border-cyan-500/50 rounded-xl px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <button
                onClick={handleForwardAndUnlock}
                disabled={isForwarding}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-white font-bold rounded-xl shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>📧</span>
                {isForwarding
                  ? (isChinese ? '驗證與發送信件中...' : 'Verifying & Sending Email...')
                  : (isChinese ? '一鍵轉發 AI頂配教材 至信箱 & 解鎖下載' : 'Forward AI Master Materials & Unlock Download')}
              </button>

              {statusMsg && (
                <div className={`mt-4 p-3 rounded-xl text-xs font-medium ${
                  statusMsg.type === 'success'
                    ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                    : 'bg-red-500/20 border border-red-500/40 text-red-300'
                }`}>
                  {statusMsg.text}
                </div>
              )}

              {unlockedLink && (
                <div className="mt-4 space-y-3">
                  <a
                    href={unlockedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-black font-black rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all"
                  >
                    <span>📥</span>
                    {isChinese ? '立即點擊下載 / 進入 vip.5208.uk 學員教室' : 'Click Here to Download / Enter vip.5208.uk Classroom'}
                  </a>

                  {downloadLinks && (
                    <div className="p-4 rounded-xl bg-black/60 border border-emerald-500/40 space-y-2">
                      <div className="text-xs font-bold text-emerald-300 mb-2">
                        {isChinese
                          ? '📚 統一由 VIP 創客實戰學院 (vip.5208.uk) 供檔・點選語系直接下載：'
                          : '📚 Hosted on VIP Academy (vip.5208.uk) · Select Language to Download:'}
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                        <a href={downloadLinks.zh_tw} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 flex items-center justify-between">
                          <span>🇹🇼 繁體中文 PDF</span>
                          <span>⬇</span>
                        </a>
                        <a href={downloadLinks.zh_cn} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 flex items-center justify-between">
                          <span>🇨🇳 简体中文 PDF</span>
                          <span>⬇</span>
                        </a>
                        <a href={downloadLinks.en} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 flex items-center justify-between">
                          <span>🇺🇸 English PDF</span>
                          <span>⬇</span>
                        </a>
                        <a href={downloadLinks.ja} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 flex items-center justify-between">
                          <span>🇯🇵 日本語版 PDF</span>
                          <span>⬇</span>
                        </a>
                        <a href={downloadLinks.interactive_html} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/50 text-emerald-300 flex items-center justify-between">
                          <span>🌐 雙語互動閱讀器</span>
                          <span>↗</span>
                        </a>
                        <a href={downloadLinks.code_zip} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-lg bg-purple-950/60 hover:bg-purple-900/60 border border-purple-500/50 text-purple-300 flex items-center justify-between">
                          <span>💻 實戰源碼包 (.zip)</span>
                          <span>⬇</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
