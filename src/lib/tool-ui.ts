import { copyText } from './dom';
import { trackEvent } from './analytics';

/** 工具操作埋点：GA4 里看哪些工具真的被用了 */
export function trackUse(tool: string, action: string): void {
  trackEvent('tool_use', { tool, action });
}

/** 状态行显示 */
export function setStatus(el: HTMLElement | null, kind: 'ok' | 'error' | 'info', msg: string): void {
  if (!el) return;
  el.hidden = false;
  el.dataset.kind = kind;
  el.textContent = msg;
}

export function clearStatus(el: HTMLElement | null): void {
  if (!el) return;
  el.hidden = true;
  el.textContent = '';
}

/** 复制按钮：成功/失败反馈文案取自 data-*（服务端按语言渲染） */
export function bindCopy(btn: HTMLButtonElement, getText: () => string): void {
  const original = btn.textContent ?? '';
  btn.addEventListener('click', () => {
    void copyText(getText()).then((ok) => {
      btn.textContent = ok ? (btn.dataset.copied ?? '✓') : (btn.dataset.fail ?? '✗');
      window.setTimeout(() => {
        btn.textContent = original;
      }, 1600);
    });
  });
}

/**
 * 从 JSON.parse 报错信息中提取出错位置（跨浏览器）：
 * V8 旧版带 "position N"；Firefox/Safari 带 "line L column C"；
 * 新版 V8 可能两者皆无 → 返回 null。
 */
export function locateJsonError(
  err: unknown,
  source: string,
): { line: number; col: number; index: number } | null {
  const msg = err instanceof Error ? err.message : String(err);
  let index = -1;

  const posMatch = /position (\d+)/i.exec(msg);
  const lcMatch = /line (\d+) column (\d+)/i.exec(msg);
  if (posMatch) {
    index = Number(posMatch[1]);
  } else if (lcMatch) {
    const line = Number(lcMatch[1]);
    const col = Number(lcMatch[2]);
    const lines = source.split('\n');
    let idx = 0;
    for (let i = 0; i < line - 1 && i < lines.length; i++) idx += lines[i].length + 1;
    idx += col - 1;
    index = idx;
  }

  if (!Number.isFinite(index) || index < 0 || index > source.length) return null;
  const before = source.slice(0, index);
  const line = (before.match(/\n/g) ?? []).length + 1;
  const col = index - (before.lastIndexOf('\n') + 1) + 1;
  return { line, col, index };
}

/** 中文/英文状态消息：脚本读不到 props，从 DOM data-* 取 */
export function uiText(el: Element, key: string, fallback: string): string {
  return el.getAttribute(`data-t-${key}`) ?? fallback;
}
