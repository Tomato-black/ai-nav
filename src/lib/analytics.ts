/**
 * GA4 事件封装：gtag.js 未加载时静默无操作。
 * 事件带 send_to 直发 GA4 数据流（search/tool_use/nav_click）；
 * page_view 与增强型衡量由 GTM 容器上报，互不重复。
 */
const GA4_SEND_TO = 'G-NPL7ZZMEWF';

export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  try {
    const w = window as Window & {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: Record<string, unknown>[];
    };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: name, send_to: GA4_SEND_TO, ...params });
    }
  } catch {
    /* 统计失败不影响功能 */
  }
}
