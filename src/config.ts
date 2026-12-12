/**
 * 站点运行时配置 —— 单点修改处
 */
export const SITE = {
  /** 站名（header / footer / meta / llms.txt 均取自这里） */
  name: { zh: 'AI 工具导航', en: 'AI Toolbox' },
  /** GA4 Measurement ID：替换为真实 ID（G- 开头）即启用统计；占位符状态下不会发出任何请求 */
  ga4Id: 'G-XXXXXXXXXX',
} as const;

/** 占位符检测：格式合法且非占位符时才注入 gtag */
export function ga4Enabled(id: string): boolean {
  return /^G-[A-Z0-9]{6,}$/.test(id) && id !== 'G-XXXXXXXXXX';
}
