// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import svelte from '@astrojs/svelte';

// ┌────────────────────────────────────────────────────────────────┐
// │ 部署单点配置：换仓库名/账号/自定义域名只改这里                    │
// │ 项目仓库模式：site 不含 base；base = /仓库名                      │
// │ 自定义域名时：site 改为 https://你的域名，base 改为 '/'          │
// └────────────────────────────────────────────────────────────────┘
const GITHUB_USER = 'Tomato-black';
const REPO_NAME = 'ai-nav';
const SITE_URL = `https://${GITHUB_USER}.github.io`;

export default defineConfig({
  site: SITE_URL,
  base: `/${REPO_NAME}`,
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap({
    i18n: {
      defaultLocale: 'zh',
      locales: { zh: 'zh-CN', en: 'en' },
    },
    filter: (page) => !page.includes('/404'),
  }), svelte()],
});