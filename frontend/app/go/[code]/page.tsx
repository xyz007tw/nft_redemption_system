'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

interface PublicProfile {
  code: string;
  displayName: string;
  affiliateUrl: string;
  headline: string;
  subheadline: string;
  videoUrl: string;
  contactInfo: string;
  aiEnabled?: boolean;
}

export default function AllianceBridgePage() {
  const params = useParams();
  const code = String(params?.code || 'demo');
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`/api/alliance?code=${encodeURIComponent(code)}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.profile) {
          setProfile(d.profile);
          fetch('/api/alliance/track', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code, event: 'view' }),
          }).catch(() => {});
        } else {
          setNotFound(true);
        }
      })
      .catch(() => setNotFound(true));
  }, [code]);

  const handleCtaClick = () => {
    if (!profile) return;
    fetch('/api/alliance/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: profile.code, event: 'click' }),
    }).catch(() => {});
    window.open(profile.affiliateUrl, '_blank', 'noopener,noreferrer');
  };

  if (notFound) {
    return (
      <main className="min-h-screen bg-[#0a0a0f] text-white flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-black mb-3">找不到此同盟預熱頁面</h1>
        <Link href="/alliance" className="px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-black">
          前往 AI 群伙同盟專區 →
        </Link>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center">
        <div className="text-emerald-400 font-bold animate-pulse">載入專屬預熱頁中...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white px-4 py-14 font-sans">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-black mb-6">
          <span>✦</span>
          <span>由 {profile.displayName} 專屬推薦 · AI 群伙同盟官方認證頁</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black mb-4 leading-tight">{profile.headline}</h1>
        <p className="text-gray-300 text-base sm:text-lg mb-8 leading-relaxed">{profile.subheadline}</p>

        {profile.videoUrl && (
          <div className="w-full aspect-video rounded-3xl overflow-hidden border border-cyan-500/30 shadow-[0_0_40px_rgba(6,182,212,0.2)] mb-8 bg-black/50">
            <iframe
              width="100%"
              height="100%"
              src={profile.videoUrl}
              title="Team Presentation"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        )}

        <button
          type="button"
          onClick={handleCtaClick}
          className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-lg shadow-[0_0_35px_rgba(16,185,129,0.45)] transition-all transform hover:scale-105 cursor-pointer"
        >
          🚀 立即免費了解／前往專屬推薦通道 →
        </button>

        <div className="mt-8 p-5 rounded-2xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-gray-300">
          <div>💬 專屬輔導窗口：<strong>{profile.contactInfo}</strong></div>
          {profile.aiEnabled && (
            <div className="text-emerald-300/90 mt-1">🤖 右下角已啟用本團隊專屬 24H AI 談單客服，有任何問題皆可即時提問！</div>
          )}
        </div>

        <div className="mt-8 text-xs text-gray-500">
          Powered by <Link href="/alliance" className="text-emerald-400 hover:underline">WeiXiang AI 群伙同盟 SaaS</Link>
        </div>
      </div>
    </main>
  );
}
