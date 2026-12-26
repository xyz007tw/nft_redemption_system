'use client';

import { useEffect, useState } from 'react';
import { getAdminHeaders } from '@/lib/adminClient';

interface AdminQuotas {
  saas2_ad_free_trials: {
    used: number;
    limit: number;
    remaining: number;
    total_advertisers: number;
  };
  saas3_alliance: {
    total_members: number;
    total_vouchers: number;
  };
  saas4_social_free_slots: {
    used: number;
    limit: number;
    remaining: number;
    storage_mode: string;
    wx32_cached_articles: number;
  };
}

export default function AdminSaasControlPage() {
  const [quotas, setQuotas] = useState<AdminQuotas | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);

  // Manual Single-SaaS Unlock Form
  const [email, setEmail] = useState('');
  const [saasType, setSaasType] = useState<'saas1_course' | 'saas2_ad_studio' | 'saas3_alliance' | 'saas4_social_studio'>('saas4_social_studio');
  const [pkgId, setPkgId] = useState('303');
  const [adTier, setAdTier] = useState('SPARK_15');
  const [adDays, setAdDays] = useState('30');
  const [offlineAmount, setOfflineAmount] = useState('0');
  const [note, setNote] = useState('微信人民幣／私域轉帳手動開通');

  const [submitting, setSubmitting] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);
  const [resultDetails, setResultDetails] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Lookup single customer 4-SaaS status
  const [lookupData, setLookupData] = useState<any>(null);
  const [lookingUp, setLookingUp] = useState(false);

  const loadQuotas = async () => {
    setLoadingStats(true);
    try {
      const res = await fetch('/api/admin/saas-unlock', {
        headers: getAdminHeaders(),
        cache: 'no-store',
      });
      const json = await res.json();
      if (json?.ok) setQuotas(json.quotas);
    } catch {
      // ignore
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    loadQuotas();
  }, []);

  const handleSaasTabChange = (next: typeof saasType) => {
    setSaasType(next);
    setResultMsg(null);
    setResultDetails(null);
    setErrorMsg(null);
    if (next === 'saas1_course') setPkgId('100');
    if (next === 'saas3_alliance') setPkgId('201');
    if (next === 'saas4_social_studio') setPkgId('303');
  };

  const handleLookupCustomer = async () => {
    if (!email.trim() || !email.includes('@')) return;
    setLookingUp(true);
    try {
      const res = await fetch(`/api/saas-hub/status?email=${encodeURIComponent(email.trim().toLowerCase())}`, {
        cache: 'no-store',
      });
      const json = await res.json();
      if (json?.ok) setLookupData(json);
    } finally {
      setLookingUp(false);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResultMsg(null);
    setResultDetails(null);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/admin/saas-unlock', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAdminHeaders(),
        },
        body: JSON.stringify({
          saas_type: saasType,
          email: email.trim().toLowerCase(),
          pkg_id: Number(pkgId),
          plan_tier: adTier,
          days: Number(adDays),
          offline_amount_usd: Number(offlineAmount || 0),
          note: note.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || '開通失敗');
      }
      setResultMsg(json.message);
      setResultDetails(json.details || null);
      loadQuotas();
      handleLookupCustomer();
    } catch (err: any) {
      setErrorMsg(err?.message || '操作失敗');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-black text-white">🚀 4 大 AI SaaS 統一總控＆單一開通工作台</h1>
          <p className="text-sm text-gray-400 mt-1">
            集中監控萬商廣告＆社群轉發「10,000 免費名額」水位（已自前台隱藏），並支援針對單一客戶獨立開通任一套 SaaS。
          </p>
        </div>
        <button
          type="button"
          onClick={loadQuotas}
          className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 text-xs font-bold text-cyan-300"
        >
          🔄 重新整理即時數據
        </button>
      </div>

      {/* Live 4-SaaS Quota Monitoring Cards (Moved from public pages to Admin) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-gray-800 border border-amber-500/40 rounded-2xl p-5">
          <div className="text-xs font-bold text-amber-300 mb-1">📢 第 2 套｜萬商廣告 3 天免費試播名額</div>
          <div className="text-3xl font-black text-white">
            {loadingStats
              ? '...'
              : `${quotas?.saas2_ad_free_trials.used.toLocaleString() || 0} / ${quotas?.saas2_ad_free_trials.limit.toLocaleString() || '10,000'}`}
          </div>
          <div className="text-xs text-gray-400 mt-1">
            剩餘名額：{quotas?.saas2_ad_free_trials.remaining.toLocaleString() ?? '-'} ｜ 總廣告會員數：{quotas?.saas2_ad_free_trials.total_advertisers ?? '-'}
          </div>
        </div>

        <div className="bg-gray-800 border border-purple-500/40 rounded-2xl p-5">
          <div className="text-xs font-bold text-purple-300 mb-1">🤝 第 3 套｜AI 群伙同盟組織總覽</div>
          <div className="text-3xl font-black text-white">
            {loadingStats ? '...' : `${quotas?.saas3_alliance.total_members.toLocaleString() || 0} 位領袖/成員`}
          </div>
          <div className="text-xs text-gray-400 mt-1">
            累計發放子系統序號：{quotas?.saas3_alliance.total_vouchers.toLocaleString() ?? '-'} 組
          </div>
        </div>

        <div className="bg-gray-800 border border-sky-500/40 rounded-2xl p-5">
          <div className="text-xs font-bold text-sky-300 mb-1">📱 第 4 套｜社群轉發免費永久版名額</div>
          <div className="text-3xl font-black text-white">
            {loadingStats
              ? '...'
              : `${quotas?.saas4_social_free_slots.used.toLocaleString() || 0} / ${quotas?.saas4_social_free_slots.limit.toLocaleString() || '10,000'}`}
          </div>
          <div className="text-xs text-gray-400 mt-1">
            DB 模式：<span className="text-emerald-300 font-mono">{quotas?.saas4_social_free_slots.storage_mode || '-'}</span> ｜ 32 站快取：{quotas?.saas4_social_free_slots.wx32_cached_articles ?? 0} 篇
          </div>
        </div>
      </div>

      {/* Manual Single-SaaS Unlock Workbench */}
      <div className="bg-gray-800/90 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl font-black text-white">🔑 手動單獨幫客戶開通「單一 SaaS 系統」</h2>
          <p className="text-xs text-gray-400 mt-1">
            適用微信人民幣轉帳、大陸私域成交、銀行匯款或 VIP 贈送；每次只會精準開通您勾選的那 1 套系統，絕不誤動其他系統權限。
          </p>
        </div>

        {/* 4 SaaS Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { id: 'saas1_course', label: '🎓 第 1 套｜AI 教材＆雲教室', color: 'emerald' },
            { id: 'saas2_ad_studio', label: '📢 第 2 套｜萬商廣告系統', color: 'amber' },
            { id: 'saas3_alliance', label: '🤝 第 3 套｜AI 群伙同盟', color: 'purple' },
            { id: 'saas4_social_studio', label: '📱 第 4 套｜社群轉發＋R2短影音', color: 'sky' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSaasTabChange(tab.id as any)}
              className={`p-3.5 rounded-2xl text-xs font-extrabold border text-left transition cursor-pointer ${
                saasType === tab.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-lg'
                  : 'bg-gray-900/70 border-gray-700 text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleUnlock} className="space-y-4">
          {/* Customer Email + Instant 4-SaaS Lookup */}
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="輸入客戶電子信箱 (Email)"
              className="flex-1 bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white"
            />
            <button
              type="button"
              onClick={handleLookupCustomer}
              disabled={lookingUp || !email.includes('@')}
              className="px-5 py-3 rounded-xl bg-gray-700 hover:bg-gray-600 text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
            >
              {lookingUp ? '查詢中...' : '🔍 查詢此客戶目前 4 套狀態'}
            </button>
          </div>

          {lookupData?.systems && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-xs bg-gray-950/80 border border-gray-700 rounded-2xl p-3">
              <div>第1套教材：{lookupData.systems.saas1_courses.unlocked ? '✅ 已開通' : '🔒 未開通'}</div>
              <div>第2套廣告：{lookupData.systems.saas2_ad_studio.unlocked ? `✅ 剩 ${lookupData.systems.saas2_ad_studio.remainingDays} 天` : '🔒 未開通'}</div>
              <div>第3套同盟：{lookupData.systems.saas3_alliance.unlocked ? `✅ ${lookupData.systems.saas3_alliance.code}` : '🔒 未開通'}</div>
              <div>第4套社群：{lookupData.systems.saas4_social_studio.unlocked ? `✅ ${lookupData.systems.saas4_social_studio.tier}` : '🔒 未開通'}</div>
            </div>
          )}

          {/* Tier / Plan Options for Selected SaaS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {saasType === 'saas1_course' && (
              <div>
                <label className="block text-xs text-gray-400 mb-1">選擇教材方案</label>
                <select value={pkgId} onChange={(e) => setPkgId(e.target.value)} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white">
                  <option value="100">Pkg 100｜全套 10 門實戰課 ($198)</option>
                  <option value="112">Pkg 112｜終身全站 VIP 通行證 ($600)</option>
                  <option value="101">Pkg 101｜單課 01 AI-ATM 大師班 ($19)</option>
                  <option value="102">Pkg 102｜單課 02 AI 短影音引擎 ($19)</option>
                  <option value="103">Pkg 103｜單課 03 多語言 SEO 站群 ($19)</option>
                  <option value="104">Pkg 104｜單課 04 RAG 企業客服 ($19)</option>
                  <option value="109">Pkg 109｜單課 09 365天自動獲客 ($6)</option>
                </select>
              </div>
            )}

            {saasType === 'saas2_ad_studio' && (
              <>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">萬商廣告等級</label>
                  <select value={adTier} onChange={(e) => setAdTier(e.target.value)} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white">
                    <option value="SPARK_15">SPARK_15｜星火體驗 ($15/月・1件)</option>
                    <option value="RESIDENT_120">RESIDENT_120｜百站常駐 ($120/年・2件)</option>
                    <option value="GOLD_888">GOLD_888｜黃金商務 ($888・5件)</option>
                    <option value="ROYAL_2700">ROYAL_2700｜皇家旗艦 ($2700・12件)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">開通 / 延長天數</label>
                  <input type="number" min={1} max={1095} value={adDays} onChange={(e) => setAdDays(e.target.value)} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white" />
                </div>
              </>
            )}

            {saasType === 'saas3_alliance' && (
              <div>
                <label className="block text-xs text-gray-400 mb-1">AI 群伙同盟方案</label>
                <select value={pkgId} onChange={(e) => setPkgId(e.target.value)} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white">
                  <option value="201">Pkg 201｜$29 團隊體驗包（開 5 套子系統）</option>
                  <option value="202">Pkg 202｜$150 批發包（開 30 套＋領袖1年廣告）</option>
                  <option value="203">Pkg 203｜$600 旗艦包（開 50 套＋領袖1年＋下線各30天廣告）</option>
                </select>
              </div>
            )}

            {saasType === 'saas4_social_studio' && (
              <div>
                <label className="block text-xs text-gray-400 mb-1">社群轉發小幫手方案</label>
                <select value={pkgId} onChange={(e) => setPkgId(e.target.value)} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white">
                  <option value="301">Pkg 301｜個人圖文月繳 ($9 首月 / $12 月)</option>
                  <option value="302">Pkg 302｜個人圖文年繳 ($95 年)</option>
                  <option value="305">Pkg 305｜個人影音全能月繳 ($15 月・含R2)</option>
                  <option value="303">Pkg 303｜個人影音全能年繳 ($129 年・含R2)</option>
                  <option value="304">Pkg 304｜多站商務影音年繳 ($299 年・5 WP站+90支/月)</option>
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs text-gray-400 mb-1">補登實收金額 USD（選填，計入客戶升等業績）</label>
              <input type="number" min={0} step="1" value={offlineAmount} onChange={(e) => setOfflineAmount(e.target.value)} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white" />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">管理備註</label>
              <input type="text" value={note} onChange={(e) => setNote(e.target.value)} className="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2.5 text-sm text-white" />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-black text-sm shadow-lg disabled:opacity-50 cursor-pointer"
          >
            {submitting ? '正在執行開通中...' : '✅ 立即單獨開通此 SaaS 系統'}
          </button>
        </form>

        {errorMsg && (
          <div className="rounded-2xl bg-red-500/15 border border-red-500/40 p-4 text-sm text-red-300 font-bold">
            ❌ {errorMsg}
          </div>
        )}

        {resultMsg && (
          <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/40 p-5 space-y-2">
            <div className="text-sm font-black text-emerald-300">{resultMsg}</div>
            {resultDetails && (
              <pre className="text-xs text-gray-200 bg-black/40 rounded-xl p-3 overflow-x-auto">
                {JSON.stringify(resultDetails, null, 2)}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
