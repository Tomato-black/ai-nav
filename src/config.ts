/**
 * 站点运行时配置 —— 单点修改处
 */
export const SITE = {
  /** 站名（header / footer / meta / llms.txt 均取自这里） */
  name: { zh: 'AI 工具导航', en: 'AI Toolbox' },
  /** GA4 衡量 ID（数据流 G-J6BEEXYYNC）：完整 gtag('config') 标准接入
   *  （page_view + 增强型衡量 + 自定义事件 search/tool_use/nav_click 全部由直发接管）。
   *  注意：占位符 G-XXXXXXXXXX = 整体禁用。 */
  ga4Id: 'G-J6BEEXYYNC',
  /** Google Tag Manager 容器 ID：配置即启用（生产构建生效，dev 不加载） */
  gtmId: 'GTM-WD74NT8C',
} as const;

/** 占位符检测：格式合法且非占位符时才注入 gtag */
export function ga4Enabled(id: string): boolean {
  return /^G-[A-Z0-9]{6,}$/.test(id) && id !== 'G-XXXXXXXXXX';
}
