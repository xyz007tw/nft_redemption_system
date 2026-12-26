import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';
import {
  ADMIN_SECRET_KEY,
  verifyAdminSessionToken,
  isWalletAuthorizedAdmin,
} from '@/lib/adminAuth';
import { loadAdNetworkStore, activateOrExtendSponsorAdAccount } from '@/lib/adNetwork';
import { loadAllianceStore, activateOrExtendAllianceMember } from '@/lib/allianceStore';
import { activateSocialStudioAccount } from '@/lib/socialStudio';
import { autoEnrollVipStudent, sendVipCourseWelcomeEmail, normalizeCoursePkgId } from '@/lib/vipEnroll';
import { grantVipBundleEBookAccess } from '@/lib/ebookSettlement';

export const dynamic = 'force-dynamic';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder_key'
);

const SOCIAL_STUDIO_API_BASE =
  (process.env.SOCIAL_STUDIO_API_BASE || 'https://5208.uk/social-studio').replace(/\/+$/, '');

async function verifyAdminRequest(req: Request): Promise<boolean> {
  const headerKey = (req.headers.get('x-admin-key') || '').trim();
  if (headerKey && headerKey === ADMIN_SECRET_KEY) return true;

  const cookieHeader = req.headers.get('cookie') || '';
  const match = cookieHeader.match(/wx_admin_token=([^;]+)/);
  const token = match ? decodeURIComponent(match[1].trim()) : (req.headers.get('x-admin-token') || '').trim();
  if (!token) return false;

  const parsed = verifyAdminSessionToken(token);
  if (!parsed.valid || !parsed.wallet) return false;
  return isWalletAuthorizedAdmin(parsed.wallet);
}

// GET: Unified Admin Quota & 4-SaaS Telemetry (including the 0/10,000 free counters moved from public pages)
export async function GET(req: Request) {
  if (!(await verifyAdminRequest(req))) {
    return NextResponse.json({ error: 'Unauthorized admin session' }, { status: 401 });
  }

  try {
    const [adStore, allianceStore, socialHealthRes] = await Promise.all([
      loadAdNetworkStore().catch(() => ({ advertisers: {}, trial_claimed_emails: {} } as any)),
      loadAllianceStore().catch(() => ({ members: [], vouchers: [] } as any)),
      fetch(`${SOCIAL_STUDIO_API_BASE}/api/health`, { signal: AbortSignal.timeout(8000), cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ]);

    const countItems = (val: any): number =>
      Array.isArray(val) ? val.length : val && typeof val === 'object' ? Object.keys(val).length : 0;

    const adTrialUsed = countItems(adStore?.trial_claimed_emails);
    const adAdvertisersCount = countItems(adStore?.advertisers);
    const allianceMembersCount = countItems(allianceStore?.members);
    const allianceVouchersCount = countItems(allianceStore?.vouchers);

    return NextResponse.json({
      ok: true,
      quotas: {
        saas2_ad_free_trials: {
          used: adTrialUsed,
          limit: 10000,
          remaining: Math.max(0, 10000 - adTrialUsed),
          total_advertisers: adAdvertisersCount,
        },
        saas3_alliance: {
          total_members: allianceMembersCount,
          total_vouchers: allianceVouchersCount,
        },
        saas4_social_free_slots: {
          used: Number(socialHealthRes?.free_slots?.used || 0),
          limit: Number(socialHealthRes?.free_slots?.limit || 10000),
          remaining: Number(socialHealthRes?.free_slots?.remaining ?? 10000),
          storage_mode: socialHealthRes?.storage_mode || 'unknown',
          wx32_cached_articles: Array.isArray(socialHealthRes?.wx32_pool)
            ? socialHealthRes.wx32_pool.reduce((s: number, c: any) => s + Number(c.cached_articles || 0), 0)
            : 0,
        },
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Failed to fetch admin SaaS stats' }, { status: 500 });
  }
}

// POST: Manually unlock ONE specific SaaS system for a customer email
export async function POST(req: Request) {
  if (!(await verifyAdminRequest(req))) {
    return NextResponse.json({ error: 'Unauthorized admin session' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const saasType = String(body.saas_type || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const note = String(body.note || '').trim() || '管理後台手動開通';
    const offlineAmountUsd = Math.max(0, Number(body.offline_amount_usd || 0));

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: '請填寫有效的客戶電子信箱 (Email)。' }, { status: 400 });
    }

    const derivedWallet =
      '0x' + crypto.createHash('sha256').update(email).digest('hex').substring(0, 40);
    const manualTxnId = `ADMIN_MANUAL_${Date.now()}`;

    // Optional: Record offline payment amount into users.total_sales if > 0
    if (offlineAmountUsd > 0) {
      const { data: ex } = await supabase
        .from('users')
        .select('total_sales')
        .ilike('email', email)
        .maybeSingle();
      await supabase.from('users').upsert(
        {
          email,
          wallet_address: derivedWallet,
          has_purchased: true,
          total_sales: Number(ex?.total_sales || 0) + offlineAmountUsd,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'email' }
      );
    }

    // ------------------------------------------------------------------
    // SaaS 1: AI-ATM Courses & VIP Cloud Classroom
    // ------------------------------------------------------------------
    if (saasType === 'saas1_course') {
      const pkgId = normalizeCoursePkgId(Number(body.pkg_id || 100));
      const enrollRes = await autoEnrollVipStudent(email, pkgId, manualTxnId);
      const ebookRes = await grantVipBundleEBookAccess({
        email,
        pkgId,
        priceUsdt: offlineAmountUsd || (pkgId === 112 ? 600 : pkgId === 100 ? 198 : 19),
      });

      await supabase.from('users').upsert(
        {
          email,
          wallet_address: derivedWallet,
          has_purchased: true,
          last_purchased_package: pkgId,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'email' }
      );

      await sendVipCourseWelcomeEmail({
        email,
        pkgId,
        txnId: manualTxnId,
        magicLoginUrl: enrollRes.magic_login_url,
        downloadLinks: enrollRes.download_links,
        priceUsdt: offlineAmountUsd,
        bundledEbookReaderUrl: ebookRes?.readerUrl,
        bundledEbookStoreUrl: ebookRes?.storeUrl,
      }).catch(() => {});

      return NextResponse.json({
        ok: true,
        saas_type: saasType,
        message: `✅ 已單獨開通【第 1 套｜AI 頂配教材 Pkg #${pkgId}】並寄送雲教室歡迎信給 ${email}！`,
        details: {
          pkgId,
          magicLoginUrl: enrollRes.magic_login_url,
        },
      });
    }

    // ------------------------------------------------------------------
    // SaaS 2: Global Ad Studio (/ad-studio)
    // ------------------------------------------------------------------
    if (saasType === 'saas2_ad_studio') {
      const days = Math.max(1, Number(body.days || 30));
      const planTier = String(body.plan_tier || 'SPARK_15');
      const adRes = await activateOrExtendSponsorAdAccount({
        email,
        paidAmountUsdt: offlineAmountUsd || (days >= 365 ? 120 : 15),
        walletAddress: derivedWallet,
        explicitDaysToAdd: days,
        explicitPlanTier: planTier as any,
        idempotencyKey: `ADMIN_AD_${manualTxnId}`,
        adminNote: `${note} (${planTier}, ${days}天)`,
        sendWelcomeEmail: true,
      });

      return NextResponse.json({
        ok: true,
        saas_type: saasType,
        message: `✅ 已單獨開通【第 2 套｜萬商廣告系統 (${planTier} / ${days} 天)】給 ${email}！`,
        details: {
          planTier,
          daysAdded: days,
          expiresAt: (adRes as any)?.advertiser?.expiresAt || (adRes as any)?.expiresAt || null,
          passcode: (adRes as any)?.advertiser?.passcode || (adRes as any)?.passcode || null,
        },
      });
    }

    // ------------------------------------------------------------------
    // SaaS 3: AI Alliance Batch System (/alliance)
    // ------------------------------------------------------------------
    if (saasType === 'saas3_alliance') {
      const pkgId = Number(body.pkg_id || 201);
      const amountUsdt = offlineAmountUsd || (pkgId === 203 ? 600 : pkgId === 202 ? 150 : 29);
      const issued = await activateOrExtendAllianceMember({
        email,
        pkgId,
        amountUsdt,
      });

      if (issued.leaderAdDays > 0) {
        await activateOrExtendSponsorAdAccount({
          email,
          paidAmountUsdt: amountUsdt,
          walletAddress: derivedWallet,
          explicitDaysToAdd: issued.leaderAdDays,
          explicitPlanTier: pkgId === 203 ? 'GOLD_888' : 'RESIDENT_120',
          idempotencyKey: `ADMIN_ALLIANCE_AD_${manualTxnId}`,
          adminNote: `管理員手動開通 AI 群伙同盟 (Pkg ${pkgId}, 領袖自用廣告 ${issued.leaderAdDays}天)`,
          sendWelcomeEmail: false,
        });
      }

      return NextResponse.json({
        ok: true,
        saas_type: saasType,
        message: `✅ 已單獨開通【第 3 套｜AI 群伙同盟 (Pkg #${pkgId})】，共產生 ${issued.issuedVouchers.length} 組開通序號給 ${email}！`,
        details: {
          code: issued.member.code,
          passcode: issued.member.passcode,
          vouchersCount: issued.issuedVouchers.length,
          sampleVouchers: issued.issuedVouchers.slice(0, 5).map((v) => v.voucherCode),
        },
      });
    }

    // ------------------------------------------------------------------
    // SaaS 4: Social Studio + R2 Video Staging (/social-studio)
    // ------------------------------------------------------------------
    if (saasType === 'saas4_social_studio') {
      const pkgId = Number(body.pkg_id || 302);
      const paidUsd =
        offlineAmountUsd ||
        (pkgId === 304 ? 299 : pkgId === 303 ? 129 : pkgId === 302 ? 95 : pkgId === 305 ? 15 : 9);
      const socialRes = await activateSocialStudioAccount({
        email,
        pkgId,
        paidUsd,
      });

      if (!socialRes.ok) {
        return NextResponse.json(
          { error: `第 4 套開通失敗：${socialRes.error || 'Webhook 連線異常'}` },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        saas_type: saasType,
        message: `✅ 已單獨開通【第 4 套｜社群轉發小幫手 (${socialRes.planName})】給 ${email}！`,
        details: {
          planTier: socialRes.planTier,
          tenantId: socialRes.tenantId,
        },
      });
    }

    return NextResponse.json({ error: '不支援的 saas_type 參數。' }, { status: 400 });
  } catch (err: any) {
    console.error('[Admin SaaS Manual Unlock] Error:', err);
    return NextResponse.json({ error: err?.message || '手動開通執行失敗' }, { status: 500 });
  }
}
