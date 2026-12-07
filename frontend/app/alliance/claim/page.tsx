'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AllianceClaimPage() {
  const [voucherCode, setVoucherCode] = useState('');
  const [email, setEmail] = useState('');
  const [affiliateUrl, setAffiliateUrl] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [claimedResult, setClaimedResult] = useState<any>(null);

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/alliance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'claim',
          voucherCode,
          email,
          affiliateUrl,
          displayName,
        }),
      });
      const data = await res.json();
      if (data.success && data.member) {
        setClaimedResult(data);
      } else {
        setErrorMsg(`❌ ${data.error || '序號啟用失敗'}`);
      }
    } catch {
      setErrorMsg('❌ 網路連線異常，請稍後再試');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white px-4 py-12 font-sans">
      <div className="max-w-xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link href="/alliance" className="text-sm font-bold text-emerald-400 hover:underline">
            ← 返回 AI 群伙同盟專區
          </Link>
          <Link href="/alliance/studio" className="text-xs font-bold text-cyan-300 hover:underline">
            已有帳號？登入工作台 →
          </Link>
        </div>

        {!claimedResult ? (
          <form onSubmit={handleClaim} className="rounded-3xl bg-white/[0.04] border border-emerald-400/30 p-8 space-y-5 shadow-2xl">
            <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-black">
              🎟️ 團隊子系統開通中心（10 秒自助啟用）
            </div>
            <h1 className="text-2xl font-black">輸入領袖發給您的開通序號</h1>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              填入序號與您的專屬推薦網址，系統立即為您建立專屬預熱中繼頁與 24H AI 智慧客服！（測試體驗可用示範序號 <code className="text-emerald-300">AL-DEMO-01</code>）
            </p>

            <div>
              <label className="block text-xs font-bold text-emerald-300 mb-1.5">★ 團隊子系統開通序號 (Voucher Code)</label>
              <input
                type="text"
                required
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value)}
                placeholder="例如：AL-A1B2-01"
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-emerald-400/40 text-white text-sm font-mono uppercase"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1.5">★ 您的登入信箱 (Email · 將寄送通行密碼)</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1.5">★ 您的專屬聯盟推薦網址 (Affiliate URL)</label>
              <input
                type="url"
                required
                value={affiliateUrl}
                onChange={(e) => setAffiliateUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1.5">個人／團隊顯示名稱 (選填)</label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="例如：王小明｜AI 數位團隊"
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm"
              />
            </div>

            {errorMsg && <div className="text-sm font-bold text-rose-400">{errorMsg}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-black text-base cursor-pointer"
            >
              {loading ? '系統開通中...' : '🚀 立即開通我的專屬同盟子系統'}
            </button>
          </form>
        ) : (
          <div className="rounded-3xl bg-emerald-950/40 border border-emerald-400/50 p-8 space-y-5">
            <h1 className="text-2xl font-black text-emerald-300">🎉 恭喜！您的同盟子系統已開通</h1>
            <div className="rounded-2xl bg-black/40 border border-white/10 p-5 space-y-2.5 text-sm">
              <div><strong>🌐 專屬預熱頁：</strong><a href={`/go/${claimedResult.member.code}`} target="_blank" rel="noreferrer" className="text-cyan-300 underline">/go/{claimedResult.member.code}</a></div>
              <div><strong>📧 工作台帳號：</strong>{claimedResult.member.email}</div>
              <div><strong>🔑 工作台通行碼：</strong><code className="px-2 py-0.5 rounded bg-white/15 text-amber-300 font-bold">{claimedResult.member.passcode}</code></div>
              <div>
                <strong>📢 萬商廣告系統狀態：</strong>
                {claimedResult.adTrialActivated || claimedResult.adStatus?.active ? (
                  <span className="text-emerald-300 font-bold">✅ 已自動啟用 1 個月（30 天）32 站群協播體驗！</span>
                ) : (
                  <span className="text-amber-300 font-bold">🔒 尚未開通（可隨時於工作台斗內 $15/月 或 $120/年 啟用）</span>
                )}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/go/${claimedResult.member.code}`}
                target="_blank"
                className="flex-1 py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-center text-sm"
              >
                👀 查看我的預熱頁 ↗
              </Link>
              <Link
                href="/alliance/studio"
                className="flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-center text-sm"
              >
                🔐 前往工作台／斗內開通廣告 →
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
