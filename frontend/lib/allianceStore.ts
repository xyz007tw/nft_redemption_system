import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export type AllianceTier = 'ALLIANCE_29' | 'ALLIANCE_150' | 'ALLIANCE_600';

export interface AllianceVoucher {
  voucherCode: string;
  leaderCode: string;
  leaderEmail: string;
  subAdTrialDays: number; // 0 for $29/$150, 30 for $600 (50-seat plan)
  createdAt: string;
  claimedByEmail?: string;
  claimedMemberCode?: string;
  claimedAt?: string;
}

export interface AllianceMember {
  code: string;
  email: string;
  passcode: string;
  tier: AllianceTier;
  weight: number;
  maxUrls: number;
  seatQuota: number;
  parentLeaderCode?: string;
  claimedVoucherCode?: string;
  displayName: string;
  affiliateUrl: string;
  headline: string;
  subheadline: string;
  videoUrl: string;
  contactInfo: string;
  views: number;
  clicks: number;
  createdAt: string;
  expiresAt: string;
  active: boolean;
}

interface AllianceStoreData {
  members: Record<string, AllianceMember>;
  vouchers: Record<string, AllianceVoucher>;
}

const DATA_FILE = path.join(process.cwd(), 'data', 'alliance_members.json');

const DEFAULT_STORE: AllianceStoreData = {
  members: {
    demo: {
      code: 'demo',
      email: 'demo@nft1314.party',
      passcode: 'WXDEMO2026',
      tier: 'ALLIANCE_600',
      weight: 8,
      maxUrls: 5,
      seatQuota: 50,
      displayName: 'WeiXiang AI 示範領袖團隊',
      affiliateUrl: 'https://nft1314.party/#pricing',
      headline: '🚀 24H AI 自動獲客 × 全球聯盟複製系統｜免陌生開發、自動篩選精準夥伴',
      subheadline: '領袖批發發卡制：1 個推薦網址立即啟動專屬預熱頁＋24H AI 智慧客服幫你全天候談單！',
      videoUrl: 'https://www.youtube.com/embed/flO2mSCrSI8',
      contactInfo: 'LINE / WeChat: xyz007tw',
      views: 128,
      clicks: 34,
      createdAt: '2026-12-01T00:00:00.000Z',
      expiresAt: '2028-12-31T23:59:59.000Z',
      active: true,
    },
  },
  vouchers: {
    'AL-DEMO-01': {
      voucherCode: 'AL-DEMO-01',
      leaderCode: 'demo',
      leaderEmail: 'demo@nft1314.party',
      subAdTrialDays: 30,
      createdAt: '2026-12-01T00:00:00.000Z',
    },
    'AL-DEMO-02': {
      voucherCode: 'AL-DEMO-02',
      leaderCode: 'demo',
      leaderEmail: 'demo@nft1314.party',
      subAdTrialDays: 30,
      createdAt: '2026-12-01T00:00:00.000Z',
    },
  },
};

let memoryCache: AllianceStoreData | null = null;

function ensureStore(): AllianceStoreData {
  if (memoryCache) return memoryCache;
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<AllianceStoreData>;
      if (parsed && parsed.members) {
        const normalized: AllianceStoreData = {
          members: parsed.members,
          vouchers: parsed.vouchers || {},
        };
        if (!normalized.members.demo) {
          normalized.members.demo = DEFAULT_STORE.members.demo;
        }
        memoryCache = normalized;
        return memoryCache;
      }
    }
  } catch (err) {
    console.warn('[AllianceStore] Failed to read disk store, using memory fallback:', err);
  }
  memoryCache = JSON.parse(JSON.stringify(DEFAULT_STORE));
  return memoryCache!;
}

function saveStore(store: AllianceStoreData): void {
  memoryCache = store;
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[AllianceStore] Disk write skipped (read-only fs?):', err);
  }
}

export function resolveAllianceTier(
  pkgId: number,
  amountUsdt: number
): {
  tier: AllianceTier;
  weight: number;
  maxUrls: number;
  seatQuota: number;
  leaderAdDays: number;
  subAdTrialDays: number;
  days: number;
} {
  if (pkgId === 203 || amountUsdt >= 550) {
    return {
      tier: 'ALLIANCE_600',
      weight: 8,
      maxUrls: 5,
      seatQuota: 50,
      leaderAdDays: 365,
      subAdTrialDays: 30,
      days: 365,
    };
  }
  if (pkgId === 202 || amountUsdt >= 120) {
    return {
      tier: 'ALLIANCE_150',
      weight: 3,
      maxUrls: 3,
      seatQuota: 30,
      leaderAdDays: 365,
      subAdTrialDays: 0,
      days: 365,
    };
  }
  return {
    tier: 'ALLIANCE_29',
    weight: 1,
    maxUrls: 1,
    seatQuota: 5,
    leaderAdDays: 0,
    subAdTrialDays: 0,
    days: 365,
  };
}

export function getAllianceMemberByCode(code: string): AllianceMember | null {
  const clean = String(code || '').toLowerCase().replace(/[^a-z0-9_-]/g, '');
  if (!clean) return null;
  const store = ensureStore();
  return store.members[clean] || null;
}

export function findAllianceMemberByEmail(email: string): AllianceMember | null {
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!cleanEmail) return null;
  const store = ensureStore();
  return Object.values(store.members).find((m) => m.email.toLowerCase() === cleanEmail) || null;
}

export function getLeaderVouchers(leaderCode: string): AllianceVoucher[] {
  const store = ensureStore();
  return Object.values(store.vouchers || {}).filter((v) => v.leaderCode === leaderCode);
}

export function verifyAllianceLogin(email: string, passcode: string): AllianceMember | null {
  const member = findAllianceMemberByEmail(email);
  if (!member) return null;
  if (member.passcode.trim().toUpperCase() !== String(passcode || '').trim().toUpperCase()) {
    return null;
  }
  return member;
}

function createMemberRecord(params: {
  store: AllianceStoreData;
  email: string;
  tier: AllianceTier;
  weight: number;
  maxUrls: number;
  seatQuota: number;
  days: number;
  affiliateUrl?: string;
  displayName?: string;
  parentLeaderCode?: string;
  claimedVoucherCode?: string;
}): AllianceMember {
  const now = new Date();
  const cleanEmail = params.email.trim().toLowerCase();
  const existing = Object.values(params.store.members).find((m) => m.email.toLowerCase() === cleanEmail);
  const baseDate = existing && new Date(existing.expiresAt) > now ? new Date(existing.expiresAt) : now;
  const newExp = new Date(baseDate.getTime() + params.days * 86400 * 1000).toISOString();

  if (existing) {
    existing.tier = params.weight >= existing.weight ? params.tier : existing.tier;
    existing.weight = Math.max(existing.weight, params.weight);
    existing.maxUrls = Math.max(existing.maxUrls, params.maxUrls);
    existing.seatQuota = (existing.seatQuota || 0) + params.seatQuota;
    existing.expiresAt = newExp;
    existing.active = true;
    if (params.affiliateUrl) existing.affiliateUrl = params.affiliateUrl;
    if (params.displayName) existing.displayName = params.displayName;
    if (params.parentLeaderCode && !existing.parentLeaderCode) existing.parentLeaderCode = params.parentLeaderCode;
    if (params.claimedVoucherCode) existing.claimedVoucherCode = params.claimedVoucherCode;
    return existing;
  }

  const emailPrefix = cleanEmail.split('@')[0].replace(/[^a-z0-9]/g, '').slice(0, 8) || 'vip';
  const randSuffix = crypto.randomBytes(2).toString('hex');
  const code = `${emailPrefix}${randSuffix}`;
  const passcode = `WX${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  const member: AllianceMember = {
    code,
    email: cleanEmail,
    passcode,
    tier: params.tier,
    weight: params.weight,
    maxUrls: params.maxUrls,
    seatQuota: params.seatQuota,
    parentLeaderCode: params.parentLeaderCode,
    claimedVoucherCode: params.claimedVoucherCode,
    displayName: params.displayName || emailPrefix.toUpperCase(),
    affiliateUrl: params.affiliateUrl || 'https://nft1314.party/#pricing',
    headline: '🚀 24H AI 自動獲客 × 全球聯盟分潤系統｜立即免費了解',
    subheadline: '只需 1 個推薦網址，透過 AI 預熱頁＋24H 智慧客服幫你全天候複製開發！',
    videoUrl: 'https://www.youtube.com/embed/flO2mSCrSI8',
    contactInfo: cleanEmail,
    views: 0,
    clicks: 0,
    createdAt: now.toISOString(),
    expiresAt: newExp,
    active: true,
  };

  params.store.members[code] = member;
  return member;
}

export function activateOrExtendAllianceMember(params: {
  email: string;
  pkgId: number;
  amountUsdt: number;
  affiliateUrl?: string;
}): {
  member: AllianceMember;
  issuedVouchers: AllianceVoucher[];
  leaderAdDays: number;
  subAdTrialDays: number;
} {
  const store = ensureStore();
  const tierInfo = resolveAllianceTier(params.pkgId, params.amountUsdt);
  const member = createMemberRecord({
    store,
    email: params.email,
    tier: tierInfo.tier,
    weight: tierInfo.weight,
    maxUrls: tierInfo.maxUrls,
    seatQuota: tierInfo.seatQuota,
    days: tierInfo.days,
    affiliateUrl: params.affiliateUrl,
  });

  const batchTag = crypto.randomBytes(2).toString('hex').toUpperCase();
  const nowIso = new Date().toISOString();
  const issuedVouchers: AllianceVoucher[] = [];
  for (let i = 1; i <= tierInfo.seatQuota; i++) {
    const voucherCode = `AL-${batchTag}-${String(i).padStart(2, '0')}`;
    const v: AllianceVoucher = {
      voucherCode,
      leaderCode: member.code,
      leaderEmail: member.email,
      subAdTrialDays: tierInfo.subAdTrialDays,
      createdAt: nowIso,
    };
    store.vouchers[voucherCode] = v;
    issuedVouchers.push(v);
  }

  saveStore(store);
  return {
    member,
    issuedVouchers,
    leaderAdDays: tierInfo.leaderAdDays,
    subAdTrialDays: tierInfo.subAdTrialDays,
  };
}

export function redeemAllianceVoucher(params: {
  voucherCode: string;
  email: string;
  affiliateUrl: string;
  displayName?: string;
}): {
  success: boolean;
  error?: string;
  member?: AllianceMember;
  voucher?: AllianceVoucher;
} {
  const store = ensureStore();
  const cleanVoucher = String(params.voucherCode || '').trim().toUpperCase();
  const cleanEmail = String(params.email || '').trim().toLowerCase();
  const cleanUrl = String(params.affiliateUrl || '').trim();

  if (!cleanVoucher || !cleanEmail.includes('@')) {
    return { success: false, error: '請輸入有效的開通序號與電子信箱' };
  }
  if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
    return { success: false, error: '請輸入以 https:// 或 http:// 開頭的有效推薦網址' };
  }

  const voucher = store.vouchers[cleanVoucher];
  if (!voucher) {
    return { success: false, error: '找不到此子系統開通序號，請確認是否輸入正確' };
  }
  if (voucher.claimedByEmail) {
    return { success: false, error: '此開通序號已被領用過，請向團隊領袖索取其他未使用的序號' };
  }

  const member = createMemberRecord({
    store,
    email: cleanEmail,
    tier: 'ALLIANCE_29',
    weight: 1,
    maxUrls: 1,
    seatQuota: 0,
    days: 365,
    affiliateUrl: cleanUrl,
    displayName: params.displayName,
    parentLeaderCode: voucher.leaderCode,
    claimedVoucherCode: voucher.voucherCode,
  });

  voucher.claimedByEmail = cleanEmail;
  voucher.claimedMemberCode = member.code;
  voucher.claimedAt = new Date().toISOString();
  store.vouchers[cleanVoucher] = voucher;

  saveStore(store);
  return { success: true, member, voucher };
}

export function updateAllianceProfile(params: {
  email: string;
  passcode: string;
  displayName?: string;
  affiliateUrl?: string;
  headline?: string;
  subheadline?: string;
  videoUrl?: string;
  contactInfo?: string;
}): AllianceMember | null {
  const store = ensureStore();
  const member = verifyAllianceLogin(params.email, params.passcode);
  if (!member) return null;

  if (params.displayName !== undefined) member.displayName = String(params.displayName).slice(0, 80);
  if (params.affiliateUrl !== undefined) {
    const rawUrl = String(params.affiliateUrl).trim();
    if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
      member.affiliateUrl = rawUrl.slice(0, 500);
    }
  }
  if (params.headline !== undefined) member.headline = String(params.headline).slice(0, 140);
  if (params.subheadline !== undefined) member.subheadline = String(params.subheadline).slice(0, 260);
  if (params.videoUrl !== undefined) member.videoUrl = String(params.videoUrl).trim().slice(0, 300);
  if (params.contactInfo !== undefined) member.contactInfo = String(params.contactInfo).slice(0, 140);

  store.members[member.code] = member;
  saveStore(store);
  return member;
}

export function recordAllianceEvent(code: string, event: 'view' | 'click'): { views: number; clicks: number } | null {
  const store = ensureStore();
  const clean = String(code || '').toLowerCase().replace(/[^a-z0-9_-]/g, '');
  const member = store.members[clean];
  if (!member) return null;
  if (event === 'view') member.views += 1;
  if (event === 'click') member.clicks += 1;
  saveStore(store);
  return { views: member.views, clicks: member.clicks };
}
