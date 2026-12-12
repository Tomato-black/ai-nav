import type { APIRoute } from 'astro';
import { NAV_CATEGORIES } from '../data/ai-nav';
import { TOOLS } from '../data/tools';
import { BASE } from '../i18n/utils';
import { SITE } from '../config';

/**
 * llms.txt：给 AI 搜索引擎（ChatGPT/Perplexity 等）的站点导览。
 * 从 tools / ai-nav 数据自动生成，增删内容零维护。
 * 注意：规范上 llms.txt 需位于域名根；项目仓库模式下位于 /<repo>/llms.txt，
 * 接入自定义域名后自动回到规范位置。
 */
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://tomato-black.github.io');
  const base = BASE;
  const url = (p: string) => new URL(p, origin).href;

  const lines: string[] = [];
  lines.push(`# ${SITE.name.zh} / ${SITE.name.en}`);
  lines.push('');
  lines.push(`> ${SITE.name.zh}：AI 站点导航与在线工具箱，全部工具在浏览器本地运行。`);
  lines.push(`> ${SITE.name.en}: a directory of AI sites plus a toolbox of browser-side utilities.`);
  lines.push('');

  lines.push('## Pages');
  const pages: [string, string, string][] = [
    ['Home / 首页', '', '站点入口：分类浏览 AI 站点与常用工具'],
    ['AI Directory / AI 导航', 'nav/', '按分类收录的主流 AI 站点，支持搜索与筛选'],
    ['Toolbox / 工具箱', 'tools/', `${TOOLS.length} 个在线小工具，纯前端实现`],
    ['About / 关于', 'about/', '站点介绍、隐私承诺与数据维护方式'],
  ];
  for (const [label, path, desc] of pages) {
    lines.push(`- [${label}](${url(path ? `${base}${path}` : base)}): ${desc}`);
    lines.push(`- [${label} (English)](${url(`${base}en/${path}`)}): English version`);
  }
  lines.push('');

  lines.push('## Tools');
  for (const tool of TOOLS) {
    lines.push(
      `- [${tool.title.zh} / ${tool.title.en}](${url(`${base}tools/${tool.slug}/`)}) (English: ${url(`${base}en/tools/${tool.slug}/`)}): ${tool.desc.zh} / ${tool.desc.en}`,
    );
  }
  lines.push('');

  lines.push('## AI Directory');
  for (const cat of NAV_CATEGORIES) {
    const names = cat.sites.map((s) => s.name).join(', ');
    lines.push(`- ${cat.name.zh} / ${cat.name.en} (${cat.sites.length}): ${names}`);
  }
  lines.push('');

  lines.push('## Notes');
  lines.push('- All tools execute client-side in the browser; no user input is uploaded.');
  lines.push('- Directory data is maintained in the GitHub repo; updates via pull requests are welcome.');
  lines.push(`- Site languages: Chinese (default) and English; each page lists its alternate-language URL.`);

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
