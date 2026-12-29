import { createClient } from '@supabase/supabase-js';
import { BlogPost, SEED_BLOG_POSTS } from './blogEngine';
import { R2_AIVIDEO_PUBLIC_DOMAIN, hasR2WriteCredentials, putObjectToAivideoR2 } from './r2Storage';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder_key'
);

// 使用 Cloudflare R2 零出口費託管正式文章庫，Supabase 990991 僅作為極輕量容錯 Delta (< 6 篇 / 平常為空 < 300B)
const BLOG_STORE_PKG_ID = 990991;
const BLOG_STORE_PREFIX = '__WX_BLOG_STORE__:';
const R2_BLOG_INDEX_KEY = 'official-blog/index.json';
const R2_BLOG_POST_PREFIX = 'official-blog/posts';
const MAX_SUPABASE_DELTA_FALLBACK = 6;
const MAX_CLOUD_POSTS = 200;

export interface BlogCloudStore {
  custom_posts: BlogPost[];
  r2_migrated?: boolean;
  updated_at: string;
}

const CACHE_TTL_MS = 300 * 1000;
let cachedPosts: BlogPost[] | null = null;
let cachedAt = 0;
const cachedSlugPosts = new Map<string, { post: BlogPost; cachedAt: number }>();

/** 將完整文章裁減為清單/首頁所需輕量摘要（移除 sections / faqs 全文，保留 6 語系標題與摘要） */
export function buildPostSummary(p: BlogPost): BlogPost {
  const lightTranslations: BlogPost['translations'] = {};
  if (p.translations && typeof p.translations === 'object') {
    for (const [lang, pkg] of Object.entries(p.translations)) {
      if (pkg && typeof pkg === 'object') {
        lightTranslations[lang] = {
          title: pkg.title || '',
          subtitle: pkg.subtitle || '',
          excerpt: pkg.excerpt || '',
          badge: pkg.badge || '',
          author_role: pkg.author_role || '',
          target_cta_text: pkg.target_cta_text || '',
          sections: [],
          faqs: [],
        };
      }
    }
  }

  return {
    ...p,
    sections: [],
    faqs: [],
    ...(Object.keys(lightTranslations).length > 0 ? { translations: lightTranslations } : {}),
  };
}

async function readR2Json<T>(key: string, bypassCache = false): Promise<T | null> {
  try {
    // 僅由上方 RAM 快取 (CACHE_TTL_MS = 5 分鐘) 控管，避免 Next.js Data Cache 凍住舊版 index.json
    const url = bypassCache
      ? `${R2_AIVIDEO_PUBLIC_DOMAIN}/${key}?t=${Date.now()}`
      : `${R2_AIVIDEO_PUBLIC_DOMAIN}/${key}`;
    const res = await fetch(url, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function readSupabaseDelta(): Promise<BlogCloudStore | null> {
  try {
    const { data, error } = await supabase
      .from('packages')
      .select('roi_text')
      .eq('id', BLOG_STORE_PKG_ID)
      .single();

    if (!error && data && typeof data.roi_text === 'string' && data.roi_text.startsWith(BLOG_STORE_PREFIX)) {
      return JSON.parse(data.roi_text.slice(BLOG_STORE_PREFIX.length)) as BlogCloudStore;
    }
  } catch {
    // Fallback gracefully if offline
  }
  return null;
}

async function writeSupabaseDelta(customPosts: BlogPost[], r2Migrated = true): Promise<void> {
  const payload: BlogCloudStore = {
    custom_posts: customPosts.slice(0, MAX_SUPABASE_DELTA_FALLBACK),
    r2_migrated: r2Migrated,
    updated_at: new Date().toISOString(),
  };

  try {
    await supabase.from('packages').upsert(
      {
        id: BLOG_STORE_PKG_ID,
        name_zh: '__SYSTEM_BLOG_STORE__',
        name_en: '__SYSTEM_BLOG_STORE__',
        amount: 1,
        price: 990,
        discount_text: 'SYSTEM_BLOG_STORE',
        roi_text: BLOG_STORE_PREFIX + JSON.stringify(payload),
        is_active: false,
      },
      { onConflict: 'id' }
    );
  } catch (e) {
    console.error('[BlogStore] Failed to update Supabase blog delta:', e);
  }
}

export async function loadAllBlogPosts(bypassCache = false): Promise<BlogPost[]> {
  if (!bypassCache && cachedPosts && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedPosts;
  }

  const [r2Index, supabaseStore] = await Promise.all([
    readR2Json<{ posts?: BlogPost[] }>(R2_BLOG_INDEX_KEY, bypassCache),
    readSupabaseDelta(),
  ]);

  const map = new Map<string, BlogPost>();

  // 1. Supabase delta posts (highest priority for newly pushed fallback items)
  if (supabaseStore && Array.isArray(supabaseStore.custom_posts)) {
    for (const post of supabaseStore.custom_posts) {
      if (post && post.slug) {
        if (Array.isArray(post.sections) && post.sections.length > 0) {
          cachedSlugPosts.set(post.slug, { post, cachedAt: Date.now() });
        }
        map.set(post.slug, buildPostSummary(post));
      }
    }
  }

  // 2. Cloudflare R2 index summaries ($0 egress)
  if (r2Index && Array.isArray(r2Index.posts)) {
    for (const post of r2Index.posts) {
      if (post && post.slug && !map.has(post.slug)) {
        map.set(post.slug, post);
      }
    }
  }

  // 3. Built-in seed posts
  for (const seed of SEED_BLOG_POSTS) {
    if (!map.has(seed.slug)) {
      map.set(seed.slug, buildPostSummary(seed));
    }
  }

  const sorted = Array.from(map.values()).sort((a, b) =>
    (b.published_at || '').localeCompare(a.published_at || '')
  );
  cachedPosts = sorted;
  cachedAt = Date.now();
  return sorted;
}

export async function loadBlogPostBySlug(slug: string, bypassCache = false): Promise<BlogPost | null> {
  if (!slug) return null;

  if (!bypassCache) {
    const cached = cachedSlugPosts.get(slug);
    if (cached && Date.now() - cached.cachedAt < CACHE_TTL_MS) {
      return cached.post;
    }
  }

  // 1. Check built-in seed posts first if not overridden, or check Supabase delta first
  const delta = await readSupabaseDelta();
  if (delta && Array.isArray(delta.custom_posts)) {
    const fromDelta = delta.custom_posts.find((p) => p && p.slug === slug);
    if (fromDelta && Array.isArray(fromDelta.sections) && fromDelta.sections.length > 0) {
      cachedSlugPosts.set(slug, { post: fromDelta, cachedAt: Date.now() });
      return fromDelta;
    }
  }

  // 2. Fetch single post JSON directly from Cloudflare R2 (~60 KB, $0 Supabase egress)
  const r2Post = await readR2Json<BlogPost>(
    `${R2_BLOG_POST_PREFIX}/${encodeURIComponent(slug)}.json`,
    bypassCache
  );
  if (r2Post && r2Post.slug) {
    cachedSlugPosts.set(slug, { post: r2Post, cachedAt: Date.now() });
    return r2Post;
  }

  // 3. Fallback to built-in seed post
  const seed = SEED_BLOG_POSTS.find((s) => s.slug === slug) || null;
  if (seed) {
    cachedSlugPosts.set(slug, { post: seed, cachedAt: Date.now() });
  }
  return seed;
}

export async function saveDailyBlogPost(
  newPost: BlogPost,
  options?: { r2AlreadySynced?: boolean }
): Promise<BlogPost[]> {
  let syncedToR2 = Boolean(options?.r2AlreadySynced);

  // Build updated summary list for index.json
  const currentSummaries = await loadAllBlogPosts(true);
  const seedSlugs = new Set(SEED_BLOG_POSTS.map((s) => s.slug));
  const newSummary = buildPostSummary(newPost);
  const customSummaries = [
    newSummary,
    ...currentSummaries.filter((p) => p.slug !== newPost.slug && !seedSlugs.has(p.slug)),
  ].slice(0, MAX_CLOUD_POSTS);

  // If server has R2 credentials and caller hasn't already uploaded, sync directly to R2
  if (!syncedToR2 && hasR2WriteCredentials()) {
    const postUpload = await putObjectToAivideoR2(
      `${R2_BLOG_POST_PREFIX}/${newPost.slug}.json`,
      Buffer.from(JSON.stringify(newPost), 'utf-8'),
      'application/json; charset=utf-8'
    );
    const indexPayload = {
      version: 1,
      updated_at: new Date().toISOString(),
      total_posts: customSummaries.length,
      posts: customSummaries,
    };
    const indexUpload = await putObjectToAivideoR2(
      R2_BLOG_INDEX_KEY,
      Buffer.from(JSON.stringify(indexPayload), 'utf-8'),
      'application/json; charset=utf-8'
    );
    syncedToR2 = postUpload.uploadedToCloud && indexUpload.uploadedToCloud;
  }

  // Keep Supabase delta clean (either empty if R2 synced, or tiny capped fallback <= 6 posts)
  const delta = await readSupabaseDelta();
  const existingDelta = Array.isArray(delta?.custom_posts) ? delta!.custom_posts : [];
  const filteredDelta = existingDelta.filter((p) => p && p.slug !== newPost.slug);

  if (syncedToR2) {
    // Only touch Supabase if we need to clear out stale delta items
    if (existingDelta.length > 0 || !delta?.r2_migrated) {
      await writeSupabaseDelta(filteredDelta, true);
    }
  } else {
    await writeSupabaseDelta([newPost, ...filteredDelta], Boolean(delta?.r2_migrated));
  }

  cachedSlugPosts.set(newPost.slug, { post: newPost, cachedAt: Date.now() });
  cachedPosts = null;
  cachedAt = 0;
  return loadAllBlogPosts(true);
}
