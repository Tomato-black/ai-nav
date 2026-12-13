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
  /** 百度统计 hm.js 代码（在 tongji.baidu.com 后台「获取代码」得到的 32 位字符串）：
   *  用于国内流量（GA4 在国内网络收不到数）。留空 = 整体禁用。 */
  baiduTjId: '79cee611e2645a61711ff9bc4d50699c',
} as const;

/** 占位符检测：格式合法且非占位符时才注入 gtag */
export function ga4Enabled(id: string): boolean {
  return /^G-[A-Z0-9]{6,}$/.test(id) && id !== 'G-XXXXXXXXXX';
}

/** 百度统计代码检测：非空且为字母数字时才注入 hm.js */
export function baiduEnabled(id: string): boolean {
  return /^[0-9a-zA-Z]{16,64}$/.test(id);
}
