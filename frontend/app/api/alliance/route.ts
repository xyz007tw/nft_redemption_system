import { NextResponse } from 'next/server';
import {
  getAllianceMemberByCode,
  verifyAllianceLogin,
  updateAllianceProfile,
} from '@/lib/allianceStore';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get('code') || '';
  if (!code) {
    return NextResponse.json({ success: false, error: 'Missing code' }, { status: 400 });
  }
  const member = getAllianceMemberByCode(code);
  if (!member || !member.active) {
    return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
  }
  // Never expose passcode or private email on public GET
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
    },
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const action = body.action || 'login';
    const email = String(body.email || '').trim();
    const passcode = String(body.passcode || '').trim();

    if (!email || !passcode) {
      return NextResponse.json({ success: false, error: '請輸入信箱與通行碼 (Email & Passcode required)' }, { status: 400 });
    }

    if (action === 'login') {
      const member = verifyAllianceLogin(email, passcode);
      if (!member) {
        return NextResponse.json({ success: false, error: '信箱或通行碼錯誤，請檢查開通信件' }, { status: 401 });
      }
      return NextResponse.json({ success: true, member });
    }

    if (action === 'update') {
      const updated = updateAllianceProfile({
        email,
        passcode,
        displayName: body.displayName,
        affiliateUrl: body.affiliateUrl,
        headline: body.headline,
        subheadline: body.subheadline,
        videoUrl: body.videoUrl,
        contactInfo: body.contactInfo,
      });
      if (!updated) {
        return NextResponse.json({ success: false, error: '驗證失敗，無法更新設定' }, { status: 401 });
      }
      return NextResponse.json({ success: true, member: updated });
    }

    return NextResponse.json({ success: false, error: 'Unsupported action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Server error' }, { status: 500 });
  }
}
