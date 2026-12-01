import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { Providers } from './providers';
import { Suspense } from 'react';
import ReferralTracker from '@/components/ReferralTracker';
import ChatWidget from '@/components/ChatWidget';
import PWARegister from '@/components/PWARegister';

const MONTHLY_SEO_THEMES: Record<number, { title: string; description: string }> = {
  1: {
    title: 'WeiXiang AI-ATM｜新年一人公司自動變現：AI 出版 × 24H 全球收單引擎',
    description: '新年啟動睡後收入！用 AI 在 24 小時內打造全球雙語電子書與自動收單店鋪，結合多語系 SEO 與 25% 聯盟分潤。',
  },
  2: {
    title: 'WeiXiang AI-ATM｜不寫一行程式！打造你的 24H AI 知識自動販賣機',
    description: '免程式、免專業寫作背景，從多語系電子書出版到全球信用卡／PayPal 收款與 3 秒自動發貨一站完成。',
  },
  3: {
    title: 'WeiXiang AI-ATM｜春季副業首選：AI 自動來客 × 多語系電子書變現',
    description: '20 年首席架構師親研：結合短影音矩陣、WP SEO 站群與自動收單系統，讓 AI 員工 24H 替你全球接單。',
  },
  4: {
    title: 'WeiXiang AI-ATM｜把 1 份時間賣向全球：AI 出版與自動收單系統',
    description: '告別工時換薪水！建立屬於自己的 4 語系數位商品與自動交付系統，一次建置終身自動化收款。',
  },
  5: {
    title: 'WeiXiang AI-ATM｜下班後打造被動收入：AI 出版與 24H 自動交付店鋪',
    description: '專為創作者與斜槓族設計的 AI-ATM 自動商業變現引擎，一杯咖啡價起立即體驗完整實戰課與電子書。',
  },
  6: {
    title: 'WeiXiang AI-ATM｜年中衝刺必備：AI 自動化 SEO 站群 × 全球收單系統',
    description: '用 AI 打造長尾被動流量與自動化成交閉環，支援全球刷卡、PayPal 與即時雲教室解鎖交付。',
  },
  7: {
    title: 'WeiXiang AI-ATM｜暑期輕創業指南：24H AI 知識販賣機實戰系統',
    description: '從 AI 生成雙語精裝書到全球百站廣告曝光，一次掌握 10 門實戰大師課與可商用源碼工具包。',
  },
  8: {
    title: 'WeiXiang AI-ATM｜AI Agent 替你 24H 賣書收錢：全球雙語出版變現術',
    description: '結合 24H AI 智慧客服、自動收單金流與 25% 聯盟裂變分潤，打造全年無休的個人數位資產帝國。',
  },
  9: {
    title: 'WeiXiang AI-ATM｜秋季升級必學：20 年架構師 AI 自動商業變現全案',
    description: '完整拆解 AI 出版、短影音獲客、多語系 SEO 與自動化金流交付，終身買斷雲教室無限次回放學習。',
  },
  10: {
    title: 'WeiXiang AI-ATM｜第四季爆單引擎：AI 自動來客 × 全球電子書收單',
    description: '把握年底消費旺季！快速上線你的全球雙語電子書與自動交付店鋪，付款 3 秒自動解鎖免人工看守。',
  },
  11: {
    title: 'WeiXiang AI-ATM｜雙 11 創客實戰：AI 出版 × 萬商全球廣告自動變現',
    description: '買斷全套 10 門 AI 實戰課再贈萬商廣告系統 1 年曝光，讓你的知識與品牌在多語系站群 24H 持續收單。',
  },
  12: {
    title: 'WeiXiang AI-ATM｜24H 打造全球雙語電子書與自動收單店鋪 · 年終企劃',
    description: '年終佈局明年睡後收入！20 年首席架構師親研 AI 出版與自動變現系統，一杯咖啡價起立即體驗。',
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const taipeiMonth = Number(
    new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Taipei', month: 'numeric' }).format(new Date())
  );
  const theme = MONTHLY_SEO_THEMES[taipeiMonth] || MONTHLY_SEO_THEMES[12];

  return {
    metadataBase: new URL('https://nft1314.party'),
    title: theme.title,
    description: theme.description,
    keywords: [
      'Weixiang AI-ATM',
      '微享 AI',
      'AI自動來客系統',
      '知識自動販賣機',
      'AI多語系SEO',
      '萬商自助廣告系統',
      'VIP全球電子書',
      '25%聯盟分潤',
    ],
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title: theme.title,
      description: theme.description,
      url: 'https://nft1314.party',
      siteName: 'WeiXiang AI 微享自動來客系統',
      locale: 'zh_TW',
      type: 'website',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
      ? {
          verification: {
            google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
          },
        }
      : {}),
    appleWebApp: {
      capable: true,
      title: 'WeiXiang',
      statusBarStyle: 'black-translucent',
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cfBeaconToken =
    process.env.NEXT_PUBLIC_CF_BEACON_TOKEN || 'c7ed5d34ef4141dd9d42482afba9b631';

  return (
    <html lang="zh-TW">
      <body className="bg-[#0a0a0f] text-white min-h-screen overflow-x-hidden">
        <PWARegister />
        <Suspense fallback={null}>
          <ReferralTracker />
        </Suspense>
        <Providers>
          {children}
          <ChatWidget />
        </Providers>
        <Script
          id="cloudflare-web-analytics"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: cfBeaconToken })}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
