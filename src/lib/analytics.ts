/**
 * 统计事件封装：gtag.js / hm.js 未加载时静默无操作。
 * 同一事件双路上报：
 * - GA4：dataLayer 对象格式 push（event + send_to 直发数据流，见 config.ts）
 * - 百度统计：_hmt 事件跟踪（category=事件名，action=动作/分类，label=工具/站点/搜索词）
 * page_view：GA4 由 gtag('config') 自动上报，百度由 hm.js 自动上报。
 */
import { SITE } from '../config';

const GA4_SEND_TO = SITE.ga4Id;

export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  try {
    const w = window as Window & {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: Record<string, unknown>[];
      _hmt?: unknown[];
    };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: name, send_to: GA4_SEND_TO, ...params });
    }
    if (Array.isArray(w._hmt)) {
      const action = String(params.action ?? params.category ?? name);
      const label = String(params.tool ?? params.site ?? params.search_term ?? '-');
      w._hmt.push(['_trackEvent', name, action, label]);
    }
  } catch {
    /* 统计失败不影响功能 */
  }
}
