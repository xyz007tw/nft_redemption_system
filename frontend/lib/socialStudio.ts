// lib/socialStudio.ts
// Unified helper connecting nft1314.party (PayPal IPN / USDT Redeem / /dashboard Hub)
// to the 4th SaaS (WeiXiang Social Studio running on Hetzner: https://5208.uk/social-studio).
import crypto from 'crypto';

const SOCIAL_STUDIO_API_BASE =
  (process.env.SOCIAL_STUDIO_API_BASE || 'https://5208.uk/social-studio').replace(/\/+$/, '');

function resolveWebhookSecret(): string {
  const explicit = (process.env.SOCIAL_STUDIO_WEBHOOK_SECRET || '').trim();
  if (explicit) return explicit;
  const supaKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (supaKey && !supaKey.startsWith('placeholder')) {
    return crypto
      .createHmac('sha256', supaKey)
      .update('wx-social-studio-billing-v2')
      .digest('hex');
  }
  return '';
}

export interface SocialStudioActivationResult {
  ok: boolean;
  planTier: string;
  planName: string;
  tenantId?: string;
  bonusAdDays: number;
  error?: string;
}

export function resolveSocialPlanFromPkg(pkgId: number, paidUsd: number): {
  planTier: string;
  planName: string;
  bonusAdDays: number;
} {
  if (pkgId === 304 || paidUsd >= 280) {
    return { planTier: 'biz_299', planName: '多站商務影音版（5 WP站＋90支雲端短影音/月）', bonusAdDays: 30 };
  }
  if (pkgId === 303 || paidUsd >= 125) {
    return { planTier: 'pro_video_annual', planName: '個人影音全能版（圖文＋雲端短影音年繳）', bonusAdDays: 30 };
  }
  if (pkgId === 302 || paidUsd >= 90) {
    return { planTier: 'pro_annual', planName: '個人專業圖文版（年繳＋贈萬商廣告30天）', bonusAdDays: 30 };
  }
  if (pkgId === 305 || (paidUsd >= 14 && paidUsd < 25)) {
    return { planTier: 'pro_video_monthly', planName: '個人影音全能版（月繳）', bonusAdDays: 0 };
  }
  return { planTier: 'pro_monthly', planName: '個人專業圖文版（月繳）', bonusAdDays: 0 };
}

export async function activateSocialStudioAccount(params: {
  email: string;
  pkgId: number;
  paidUsd: number;
}): Promise<SocialStudioActivationResult> {
  const { planTier, planName, bonusAdDays } = resolveSocialPlanFromPkg(params.pkgId, params.paidUsd);
  const webhookSecret = resolveWebhookSecret();

  try {
    const resp = await fetch(`${SOCIAL_STUDIO_API_BASE}/api/billing/activate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-webhook-secret': webhookSecret,
      },
      body: JSON.stringify({
        email: params.email.trim().toLowerCase(),
        plan_tier: planTier,
      }),
      signal: AbortSignal.timeout(15000),
    });

    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data?.ok) {
      return {
        ok: false,
        planTier,
        planName,
        bonusAdDays,
        error: data?.detail || `HTTP ${resp.status}`,
      };
    }

    return {
      ok: true,
      planTier,
      planName,
      tenantId: data?.tenant?.id,
      bonusAdDays,
    };
  } catch (err: any) {
    return {
      ok: false,
      planTier,
      planName,
      bonusAdDays,
      error: err?.message || 'Social Studio webhook timeout',
    };
  }
}

export async function fetchSocialStudioStatusByEmail(email: string): Promise<any | null> {
  if (!email || !email.includes('@')) return null;
  try {
    const resp = await fetch(
      `${SOCIAL_STUDIO_API_BASE}/api/tenants/by-email?email=${encodeURIComponent(email.trim().toLowerCase())}`,
      { signal: AbortSignal.timeout(8000), cache: 'no-store' }
    );
    if (!resp.ok) return null;
    const data = await resp.json().catch(() => null);
    return data?.found ? data.tenant : null;
  } catch {
    return null;
  }
}
