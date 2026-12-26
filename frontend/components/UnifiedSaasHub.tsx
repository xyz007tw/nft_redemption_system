'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import PayPalButton from '@/components/PayPalButton';

interface SaasHubResponse {
  ok: boolean;
  email: string;
  totalSalesUsd: number;
  systems: {
    saas1_courses: {
      unlocked: boolean;
      lastPackageId: number | null;
      studioUrl: string;
    };
    saas2_ad_studio: {
      unlocked: boolean;
      tier: string | null;
      remainingDays: number;
      expiresAt: string | null;
      studioUrl: string;
    };
    saas3_alliance: {
      unlocked: boolean;
      tier: string | null;
      code: string | null;
      hasPrivateAiKey: boolean;
      studioUrl: string;
    };
    saas4_social_studio: {
      unlocked: boolean;
      isPaid: boolean;
      tenantId: string | null;
      tier: string | null;
      status: string | null;
      videoAddonEnabled: boolean;
      postsSentMonth: number;
      expiresAt: string | null;
      studioUrl: string;
    };
  };
}

export default function UnifiedSaasHub({ email }: { email: string }) {
  const [data, setData] = useState<SaasHubResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [socialPlanChoice, setSocialPlanChoice] = useState<'301' | '302' | '303' | '304'>('303');
  const [showSocialPay, setShowSocialPay] = useState(false);

  const socialPlans = {
    '301': { pkgId: 301, price: 9, label: '個人圖文月繳 ($9 首月優惠)' },
    '302': { pkgId: 302, price: 95, label: '個人圖文年繳 ($95・贈萬商廣告30天)' },
    '303': { pkgId: 303, price: 129, label: '個人影音全能年繳 ($129・含雲端短影音)' },
    '304': { pkgId: 304, price: 299, label: '多站商務影音年繳 ($299・5 WP站+90支/月)' },
  } as const;

  useEffect(() => {
    const clean = (email || '').trim().toLowerCase();
    if (!clean || !clean.includes('@')) return;
    let alive = true;
    setLoading(true);
    fetch(`/api/saas-hub/status?email=${encodeURIComponent(clean)}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (alive && json?.ok) setData(json);
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [email]);

  const sys = data?.systems;
  const activeSocial = socialPlans[socialPlanChoice];

  return (
    <section className="mb-10 bg-gray-800/80 border border-cyan-500/30 rounded-3xl p-6 md:p-8 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 text-xs font-bold mb-2 border border-cyan-500/30">
            🚀 單一帳號統一歸戶・各套獨立開通與付費
          </div>
          <h2 className="text-2xl font-black text-white">我的 4 大 AI SaaS 雲端工作台</h2>
          <p className="text-xs text-gray-400 mt-1">
            所有 SaaS 消費均自動累加至同一個 Email 業績（升等 3% / 6% / 10% 推廣級差），底層微服務完全隔離互不影響。
          </p>
        </div>
        {loading && <span className="text-xs text-cyan-300 animate-pulse">同步 4 大系統權限中...</span>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* SaaS 1 */}
        <div className="bg-gray-900/90 border border-gray-700/80 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-emerald-400">第 1 套 SaaS・知識交付</span>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                  sys?.saas1_courses.unlocked
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-gray-800 text-gray-400 border border-gray-700'
                }`}
              >
                {sys?.saas1_courses.unlocked ? '✅ 已開通' : '🔒 尚未開通'}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white">AI-ATM 頂配教材與雙語電子書</h3>
            <p className="text-xs text-gray-400 mt-1">
              10 大實戰課程、VIP 雲教室與 4 語系浮水印 PDF 自動交付引擎。
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {sys?.saas1_courses.unlocked ? (
              <a
                href="https://vip.5208.uk/dashboard/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition"
              >
                🎓 進入 VIP 雲教室 ↗
              </a>
            ) : (
              <Link
                href="/#pricing"
                className="flex-1 text-center py-2.5 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold text-xs transition"
              >
                🔓 選購開通（$6 起 / $198 全套）
              </Link>
            )}
            <Link
              href="/ebook-store"
              className="py-2.5 px-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold text-xs transition"
            >
              📖 電子書店
            </Link>
          </div>
        </div>

        {/* SaaS 2 */}
        <div className="bg-gray-900/90 border border-gray-700/80 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-amber-400">第 2 套 SaaS・站外拉客</span>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                  sys?.saas2_ad_studio.unlocked
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-gray-800 text-gray-400 border border-gray-700'
                }`}
              >
                {sys?.saas2_ad_studio.unlocked
                  ? `✅ 投放中・剩 ${sys.saas2_ad_studio.remainingDays} 天`
                  : '🔒 尚未開通'}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white">萬商廣告 SaaS (/ad-studio)</h3>
            <p className="text-xs text-gray-400 mt-1">
              32 → 100 座 WordPress SEO/GEO 站群輪播廣告曝光，免費可試播 3 天。
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/ad-studio"
              className={`flex-1 text-center py-2.5 px-3 rounded-xl font-extrabold text-xs transition ${
                sys?.saas2_ad_studio.unlocked
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                  : 'bg-gray-800 hover:bg-gray-700 text-amber-300 border border-amber-500/40'
              }`}
            >
              {sys?.saas2_ad_studio.unlocked ? '📢 進入萬商廣告後台 ↗' : '🎁 免費試播 3 天'}
            </Link>
            <Link
              href="/sponsor"
              className="py-2.5 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold text-xs transition"
            >
              💳 $15/月・$120/年解鎖
            </Link>
          </div>
        </div>

        {/* SaaS 3 */}
        <div className="bg-gray-900/90 border border-gray-700/80 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-purple-400">第 3 套 SaaS・組織裂變</span>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                  sys?.saas3_alliance.unlocked
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                    : 'bg-gray-800 text-gray-400 border border-gray-700'
                }`}
              >
                {sys?.saas3_alliance.unlocked
                  ? `✅ 已開通 (${sys.saas3_alliance.code || '領袖版'})`
                  : '🔒 尚未開通'}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white">AI 群伙同盟批量系統 (/alliance)</h3>
            <p className="text-xs text-gray-400 mt-1">
              一次開 5～50 套團隊子站＋團隊長私人 API 知識庫 AI 談單客服。
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {sys?.saas3_alliance.unlocked ? (
              <Link
                href="/alliance/studio"
                className="flex-1 text-center py-2.5 px-3 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-extrabold text-xs transition"
              >
                🤝 進入群伙同盟工作台 ↗
              </Link>
            ) : (
              <Link
                href="/alliance"
                className="flex-1 text-center py-2.5 px-3 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 font-bold text-xs transition"
              >
                🔓 獨立開通（$29 / $150 / $600）
              </Link>
            )}
          </div>
        </div>

        {/* SaaS 4 */}
        <div className="bg-gray-900/90 border border-sky-500/40 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-sky-400">第 4 套 SaaS・站內養粉＋短影音</span>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                  sys?.saas4_social_studio.unlocked
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                    : 'bg-gray-800 text-gray-400 border border-gray-700'
                }`}
              >
                {sys?.saas4_social_studio.unlocked
                  ? sys.saas4_social_studio.isPaid
                    ? `✅ 付費版 (${sys.saas4_social_studio.tier})`
                    : '✅ 免費永久版運行中'
                  : '🔒 尚未開通'}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white">社群轉發小幫手 (/social-studio)</h3>
            <p className="text-xs text-gray-400 mt-1">
              前 7 天本家 AI 免費體驗 ➔ 第 8 天自接免費 Google Key 永久免費；付費解鎖自有 WP＋雲端極速短影音暫放區（1 日自動清）。
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <a
                href="/social-studio"
                className="flex-1 text-center py-2.5 px-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs transition"
              >
                {sys?.saas4_social_studio.unlocked ? '📱 進入社群轉發工作台 ↗' : '🎁 免費開通（前7天本家AI）'}
              </a>
              <button
                type="button"
                onClick={() => setShowSocialPay((v) => !v)}
                className="py-2.5 px-3 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 font-bold text-xs transition cursor-pointer"
              >
                {showSocialPay ? '收合付費方案' : '💳 $9起 / $95 / $129 / $299 解鎖'}
              </button>
            </div>

            {showSocialPay && (
              <div className="bg-slate-950/90 border border-sky-500/30 rounded-xl p-3 space-y-2.5">
                <select
                  value={socialPlanChoice}
                  onChange={(e) => setSocialPlanChoice(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                >
                  {Object.entries(socialPlans).map(([k, p]) => (
                    <option key={k} value={k}>
                      {p.label}
                    </option>
                  ))}
                </select>
                <PayPalButton
                  packageId={activeSocial.pkgId}
                  priceInUSDT={activeSocial.price}
                  productType="SOCIAL_SAAS"
                  productName={`社群轉發小幫手 - ${activeSocial.label}`}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
