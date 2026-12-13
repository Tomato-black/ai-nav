import type { APIRoute } from 'astro';
import { TOOLS } from '../data/tools';
import { BASE } from '../i18n/utils';

/**
 * sitemap.xml：单一扁平 sitemap（优化自 @astrojs/sitemap 的 index+分片结构）。
 * - 78 条 URL（4 固定页 × 2 语言 + 35 工具 × 2 语言），远低于 5 万上限，无需分片
 * - 每条带 xhtml:link hreflang 双语互链（zh-CN / en / x-default）
 * - 不写 lastmod/changefreq/priority：静态站无真实变更信号，宁缺勿假
 *
 * 新增页面类型时（新目录路由），记得在此补一对 zh/en 路径；
 * 新增工具无需改动（TOOLS 自动收录）。
 */
const FIXED_PATHS = ['', 'nav/', 'tools/', 'about/'];

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL('https://tomato-black.github.io')).href.replace(/\/+$/, '');

  const pairs: { zh: string; en: string }[] = [];
  for (const rel of FIXED_PATHS) {
    pairs.push({ zh: `${BASE}${rel}`, en: `${BASE}en/${rel}` });
  }
  for (const tool of TOOLS) {
    pairs.push({
      zh: `${BASE}tools/${tool.slug}/`,
      en: `${BASE}en/tools/${tool.slug}/`,
    });
  }

  const entries: string[] = [];
  for (const pair of pairs) {
    for (const [loc, isZh] of [
      [pair.zh, true],
      [pair.en, false],
    ] as [string, boolean][]) {
      entries.push(
        [
          '  <url>',
          `    <loc>${origin}${loc}</loc>`,
          `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}${pair.zh}"/>`,
          `    <xhtml:link rel="alternate" hreflang="en" href="${origin}${pair.en}"/>`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${pair.zh}"/>`,
          '  </url>',
        ].join('\n'),
      );
      void isZh;
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
