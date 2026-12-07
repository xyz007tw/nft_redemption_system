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
  parentLeaderCode?: string;
  displayName: string;
  affiliateUrl: string;
  headline: string;
  subheadline: string;
  videoUrl: string;
  contactInfo: string;
  views: number;
  clicks: number;
  expiresAt: string;
  hasPrivateApiKey?: boolean;
  inheritedLeaderApiKey?: boolean;
  apiKeyMasked?: string;
  apiKeyUpdatedAt?: string;
  aiMonthlyLimit?: number;
  aiUsageMonth?: string;
  aiUsageCount?: number;
  aiCustomPitch?: string;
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

  // Private AI API Vault & Knowledge Base Workshop state (Team Leader BYOK)
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [aiMonthlyLimit, setAiMonthlyLimit] = useState<string>('0');
  const [aiCustomPitch, setAiCustomPitch] = useState<string>('');
  const [apiStatusMsg, setApiStatusMsg] = useState('');
  const [apiLoading, setApiLoading] = useState(false);
  const [showGuide, setShowGuide] = useState(true);

  // Knowledge Base Workshop state (unlocked ONLY after leader binds private API key)
  const [kbStatusMsg, setKbStatusMsg] = useState('');
  const [kbLoading, setKbLoading] = useState(false);
  const [testQuestion, setTestQuestion] = useState('');
  const [testReply, setTestReply] = useState('');
  const [testLoading, setTestLoading] = useState(false);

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
        setAiMonthlyLimit(String(data.member.aiMonthlyLimit || 0));
        setAiCustomPitch(data.member.aiCustomPitch || '');
        setApiKeyInput('');
        setApiStatusMsg('');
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

  const handleTestPrivateApiKey = async () => {
    if (!member) return;
    if (!apiKeyInput.trim()) {
      setApiStatusMsg('⚠️ 請先貼上您的 Google Gemini API Key 再進行測試連線');
      return;
    }
    setApiLoading(true);
    setApiStatusMsg('');
    try {
      const res = await fetch('/api/alliance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'test_api_key',
          email: member.email,
          passcode: member.passcode,
          apiKey: apiKeyInput.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setApiStatusMsg(data.message || '✅ 連線測試成功！');
      } else {
        setApiStatusMsg(data.error || '❌ 連線測試失敗');
      }
    } catch {
      setApiStatusMsg('❌ 測試連線異常，請稍後再試');
    } finally {
      setApiLoading(false);
    }
  };

  const handleSavePrivateApiKey = async (clear = false) => {
    if (!member) return;
    if (!clear && !apiKeyInput.trim() && !member.hasPrivateApiKey) {
      setApiStatusMsg('⚠️ 請先貼上您的 Google Gemini API Key（AIza... 開頭）');
      return;
    }
    setApiLoading(true);
    setApiStatusMsg('');
    try {
      const res = await fetch('/api/alliance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save_api_key',
          email: member.email,
          passcode: member.passcode,
          apiKey: clear ? '' : apiKeyInput.trim(),
          clear,
          aiMonthlyLimit: Number(aiMonthlyLimit) || 0,
          aiCustomPitch,
        }),
      });
      const data = await res.json();
      if (data.success && data.member) {
        setMember(data.member);
        if (clear || apiKeyInput.trim()) {
          setApiKeyInput('');
        }
        setApiStatusMsg(data.message || '✅ 私人 AI 客服設定已更新！');
      } else {
        setApiStatusMsg(`❌ ${data.error || '設定失敗'}`);
      }
    } catch {
      setApiStatusMsg('❌ 網路連線異常，請稍後再試');
    } finally {
      setApiLoading(false);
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

  const handleInsertKbTemplate = () => {
    const template = `【一、團隊／品牌與核心賣點】
- 我們提供的項目／產品：＿＿＿
- 適合對象與核心解決痛點：＿＿＿
- 與市場上其他平台最大的 3 個差異化優勢：＿＿＿

【二、方案價格與加入／購買流程】
- 入門方案：＿＿＿ USD（包含內容：＿＿＿）
- 進階／批發方案：＿＿＿ USD（包含內容：＿＿＿）
- 付款與開通方式：＿＿＿（填寫下單流程，系統將自動導流至每位夥伴的專屬推薦網址）

【三、常見問題 Q&A】
Q1：沒有技術背景或剛入門可以嗎？
A1：＿＿＿

Q2：加入後有哪些團隊輔導或系統工具支援？
A2：＿＿＿

【四、AI 回答合規紅線（嚴禁觸犯）】
- 嚴禁向訪客保證「絕對穩賺、固定收益、躺賺零風險」。
- 若訪客詢問未列出的金額或客製需求，請親切引導直接聯繫輔導窗口或點擊下方專屬推薦網址。`;
    setAiCustomPitch((prev) => (prev.trim() ? `${prev.trim()}\n\n${template}` : template));
    setKbStatusMsg('📋 已帶入 4 段式黃金知識庫範本！請依實際資料修改「＿＿＿」部分，完成後記得點擊儲存。');
  };

  const handleFileUploadKb = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 200 * 1024) {
      setKbStatusMsg('⚠️ 檔案過大（請上傳 200KB 以內的 .txt / .md / .csv 純文字檔）');
      return;
    }
    try {
      const text = await file.text();
      const cleaned = text.trim();
      if (!cleaned) {
        setKbStatusMsg('⚠️ 檔案內容為空');
        return;
      }
      if (cleaned.length > 15000) {
        setAiCustomPitch(cleaned.slice(0, 30000));
        setKbStatusMsg(
          `📂 已讀入檔案（${cleaned.length} 字，超過 15,000 字上限）！請直接點擊右側「✨ AI 一鍵精煉濃縮（用您的 API）」自動壓縮為黃金精華版，或手動刪減後儲存。`
        );
      } else {
        setAiCustomPitch(cleaned);
        setKbStatusMsg(`📂 已成功匯入檔案（共 ${cleaned.length} 字），請檢查內容後點擊「💾 儲存知識庫」立即同步全團隊！`);
      }
    } catch {
      setKbStatusMsg('❌ 檔案讀取失敗，請確認為 UTF-8 編碼之 .txt / .md / .csv 檔案');
    } finally {
      e.target.value = '';
    }
  };

  const handleSaveKnowledgeBase = async () => {
    if (!member) return;
    if (aiCustomPitch.length > 15000) {
      setKbStatusMsg(`⚠️ 目前字數（${aiCustomPitch.length}）超過 15,000 字上限，請先按「✨ AI 一鍵精煉濃縮」或適度精簡後再儲存！`);
      return;
    }
    setKbLoading(true);
    setKbStatusMsg('');
    try {
      const res = await fetch('/api/alliance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save_kb',
          email: member.email,
          passcode: member.passcode,
          knowledgeBase: aiCustomPitch,
        }),
      });
      const data = await res.json();
      if (data.success && data.member) {
        setMember(data.member);
        setKbStatusMsg(data.message || '✅ 團隊知識庫已儲存！');
      } else {
        setKbStatusMsg(`❌ ${data.error || '儲存失敗'}`);
      }
    } catch {
      setKbStatusMsg('❌ 網路連線異常，請稍後再試');
    } finally {
      setKbLoading(false);
    }
  };

  const handleRefineKnowledgeBase = async () => {
    if (!member) return;
    if (aiCustomPitch.trim().length < 20) {
      setKbStatusMsg('⚠️ 請先在編輯框貼入或上傳至少 20 字的原始團隊資料，再使用 AI 一鍵整理！');
      return;
    }
    setKbLoading(true);
    setKbStatusMsg('✨ 正在透過「您自己的私人 API（gemini-2.5-flash-lite）」為您濃縮整理知識庫...');
    try {
      const res = await fetch('/api/alliance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'refine_kb',
          email: member.email,
          passcode: member.passcode,
          rawText: aiCustomPitch,
        }),
      });
      const data = await res.json();
      if (data.success && data.refinedText) {
        setAiCustomPitch(data.refinedText);
        setKbStatusMsg(data.message || '✨ AI 整理完成，請確認無誤後點擊儲存！');
      } else {
        setKbStatusMsg(data.error || '❌ AI 整理失敗');
      }
    } catch {
      setKbStatusMsg('❌ 整理連線異常，請稍後再試');
    } finally {
      setKbLoading(false);
    }
  };

  const handleTestKbChat = async (presetQ?: string) => {
    if (!member) return;
    const q = (presetQ ?? testQuestion).trim();
    if (!q) return;
    if (presetQ) setTestQuestion(presetQ);
    setTestLoading(true);
    setTestReply('');
    try {
      const res = await fetch('/api/alliance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'test_kb_chat',
          email: member.email,
          passcode: member.passcode,
          question: q,
          knowledgeBase: aiCustomPitch,
        }),
      });
      const data = await res.json();
      if (data.success && data.reply) {
        setTestReply(data.reply);
      } else {
        setTestReply(data.error || '❌ 測試失敗');
      }
    } catch {
      setTestReply('❌ 連線異常，請稍後再試');
    } finally {
      setTestLoading(false);
    }
  };

  const bridgeUrl = member ? `https://nft1314.party/go/${member.code}` : '';
  const isTeamLeader = member ? (member.seatQuota || 0) > 0 || !member.parentLeaderCode : false;
  const aiActive = Boolean(member?.hasPrivateApiKey || member?.inheritedLeaderApiKey);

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
                    ? `🟢 萬商廣告系統（32 ➔ 100 站群 WordPress 協播）運行中｜剩餘 ${adStatus.remainingDays} 天`
                    : '🔒 尚未串接「萬商廣告系統」（僅個人預熱頁可使用，尚未接入 32 ➔ 100 站群推流）'}
                </div>
                <p className="text-xs text-gray-300 mt-1">
                  {adStatus?.active
                    ? '隨時可至 /ad-studio 管理您的廣告素材，或透過斗內 $15（+1 個月）／ $120（+1 年）續加天數。'
                    : '只要自行斗內 $15（可協播 1 個月）或 $120（可協播 1 年），付款 0 秒即自動開通並掛上 32 ➔ 100 站群 WordPress！'}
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

            {/* 🔐 Private AI Chatbot API Switcher (BYOK-Only for Team Leaders) */}
            <div className="rounded-3xl bg-gradient-to-br from-indigo-950/60 via-slate-900/90 to-slate-950 border border-indigo-400/40 p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-indigo-200 flex items-center gap-2">
                    <span>🔑</span>
                    <span>團隊長專屬「私人型 AI 客服 API」切換中心（gemini-2.5-flash-lite）</span>
                  </h2>
                  <p className="text-xs text-gray-300 mt-1">
                    本系統 AI 客服採「<strong>私人 API 專屬制</strong>」：未設定私人 API 時，預熱頁會自動隱藏 AI 客服按鈕；團隊長綁定自己的 Google Gemini API 後，自己與旗下全組織（5～50 套）立即同步開啟 24H 專屬 AI 談單客服！
                  </p>
                </div>
                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-black whitespace-nowrap self-start sm:self-center ${
                    aiActive
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50'
                      : 'bg-slate-800 text-gray-300 border border-white/15'
                  }`}
                >
                  {aiActive ? '🟢 AI 客服已啟用' : '⚪ AI 客服隱藏中（未綁定 API）'}
                </span>
              </div>

              {isTeamLeader ? (
                <>
                  {/* Current Bound Status */}
                  {member.hasPrivateApiKey && (
                    <div className="rounded-2xl bg-emerald-950/40 border border-emerald-400/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div className="space-y-1">
                        <div className="font-bold text-emerald-300">
                          ✅ 已加密綁定私人金鑰：<code className="bg-black/40 px-2 py-0.5 rounded">{member.apiKeyMasked || 'AIza••••'}</code>
                        </div>
                        <div className="text-gray-300">
                          本月組織累計 AI 對話：<strong>{member.aiUsageCount || 0}</strong> 句
                          {member.aiMonthlyLimit && member.aiMonthlyLimit > 0
                            ? `（上限設定：${member.aiMonthlyLimit} 句／月）`
                            : '（未設上限，依您的 Google API 額度運行）'}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={apiLoading}
                        onClick={() => handleSavePrivateApiKey(true)}
                        className="px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/50 text-rose-200 font-bold text-xs cursor-pointer"
                      >
                        🗑️ 清除金鑰並隱藏 AI 客服
                      </button>
                    </div>
                  )}

                  {/* Step-by-Step Guide for Leaders (Explicit Free Google Account API instruction) */}
                  <div className="rounded-2xl bg-black/40 border border-cyan-400/30 p-4 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setShowGuide((v) => !v)}
                      className="w-full flex items-center justify-between text-left text-xs sm:text-sm font-black text-cyan-300 cursor-pointer"
                    >
                      <span>📖 【新手 2 分鐘免費上手】如何用免費 Google 帳號申請並切換自己的 AI 客服 API？（3 步驟教學）</span>
                      <span className="text-xs text-gray-400">{showGuide ? '▲ 收合教學' : '▼ 展開教學'}</span>
                    </button>
                    {showGuide && (
                      <ol className="text-xs text-gray-200 space-y-2 list-decimal list-inside leading-relaxed pt-1 border-t border-white/10">
                        <li>
                          <strong>使用「免費 Google／Gmail 帳號」即可申請（免綁信用卡即可測試）：</strong>點擊開啟{' '}
                          <a
                            href="https://aistudio.google.com/app/apikey"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cyan-300 underline font-bold hover:text-cyan-200"
                          >
                            https://aistudio.google.com/app/apikey ↗
                          </a>
                          ，用您平時免費的 Gmail 帳號登入即可。
                        </li>
                        <li>
                          <strong>建立並複製免費 API Key：</strong>點擊藍色按鈕「<strong>Create API key（建立 API 金鑰）</strong>」，複製系統產生以 <code className="text-emerald-300">AIza...</code> 開頭的金鑰。
                          <span className="block text-emerald-300/90 mt-0.5 ml-4">
                            💡 <strong>完全免費測試說明</strong>：系統已統一為您鎖定官方最省錢模型 <code className="text-amber-300">gemini-2.5-flash-lite</code>（關閉思考消耗），一般免費 Google 帳號自帶每日免費額度即可直接設定與測試對話；日後團隊流量暴增再視需要於 Google 後台升級計費即可（單句也僅約 $0.0005 USD）！
                          </span>
                        </li>
                        <li>
                          <strong>貼上 ➔ 測試 ➔ 啟用 ➔ 解鎖團隊知識庫：</strong>將金鑰貼入下方 ➔ 按「<strong>🧪 測試連線</strong>」通過 ➔ 按「<strong>🔐 加密儲存並啟用</strong>」，立即解鎖下方【<strong>團隊專屬知識庫匯入工坊</strong>】並讓旗下 5～50 套預熱頁同步啟用 AI 客服！
                        </li>
                      </ol>
                    )}
                  </div>

                  {/* Leader Private API Key Input Form */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-indigo-200 mb-1.5">
                        Google Gemini API Key（支援免費 Google 帳號金鑰 · 採銀行級 AES-256-GCM 加密儲存）
                      </label>
                      <div className="flex gap-2">
                        <input
                          type={showKey ? 'text' : 'password'}
                          value={apiKeyInput}
                          onChange={(e) => setApiKeyInput(e.target.value)}
                          placeholder={
                            member.hasPrivateApiKey
                              ? '已綁定金鑰（如需更換，請直接貼上新的 AIza... 金鑰）'
                              : '貼上您免費或付費 Google Gemini API Key (AIza...)'
                          }
                          className="flex-1 px-4 py-3 rounded-xl bg-black/60 border border-indigo-400/40 text-white text-sm font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => setShowKey((s) => !s)}
                          className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-gray-200 cursor-pointer"
                        >
                          {showKey ? '隱藏' : '顯示'}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-300 mb-1.5">
                        組織月度安全防刷上限（句／月，填 0 = 不限制，依您自己的 Google API 額度運行）
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={500000}
                        value={aiMonthlyLimit}
                        onChange={(e) => setAiMonthlyLimit(e.target.value)}
                        placeholder="0"
                        className="w-full sm:w-72 px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 text-white text-sm"
                      />
                    </div>

                    {apiStatusMsg && (
                      <div
                        className={`text-xs sm:text-sm font-bold ${
                          apiStatusMsg.startsWith('✅') ? 'text-emerald-300' : 'text-amber-300'
                        }`}
                      >
                        {apiStatusMsg}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        disabled={apiLoading}
                        onClick={handleTestPrivateApiKey}
                        className="px-5 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-200 font-black text-xs sm:text-sm cursor-pointer"
                      >
                        {apiLoading ? '處理中...' : '🧪 測試連線'}
                      </button>
                      <button
                        type="button"
                        disabled={apiLoading}
                        onClick={() => handleSavePrivateApiKey(false)}
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-slate-950 font-black text-xs sm:text-sm cursor-pointer"
                      >
                        {apiLoading ? '加密儲存中...' : '🔐 加密儲存並啟用 AI 客服'}
                      </button>
                    </div>
                  </div>

                  {/* 📚 Leader-Only Team Knowledge Base Workshop (Strictly Gated Behind Private API Binding) */}
                  <div className="pt-5 border-t border-indigo-400/30 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-black text-amber-300 flex items-center gap-2">
                          <span>📚</span>
                          <span>團隊專屬 AI 知識庫匯入工坊（導入後全組織 5～50 套自動同步，各自保留下線推薦連結）</span>
                        </h3>
                        <p className="text-xs text-gray-400 mt-0.5">
                          所有編輯、AI 一鍵濃縮精煉與試問測試皆只走「您自己的私人 API Key」，微享平台不代墊亦不竊取團隊商業機密。
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-black whitespace-nowrap self-start ${
                          member.hasPrivateApiKey
                            ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                            : 'bg-slate-800 text-gray-400 border border-white/10'
                        }`}
                      >
                        {member.hasPrivateApiKey ? `🔓 已解鎖 (${aiCustomPitch.length} / 15,000 字)` : '🔒 需先綁定 API 才解鎖'}
                      </span>
                    </div>

                    {!member.hasPrivateApiKey ? (
                      <div className="rounded-2xl bg-black/50 border border-dashed border-amber-400/40 p-5 text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                        🔒 <strong>體系知識庫目前鎖定中</strong>：為確保「零平台 API 成本」且避免填完資料後前台無 AI 可讀，請先於上方使用您自己的<strong>免費 Google 帳號 Gemini API Key</strong> 完成「🔐 加密儲存並啟用 AI 客服」，本區將立刻解鎖：
                        <ul className="list-disc list-inside text-xs text-gray-300 mt-2 space-y-1">
                          <li><strong>15,000 字多行知識庫編輯器</strong> ＋ 一鍵 4 段式黃金談單範本</li>
                          <li>支援 <strong>.txt / .md / .csv 檔案一鍵匯入</strong>（Word / Notion / LINE 筆記直接貼或傳）</li>
                          <li><strong>✨ AI 一鍵精煉濃縮</strong>（用您自己的 API 把 3 萬字簡章整理成高轉換談單知識庫）</li>
                          <li><strong>🧪 工作台即時試問測試窗</strong>（儲存前即可先模擬訪客提問驗收 AI 回答）</li>
                        </ul>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={handleInsertKbTemplate}
                            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-cyan-200 cursor-pointer"
                          >
                            📋 一鍵帶入 4 段式黃金範本
                          </button>
                          <label className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-emerald-200 cursor-pointer">
                            📂 上傳 .txt / .md / .csv 匯入
                            <input
                              type="file"
                              accept=".txt,.md,.csv,text/plain,text/markdown"
                              onChange={handleFileUploadKb}
                              className="hidden"
                            />
                          </label>
                          <button
                            type="button"
                            disabled={kbLoading}
                            onClick={handleRefineKnowledgeBase}
                            className="px-3.5 py-2 rounded-xl bg-purple-500/25 hover:bg-purple-500/35 border border-purple-400/50 text-xs font-black text-purple-200 cursor-pointer"
                          >
                            {kbLoading ? '處理中...' : '✨ AI 一鍵精煉濃縮（用您的 API）'}
                          </button>
                        </div>

                        <div>
                          <textarea
                            rows={10}
                            value={aiCustomPitch}
                            onChange={(e) => setAiCustomPitch(e.target.value)}
                            placeholder="請貼入您團隊的產品說明、制度價格、入會流程與常見問答 Q&A（支援高達 15,000 字；可先貼入長文再按上方「✨ AI 一鍵精煉濃縮」）..."
                            className="w-full px-4 py-3 rounded-2xl bg-black/60 border border-indigo-400/35 text-white text-xs sm:text-sm leading-relaxed font-sans"
                          />
                          <div className="flex items-center justify-between text-[11px] text-gray-400 mt-1">
                            <span>💡 提示：下線訪客在 /go/下線代碼 提問時，AI 會讀這份知識庫，並在結尾自動帶入「該位下線自己的推薦網址」。</span>
                            <span className={aiCustomPitch.length > 15000 ? 'text-rose-400 font-bold' : ''}>
                              {aiCustomPitch.length} / 15,000 字
                            </span>
                          </div>
                        </div>

                        {kbStatusMsg && (
                          <div
                            className={`text-xs sm:text-sm font-bold ${
                              kbStatusMsg.startsWith('✅') || kbStatusMsg.startsWith('✨') || kbStatusMsg.startsWith('📂') || kbStatusMsg.startsWith('📋')
                                ? 'text-emerald-300'
                                : 'text-amber-300'
                            }`}
                          >
                            {kbStatusMsg}
                          </div>
                        )}

                        <button
                          type="button"
                          disabled={kbLoading}
                          onClick={handleSaveKnowledgeBase}
                          className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 hover:from-amber-300 hover:to-emerald-300 text-slate-950 font-black text-xs sm:text-sm cursor-pointer"
                        >
                          {kbLoading ? '同步儲存中...' : '💾 儲存體系知識庫（立即同步全組織）'}
                        </button>

                        {/* 🧪 Live Test Sandbox */}
                        <div className="rounded-2xl bg-black/45 border border-emerald-400/30 p-4 space-y-3">
                          <div className="text-xs font-black text-emerald-300">
                            🧪 即時試問測試窗（直接用您自己的免費／付費 API 實測 AI 回答效果）
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {['加入這個項目需要多少錢？', '有什麼產品優勢或保障？', '請問如何報名聯絡你們？'].map((q) => (
                              <button
                                key={q}
                                type="button"
                                disabled={testLoading}
                                onClick={() => handleTestKbChat(q)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-[11px] text-emerald-200 cursor-pointer"
                              >
                                {q}
                              </button>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={testQuestion}
                              onChange={(e) => setTestQuestion(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleTestKbChat())}
                              placeholder="輸入模擬訪客的問題，按測試即時看 AI 回覆..."
                              className="flex-1 px-3.5 py-2 rounded-xl bg-black/60 border border-white/15 text-white text-xs"
                            />
                            <button
                              type="button"
                              disabled={testLoading || !testQuestion.trim()}
                              onClick={() => handleTestKbChat()}
                              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-gray-700 text-slate-950 font-black text-xs cursor-pointer"
                            >
                              {testLoading ? '思考中...' : '送出試問'}
                            </button>
                          </div>
                          {testReply && (
                            <div className="p-3 rounded-xl bg-slate-900/90 border border-white/10 text-xs text-gray-200 whitespace-pre-wrap leading-relaxed">
                              <div className="text-[11px] font-bold text-cyan-300 mb-1">🤖 gemini-2.5-flash-lite 實測回覆：</div>
                              {testReply}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="rounded-2xl bg-black/40 border border-white/10 p-4 text-xs text-gray-300 leading-relaxed">
                  {member.inheritedLeaderApiKey ? (
                    <span className="text-emerald-300 font-bold">
                      ✅ 您的團隊長已完成私人 AI 客服 API 設定！您的專屬預熱頁（/go/{member.code}）已自動同步開啟 24H 團隊專屬 AI 談單客服，無需額外操作。
                    </span>
                  ) : (
                    <span>
                      ⚪ 目前您的團隊長尚未綁定私人 AI 客服 API，因此您的預熱頁會自動隱藏 AI 客服按鈕（訪客仍可正常瀏覽影片、點擊您的專屬推薦連結與聯繫窗口）。如需開啟 24H AI 談單，請聯繫您的團隊長於領袖工作台綁定 Google Gemini API 即可全組同步啟用！
                    </span>
                  )}
                </div>
              )}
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
                  <label className="block text-xs font-bold text-gray-300 mb-1.5">YouTube / Vimeo 解說影片網址 (選填，自動轉安全嵌入)</label>
                  <input
                    type="url"
                    value={member.videoUrl}
                    onChange={(e) => setMember({ ...member, videoUrl: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=..."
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
                {loading ? '儲存中...' : '💾 儲存設定並即時更新預熱頁'}
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
