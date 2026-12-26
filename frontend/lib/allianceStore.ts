import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder_key'
);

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
  // Private BYOK AI Chatbot Vault (Leader-owned API key, zero platform API cost)
  encryptedGeminiKey?: string;
  apiKeyMasked?: string;
  apiKeyUpdatedAt?: string;
  aiMonthlyLimit?: number; // 0 or undefined = unlimited (controlled by leader)
  aiUsageMonth?: string;   // YYYY-MM (UTC)
  aiUsageCount?: number;
  aiCustomPitch?: string;  // Optional team/product talking points for private AI
}

export type SafeAllianceMember = Omit<AllianceMember, 'encryptedGeminiKey'> & {
  hasPrivateApiKey: boolean;
  inheritedLeaderApiKey?: boolean;
};

interface AllianceStoreData {
  members: Record<string, AllianceMember>;
  vouchers: Record<string, AllianceVoucher>;
}

const DATA_FILE = path.join(process.cwd(), 'data', 'alliance_members.json');
const ALLIANCE_STORE_PKG_ID = 990996;
const ALLIANCE_STORE_PREFIX = '__WX_ALLIANCE_STORE__:';
const CACHE_TTL_MS = 120_000; // 2 分鐘伺服器記憶體快取，降低 Supabase 讀取 I/O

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
      subheadline: '領袖批發發卡制：1 個推薦網址立即啟動專屬預熱頁；團隊長綁定私人 Gemini API 即刻啟動全組織 24H AI 談單客服！',
      videoUrl: 'https://www.youtube.com/embed/flO2mSCrSI8',
      contactInfo: 'LINE / WeChat: ceo1314home',
      views: 128,
      clicks: 34,
      createdAt: '2026-12-01T00:00:00.000Z',
      expiresAt: '2028-12-31T23:59:59.000Z',
      active: true,
      aiMonthlyLimit: 0,
      aiUsageMonth: '2026-12',
      aiUsageCount: 0,
      aiCustomPitch: '主打 24H 自動化獲客與團隊快速複製系統，新人只需 10 秒貼上推薦網址即可上線！',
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
let lastLoadedAt = 0;

function getEncryptionKey(): Buffer {
  const secret =
    process.env.ALLIANCE_KEY_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.GEMINI_API_KEY ||
    'weixiang-alliance-private-vault-2026';
  return crypto.createHash('sha256').update(secret).digest();
}

export function encryptPrivateApiKey(plainKey: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getEncryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(plainKey, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

export function decryptPrivateApiKey(payload?: string): string | null {
  if (!payload || !payload.includes(':')) return null;
  try {
    const [ivHex, tagHex, encHex] = payload.split(':');
    if (!ivHex || !tagHex || !encHex) return null;
    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      getEncryptionKey(),
      Buffer.from(ivHex, 'hex')
    );
    decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(encHex, 'hex')),
      decipher.final(),
    ]);
    return decrypted.toString('utf8');
  } catch (err) {
    console.error('[AllianceVault] Failed to decrypt private API key:', err);
    return null;
  }
}

export function maskApiKey(plainKey: string): string {
  const trimmed = plainKey.trim();
  if (trimmed.length <= 10) return '••••••';
  return `${trimmed.slice(0, 6)}••••${trimmed.slice(-4)}`;
}

export function sanitizeVideoUrl(raw: string): string {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  try {
    const u = new URL(trimmed);
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    // YouTube watch / shorts / embed
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (u.pathname.startsWith('/embed/')) {
        const id = u.pathname.split('/')[2]?.replace(/[^a-zA-Z0-9_-]/g, '');
        return id ? `https://www.youtube.com/embed/${id}` : '';
      }
      if (u.pathname === '/watch') {
        const id = (u.searchParams.get('v') || '').replace(/[^a-zA-Z0-9_-]/g, '');
        return id ? `https://www.youtube.com/embed/${id}` : '';
      }
      if (u.pathname.startsWith('/shorts/')) {
        const id = u.pathname.split('/')[2]?.replace(/[^a-zA-Z0-9_-]/g, '');
        return id ? `https://www.youtube.com/embed/${id}` : '';
      }
    }
    if (host === 'youtu.be') {
      const id = u.pathname.replace('/', '').replace(/[^a-zA-Z0-9_-]/g, '');
      return id ? `https://www.youtube.com/embed/${id}` : '';
    }
    if (host === 'vimeo.com') {
      const id = u.pathname.replace('/', '').replace(/[^0-9]/g, '');
      return id ? `https://player.vimeo.com/video/${id}` : '';
    }
    if (host === 'player.vimeo.com' && u.pathname.startsWith('/video/')) {
      const id = u.pathname.split('/')[2]?.replace(/[^0-9]/g, '');
      return id ? `https://player.vimeo.com/video/${id}` : '';
    }
  } catch {
    return '';
  }
  return '';
}

export function getCurrentUtcMonth(): string {
  return new Date().toISOString().slice(0, 7);
}

export function sanitizeMemberForClient(
  member: AllianceMember,
  store?: AllianceStoreData
): SafeAllianceMember {
  const { encryptedGeminiKey, ...rest } = member;
  let inheritedLeaderApiKey = false;
  if (!encryptedGeminiKey && member.parentLeaderCode && store) {
    const leader = store.members[member.parentLeaderCode];
    if (leader?.encryptedGeminiKey) {
      inheritedLeaderApiKey = true;
    }
  }
  return {
    ...rest,
    hasPrivateApiKey: Boolean(encryptedGeminiKey),
    inheritedLeaderApiKey,
  };
}

function normalizeStore(parsed: Partial<AllianceStoreData> | null): AllianceStoreData {
  const normalized: AllianceStoreData = {
    members: parsed?.members ? { ...parsed.members } : {},
    vouchers: parsed?.vouchers ? { ...parsed.vouchers } : {},
  };
  if (!normalized.members.demo) {
    normalized.members.demo = JSON.parse(JSON.stringify(DEFAULT_STORE.members.demo));
  }
  if (!normalized.vouchers['AL-DEMO-01']) {
    normalized.vouchers['AL-DEMO-01'] = JSON.parse(JSON.stringify(DEFAULT_STORE.vouchers['AL-DEMO-01']));
  }
  if (!normalized.vouchers['AL-DEMO-02']) {
    normalized.vouchers['AL-DEMO-02'] = JSON.parse(JSON.stringify(DEFAULT_STORE.vouchers['AL-DEMO-02']));
  }
  return normalized;
}

export async function loadAllianceStore(forceRefresh = false): Promise<AllianceStoreData> {
  if (!forceRefresh && memoryCache && Date.now() - lastLoadedAt < CACHE_TTL_MS) {
    return memoryCache;
  }

  // 1. Primary: Supabase persistent storage (survives Render redeploys/restarts)
  try {
    const { data, error } = await supabase
      .from('packages')
      .select('roi_text')
      .eq('id', ALLIANCE_STORE_PKG_ID)
      .single();

    if (!error && data && typeof data.roi_text === 'string' && data.roi_text.startsWith(ALLIANCE_STORE_PREFIX)) {
      const parsed = JSON.parse(data.roi_text.slice(ALLIANCE_STORE_PREFIX.length)) as Partial<AllianceStoreData>;
      memoryCache = normalizeStore(parsed);
      lastLoadedAt = Date.now();
      return memoryCache;
    }
  } catch (err) {
    console.warn('[AllianceStore] Supabase load warning, trying disk fallback:', err);
  }

  // 2. Fallback: local disk (local dev or first boot before DB row exists)
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<AllianceStoreData>;
      memoryCache = normalizeStore(parsed);
      lastLoadedAt = Date.now();
      return memoryCache;
    }
  } catch (err) {
    console.warn('[AllianceStore] Disk read warning:', err);
  }

  memoryCache = normalizeStore(DEFAULT_STORE);
  lastLoadedAt = Date.now();
  return memoryCache;
}

export async function saveAllianceStore(store: AllianceStoreData): Promise<void> {
  memoryCache = store;
  lastLoadedAt = Date.now();

  // 1. Persist to Supabase (durable across Render restarts/deploys)
  try {
    const serialized = ALLIANCE_STORE_PREFIX + JSON.stringify(store);
    const { error } = await supabase.from('packages').upsert(
      {
        id: ALLIANCE_STORE_PKG_ID,
        name_zh: 'SYSTEM_ALLIANCE_STORE_DO_NOT_DELETE',
        name_en: 'SYSTEM_ALLIANCE_STORE_DO_NOT_DELETE',
        price: 29,
        roi_text: serialized,
        is_active: false,
        product_type: 'SPONSOR',
      },
      { onConflict: 'id' }
    );
    if (error) {
      console.error('[AllianceStore] Supabase save error:', error.message);
    }
  } catch (err) {
    console.error('[AllianceStore] Supabase upsert exception:', err);
  }

  // 2. Best-effort local disk mirror (useful for local dev)
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch {
    // Ignore on read-only container filesystems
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

export async function getAllianceMemberByCode(code: string): Promise<{
  member: AllianceMember | null;
  store: AllianceStoreData;
}> {
  const clean = String(code || '').toLowerCase().replace(/[^a-z0-9_-]/g, '');
  const store = await loadAllianceStore();
  if (!clean) return { member: null, store };
  return { member: store.members[clean] || null, store };
}

export async function getLeaderVouchers(leaderCode: string): Promise<AllianceVoucher[]> {
  const store = await loadAllianceStore();
  return Object.values(store.vouchers || {}).filter((v) => v.leaderCode === leaderCode);
}

export async function verifyAllianceLogin(email: string, passcode: string): Promise<{
  member: AllianceMember | null;
  store: AllianceStoreData;
}> {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const store = await loadAllianceStore(true);
  if (!cleanEmail) return { member: null, store };
  const member = Object.values(store.members).find((m) => m.email.toLowerCase() === cleanEmail) || null;
  if (!member) return { member: null, store };
  if (member.passcode.trim().toUpperCase() !== String(passcode || '').trim().toUpperCase()) {
    return { member: null, store };
  }
  return { member, store };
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
    subheadline: '只需 1 個推薦網址，透過專屬預熱頁＋團隊長私人 AI 談單客服幫你全天候複製開發！',
    videoUrl: 'https://www.youtube.com/embed/flO2mSCrSI8',
    contactInfo: cleanEmail,
    views: 0,
    clicks: 0,
    createdAt: now.toISOString(),
    expiresAt: newExp,
    active: true,
    aiMonthlyLimit: 0,
    aiUsageMonth: getCurrentUtcMonth(),
    aiUsageCount: 0,
  };

  params.store.members[code] = member;
  return member;
}

export async function activateOrExtendAllianceMember(params: {
  email: string;
  pkgId: number;
  amountUsdt: number;
  affiliateUrl?: string;
}): Promise<{
  member: AllianceMember;
  issuedVouchers: AllianceVoucher[];
  leaderAdDays: number;
  subAdTrialDays: number;
}> {
  const store = await loadAllianceStore(true);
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

  await saveAllianceStore(store);
  return {
    member,
    issuedVouchers,
    leaderAdDays: tierInfo.leaderAdDays,
    subAdTrialDays: tierInfo.subAdTrialDays,
  };
}

export async function redeemAllianceVoucher(params: {
  voucherCode: string;
  email: string;
  affiliateUrl: string;
  displayName?: string;
}): Promise<{
  success: boolean;
  error?: string;
  member?: SafeAllianceMember;
  rawMember?: AllianceMember;
  voucher?: AllianceVoucher;
}> {
  const store = await loadAllianceStore(true);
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

  // Keep AL-DEMO-01 repeatable for public demo preview without exhausting it
  const isDemoVoucher = cleanVoucher === 'AL-DEMO-01';
  if (voucher.claimedByEmail && !isDemoVoucher) {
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

  if (!isDemoVoucher) {
    voucher.claimedByEmail = cleanEmail;
    voucher.claimedMemberCode = member.code;
    voucher.claimedAt = new Date().toISOString();
    store.vouchers[cleanVoucher] = voucher;
  }

  await saveAllianceStore(store);
  return {
    success: true,
    member: sanitizeMemberForClient(member, store),
    rawMember: member,
    voucher,
  };
}

export async function updateAllianceProfile(params: {
  email: string;
  passcode: string;
  displayName?: string;
  affiliateUrl?: string;
  headline?: string;
  subheadline?: string;
  videoUrl?: string;
  contactInfo?: string;
  aiCustomPitch?: string;
}): Promise<{ member: SafeAllianceMember | null; store: AllianceStoreData }> {
  const { member, store } = await verifyAllianceLogin(params.email, params.passcode);
  if (!member) return { member: null, store };

  if (params.displayName !== undefined) member.displayName = String(params.displayName).slice(0, 80);
  if (params.affiliateUrl !== undefined) {
    const rawUrl = String(params.affiliateUrl).trim();
    if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
      member.affiliateUrl = rawUrl.slice(0, 500);
    }
  }
  if (params.headline !== undefined) member.headline = String(params.headline).slice(0, 140);
  if (params.subheadline !== undefined) member.subheadline = String(params.subheadline).slice(0, 260);
  if (params.videoUrl !== undefined) {
    member.videoUrl = sanitizeVideoUrl(params.videoUrl);
  }
  if (params.contactInfo !== undefined) member.contactInfo = String(params.contactInfo).slice(0, 140);
  if (params.aiCustomPitch !== undefined && member.encryptedGeminiKey) {
    member.aiCustomPitch = String(params.aiCustomPitch).slice(0, 15000);
  }

  store.members[member.code] = member;
  await saveAllianceStore(store);
  return { member: sanitizeMemberForClient(member, store), store };
}

export async function updateAlliancePrivateApiKey(params: {
  email: string;
  passcode: string;
  apiKey?: string;
  clear?: boolean;
  aiMonthlyLimit?: number;
  aiCustomPitch?: string;
}): Promise<{
  success: boolean;
  error?: string;
  member?: SafeAllianceMember;
}> {
  const { member, store } = await verifyAllianceLogin(params.email, params.passcode);
  if (!member) {
    return { success: false, error: '驗證失敗，無法更新私人 API 設定' };
  }

  // Only team leaders (seatQuota > 0 or no parentLeaderCode) can configure private team API key
  const isTeamLeader = (member.seatQuota || 0) > 0 || !member.parentLeaderCode;
  if (!isTeamLeader) {
    return {
      success: false,
      error: '私人 AI 客服 API 僅限「團隊長（領袖帳號）」設定切換；設定後旗下所有子帳號將自動同步啟用！',
    };
  }

  if (params.clear) {
    delete member.encryptedGeminiKey;
    delete member.apiKeyMasked;
    delete member.apiKeyUpdatedAt;
  } else if (params.apiKey !== undefined && params.apiKey.trim() !== '') {
    const cleanKey = params.apiKey.trim();
    if (!cleanKey.startsWith('AIza') || cleanKey.length < 25) {
      return { success: false, error: '請輸入有效的 Google Gemini API Key（應以 AIza 開頭）' };
    }
    member.encryptedGeminiKey = encryptPrivateApiKey(cleanKey);
    member.apiKeyMasked = maskApiKey(cleanKey);
    member.apiKeyUpdatedAt = new Date().toISOString();
  }

  if (params.aiMonthlyLimit !== undefined) {
    const num = Math.max(0, Math.min(500000, Math.floor(Number(params.aiMonthlyLimit) || 0)));
    member.aiMonthlyLimit = num;
  }
  if (params.aiCustomPitch !== undefined && member.encryptedGeminiKey) {
    member.aiCustomPitch = String(params.aiCustomPitch).slice(0, 15000);
  }

  store.members[member.code] = member;
  await saveAllianceStore(store);
  return { success: true, member: sanitizeMemberForClient(member, store) };
}

export async function updateAllianceKnowledgeBase(params: {
  email: string;
  passcode: string;
  knowledgeBase: string;
}): Promise<{
  success: boolean;
  error?: string;
  member?: SafeAllianceMember;
}> {
  const { member, store } = await verifyAllianceLogin(params.email, params.passcode);
  if (!member) {
    return { success: false, error: '驗證失敗，無法儲存知識庫' };
  }
  const isTeamLeader = (member.seatQuota || 0) > 0 || !member.parentLeaderCode;
  if (!isTeamLeader) {
    return { success: false, error: '知識庫設定僅限團隊長帳號編輯，旗下子帳號將自動同步繼承！' };
  }
  if (!member.encryptedGeminiKey) {
    return {
      success: false,
      error: '請先於上方設定您自己的免費 Google Gemini API Key 並啟用後，再解鎖編輯體系知識庫！',
    };
  }
  member.aiCustomPitch = String(params.knowledgeBase || '').slice(0, 15000);
  store.members[member.code] = member;
  await saveAllianceStore(store);
  return { success: true, member: sanitizeMemberForClient(member, store) };
}

export async function getLeaderDecryptedKeyForStudio(params: {
  email: string;
  passcode: string;
}): Promise<{
  success: boolean;
  error?: string;
  member?: AllianceMember;
  privateApiKey?: string;
}> {
  const { member } = await verifyAllianceLogin(params.email, params.passcode);
  if (!member) {
    return { success: false, error: '身分驗證失敗' };
  }
  const isTeamLeader = (member.seatQuota || 0) > 0 || !member.parentLeaderCode;
  if (!isTeamLeader) {
    return { success: false, error: '此功能僅限團隊長帳號操作' };
  }
  if (!member.encryptedGeminiKey) {
    return {
      success: false,
      error: '您尚未綁定私人 Google Gemini API Key，請先貼上自己的免費或付費金鑰並儲存後再操作！',
    };
  }
  const privateApiKey = decryptPrivateApiKey(member.encryptedGeminiKey);
  if (!privateApiKey) {
    return { success: false, error: '私人 API 金鑰解密異常，請重新貼上金鑰並儲存' };
  }
  return { success: true, member, privateApiKey };
}

export async function resolveTenantPrivateAiContext(code: string): Promise<{
  found: boolean;
  member: AllianceMember | null;
  keyOwner: AllianceMember | null;
  privateApiKey: string | null;
  quotaExceeded: boolean;
  monthlyUsed: number;
  monthlyLimit: number;
}> {
  const { member, store } = await getAllianceMemberByCode(code);
  if (!member || !member.active) {
    return {
      found: false,
      member: null,
      keyOwner: null,
      privateApiKey: null,
      quotaExceeded: false,
      monthlyUsed: 0,
      monthlyLimit: 0,
    };
  }

  // Private-API-Only Rule: Check member's own key (if leader) or parent leader's key.
  // Never falls back to WeiXiang's platform API key!
  let keyOwner: AllianceMember | null = null;
  if (member.encryptedGeminiKey) {
    keyOwner = member;
  } else if (member.parentLeaderCode && store.members[member.parentLeaderCode]?.encryptedGeminiKey) {
    keyOwner = store.members[member.parentLeaderCode];
  }

  if (!keyOwner) {
    return {
      found: true,
      member,
      keyOwner: null,
      privateApiKey: null,
      quotaExceeded: false,
      monthlyUsed: 0,
      monthlyLimit: 0,
    };
  }

  const currentMonth = getCurrentUtcMonth();
  const monthlyUsed = keyOwner.aiUsageMonth === currentMonth ? (keyOwner.aiUsageCount || 0) : 0;
  const monthlyLimit = keyOwner.aiMonthlyLimit || 0;
  const quotaExceeded = monthlyLimit > 0 && monthlyUsed >= monthlyLimit;

  const privateApiKey = quotaExceeded ? null : decryptPrivateApiKey(keyOwner.encryptedGeminiKey);

  return {
    found: true,
    member,
    keyOwner,
    privateApiKey,
    quotaExceeded,
    monthlyUsed,
    monthlyLimit,
  };
}

export async function incrementTenantAiUsage(ownerCode: string): Promise<void> {
  try {
    const store = await loadAllianceStore();
    const owner = store.members[ownerCode];
    if (!owner) return;
    const currentMonth = getCurrentUtcMonth();
    if (owner.aiUsageMonth !== currentMonth) {
      owner.aiUsageMonth = currentMonth;
      owner.aiUsageCount = 1;
    } else {
      owner.aiUsageCount = (owner.aiUsageCount || 0) + 1;
    }
    await saveAllianceStore(store);
  } catch (err) {
    console.warn('[AllianceStore] Usage increment warning:', err);
  }
}

// 同盟預熱頁曝光／點擊批次寫入緩衝區（每 5 分鐘或滿 100 筆才寫入 Supabase 1 次，永不吃爆 Disk I/O）
const ALLIANCE_EVENT_FLUSH_MS = 5 * 60 * 1000;
const ALLIANCE_EVENT_BATCH_SIZE = 100;
const pendingAllianceEvents = new Map<string, { views: number; clicks: number }>();
let pendingAllianceCount = 0;
let lastAllianceFlushAt = Date.now();
let isFlushingAlliance = false;

async function flushPendingAllianceEvents(): Promise<void> {
  if (isFlushingAlliance || pendingAllianceEvents.size === 0) return;
  isFlushingAlliance = true;
  const snapshot = Array.from(pendingAllianceEvents.entries());
  pendingAllianceEvents.clear();
  pendingAllianceCount = 0;
  lastAllianceFlushAt = Date.now();
  try {
    const store = await loadAllianceStore(true);
    let dirty = false;
    for (const [code, delta] of snapshot) {
      const m = store.members[code];
      if (m) {
        m.views = (m.views || 0) + delta.views;
        m.clicks = (m.clicks || 0) + delta.clicks;
        dirty = true;
      }
    }
    if (dirty) {
      await saveAllianceStore(store);
    }
  } catch (err) {
    console.warn('[AllianceStore] Batch event flush warning:', err);
  } finally {
    isFlushingAlliance = false;
  }
}

export async function recordAllianceEvent(code: string, event: 'view' | 'click'): Promise<{ views: number; clicks: number } | null> {
  const store = await loadAllianceStore();
  const clean = String(code || '').toLowerCase().replace(/[^a-z0-9_-]/g, '');
  const member = store.members[clean];
  if (!member) return null;

  if (event === 'view') member.views += 1;
  if (event === 'click') member.clicks += 1;

  const cur = pendingAllianceEvents.get(clean) || { views: 0, clicks: 0 };
  if (event === 'view') cur.views += 1;
  if (event === 'click') cur.clicks += 1;
  pendingAllianceEvents.set(clean, cur);
  pendingAllianceCount += 1;

  if (
    pendingAllianceCount >= ALLIANCE_EVENT_BATCH_SIZE ||
    Date.now() - lastAllianceFlushAt >= ALLIANCE_EVENT_FLUSH_MS
  ) {
    void flushPendingAllianceEvents();
  }

  return { views: member.views, clicks: member.clicks };
}
