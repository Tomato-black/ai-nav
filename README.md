# AI 工具导航 · AI Toolbox

一个纯前端的静态站点：**AI 站点导航**（10 个分类、90+ 主流站点）+ **35 个在线小工具**（JSON / 开发者 / AI 三类），中文（默认，`/`）与英文（`/en/`）双语，托管在 GitHub Pages。

- 框架：[Astro](https://astro.build)（纯静态输出，工具交互为原生 JS；JSON 编辑器用 [svelte-jsoneditor](https://github.com/josdejong/svelte-jsoneditor)）
- 统计：GA4（占位符状态下零上报，见下文配置）
- GEO（生成式引擎优化）：JSON-LD 结构化数据、`llms.txt`、hreflang、sitemap、语义化 HTML
- 交互亮点：首页命令面板搜索（输入即出工具/站点，键盘直达）、卡片收藏夹（localStorage）、`/` 快捷键聚焦搜索

站点地址：<https://tomato-black.github.io/ai-nav/>

## 本地开发

```bash
npm install
npm run dev       # http://localhost:4321/ai-nav/
npm run build     # 产出 dist/
npm run preview   # 预览生产构建（GA4 若已配置会真实上报）
npm run check     # astro check 类型检查
```

## 配置清单（单点修改）

| 改什么 | 在哪里 |
| --- | --- |
| GA4 Measurement ID | `src/config.ts` 的 `ga4Id`（把 `G-XXXXXXXXXX` 换成真实 ID 即启用；保持占位符则整站不加载任何统计脚本） |
| 百度统计代码 | `src/config.ts` 的 `baiduTjId`（tongji.baidu.com 后台「获取代码」里的 32 位字符串；留空 = 禁用）。国内流量补充，与 GA4 双跑互不影响 |
| 站名 | `src/config.ts` 的 `name` |
| 仓库名 / 账号 | `astro.config.mjs` 顶部 `GITHUB_USER` / `REPO_NAME`（影响 `site` + `base`） |
| 自定义域名 | `astro.config.mjs`：`site` 改为 `https://你的域名`、`base` 改为 `'/'`；并在 `public/` 放 `CNAME` 文件（含域名）。接自定义域名后 `llms.txt` / `robots.txt` 回到域名根，GEO 收益最大化 |
| GitHub Pages 开关 | 仓库 Settings → Pages → Source 选 **GitHub Actions** |

## 内容维护

**加/删一个 AI 站点**：编辑 `src/data/ai-nav/` 下对应分类的文件（每类一个文件），条目字段：

```ts
{ id: 'chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com',
  desc: { zh: '…', en: '…' }, tags: [{ zh: '免费', en: 'Free' }], featured: true }
```

**加一个工具**：三步 ——
1. 在 `src/data/tools.ts` 注册元数据（`intro` 双语长文案是 SEO/GEO 正文，请写全）
2. 新建 `src/components/tools/YourTool.astro`（参考现有工具的结构：服务端渲染 UI + `<script>` 客户端逻辑）
3. 在 `src/components/tools/index.ts` 登记 `slug → 组件` 映射

中英文页面会自动生成（`/tools/<slug>/` 与 `/en/tools/<slug>/`）。

**模型价格**：`src/data/ai-models.ts`；**提示词模板**：`src/data/prompt-templates.ts`。

## 目录结构

```
src/
├── config.ts            # 站名 + GA4 ID（单点配置）
├── i18n/                # UI 文案字典 + 路径工具（语言切换、base 处理）
├── data/                # 全部内容数据（ai-nav/ 10 分类、tools.ts 35 个工具注册表）
├── lib/                 # MD5、XML 转换、GA4 事件、剪贴板等纯函数
├── layouts/BaseLayout.astro  # meta/canonical/hreflang/JSON-LD/主题/GA 唯一汇聚点
├── components/          # Header/Footer/卡片/搜索/筛选 + tools/（35 个工具）
└── pages/               # zh 在根、en 在 /en/；robots.txt 与 llms.txt 为生成端点
```

## 已知限制

- `llms.txt` 与 `robots.txt` 规范上位于域名根；项目仓库模式下位于 `/ai-nav/` 子路径（GitHub Pages 平台限制），自定义域名后自动回到规范位置。
- 模型价格、Token 计数（启发式估算）为参考值，以各厂商官方数据为准。

## License

MIT
