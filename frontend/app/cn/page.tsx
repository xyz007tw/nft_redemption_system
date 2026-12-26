'use client';

import { useState } from 'react';
import Link from 'next/link';
import PayPalButton from '@/components/PayPalButton';

const CN_COURSES = [
  {
    pkgId: 101,
    usd: 19,
    rmb: 138,
    badge: '最热核心课 · 5 讲 + 源码',
    title: '01｜20 年架构师亲授：AI 自动化商业闭环实战',
    desc: '从 0 到 1 拆解多语言站点、AI 内容自动化产线与 24 小时自动交付架构，附 4 语系精装 PDF 与全套实操模板。',
    previewUrl: 'https://vip.5208.uk/courses/',
  },
  {
    pkgId: 103,
    usd: 15,
    rmb: 109,
    badge: '出海刚需 · 5 讲 + 源码',
    title: '03｜多语言 WordPress 出海 SEO / GEO 站群变现术',
    desc: '专为跨境出海创业者与独立站团队打造：AI 批量生产多语系高转化文章，抢占 Google 与 AI 搜索引擎（GEO）自然长尾流量。',
    previewUrl: 'https://vip.5208.uk/courses/',
  },
  {
    pkgId: 104,
    usd: 19,
    rmb: 138,
    badge: '企业降本增效 · 5 讲 + 源码',
    title: '04｜24H 零人力值守：RAG 企业知识库与 AI 智能客服',
    desc: '手把手教你用极低成本 API（单句不到 ¥0.004）搭建企业专属 24 小时 AI 售前谈单与知识库问答助理。',
    previewUrl: 'https://vip.5208.uk/courses/',
  },
  {
    pkgId: 102,
    usd: 15,
    rmb: 109,
    badge: '短视频矩阵 · 5 讲 + 源码',
    title: '02｜AI 双引擎短视频自动化生产与多渠道分发手册',
    desc: '打通 AI 脚本、配音、自动化渲染与跨平台定时发布工作流，一人即可批量运营多语系短视频矩阵。',
    previewUrl: 'https://vip.5208.uk/courses/',
  },
  {
    pkgId: 109,
    usd: 9,
    rmb: 65,
    badge: '低门槛破冰 · 4 讲 + 源码',
    title: '09｜零广告费获客：AI 自动拓客 365 天实操指南',
    desc: '用一杯咖啡的价格验证全套自动化获客思维，付款 3 秒自动开通云教室账号并下载 4 语系精装电子书。',
    previewUrl: 'https://vip.5208.uk/courses/',
  },
];

export default function ChinaCleanLandingPage() {
  const [copiedWechat, setCopiedWechat] = useState(false);

  const handleCopyWechat = () => {
    try {
      navigator.clipboard.writeText('ceo1314home');
      setCopiedWechat(true);
      setTimeout(() => setCopiedWechat(false), 3000);
    } catch {
      setCopiedWechat(true);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white font-sans">
      {/* 顶部极简导航（无任何敏感字眼） */}
      <nav className="sticky top-0 z-40 bg-[#0a0a0f]/92 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="text-lg sm:text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
            WeiXiang AI 实战学院
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="https://vip.5208.uk/courses/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 text-xs sm:text-sm font-bold hover:bg-cyan-500/30"
            >
              🏫 免费试读第 1 讲 ↗
            </a>
            <button
              type="button"
              onClick={handleCopyWechat}
              className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 text-xs sm:text-sm font-black cursor-pointer hover:bg-emerald-400"
            >
              {copiedWechat ? '✅ 已复制微信 ceo1314home' : '💬 微信咨询：ceo1314home'}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero 首屏：聚焦出海获客 / AI 降本增效 / 一次买断 */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-12 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-black mb-5">
          ✦ 20 年系统架构师亲研 · 出海获客 × AI 工作流自动化实战教材
        </span>
        <h1 className="text-3xl sm:text-5xl font-black leading-tight mb-5">
          告别高昂开发外包，用 AI 打造你的
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400">
            多语言独立站与 24H 自动获客系统
          </span>
        </h1>
        <p className="text-gray-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
          拒绝月费订阅焦虑！精选 5 门最适合个人创业者与出海团队的 AI 工具实战课（低至 ¥65 一次买断终身观看），支持
          <strong className="text-white"> 云教室第 1 讲免注册免费试读</strong>，附带 4 语系精装 PDF 电子书与完整源码包。
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#cn-courses"
            className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-base transition-transform hover:scale-105"
          >
            🎓 查看 5 门刚需 AI 工具课（¥65 起） →
          </a>
          <a
            href="https://vip.5208.uk/courses/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 font-bold text-base"
          >
            📖 前往云教室免费试读第 1 讲 ↗
          </a>
        </div>

        {/* 4 项核心信任指标 */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto text-center">
          {[
            { num: '¥65 起', label: '单门一次买断终身学' },
            { num: '免费试读', label: '每课第 1 讲直接看' },
            { num: '4 语系', label: '简/繁/英/日 PDF+源码' },
            { num: '3 秒交付', label: '自动开通免密进教室' },
          ].map((item) => (
            <div key={item.label} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="text-xl font-black text-emerald-400">{item.num}</div>
              <div className="text-xs text-gray-400 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 精选 5 门大陆刚需出海工具课 */}
      <section id="cn-courses" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t border-white/10 scroll-mt-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-4xl font-black mb-2">📚 精选 5 门 AI 出海与降本增效实战课</h2>
          <p className="text-gray-400 text-sm">
            支持银联双币卡 / PayPal 自动秒开课；若无境外卡，可直接添加总工程师微信 <strong className="text-emerald-300">ceo1314home</strong> 协助人民币开通！
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CN_COURSES.map((c) => (
            <div
              key={c.pkgId}
              className="rounded-3xl bg-white/[0.03] border border-white/10 hover:border-emerald-400/40 p-6 flex flex-col justify-between transition-all"
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-[11px] font-black mb-3">
                  {c.badge}
                </span>
                <h3 className="text-lg font-black text-white mb-2 leading-snug">{c.title}</h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-4">{c.desc}</p>
                <div className="flex items-baseline gap-2 mb-5">
                  <span className="text-3xl font-black text-emerald-400">${c.usd}</span>
                  <span className="text-sm font-bold text-amber-300">≈ ¥{c.rmb} RMB</span>
                  <span className="text-xs text-gray-400">/ 一次买断</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={c.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-cyan-200"
                >
                  📖 免费试读第 1 讲 (vip.5208.uk) ↗
                </a>
                <PayPalButton
                  packageId={c.pkgId}
                  priceInUSDT={c.usd}
                  productType="DIRECT_COURSE"
                  productName={c.title}
                />
                <button
                  type="button"
                  onClick={handleCopyWechat}
                  className="w-full py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 text-xs font-bold cursor-pointer"
                >
                  {copiedWechat ? '✅ 微信号已复制：ceo1314home' : `💬 无境外卡？加微信 ceo1314home 人民币开通 (¥${c.rmb})`}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 两套高性价比全套合辑（$198 / $600） */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 border-t border-white/10">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-black mb-2">🏆 进阶全套打包方案（一次买断 · 赠送全球站群曝光）</h2>
          <p className="text-gray-400 text-sm">学完工具课想直接上线跑流量？打包全套直接赠送多语系 WordPress 站群广告协播时长！</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* $198 Pro Bundle */}
          <div className="rounded-3xl bg-gradient-to-b from-emerald-950/60 via-slate-900 to-slate-950 border-2 border-emerald-400 p-7 flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-400 text-slate-950 text-xs font-black mb-3">
                ⭐ 最受欢迎 · 全部 10 门实战课全套
              </span>
              <h3 className="text-2xl font-black mb-2">全套 10 门 AI 实战课终身合辑</h3>
              <div className="flex items-baseline gap-2 my-4">
                <span className="text-4xl font-black text-emerald-400">$198</span>
                <span className="text-base font-bold text-amber-300">≈ ¥1,430 RMB</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-200 mb-6">
                <li>✓ 一次性终身解锁全部 10 门课（49 讲深度实操）</li>
                <li>✓ 附赠全套 40 册 4 语系 PDF 电子书 ＋ 10 套源码包</li>
                <li>✓ 🎁 加赠「32➔100 站群 WordPress 广告协播」1 年（365 天）</li>
                <li>✓ 付款后 3 秒自动发送云教室免密登录链接</li>
              </ul>
            </div>
            <div className="space-y-2.5">
              <PayPalButton
                packageId={100}
                priceInUSDT={198}
                productType="DIRECT_COURSE"
                productName="全套 10 门 AI 实战课终身合辑 ($198)"
              />
              <button
                type="button"
                onClick={handleCopyWechat}
                className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-emerald-200 text-xs font-bold cursor-pointer"
              >
                {copiedWechat ? '✅ 已复制微信：ceo1314home' : '💬 微信 ceo1314home 人民币秒开 (¥1,430)'}
              </button>
            </div>
          </div>

          {/* $600 Lifetime Pass */}
          <div className="rounded-3xl bg-white/[0.03] border border-purple-400/40 p-7 flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 text-xs font-black mb-3">
                👑 终身全站通行证 · 未来新课全免费
              </span>
              <h3 className="text-2xl font-black mb-2">终身全站课程 VIP 通行证</h3>
              <div className="flex items-baseline gap-2 my-4">
                <span className="text-4xl font-black text-purple-300">$600</span>
                <span className="text-base font-bold text-amber-300">≈ ¥4,350 RMB</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-200 mb-6">
                <li>✓ 立即解锁现有全部 10 门课 ＋ 40 册 PDF ＋ 全部源码</li>
                <li>✓ ♾️ 未来云教室上线的所有新课程永久免费自动解锁</li>
                <li>✓ 🚀 加赠「32➔100 站群 WordPress 黄金高权重广告」3 年（1,095 天）</li>
                <li>✓ 优先享有 20 年首席架构师企业自动化建站咨询</li>
              </ul>
            </div>
            <div className="space-y-2.5">
              <PayPalButton
                packageId={112}
                priceInUSDT={600}
                productType="DIRECT_COURSE"
                productName="终身全站课程 VIP 通行证 ($600)"
              />
              <button
                type="button"
                onClick={handleCopyWechat}
                className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-purple-200 text-xs font-bold cursor-pointer"
              >
                {copiedWechat ? '✅ 已复制微信：ceo1314home' : '💬 微信 ceo1314home 人民币秒开 (¥4,350)'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 私域联系与 CPS 知识合伙人合作说明（零敏感词） */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-cyan-400/35 p-7 sm:p-9 text-center space-y-4">
          <h3 className="text-xl sm:text-2xl font-black text-white">
            🤝 需要企业出海系统定制、人民币开课，或 CPS 知识分销合伙人合作？
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 max-w-2xl mx-auto leading-relaxed">
            如果您希望把 AI 自动化建站、多语言 SEO/GEO 站群或 24H 智能客服落地到自己的团队业务，或想成为单层 CPS 知识分销合作伙伴，欢迎直接添加首席架构师 SEN 微信沟通（注明「AI 课程」或「出海定制」优先通过）。
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleCopyWechat}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-black text-sm cursor-pointer hover:scale-105 transition-transform"
            >
              {copiedWechat ? '✅ 微信号已复制：ceo1314home' : '📋 一键复制微信 / LINE：ceo1314home'}
            </button>
            <a
              href="mailto:xyz007tw@gmail.com"
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-bold text-gray-200"
            >
              📧 邮箱：xyz007tw@gmail.com
            </a>
          </div>
          <div className="pt-4 text-xs text-gray-500">
            © {new Date().getFullYear()} WeiXiang AI Academy ·{' '}
            <Link href="/" className="text-gray-400 hover:underline">
              返回国际版主站
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
