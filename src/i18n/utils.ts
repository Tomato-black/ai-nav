import type { Locale } from './ui';

/** 构建期静态替换的 base 前缀，规范化为带尾斜杠（如 '/ai-nav/'，无 base 时为 '/'） */
export const BASE: string = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : import.meta.env.BASE_URL + '/';

/**
 * 从 Astro.url.pathname 去掉 base 前缀，得到干净的相对路径。
 * 例：'/ai-nav/en/nav/' → 'en/nav'；'/ai-nav/' → ''
 */
export function relPath(pathname: string): string {
  let p = pathname;
  const b = BASE.endsWith('/') ? BASE : BASE + '/';
  if (p.startsWith(b)) p = p.slice(b.length);
  else if (p !== BASE && p.startsWith(BASE)) p = p.slice(BASE.length);
  return p.replace(/^\/+|\/+$/g, '');
}

/**
 * 语言切换器：当前页面对应目标语言的完整 href（含 base）。
 * '' → 'en'；'nav' → 'en/nav'；'en/nav' → 'nav'
 */
export function altPath(pathname: string, target: Locale): string {
  const rel = relPath(pathname);
  let out: string;
  if (rel === '' || rel === 'index') {
    out = target === 'en' ? 'en' : '';
  } else if (rel === 'en' || rel.startsWith('en/')) {
    out = target === 'en' ? rel : rel.slice(3);
  } else {
    out = target === 'en' ? `en/${rel}` : rel;
  }
  return `${BASE}${out}${out ? '/' : ''}`;
}

/** 拼接站内链接（传入带尾斜杠的相对段，如 'nav/'、'en/tools/'） */
export function href(path: string): string {
  return `${BASE}${path}`;
}
