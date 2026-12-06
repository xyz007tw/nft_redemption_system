import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export type AllianceTier = 'ALLIANCE_139' | 'ALLIANCE_180' | 'ALLIANCE_660';

export interface AllianceMember {
  code: string;
  email: string;
  passcode: string;
  tier: AllianceTier;
  weight: number;
  maxUrls: number;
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
}

const DATA_FILE = path.join(process.cwd(), 'data', 'alliance_members.json');

const DEFAULT_STORE: AllianceStoreData = {
  members: {
    demo: {
      code: 'demo',
      email: 'demo@nft1314.party',
      passcode: 'WXDEMO2026',
      tier: 'ALLIANCE_660',
      weight: 12,
      maxUrls: 5,
      displayName: 'WeiXiang AI 示範領袖團隊',
      affiliateUrl: 'https://nft1314.party/#pricing',
      headline: '🚀 24H AI 自動獲客 × 全球聯盟分潤系統｜免陌生開發、自動篩選精準夥伴',
      subheadline: '只需 1 個推薦網址，立即接入 32 站自媒體流量池＋24H AI 智慧客服幫你全天候談單！',
      videoUrl: 'https://www.youtube.com/embed/flO2mSCrSI8',
      contactInfo: 'LINE / WeChat: xyz007tw',
      views: 128,
      clicks: 34,
      createdAt: '2026-12-01T00:00:00.000Z',
      expiresAt: '2028-12-31T23:59:59.000Z',
      active: true,
    },
  },
};

let memoryCache: AllianceStoreData | null = null;

function ensureStore(): AllianceStoreData {
  if (memoryCache) return memoryCache;
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as AllianceStoreData;
      if (parsed && parsed.members) {
        if (!parsed.members.demo) {
          parsed.members.demo = DEFAULT_STORE.members.demo;
        }
        memoryCache = parsed;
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

export function resolveAllianceTier(pkgId: number, amountUsdt: number): { tier: AllianceTier; weight: number; maxUrls: number; days: number } {
  if (pkgId === 203 || amountUsdt >= 600) {
    return { tier: 'ALLIANCE_660', weight: 12, maxUrls: 5, days: 365 };
  }
  if (pkgId === 202 || amountUsdt >= 175) {
    return { tier: 'ALLIANCE_180', weight: 3, maxUrls: 2, days: 365 };
  }
  return { tier: 'ALLIANCE_139', weight: 1, maxUrls: 1, days: 365 };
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

export function verifyAllianceLogin(email: string, passcode: string): AllianceMember | null {
  const member = findAllianceMemberByEmail(email);
  if (!member) return null;
  if (member.passcode.trim().toUpperCase() !== String(passcode || '').trim().toUpperCase()) {
    return null;
  }
  return member;
}

export function activateOrExtendAllianceMember(params: {
  email: string;
  pkgId: number;
  amountUsdt: number;
  affiliateUrl?: string;
}): AllianceMember {
  const store = ensureStore();
  const cleanEmail = params.email.trim().toLowerCase();
  const tierInfo = resolveAllianceTier(params.pkgId, params.amountUsdt);
  const existing = Object.values(store.members).find((m) => m.email.toLowerCase() === cleanEmail);

  const now = new Date();
  const baseDate = existing && new Date(existing.expiresAt) > now ? new Date(existing.expiresAt) : now;
  const newExp = new Date(baseDate.getTime() + tierInfo.days * 86400 * 1000).toISOString();

  if (existing) {
    existing.tier = tierInfo.weight >= existing.weight ? tierInfo.tier : existing.tier;
    existing.weight = Math.max(existing.weight, tierInfo.weight);
    existing.maxUrls = Math.max(existing.maxUrls, tierInfo.maxUrls);
    existing.expiresAt = newExp;
    existing.active = true;
    if (params.affiliateUrl) {
      existing.affiliateUrl = params.affiliateUrl;
    }
    saveStore(store);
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
    tier: tierInfo.tier,
    weight: tierInfo.weight,
    maxUrls: tierInfo.maxUrls,
    displayName: emailPrefix.toUpperCase(),
    affiliateUrl: params.affiliateUrl || 'https://nft1314.party/#pricing',
    headline: '🚀 24H AI 自動獲客 × 全球聯盟分潤系統｜立即免費了解',
    subheadline: '透過 AI 自動化預熱與 32 站群協播，讓全球精準夥伴主動找上門！',
    videoUrl: 'https://www.youtube.com/embed/flO2mSCrSI8',
    contactInfo: cleanEmail,
    views: 0,
    clicks: 0,
    createdAt: now.toISOString(),
    expiresAt: newExp,
    active: true,
  };

  store.members[code] = member;
  saveStore(store);
  return member;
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
