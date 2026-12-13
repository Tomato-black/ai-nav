/**
 * GA4 事件封装：GTM 未启用或事件未转发时静默无操作。
 * 始终推 GTM 标准对象格式 dataLayer.push({event, ...params})：
 * - GTM 自定义事件触发器直接匹配 event 键
 * - gtag 直连（GA4）同样读取对象格式
 * 注意不走页面上的 gtag() stub —— GTM 安装代码里的 gtag 会把参数推成
 * arguments 数组格式，GTM 触发器无法匹配。
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  try {
    const w = window as Window & { dataLayer?: Record<string, unknown>[] };
    if (!Array.isArray(w.dataLayer)) w.dataLayer = [];
    w.dataLayer.push({ event: name, ...params });
  } catch {
    /* 统计失败不影响功能 */
  }
}
