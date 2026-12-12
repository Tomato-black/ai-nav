import { TOOLS, type ToolMeta } from '../data/tools';

/** zh/en 两个 [slug].astro 共用的 getStaticPaths 工厂，避免逻辑漂移 */
export function toolPaths(): { params: { slug: string }; props: { tool: ToolMeta } }[] {
  return TOOLS.map((tool) => ({ params: { slug: tool.slug }, props: { tool } }));
}
