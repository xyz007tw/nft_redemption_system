import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import {
  getAllianceMemberByCode,
  verifyAllianceLogin,
  updateAllianceProfile,
  updateAlliancePrivateApiKey,
  getLeaderVouchers,
  redeemAllianceVoucher,
  sanitizeMemberForClient,
} from '@/lib/allianceStore';
import {
  loadAdNetworkStore,
  isAdvertiserCurrentlyActive,
  getRemainingDays,
  activateOrExtendSponsorAdAccount,
} from '@/lib/adNetwork';

// Simple in-memory IP rate limiter for login/claim/test_api_key
const rateBucket = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(req: Request, keyPrefix: string, maxRequests: number, windowMs: number): boolean {
  const ip =
    req.headers.get('cf-connecting-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';
  const key = `${keyPrefix}:${ip}`;
  const now = Date.now();
  const entry = rateBucket.get(key);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

async function getMemberAdStatus(email: string) {
  try {
    const store = await loadAdNetworkStore();
    const adv = store.advertisers?.[email.trim().toLowerCase()];
    if (!adv) {
      return { active: false, remainingDays: 0, tier: null as string | null, expiresAt: null as string | null };
    }
    const active = isAdvertiserCurrentlyActive(adv);
    return {
      active,
      remainingDays: getRemainingDays(adv.expires_at),
      tier: adv.plan_tier,
      expiresAt: adv.expires_at,
    };
  } catch {
    return { active: false, remainingDays: 0, tier: null as string | null, expiresAt: null as string | null };
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get('code') || '';
  if (!code) {
    return NextResponse.json({ success: false, error: 'Missing code' }, { status: 400 });
  }
  const { member, store } = await getAllianceMemberByCode(code);
  if (!member || !member.active) {
    return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
  }
  const safe = sanitizeMemberForClient(member, store);
  const aiEnabled = Boolean(safe.hasPrivateApiKey || safe.inheritedLeaderApiKey);

  // Never expose passcode, private email, or API key on public GET
  return NextResponse.json({
    success: true,
    profile: {
      code: member.code,
      tier: member.tier,
      weight: member.weight,
      displayName: member.displayName,
      affiliateUrl: member.affiliateUrl,
      headline: member.headline,
      subheadline: member.subheadline,
      videoUrl: member.videoUrl,
      contactInfo: member.contactInfo,
      views: member.views,
      clicks: member.clicks,
      aiEnabled,
    },
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const action = body.action || 'login';

    if (action === 'claim') {
      if (!checkRateLimit(req, 'alliance_claim', 15, 60 * 60 * 1000)) {
        return NextResponse.json({ success: false, error: '操作過於頻繁，請稍後再試' }, { status: 429 });
      }
      const result = await redeemAllianceVoucher({
        voucherCode: body.voucherCode,
        email: body.email,
        affiliateUrl: body.affiliateUrl,
        displayName: body.displayName,
      });
      if (!result.success || !result.member || !result.voucher) {
        return NextResponse.json({ success: false, error: result.error || '序號開通失敗' }, { status: 400 });
      }

      // If this voucher carries a 30-day Ad Studio trial ($600 50-seat plan), start countdown on activation
      let adTrialActivated = false;
      if (result.voucher.subAdTrialDays > 0 && result.voucher.voucherCode !== 'AL-DEMO-01') {
        try {
          const adRes = await activateOrExtendSponsorAdAccount({
            email: result.member.email,
            paidAmountUsdt: 15,
            explicitDaysToAdd: result.voucher.subAdTrialDays,
            explicitPlanTier: 'SPARK_15',
            idempotencyKey: `ALLIANCE_VOUCHER_${result.voucher.voucherCode}`,
            adminNote: `AI 同盟領袖發卡 (${result.voucher.voucherCode}) 贈送 ${result.voucher.subAdTrialDays} 天萬商廣告體驗`,
            sendWelcomeEmail: true,
          });
          adTrialActivated = !!adRes.activated;
        } catch (err) {
          console.error('[Alliance Claim] Ad Studio trial activation error:', err);
        }
      }

      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        try {
          const nodemailer = await import('nodemailer');
          const transporter = nodemailer.default.createTransport({
            service: 'gmail',
            auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
          });
          const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nft1314.party';
          await transporter.sendMail({
            from: `"WeiXiang AI 群伙同盟" <${process.env.EMAIL_USER}>`,
            to: result.member.email,
            subject: `🎉 【子系統開通成功】您的專屬 AI 預熱頁 (/go/${result.member.code}) 已就緒！`,
            html: `
              <div style="font-family: sans-serif; max-width: 640px; padding: 24px; border: 1px solid #e5e7eb; border-radius: 16px;">
                <h2 style="color: #0f172a; margin-top: 0;">🚀 您的 AI 群伙同盟子系統已開通！</h2>
                <p>您已成功使用開通序號 <strong>${result.voucher.voucherCode}</strong> 建立專屬推廣系統：</p>
                <div style="background: #f8fafc; padding: 18px; border-radius: 12px; margin: 16px 0; border: 1px solid #cbd5e1;">
                  <p style="margin: 6px 0;"><strong>🌐 專屬預熱中繼頁：</strong><a href="${siteUrl}/go/${result.member.code}">${siteUrl}/go/${result.member.code}</a></p>
                  <p style="margin: 6px 0;"><strong>🔐 工作台網址：</strong><a href="${siteUrl}/alliance/studio">${siteUrl}/alliance/studio</a></p>
                  <p style="margin: 6px 0;"><strong>📧 登入信箱：</strong>${result.member.email}</p>
                  <p style="margin: 6px 0;"><strong>🔑 專屬通行碼：</strong><code style="background:#e2e8f0;padding:2px 6px;border-radius:4px;">${result.member.passcode}</code></p>
                </div>
                <p style="font-size: 13px; color: #334155;">${
                  result.voucher.subAdTrialDays > 0
                    ? `🎁 本序號已同步為您免費啟動 <strong>${result.voucher.subAdTrialDays} 天萬商廣告系統體驗</strong>！期滿後可於後台隨時斗內 $15/月 或 $120/年 續用 32 ➔ 100 站群 WordPress 推流。`
                    : '📢 提示：本子系統尚未串接 32 ➔ 100 站群 WordPress 萬商廣告系統；隨時可登入工作台斗內 $15（1 個月）或 $120（1 年）立即啟動全網協播！'
                }</p>
              </div>
            `,
          });
        } catch (mailErr) {
          console.error('[Alliance Claim] Email error:', mailErr);
        }
      }

      const adStatus = await getMemberAdStatus(result.member.email);
      return NextResponse.json({
        success: true,
        member: result.member,
        adTrialActivated,
        adStatus,
      });
    }

    const email = String(body.email || '').trim();
    const passcode = String(body.passcode || '').trim();

    if (!email || !passcode) {
      return NextResponse.json({ success: false, error: '請輸入信箱與通行碼 (Email & Passcode required)' }, { status: 400 });
    }

    if (action === 'login') {
      if (!checkRateLimit(req, 'alliance_login', 20, 15 * 60 * 1000)) {
        return NextResponse.json({ success: false, error: '登入嘗試過多，請 15 分鐘後再試' }, { status: 429 });
      }
      const { member, store } = await verifyAllianceLogin(email, passcode);
      if (!member) {
        return NextResponse.json({ success: false, error: '信箱或通行碼錯誤，請檢查開通信件' }, { status: 401 });
      }
      const [adStatus, vouchers] = await Promise.all([
        getMemberAdStatus(member.email),
        getLeaderVouchers(member.code),
      ]);
      return NextResponse.json({
        success: true,
        member: sanitizeMemberForClient(member, store),
        adStatus,
        vouchers,
      });
    }

    if (action === 'update') {
      const { member: updated } = await updateAllianceProfile({
        email,
        passcode,
        displayName: body.displayName,
        affiliateUrl: body.affiliateUrl,
        headline: body.headline,
        subheadline: body.subheadline,
        videoUrl: body.videoUrl,
        contactInfo: body.contactInfo,
        aiCustomPitch: body.aiCustomPitch,
      });
      if (!updated) {
        return NextResponse.json({ success: false, error: '驗證失敗，無法更新設定' }, { status: 401 });
      }
      const [adStatus, vouchers] = await Promise.all([
        getMemberAdStatus(updated.email),
        getLeaderVouchers(updated.code),
      ]);
      return NextResponse.json({ success: true, member: updated, adStatus, vouchers });
    }

    if (action === 'test_api_key') {
      if (!checkRateLimit(req, 'alliance_test_key', 10, 10 * 60 * 1000)) {
        return NextResponse.json({ success: false, error: '測試過於頻繁，請稍候再試' }, { status: 429 });
      }
      const { member } = await verifyAllianceLogin(email, passcode);
      if (!member) {
        return NextResponse.json({ success: false, error: '身分驗證失敗' }, { status: 401 });
      }
      const testKey = String(body.apiKey || '').trim();
      if (!testKey.startsWith('AIza') || testKey.length < 25) {
        return NextResponse.json({ success: false, error: '金鑰格式不正確（Google Gemini API Key 應以 AIza 開頭）' }, { status: 400 });
      }
      try {
        const testAi = new GoogleGenAI({ apiKey: testKey });
        const probe = await testAi.models.generateContent({
          model: 'gemini-2.5-flash-lite',
          contents: [{ role: 'user', parts: [{ text: 'OK' }] }],
          config: {
            maxOutputTokens: 16,
            thinkingConfig: { thinkingBudget: 0 },
          },
        });
        const replyText = (probe.text || '').trim();
        return NextResponse.json({
          success: true,
          message: `✅ 連線測試成功！已確認您的私人 API 可正常驅動 gemini-2.5-flash-lite（回應：${replyText.slice(0, 20) || 'OK'}）。`,
        });
      } catch (probeErr: any) {
        const errMsg = String(probeErr?.message || probeErr || 'Unknown error');
        return NextResponse.json(
          {
            success: false,
            error: `❌ API 金鑰連線失敗：${errMsg.slice(0, 140)}（請確認金鑰未過期且已啟用 Generative Language API）`,
          },
          { status: 400 }
        );
      }
    }

    if (action === 'save_api_key') {
      const res = await updateAlliancePrivateApiKey({
        email,
        passcode,
        apiKey: body.apiKey,
        clear: Boolean(body.clear),
        aiMonthlyLimit: body.aiMonthlyLimit,
        aiCustomPitch: body.aiCustomPitch,
      });
      if (!res.success || !res.member) {
        return NextResponse.json({ success: false, error: res.error || '私人 API 設定失敗' }, { status: 400 });
      }
      return NextResponse.json({
        success: true,
        member: res.member,
        message: body.clear
          ? '✅ 已清除私人 API 金鑰，已切換回零消耗本地導購模式。'
          : '✅ 私人 Gemini API 金鑰已加密儲存並立即啟用！您的預熱頁與旗下全組織子帳號現已由您的私人 API 提供 24H AI 談單客服。',
      });
    }

    return NextResponse.json({ success: false, error: 'Unsupported action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Server error' }, { status: 500 });
  }
}
