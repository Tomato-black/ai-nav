/** GA4 自定义事件封装：GA 未启用时静默无操作 */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  try {
    const w = window as Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
    if (typeof w.gtag === 'function') {
      w.gtag('event', name, params);
    } else if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push(['event', name, params]);
    }
  } catch {
    /* 统计失败不影响功能 */
  }
}
