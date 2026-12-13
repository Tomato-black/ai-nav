/**
 * 站点运行时配置 —— 单点修改处
 */
export const SITE = {
  /** 站名（header / footer / meta / llms.txt 均取自这里） */
  name: { zh: 'AI 工具导航', en: 'AI Toolbox' },
  /** GA4 衡量 ID（数据流 G-NPL7ZZMEWF）：用于自定义事件直发（search/tool_use/nav_click），
   *  仅发事件不发 page_view（页面流量走 GTM），互不重复计数。
   *  注意：占位符 G-XXXXXXXXXX = 整体禁用。 */
  ga4Id: 'G-NPL7ZZMEWF',
  /** Google Tag Manager 容器 ID：配置即启用（生产构建生效，dev 不加载） */
  gtmId: 'GTM-WD74NT8C',
} as const;

/** 占位符检测：格式合法且非占位符时才注入 gtag */
export function ga4Enabled(id: string): boolean {
  return /^G-[A-Z0-9]{6,}$/.test(id) && id !== 'G-XXXXXXXXXX';
}
