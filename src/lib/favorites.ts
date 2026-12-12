/**
 * 收藏夹：localStorage 持久化。
 * 站点用其 id；工具用 'tool:<slug>' 前缀，避免与站点 id 撞车。
 */
const KEY = 'ai-nav-favorites';

export function getFavorites(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    const list = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function isFavorite(id: string): boolean {
  return getFavorites().includes(id);
}

/** 返回切换后的状态（true = 已收藏） */
export function toggleFavorite(id: string): boolean {
  const list = getFavorites();
  const idx = list.indexOf(id);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(id);
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch { /* 隐私模式等场景静默失败 */ }
  return idx < 0;
}

/** 给通用星标按钮绑定行为（服务端渲染 aria-label，脚本里切换状态） */
export function bindFavoriteButtons(root: ParentNode): void {
  root.querySelectorAll<HTMLButtonElement>('[data-fav]').forEach((btn) => {
    const id = btn.dataset.fav ?? '';
    syncFavBtn(btn, isFavorite(id));
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const now = toggleFavorite(id);
      syncFavBtn(btn, now);
      // 同步页面上同一 id 的其他星标（首页/列表页可能出现）
      root.querySelectorAll<HTMLButtonElement>(`[data-fav="${CSS.escape(id)}"]`).forEach((other) => {
        if (other !== btn) syncFavBtn(other, now);
      });
      document.dispatchEvent(new CustomEvent('favorites-changed', { detail: id }));
    });
  });
}

function syncFavBtn(btn: HTMLButtonElement, fav: boolean): void {
  btn.setAttribute('aria-pressed', String(fav));
  btn.classList.toggle('is-fav', fav);
}
