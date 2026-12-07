'use client';

import { useState } from 'react';
import Link from 'next/link';

interface MemberProfile {
  code: string;
  email: string;
  passcode: string;
  tier: string;
  weight: number;
  maxUrls: number;
  seatQuota?: number;
  displayName: string;
  affiliateUrl: string;
  headline: string;
  subheadline: string;
  videoUrl: string;
  contactInfo: string;
  views: number;
  clicks: number;
  expiresAt: string;
}

interface AdStatus {
  active: boolean;
  remainingDays: number;
  tier: string | null;
  expiresAt: string | null;
}

interface VoucherItem {
  voucherCode: string;
  subAdTrialDays: number;
  claimedByEmail?: string;
  claimedMemberCode?: string;
}

export default function AllianceStudioPage() {
  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [member, setMember] = useState<MemberProfile | null>(null);
  const [adStatus, setAdStatus] = useState<AdStatus | null>(null);
  const [vouchers, setVouchers] = useState<VoucherItem[]>([]);
  const [statusMsg, setStatusMsg] = useState('');
  const [copyMsg, setCopyMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg('');
    try {
      const res = await fetch('/api/alliance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', email, passcode }),
      });
      const data = await res.json();
      if (data.success && data.member) {
        setMember(data.member);
        setAdStatus(data.adStatus || null);
        setVouchers(data.vouchers || []);
      } else {
        setStatusMsg(`❌ ${data.error || '登入失敗'}`);
      }
    } catch {
      setStatusMsg('❌ 網路連線異常，請稍後再試');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!member) return;
    setLoading(true);
    setStatusMsg('');
    try {
      const res = await fetch('/api/alliance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update',
          email: member.email,
          passcode: member.passcode,
          displayName: member.displayName,
          affiliateUrl: member.affiliateUrl,
          headline: member.headline,
          subheadline: member.subheadline,
          videoUrl: member.videoUrl,
          contactInfo: member.contactInfo,
        }),
      });
      const data = await res.json();
      if (data.success && data.member) {
        setMember(data.member);
        setAdStatus(data.adStatus || adStatus);
        setStatusMsg('✅ 設定已即時生效！您的專屬預熱頁網址已同步更新。');
      } else {
        setStatusMsg(`❌ ${data.error || '儲存失敗'}`);
      }
    } catch {
      setStatusMsg('❌ 儲存失敗，請稍後再試');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyUnclaimedVouchers = () => {
    const unclaimed = vouchers.filter((v) => !v.claimedByEmail).map((v) => v.voucherCode);
    if (unclaimed.length === 0) return;
    const text = `🎁 團隊專屬 AI 同盟子系統開通序號：\n${unclaimed.join('\n')}\n👉 自助開通網址：https://nft1314.party/alliance/claim`;
    navigator.clipboard.writeText(text);
    setCopyMsg(`✅ 已複製 ${unclaimed.length} 組未領用序號！`);
    setTimeout(() => setCopyMsg(''), 3000);
  };

  const bridgeUrl = member ? `https://nft1314.party/go/${member.code}` : '';

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white px-4 py-12 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link href="/alliance" className="text-sm font-bold text-emerald-400 hover:underline">
            ← 返回 AI 群伙同盟專區
          </Link>
          <Link href="/alliance/claim" className="text-xs font-bold text-cyan-300 hover:underline">
            🎟️ 下線輸入序號自助開通 →
          </Link>
        </div>

        {!member ? (
          <form onSubmit={handleLogin} className="rounded-3xl bg-white/[0.04] border border-white/10 p-8 space-y-5 max-w-2xl mx-auto">
            <h1 className="text-2xl font-black">🔐 登入同盟領袖／子系統工作台</h1>
            <p className="text-sm text-gray-400">
              請輸入開通信件中的信箱與通行碼（欲先體驗後台與發卡介面，可使用示範帳號：<code className="text-emerald-300">demo@nft1314.party</code> / <code className="text-emerald-300">WXDEMO2026</code>）。
            </p>
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1.5">會員信箱 (Email)</label>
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
              <label className="block text-xs font-bold text-gray-300 mb-1.5">專屬通行碼 (Passcode)</label>
              <input
                type="text"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="WX..."
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm"
              />
            </div>
            {statusMsg && <div className="text-sm text-rose-400 font-bold">{statusMsg}</div>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-black text-base cursor-pointer"
            >
              {loading ? '驗證中...' : '🚀 進入我的同盟工作台'}
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            {/* Global Ad Studio Status & 1-Click Donate Upgrade Banner */}
            <div
              className={`rounded-2xl p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                adStatus?.active
                  ? 'bg-emerald-950/40 border-emerald-400/40'
                  : 'bg-rose-950/40 border-rose-400/50'
              }`}
            >
              <div>
                <div className="text-sm font-black">
                  {adStatus?.active
                    ? `🟢 萬商廣告系統（32 站群協播）運行中｜剩餘 ${adStatus.remainingDays} 天`
                    : '🔒 尚未串接「萬商廣告系統」（僅個人預熱頁可使用，尚未接入 32 站群推流）'}
                </div>
                <p className="text-xs text-gray-300 mt-1">
                  {adStatus?.active
                    ? '隨時可至 /ad-studio 管理您的廣告素材，或透過斗內 $15（+1 個月）／ $120（+1 年）續加天數。'
                    : '只要自行斗內 $15（可協播 1 個月）或 $120（可協播 1 年），付款 0 秒即自動開通並將本子系統掛上 32 站群！'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {adStatus?.active && (
                  <Link
                    href="/ad-studio"
                    className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs"
                  >
                    📢 進入萬商廣告後台 ↗
                  </Link>
                )}
                <Link
                  href="/sponsor"
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-black text-xs"
                >
                  💖 斗內 $15(1月) / $120(1年) →
                </Link>
              </div>
            </div>

            {/* Live Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 text-center">
                <div className="text-xs text-gray-400">帳號方案等級</div>
                <div className="text-xl sm:text-2xl font-black text-emerald-400 mt-1">{member.tier}</div>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 text-center">
                <div className="text-xs text-gray-400">預熱頁累計曝光</div>
                <div className="text-2xl font-black text-cyan-400 mt-1">{member.views}</div>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 text-center">
                <div className="text-xs text-gray-400">推薦連結真實點擊</div>
                <div className="text-2xl font-black text-amber-400 mt-1">{member.clicks}</div>
              </div>
            </div>

            {/* Leader Batch Voucher Manager */}
            {vouchers.length > 0 && (
              <div className="rounded-3xl bg-white/[0.04] border border-cyan-400/30 p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-black text-cyan-300">
                      🎟️ 團隊批量發卡序號管理（已領用 {vouchers.filter((v) => v.claimedByEmail).length} / {vouchers.length} 組）
                    </h2>
                    <p className="text-xs text-gray-400 mt-0.5">
                      把未領用序號複製發給下線，下線至 <code className="text-cyan-300">/alliance/claim</code> 輸入即可 10 秒自助開通！
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyUnclaimedVouchers}
                    className="px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-black text-xs whitespace-nowrap cursor-pointer"
                  >
                    📋 一鍵複製全部未領用序號
                  </button>
                </div>
                {copyMsg && <div className="text-xs font-bold text-emerald-300">{copyMsg}</div>}
                <div className="max-h-56 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                  {vouchers.map((v) => (
                    <div
                      key={v.voucherCode}
                      className={`p-2.5 rounded-xl border ${
                        v.claimedByEmail
                          ? 'bg-black/40 border-white/10 text-gray-400'
                          : 'bg-cyan-950/40 border-cyan-400/40 text-cyan-100'
                      }`}
                    >
                      <div className="font-mono font-bold">
                        {v.voucherCode}
                        {v.subAdTrialDays > 0 && (
                          <span className="ml-1.5 text-[10px] text-amber-300">(含30天廣告)</span>
                        )}
                      </div>
                      <div className="text-[11px] mt-0.5 truncate">
                        {v.claimedByEmail ? `✅ 已開通 (${v.claimedByEmail})` : '🟢 未領用'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bridge URL Banner */}
            <div className="rounded-2xl bg-emerald-950/50 border border-emerald-400/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-emerald-300">🌐 您的專屬 AI 預熱中繼頁：</div>
                <div className="text-sm font-mono text-white mt-1 break-all">{bridgeUrl}</div>
              </div>
              <Link
                href={`/go/${member.code}`}
                target="_blank"
                className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs whitespace-nowrap text-center"
              >
                開啟預熱頁 ↗
              </Link>
            </div>

            {/* 1-Parameter Config Form */}
            <form onSubmit={handleSave} className="rounded-3xl bg-white/[0.04] border border-white/10 p-8 space-y-5">
              <h2 className="text-xl font-black">⚙️ 1 參數核心設定（填入推薦網址即時生效）</h2>
              <div>
                <label className="block text-xs font-bold text-emerald-300 mb-1.5">
                  ★ 我的專屬聯盟推薦網址 (Affiliate / Referral URL)
                </label>
                <input
                  type="url"
                  required
                  value={member.affiliateUrl}
                  onChange={(e) => setMember({ ...member, affiliateUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-emerald-400/50 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1.5">團隊／個人顯示名稱</label>
                <input
                  type="text"
                  value={member.displayName}
                  onChange={(e) => setMember({ ...member, displayName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1.5">預熱頁吸睛主標題</label>
                <input
                  type="text"
                  value={member.headline}
                  onChange={(e) => setMember({ ...member, headline: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1.5">副標題說明</label>
                <textarea
                  rows={2}
                  value={member.subheadline}
                  onChange={(e) => setMember({ ...member, subheadline: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-300 mb-1.5">YouTube 解說影片嵌入網址 (選填)</label>
                  <input
                    type="url"
                    value={member.videoUrl}
                    onChange={(e) => setMember({ ...member, videoUrl: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-300 mb-1.5">聯絡方式 (LINE / WeChat / Email)</label>
                  <input
                    type="text"
                    value={member.contactInfo}
                    onChange={(e) => setMember({ ...member, contactInfo: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm"
                  />
                </div>
              </div>
              {statusMsg && <div className="text-sm font-bold text-emerald-300">{statusMsg}</div>}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-black text-base cursor-pointer"
              >
                {loading ? '同步儲存中...' : '💾 儲存並立即更新預熱頁'}
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
