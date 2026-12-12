import type { NavCategory } from './types';

export const writing: NavCategory = {
  id: 'writing',
  icon: 'pen',
  name: { zh: '写作与知识', en: 'Writing & knowledge' },
  desc: { zh: '润色、翻译式改写与知识库问答', en: 'Polishing, rewriting, and knowledge-base Q&A' },
  sites: [
    {
      id: 'notion-ai', name: 'Notion AI', url: 'https://www.notion.com/product/ai',
      desc: { zh: '笔记与知识库里的 AI 写作、搜索与自动化', en: 'AI writing, search, and automation inside your notes' },
      tags: [{ zh: '知识库', en: 'Knowledge base' }], featured: true,
    },
    {
      id: 'grammarly', name: 'Grammarly', url: 'https://www.grammarly.com',
      desc: { zh: '英文语法与语气润色的老牌工具', en: 'The veteran of English grammar and tone polish' },
      tags: [{ zh: '英文写作', en: 'English' }],
    },
    {
      id: 'deepl', name: 'DeepL', url: 'https://www.deepl.com',
      desc: { zh: '翻译质量领先的神经翻译，附写作模式', en: 'Top-tier neural translation plus a write mode' },
      tags: [{ zh: '翻译', en: 'Translation' }],
    },
    {
      id: 'quillbot', name: 'QuillBot', url: 'https://quillbot.com',
      desc: { zh: '改写、总结与语法检查套件', en: 'Paraphrasing, summarizing, and grammar checks' },
      tags: [{ zh: '改写', en: 'Rewrite' }],
    },
    {
      id: 'jasper', name: 'Jasper', url: 'https://www.jasper.ai',
      desc: { zh: '面向营销团队的内容生产线', en: 'A content pipeline built for marketing teams' },
      tags: [{ zh: '营销', en: 'Marketing' }],
    },
    {
      id: 'sudowrite', name: 'Sudowrite', url: 'https://www.sudowrite.com',
      desc: { zh: '小说创作向续写与情节生成', en: 'Story continuation and plot generation for novelists' },
      tags: [{ zh: '小说', en: 'Fiction' }],
    },
    {
      id: 'xiezuocat', name: '秘塔写作猫', url: 'https://xiezuocat.com',
      desc: { zh: '中文纠错与公文改写助手', en: 'Chinese proofreading and document rewriting' },
      tags: [{ zh: '中文', en: 'Chinese' }, { zh: '免费额度', en: 'Free tier' }],
    },
    {
      id: 'copy-ai', name: 'Copy.ai', url: 'https://www.copy.ai',
      desc: { zh: '营销文案批量生成工作流', en: 'Workflow-driven marketing copy at scale' },
      tags: [{ zh: '营销', en: 'Marketing' }],
    },
  ],
};
