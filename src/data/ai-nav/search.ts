import type { NavCategory } from './types';

export const search: NavCategory = {
  id: 'search',
  icon: 'search',
  name: { zh: 'AI 搜索', en: 'AI search' },
  desc: { zh: '直接给答案的生成式搜索引擎', en: 'Generative engines that answer instead of listing links' },
  sites: [
    {
      id: 'perplexity', name: 'Perplexity', url: 'https://www.perplexity.ai',
      desc: { zh: '带引用来源的答案引擎，AI 搜索代名词', en: 'The answers-with-citations engine that defined AI search' },
      tags: [{ zh: '免费额度', en: 'Free tier' }], featured: true,
    },
    {
      id: 'metaso', name: '秘塔 AI 搜索', url: 'https://metaso.cn',
      desc: { zh: '国内领跑的 AI 搜索，学术模式好用', en: 'China’s leading AI search with a handy academic mode' },
      tags: [{ zh: '免费', en: 'Free' }, { zh: '中文', en: 'Chinese' }],
    },
    {
      id: 'kagi', name: 'Kagi', url: 'https://kagi.com',
      desc: { zh: '付费无广告搜索，可选接入模型问答', en: 'Ad-free paid search with optional LLM answers' },
      tags: [{ zh: '付费', en: 'Paid' }],
    },
    {
      id: 'you', name: 'You.com', url: 'https://you.com',
      desc: { zh: '融合对话与搜索的早期探索者', en: 'An early blend of chat and web search' },
      tags: [{ zh: '免费额度', en: 'Free tier' }],
    },
    {
      id: 'devv', name: 'Devv', url: 'https://devv.ai',
      desc: { zh: '面向程序员的 AI 搜索，索引代码文档', en: 'AI search for developers, indexing code docs' },
      tags: [{ zh: '开发者', en: 'Devs' }],
    },
    {
      id: 'phind', name: 'Phind', url: 'https://www.phind.com',
      desc: { zh: '技术问答向 AI 搜索，附可运行示例', en: 'Technical Q&A search with runnable snippets' },
      tags: [{ zh: '开发者', en: 'Devs' }],
    },
    {
      id: 'genspark', name: 'Genspark', url: 'https://www.genspark.ai',
      desc: { zh: '按需生成 Sparkpage 专题页的搜索智能体', en: 'A search agent that builds topic pages on demand' },
      tags: [{ zh: '智能体', en: 'Agent' }],
    },
    {
      id: 'felo', name: 'Felo', url: 'https://felo.ai',
      desc: { zh: '支持多语种的 AI 搜索，中文体验好', en: 'Multilingual AI search with solid Chinese support' },
      tags: [{ zh: '中文', en: 'Chinese' }],
    },
  ],
};
