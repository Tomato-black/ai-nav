import type { NavCategory } from './types';

export const agents: NavCategory = {
  id: 'agents',
  icon: 'bot',
  name: { zh: '智能体与自动化', en: 'Agents & automation' },
  desc: { zh: '低代码搭建智能体与工作流编排', en: 'Low-code agent builders and workflow orchestration' },
  sites: [
    {
      id: 'coze', name: '扣子', url: 'https://www.coze.cn',
      desc: { zh: '字节跳动的智能体搭建平台，插件生态丰富', en: 'ByteDance’s agent platform with a rich plugin ecosystem' },
      tags: [{ zh: '免费额度', en: 'Free tier' }, { zh: '中文', en: 'Chinese' }], featured: true,
    },
    {
      id: 'dify', name: 'Dify', url: 'https://dify.ai',
      desc: { zh: '开源 LLM 应用开发平台，可私有部署', en: 'Open-source LLM app platform, self-hostable' },
      tags: [{ zh: '开源', en: 'Open source' }], featured: true,
    },
    {
      id: 'n8n', name: 'n8n', url: 'https://n8n.io',
      desc: { zh: '可自托管的自动化工作流，AI 节点完善', en: 'Self-hostable automation with solid AI nodes' },
      tags: [{ zh: '开源', en: 'Open source' }, { zh: '自动化', en: 'Automation' }],
    },
    {
      id: 'manus', name: 'Manus', url: 'https://manus.im',
      desc: { zh: '通用智能体，自主拆解并执行复杂任务', en: 'A general agent that plans and executes complex tasks' },
      tags: [{ zh: '智能体', en: 'Agent' }],
    },
    {
      id: 'zapier', name: 'Zapier', url: 'https://zapier.com',
      desc: { zh: '老牌自动化平台，已全面接入 AI 步骤', en: 'The automation veteran, now with AI steps everywhere' },
      tags: [{ zh: '自动化', en: 'Automation' }],
    },
    {
      id: 'make', name: 'Make', url: 'https://www.make.com',
      desc: { zh: '可视化自动化编排，场景模板丰富', en: 'Visual automation with a deep template library' },
      tags: [{ zh: '自动化', en: 'Automation' }],
    },
    {
      id: 'flowise', name: 'Flowise', url: 'https://flowiseai.com',
      desc: { zh: '拖拽式 LLM 应用编排，开源可自部署', en: 'Drag-and-drop LLM orchestration, open source' },
      tags: [{ zh: '开源', en: 'Open source' }],
    },
    {
      id: 'fastgpt', name: 'FastGPT', url: 'https://fastgpt.io',
      desc: { zh: '国内开源知识库问答平台', en: 'An open-source knowledge-base Q&A platform from China' },
      tags: [{ zh: '开源', en: 'Open source' }, { zh: '中文', en: 'Chinese' }],
    },
  ],
};
