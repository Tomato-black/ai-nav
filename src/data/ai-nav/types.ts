import type { L10n } from '../../i18n/ui';

/** 导航站点条目（增删站点只需在对应分类文件里改） */
export interface NavSite {
  /** 稳定 ID，用作筛选 */
  id: string;
  /** 品牌名（中英一致） */
  name: string;
  /** 官网直链，不带跟踪参数 */
  url: string;
  /** 一句话双语描述 */
  desc: L10n;
  /** 1~3 个标签 */
  tags: L10n[];
  /** 首页精选标记 */
  featured?: boolean;
}

export interface NavCategory {
  /** 分类 ID，用作 ?cat= 筛选 */
  id: string;
  /** 内联 SVG 图标名（components/icons.astro 的键） */
  icon: string;
  name: L10n;
  desc: L10n;
  sites: NavSite[];
}
