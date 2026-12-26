import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { loadAdNetworkStore } from '@/lib/adNetwork';
import { loadAllianceStore } from '@/lib/allianceStore';
import { fetchSocialStudioStatusByEmail } from '@/lib/socialStudio';

export const dynamic = 'force-dynamic';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder_key'
);

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = (searchParams.get('email') || '').trim().toLowerCase();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    // Parallel, read-only / RAM-cached queries across all 4 SaaS systems (zero Disk I/O spikes)
    const [userRes, adStore, allianceStore, socialTenant] = await Promise.all([
      supabase
        .from('users')
        .select('has_purchased, last_purchased_package, total_sales')
        .ilike('email', email)
        .maybeSingle(),
      loadAdNetworkStore().catch(() => ({ members: [] } as any)),
      loadAllianceStore().catch(() => ({ members: [] } as any)),
      fetchSocialStudioStatusByEmail(email),
    ]);

    const userRow = userRes?.data || null;
    const toList = (val: any): any[] =>
      Array.isArray(val) ? val : val && typeof val === 'object' ? Object.values(val) : [];

    // 1. SaaS 1: AI-ATM / Courses / E-Books
    const saas1Unlocked = Boolean(userRow?.has_purchased);

    // 2. SaaS 2: Global Ad Network (/ad-studio)
    const adCandidates = [
      ...toList((adStore as any)?.advertisers),
      ...toList((adStore as any)?.members),
    ];
    const adMember =
      (adStore as any)?.advertisers?.[email] ||
      adCandidates.find((m: any) => String(m?.email || '').trim().toLowerCase() === email);
    const nowMs = Date.now();
    const adExpStr = adMember?.expiresAt || adMember?.expires_at || null;
    const adExpMs = adExpStr ? new Date(adExpStr).getTime() : 0;
    const adRemainingDays = adExpMs > nowMs ? Math.ceil((adExpMs - nowMs) / (1000 * 60 * 60 * 24)) : 0;
    const saas2Active = Boolean(adMember && adRemainingDays > 0);

    // 3. SaaS 3: AI Alliance (/alliance/studio)
    const allianceList = toList((allianceStore as any)?.members);
    const allianceMember = allianceList.find(
      (m: any) => String(m?.email || '').trim().toLowerCase() === email
    );
    const saas3Active = Boolean(allianceMember && allianceMember.status !== 'suspended');

    // 4. SaaS 4: Social Studio (/social-studio)
    const saas4Active = Boolean(socialTenant && socialTenant.status === 'active');
    const saas4Paid = Boolean(socialTenant && socialTenant.plan_tier && socialTenant.plan_tier !== 'free_forever');

    return NextResponse.json({
      ok: true,
      email,
      totalSalesUsd: Number(userRow?.total_sales || 0),
      systems: {
        saas1_courses: {
          unlocked: saas1Unlocked,
          lastPackageId: userRow?.last_purchased_package || null,
          studioUrl: 'https://vip.5208.uk/dashboard/',
        },
        saas2_ad_studio: {
          unlocked: saas2Active,
          tier: adMember?.planTier || adMember?.plan_tier || null,
          remainingDays: adRemainingDays,
          expiresAt: adExpStr,
          studioUrl: '/ad-studio',
        },
        saas3_alliance: {
          unlocked: saas3Active,
          tier: allianceMember?.tier || null,
          code: allianceMember?.code || null,
          hasPrivateAiKey: Boolean(allianceMember?.hasPrivateAiKey || allianceMember?.aiApiKeyEnc),
          studioUrl: '/alliance/studio',
        },
        saas4_social_studio: {
          unlocked: saas4Active,
          isPaid: saas4Paid,
          tenantId: socialTenant?.id || null,
          tier: socialTenant?.plan_tier || null,
          status: socialTenant?.status || null,
          videoAddonEnabled: Boolean(socialTenant?.video_addon_enabled),
          postsSentMonth: Number(socialTenant?.posts_sent_month || 0),
          expiresAt: socialTenant?.expires_at || socialTenant?.platform_ai_until || null,
          studioUrl: '/social-studio',
        },
      },
    });
  } catch (err: any) {
    console.error('[SaaS Hub Status] Error:', err);
    return NextResponse.json({ error: err?.message || 'Failed to load SaaS status' }, { status: 500 });
  }
}
