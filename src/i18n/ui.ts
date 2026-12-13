/**
 * UI 文案字典：页面与通用组件的静态文案。
 * 工具组件内部的操作文案（复制/清空等）也取自这里；
 * 工具各自的专属标签写在各工具组件里。
 */
export type Locale = 'zh' | 'en';
export type L10n = { zh: string; en: string };

const UI = {
  /* header */
  'header.dir': { zh: 'AI 导航', en: 'AI Directory' },
  'header.tools': { zh: '工具箱', en: 'Tools' },
  'header.about': { zh: '关于', en: 'About' },
  'header.skip': { zh: '跳到主要内容', en: 'Skip to main content' },
  'header.menu': { zh: '打开或关闭菜单', en: 'Toggle menu' },
  'theme.toggle': { zh: '切换深浅色主题', en: 'Toggle theme' },
  'lang.aria': { zh: '切换语言', en: 'Switch language' },
  /* 语言智能提示条（展示目标语言的文案，见 LangHint.astro） */
  'langhint.text': {
    zh: '你的浏览器偏好中文，要切换到中文版吗？',
    en: 'Your browser seems to prefer English — view this site in English?',
  },
  'langhint.switch': { zh: '切换到中文', en: 'Switch to English' },
  'langhint.close': { zh: '关闭提示', en: 'Dismiss' },

  /* 首页 */
  'home.title': { zh: '找到好用的 AI', en: 'Find the AI that works for you' },
  'home.subtitle': {
    zh: '精选主流 AI 站点导航，配套一组浏览器本地运行的在线工具',
    en: 'A curated directory of AI sites, with a set of tools that run entirely in your browser',
  },
  'home.search.placeholder': { zh: '搜索 AI 站点、分类或工具…', en: 'Search AI sites, categories or tools…' },
  'home.search.aria': { zh: '搜索本站', en: 'Search this site' },
  'home.search.hint': { zh: '按 / 随时聚焦搜索，输入即出工具与站点', en: 'Press / to focus, tools and sites appear as you type' },
  'home.search.button': { zh: '搜索', en: 'Search' },
  'home.dir.title': { zh: '按分类浏览', en: 'Browse by category' },
  'home.dir.all': { zh: '查看全部站点', en: 'Browse all sites' },
  'home.tools.title': { zh: '常用工具', en: 'Popular tools' },
  'home.tools.desc': {
    zh: '全部在浏览器本地运行，输入的数据不会离开本机',
    en: 'All tools run locally in your browser — your input never leaves your device',
  },
  'home.tools.all': { zh: '全部工具', en: 'All tools' },
  'home.featured': { zh: '精选', en: 'Featured' },

  /* AI 导航页 */
  'nav.title': { zh: 'AI 导航', en: 'AI Directory' },
  'nav.subtitle': {
    zh: '收录主流 AI 站点，点击卡片直达官网',
    en: 'Curated AI sites — every card links to the official site',
  },
  'nav.search': { zh: '搜索站点名称、描述或标签…', en: 'Search by name, description or tag…' },
  'nav.filter.all': { zh: '全部', en: 'All' },
  'nav.count': { zh: '{n} 个站点', en: '{n} sites' },
  'nav.empty': { zh: '没有匹配的站点，换个关键词试试', en: 'No matching sites — try another keyword' },
  'nav.clearSearch': { zh: '清空搜索', en: 'Clear search' },

  /* 工具汇总页 */
  'tools.title': { zh: '在线工具箱', en: 'Online Toolbox' },
  'tools.subtitle': {
    zh: '纯前端实现，无需注册，数据不出浏览器',
    en: 'Fully client-side — no sign-up, nothing leaves your browser',
  },
  'tools.cat.json': { zh: 'JSON 工具', en: 'JSON tools' },
  'tools.cat.dev': { zh: '编码与加密', en: 'Encoding & crypto' },
  'tools.cat.text': { zh: '文本工具', en: 'Text tools' },
  'tools.cat.gen': { zh: '生成器', en: 'Generators' },
  'tools.cat.image': { zh: '图片工具', en: 'Image tools' },
  'tools.cat.ai': { zh: 'AI 工具', en: 'AI tools' },

  /* 工具页通用 */
  'tool.runHint': { zh: 'Ctrl ↵ 执行', en: 'Ctrl ↵ run' },
  'tool.input': { zh: '输入', en: 'Input' },
  'tool.output': { zh: '输出', en: 'Output' },
  'tool.copy': { zh: '复制', en: 'Copy' },
  'tool.copied': { zh: '已复制', en: 'Copied' },
  'tool.copyFail': { zh: '复制失败', en: 'Copy failed' },
  'tool.clear': { zh: '清空', en: 'Clear' },
  'tool.swap': { zh: '交换', en: 'Swap' },
  'tool.example': { zh: '示例', en: 'Example' },
  'tool.intro': { zh: '工具说明', en: 'About this tool' },
  'tool.faqTitle': { zh: '常见问题', en: 'Frequently asked' },
  'tool.related': { zh: '相关工具', en: 'Related tools' },

  /* 收藏 */
  'fav.add': { zh: '收藏', en: 'Favorite' },
  'fav.remove': { zh: '取消收藏', en: 'Unfavorite' },
  'fav.mine': { zh: '我的收藏', en: 'My favorites' },
  'fav.empty': {
    zh: '还没有收藏，点击卡片右上角的星标即可收藏',
    en: 'No favorites yet — tap the star on any card',
  },

  /* 命令面板搜索 */
  'search.groupTools': { zh: '工具', en: 'Tools' },
  'search.groupSites': { zh: '站点', en: 'Sites' },
  'search.inNav': { zh: '在 AI 导航中搜索', en: 'Search the directory' },
  'search.empty': {
    zh: '没有直接匹配，回车前往 AI 导航搜索',
    en: 'No direct match — press Enter to search the directory',
  },
  'search.open': { zh: '打开搜索', en: 'Open search' },

  /* 面包屑 / 页脚 / 404 */
  'crumb.home': { zh: '首页', en: 'Home' },
  'crumb.dir': { zh: 'AI 导航', en: 'AI Directory' },
  'crumb.tools': { zh: '工具箱', en: 'Tools' },
  'footer.privacy': {
    zh: '本站所有工具均在浏览器本地运行，输入数据不会上传到任何服务器。',
    en: 'Every tool on this site runs locally in your browser. Nothing you enter is sent to any server.',
  },
  'footer.hosted': { zh: '托管于 GitHub Pages', en: 'Hosted on GitHub Pages' },
  'nf.title': { zh: '页面不存在', en: 'Page not found' },
  'nf.desc': {
    zh: '你访问的页面可能已被移动或删除。',
    en: 'The page you are looking for may have been moved or removed.',
  },
  'nf.back': { zh: '返回首页', en: 'Back to home' },
} as const;

export type UIKey = keyof typeof UI;

export function t(key: UIKey, locale: Locale): string {
  return UI[key][locale];
}

/** 数量统计行，首页 hero 下方用 */
export function statLine(locale: Locale, cats: number, sites: number, tools: number): string {
  return locale === 'zh'
    ? `${cats} 个分类 · ${sites} 个站点 · ${tools} 个工具`
    : `${cats} categories · ${sites} sites · ${tools} tools`;
}
