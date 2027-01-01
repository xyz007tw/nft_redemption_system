import { createClient } from '@supabase/supabase-js';
import { EBookProject, FranchiseeProfile } from '@/lib/ebookEngine';
import { loadEBookCloudStore, signEBookAccess } from '@/lib/ebookAuth';
import { DEFAULT_EBOOK_STORE } from '@/lib/ebookDefaultStore';
import { AGY_BUFFER_EBOOK } from '@/lib/ebookCatalog/agyBufferBook';
import { AGY_VIDEO_EBOOK } from '@/lib/ebookCatalog/agyVideoBook';
import { AGY_MATRIX_EBOOK } from '@/lib/ebookCatalog/agyMatrixBook';
import { AGY_TREND_EBOOK } from '@/lib/ebookCatalog/agyTrendBook';
import { AGY_CLOSER_EBOOK } from '@/lib/ebookCatalog/agyCloserBook';
import { AGY_STICKER_EBOOK } from '@/lib/ebookCatalog/agyStickerBook';
import { AGY_EXCEL_EBOOK } from '@/lib/ebookCatalog/agyExcelBook';
import { AGY_NOTION_CANVA_EBOOK } from '@/lib/ebookCatalog/agyNotionCanvaBook';
import { AGY_FINANCE_EBOOK } from '@/lib/ebookCatalog/agyFinanceBook';
import { AGY_ECOM_PL_EBOOK } from '@/lib/ebookCatalog/agyEcomPlBook';
import { AGY_HR_PAYROLL_EBOOK } from '@/lib/ebookCatalog/agyHrPayrollBook';
import { AGY_FREELANCE_CRM_EBOOK } from '@/lib/ebookCatalog/agyFreelanceCrmBook';
import { AGY_AI_SHEETS_EBOOK } from '@/lib/ebookCatalog/agyAiSheetsBook';
import { AGY_PROMPT_PACK_EBOOK } from '@/lib/ebookCatalog/agyPromptPackBook';
import { AGY_CAREER_COACH_EBOOK } from '@/lib/ebookCatalog/agyCareerCoachBook';
import { AGY_MULTI_AGENT_SKILL_EBOOK } from '@/lib/ebookCatalog/agyMultiAgentSkillBook';

// 🔒 $198 頂配教材合輯上限 strictly 10 套名家電子書
export const VIP_198_BUNDLED_BOOK_IDS = [
  AGY_ECOM_PL_EBOOK.id,
  AGY_FINANCE_EBOOK.id,
  AGY_EXCEL_EBOOK.id,
  AGY_NOTION_CANVA_EBOOK.id,
  AGY_CLOSER_EBOOK.id,
  AGY_STICKER_EBOOK.id,
  AGY_TREND_EBOOK.id,
  AGY_MATRIX_EBOOK.id,
  AGY_VIDEO_EBOOK.id,
  AGY_BUFFER_EBOOK.id,
];

// 👑 滿 10 套後進階專書與 $2,000 非賣品贈書：$198/$398 不可解鎖，僅限 $600+ 方案/業績/累積自購自動解鎖
export const VIP_600_ONLY_BOOK_IDS = [
  AGY_MULTI_AGENT_SKILL_EBOOK.id,
  AGY_HR_PAYROLL_EBOOK.id,
  AGY_FREELANCE_CRM_EBOOK.id,
  AGY_AI_SHEETS_EBOOK.id,
  AGY_PROMPT_PACK_EBOOK.id,
  AGY_CAREER_COACH_EBOOK.id,
];

export const VIP_600_BUNDLED_BOOK_IDS = [
  ...VIP_198_BUNDLED_BOOK_IDS,
  ...VIP_600_ONLY_BOOK_IDS,
];

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder_key'
);

const STORE_PKG_ID = 990990;
const STORE_PREFIX = '__WX_EBOOK_STORE__:';

export interface EBookCloudStore {
  franchisees: Record<string, FranchiseeProfile>;
  books: EBookProject[];
  reader_purchases?: Record<string, string[]>;
}

export async function settleRealEBookPurchase(params: {
  bookId?: string;
  amountUsdt: number;
  readerEmail?: string;
}) {
  try {
    const store = (await loadEBookCloudStore(DEFAULT_EBOOK_STORE)) as EBookCloudStore;
    if (!store || !Array.isArray(store.books) || store.books.length === 0) {
      return null;
    }

    const targetBookId = params.bookId || store.books[0]?.id || 'ebook-agy-buffer-001';
    const book = store.books.find(b => b.id === targetBookId) || store.books[0];
    if (!book) return null;

    const authorKey = (book.author_wallet || book.author_email || 'demo_author').toLowerCase();
    const profile = store.franchisees?.[authorKey] || store.franchisees?.['demo_author'];
    if (!profile) return null;

    const price = Number(params.amountUsdt || book.price_single_usdt || 39);
    const standardPlatformFee10Pct = Number((price * 0.1).toFixed(2));
    const affiliateFee25Pct = Number((price * 0.25).toFixed(2));

    let deductedFromCredit = 0;
    let actualPlatformFeeCharged = 0;

    if (profile.fee_credit_balance >= standardPlatformFee10Pct) {
      deductedFromCredit = standardPlatformFee10Pct;
      profile.fee_credit_balance = Number((profile.fee_credit_balance - standardPlatformFee10Pct).toFixed(2));
      actualPlatformFeeCharged = 0;
    } else if (profile.fee_credit_balance > 0) {
      deductedFromCredit = profile.fee_credit_balance;
      actualPlatformFeeCharged = Number((standardPlatformFee10Pct - profile.fee_credit_balance).toFixed(2));
      profile.fee_credit_balance = 0;
    } else {
      actualPlatformFeeCharged = standardPlatformFee10Pct;
    }

    profile.total_sales_usdt = Number((profile.total_sales_usdt + price).toFixed(2));

    if (params.readerEmail) {
      const cleanMail = params.readerEmail.trim().toLowerCase();
      if (!store.reader_purchases) store.reader_purchases = {};
      if (!store.reader_purchases[cleanMail]) store.reader_purchases[cleanMail] = [];
      const isMonthly = price <= (book.price_monthly_sub_usdt || 15) + 2;
      const unlockTag = isMonthly ? 'ALL_VIP' : book.id;
      if (!store.reader_purchases[cleanMail].includes(unlockTag)) {
        store.reader_purchases[cleanMail].push(unlockTag);
      }
      if (!store.reader_purchases[cleanMail].includes(book.id)) {
        store.reader_purchases[cleanMail].push(book.id);
      }
    }

    const payload = STORE_PREFIX + JSON.stringify(store);
    await supabase.from('packages').upsert(
      {
        id: STORE_PKG_ID,
        name_zh: '__SYSTEM_EBOOK_STORE__',
        name_en: '__SYSTEM_EBOOK_STORE__',
        amount: 1,
        price: 990,
        discount_text: 'SYSTEM_STORE',
        roi_text: payload,
        is_active: false
      },
      { onConflict: 'id' }
    );

    const cleanReader = (params.readerEmail || '').trim().toLowerCase();
    const isMonthly = price <= (book.price_monthly_sub_usdt || 15) + 2;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nft1314.party';
    const sigTarget = isMonthly ? 'ALL_VIP' : book.id;
    const sig = cleanReader ? signEBookAccess(cleanReader, sigTarget) : '';
    const bookSig = cleanReader ? signEBookAccess(cleanReader, book.id) : '';
    const readerUrl = cleanReader
      ? `${siteUrl}/api/ebook/reader?book=${encodeURIComponent(book.id)}&email=${encodeURIComponent(cleanReader)}&sig=${encodeURIComponent(bookSig || sig)}`
      : `${siteUrl}/ebook-store?book=${encodeURIComponent(book.id)}`;
    const storeUrl = cleanReader
      ? `${siteUrl}/ebook-store?book=${encodeURIComponent(book.id)}&email=${encodeURIComponent(cleanReader)}&sig=${encodeURIComponent(sig || bookSig)}`
      : `${siteUrl}/ebook-store?book=${encodeURIComponent(book.id)}`;

    const r2Url = readerUrl;

    return {
      book,
      profile,
      r2Url,
      readerUrl,
      storeUrl,
      sig: sig || bookSig,
      settlement: {
        orderAmount: price,
        originalFee10Pct: standardPlatformFee10Pct,
        affiliateFee25Pct,
        deductedFromCredit,
        actualPlatformFeeCharged,
        authorNetReceived: Number((price - actualPlatformFeeCharged - affiliateFee25Pct).toFixed(2)),
        remainingCreditBalance: profile.fee_credit_balance
      }
    };
  } catch (err) {
    console.error('[settleRealEBookPurchase] Error:', err);
    return null;
  }
}

/**
 * 🎓 購買 AI 頂配教材 $198 終身旗艦合輯 (Pkg 100 或單筆金額 >= $198) 時，
 * 自動將新書《不寫一行程式！用對話打造你的 24H AI 自動來客流》合併開通至買家信箱權限！
 */
export async function grantVipBundleEBookAccess(params: {
  email: string;
  pkgId: number;
  priceUsdt: number;
}): Promise<{
  granted: boolean;
  bookId: string;
  bookTitle: string;
  readerUrl: string;
  storeUrl: string;
} | null> {
  const cleanEmail = (params.email || '').trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) return null;

  const isBundle600 = Number(params.priceUsdt) >= 600;
  const isBundle198 = Number(params.pkgId) === 100 || Number(params.priceUsdt) >= 198;
  if (!isBundle198 && !isBundle600) return null;

  try {
    const store = (await loadEBookCloudStore(DEFAULT_EBOOK_STORE)) as EBookCloudStore;
    if (!store.reader_purchases) store.reader_purchases = {};
    if (!store.reader_purchases[cleanEmail]) store.reader_purchases[cleanEmail] = [];

    const targetBookIds = isBundle600 ? VIP_600_BUNDLED_BOOK_IDS : VIP_198_BUNDLED_BOOK_IDS;
    for (const bid of targetBookIds) {
      if (!store.reader_purchases[cleanEmail].includes(bid)) {
        store.reader_purchases[cleanEmail].push(bid);
      }
    }
    const bundledBookId = AGY_VIDEO_EBOOK.id;

    const payload = STORE_PREFIX + JSON.stringify(store);
    await supabase.from('packages').upsert(
      {
        id: STORE_PKG_ID,
        name_zh: '__SYSTEM_EBOOK_STORE__',
        name_en: '__SYSTEM_EBOOK_STORE__',
        amount: 1,
        price: 990,
        discount_text: 'SYSTEM_STORE',
        roi_text: payload,
        is_active: false
      },
      { onConflict: 'id' }
    );

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nft1314.party';
    const sig = signEBookAccess(cleanEmail, bundledBookId);
    const readerUrl = `${siteUrl}/api/ebook/reader?book=${encodeURIComponent(bundledBookId)}&email=${encodeURIComponent(cleanEmail)}&sig=${encodeURIComponent(sig)}`;
    const storeUrl = `${siteUrl}/ebook-store?book=${encodeURIComponent(bundledBookId)}&email=${encodeURIComponent(cleanEmail)}&sig=${encodeURIComponent(sig)}`;

    return {
      granted: true,
      bookId: bundledBookId,
      bookTitle: AGY_BUFFER_EBOOK.title_zh,
      readerUrl,
      storeUrl
    };
  } catch (err) {
    console.error('[grantVipBundleEBookAccess] Error:', err);
    return null;
  }
}

/**
 * 🎁 $398 (Pkg 111) 加碼自動開通一整套電子書 SaaS 自產書系統，享有 $990 等值 10% 平台服務費抵扣額
 */
export async function grantSaas990CreditForVip398(email: string): Promise<boolean> {
  const cleanEmail = (email || '').trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) return false;
  try {
    const store = (await loadEBookCloudStore(DEFAULT_EBOOK_STORE)) as EBookCloudStore;
    if (!store.franchisees) store.franchisees = {};
    const existing = store.franchisees[cleanEmail];
    const expiresAt = new Date(Date.now() + 365 * 86400 * 1000).toISOString();
    if (existing) {
      existing.plan_status = 'ACTIVE_YEAR_1';
      existing.book_quota_total = Math.max(Number(existing.book_quota_total || 0), 3);
      existing.fee_credit_balance = Math.max(Number(existing.fee_credit_balance || 0), 990);
      existing.ai_traffic_enabled = true;
      existing.expires_at = expiresAt;
    } else {
      store.franchisees[cleanEmail] = {
        wallet_address: cleanEmail,
        email: cleanEmail,
        plan_status: 'ACTIVE_YEAR_1',
        agreed_terms_at: new Date().toISOString(),
        book_quota_total: 3,
        book_created_count: 0,
        fee_credit_balance: 990,
        total_sales_usdt: 0,
        ai_traffic_enabled: true,
        expires_at: expiresAt
      };
    }

    const payload = STORE_PREFIX + JSON.stringify(store);
    await supabase.from('packages').upsert(
      {
        id: STORE_PKG_ID,
        name_zh: '__SYSTEM_EBOOK_STORE__',
        name_en: '__SYSTEM_EBOOK_STORE__',
        amount: 1,
        price: 990,
        discount_text: 'SYSTEM_STORE',
        roi_text: payload,
        is_active: false
      },
      { onConflict: 'id' }
    );
    return true;
  } catch (err) {
    console.error('[grantSaas990CreditForVip398] Error:', err);
    return false;
  }
}
