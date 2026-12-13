/**
 * GA4 事件封装：gtag.js 未加载时静默无操作。
 * 事件带 send_to 直发 GA4 数据流（search/tool_use/nav_click）；
 * page_view 与增强型衡量由 gtag('config') 标准接入自动上报。
 * 衡量 ID 统一取自 config.ts（单点修改）。
 */
import { SITE } from '../config';

const GA4_SEND_TO = SITE.ga4Id;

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
