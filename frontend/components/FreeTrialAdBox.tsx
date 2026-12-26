'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function FreeTrialAdBox({ isChinese }: { isChinese: boolean }) {
  const [quota, setQuota] = useState<{
    paused: boolean;
    recent_claimers: { masked_user: string; claimed_at: string }[];
  } | null>(null);
  const [tickerIdx, setTickerIdx] = useState(0);

  const [step, setStep] = useState<'email' | 'verify' | 'done'>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [brandName, setBrandName] = useState('');
  const [headlineZh, setHeadlineZh] = useState('');
  const [bodyZh, setBodyZh] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [magicUrl, setMagicUrl] = useState('');

  useEffect(() => {
    fetch('/api/ads?mode=trial_quota')
      .then((r) => r.json())
      .then((d) => {
        if (d.success) {
          setQuota({
            paused: Boolean(d.paused),
            recent_claimers: Array.isArray(d.recent_claimers) ? d.recent_claimers : [],
          });
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const list = quota?.recent_claimers || [];
    if (list.length <= 1) return;
    const timer = setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % list.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [quota?.recent_claimers?.length]);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const res = await fetch('/api/ads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'request_trial_otp', email: email.trim() }),
      });
      const data = await res.json();
      if (data.success) {
        setStep('verify');
        setMsg(data.message || '✅ 驗證碼已寄出，請查看信箱！');
      } else {
        setMsg(`❌ ${data.error || '發送失敗'}`);
      }
    } catch {
      setMsg('❌ 網路連線異常，請稍後再試');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndActivate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const res = await fetch('/api/ads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify_trial_otp',
          email: email.trim(),
          otp: otp.trim(),
          brand_name: brandName.trim(),
          headline_zh: headlineZh.trim(),
          body_zh: bodyZh.trim(),
          target_url: targetUrl.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStep('done');
        setMagicUrl(data.magicLoginUrl || '/ad-studio');
        setMsg(data.message || '🎉 3 天免費試播已正式上線！');
      } else {
        setMsg(`❌ ${data.error || '開通失敗'}`);
      }
    } catch {
      setMsg('❌ 連線異常，請稍後再試');
    } finally {
      setLoading(false);
    }
  };

  const isPaused = quota?.paused === true;

  return (
    <div className="w-full max-w-5xl mb-12 relative z-10 rounded-3xl bg-gradient-to-br from-emerald-950/60 via-slate-900/95 to-cyan-950/60 border-2 border-emerald-400/50 p-6 sm:p-8 shadow-[0_0_40px_rgba(16,185,129,0.16)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-black mb-2">
            {isChinese
              ? '🆓 限量 10,000 位免費試播體驗（額滿自動暫停 · 每信箱終身限 1 次）'
              : '🆓 Limited 10,000 Free 3-Day Trial Slots (1x Per Email Lifetime)'}
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            {isChinese
              ? '先免費試播 3 天！親眼看您的廣告跑上 32 座 WordPress 站群'
              : 'Try 3 Days Free! Watch Your Ad Go Live Across 32 WordPress Sites'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-relaxed">
            {isChinese
              ? '免綁卡、到期自動停播絕不扣款！免費試播享「文末 20% 輪播池（每輪短曝光 5 秒・純文字卡）」；隨時斗內 $15/月 升級即解鎖「文章中段 100% 黃金位 ＋ 停留 12～20 秒長曝光 ＋ 上傳大橫幅圖」！'
              : 'No credit card required—auto-stops after 3 days! Free trials rotate in the bottom 20% slot (5s text card); upgrade to $15/mo anytime for 100% mid-article placement, 12–20s exposure & banner image!'}
          </p>
        </div>
        {quota && quota.recent_claimers.length > 0 ? (
          <div className="shrink-0 rounded-2xl bg-black/50 border border-emerald-400/35 px-4 py-3 text-left min-w-[210px] max-w-[260px]">
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-300 font-bold mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {isChinese ? '即時試播領用動態' : 'Live Trial Activity'}
            </div>
            <div className="text-xs font-mono font-bold text-white truncate">
              {quota.recent_claimers[tickerIdx % quota.recent_claimers.length]?.masked_user}
            </div>
            <div className="text-[10px] text-gray-400 mt-0.5">
              {isChinese ? '✅ 已成功開通 3 天免費試播' : '✅ Activated 3-Day Free Trial'}
            </div>
          </div>
        ) : (
          <div className="shrink-0 rounded-2xl bg-black/45 border border-emerald-400/25 px-4 py-3 text-center min-w-[180px]">
            <div className="text-xs font-black text-emerald-300">
              {isChinese ? '⚡ 32 站群即時上架' : '⚡ Live on 32 WP Sites'}
            </div>
            <div className="text-[11px] text-gray-400 mt-1">
              {isChinese ? '免綁卡・到期自動停播' : 'No Card · Auto-Stops'}
            </div>
          </div>
        )}
      </div>

      {isPaused ? (
        <div className="rounded-2xl bg-amber-500/15 border border-amber-400/40 p-5 text-sm font-bold text-amber-200">
          🎉 {isChinese
            ? '本波限量 10,000 名免費試播體驗名額已全數額滿並暫停開放！歡迎直接選擇下方 $15/月 或 $120/年 付費黃金版位，0 秒開通立即上線。'
            : 'All 10,000 free trial slots have been claimed and paused! Choose any paid tier below ($15/mo or $120/yr) for instant priority activation.'}
        </div>
      ) : step === 'email' ? (
        <form onSubmit={handleRequestOtp} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={isChinese ? '請輸入常用 Email（Gmail / 企業信箱，將寄送 6 碼驗證碼）' : 'Enter your email (6-digit OTP will be sent)'}
            className="flex-1 px-4 py-3 rounded-xl bg-black/60 border border-emerald-400/40 text-white text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-black text-sm whitespace-nowrap cursor-pointer"
          >
            {loading ? '寄送中...' : isChinese ? '📩 免費寄送 6 碼驗證碼 →' : '📩 Send Free 6-Digit OTP →'}
          </button>
        </form>
      ) : step === 'verify' ? (
        <form onSubmit={handleVerifyAndActivate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-emerald-300 mb-1">6 碼信箱驗證碼 (OTP)</label>
              <input
                type="text"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="輸入信箱收到的 6 碼數字"
                className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-emerald-400/50 text-white text-sm font-mono tracking-widest"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">品牌／商家名稱</label>
              <input
                type="text"
                required
                maxLength={60}
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="例：王小明 AI 實戰工作室"
                className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">廣告吸睛標題（限 90 字，系統自動翻 4 語系）</label>
              <input
                type="text"
                required
                maxLength={90}
                value={headlineZh}
                onChange={(e) => setHeadlineZh(e.target.value)}
                placeholder="例：🔥 免基礎 3 分鐘上手！打造你的副業自動獲客系統"
                className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">導流目標網址 (https://...)</label>
              <input
                type="url"
                required
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="https://your-link.com"
                className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1">廣告介紹短文（限 220 字，經 AI 合規審查後 0 秒上線）</label>
            <textarea
              rows={2}
              required
              maxLength={220}
              value={bodyZh}
              onChange={(e) => setBodyZh(e.target.value)}
              placeholder="簡短介紹您的商品、服務或 LINE/網站特色（嚴禁色情、博弈、詐騙與保本獲利字眼）"
              className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white text-sm"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-black text-sm cursor-pointer"
            >
              {loading ? 'AI 審核翻譯並上線中...' : '🚀 驗證並立即開通 3 天免費試播'}
            </button>
            <button
              type="button"
              onClick={() => { setStep('email'); setMsg(''); }}
              className="px-4 py-2.5 rounded-xl bg-white/10 text-xs font-bold text-gray-300 cursor-pointer"
            >
              ← 更改信箱
            </button>
          </div>
        </form>
      ) : (
        <div className="rounded-2xl bg-emerald-950/60 border border-emerald-400/50 p-5 space-y-3">
          <div className="text-sm font-black text-emerald-300">{msg}</div>
          <div className="flex flex-wrap gap-3">
            <a
              href={magicUrl}
              className="px-5 py-2.5 rounded-xl bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm"
            >
              📊 立即免密登入 /ad-studio 查看即時曝光數據 →
            </a>
            <Link
              href="/sponsor#sponsor-plans"
              className="px-5 py-2.5 rounded-xl bg-amber-400/20 border border-amber-400/50 text-amber-200 font-bold text-xs sm:text-sm"
            >
              ⚡ 升級 $15/月 搶佔文章中段黃金位
            </Link>
          </div>
        </div>
      )}

      {msg && step !== 'done' && (
        <div className={`mt-3 text-xs sm:text-sm font-bold ${msg.startsWith('✅') ? 'text-emerald-300' : 'text-amber-300'}`}>
          {msg}
        </div>
      )}
    </div>
  );
}
