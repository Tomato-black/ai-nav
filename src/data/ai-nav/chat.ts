import type { NavCategory } from './types';

export const chat: NavCategory = {
  id: 'chat',
  icon: 'chat',
  name: { zh: 'AI 对话助手', en: 'AI chat assistants' },
  desc: { zh: '通用对话与日常问答的主力模型产品', en: 'Frontline assistants for general chat and daily Q&A' },
  sites: [
    {
      id: 'chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com',
      desc: { zh: 'OpenAI 出品的对话式 AI，生态最广的通用助手', en: 'OpenAI’s conversational assistant with the broadest ecosystem' },
      tags: [{ zh: '免费额度', en: 'Free tier' }, { zh: '多模态', en: 'Multimodal' }], featured: true,
    },
    {
      id: 'claude', name: 'Claude', url: 'https://claude.ai',
      desc: { zh: 'Anthropic 旗下助手，长文写作与代码能力强', en: 'Anthropic’s assistant, strong at long-form writing and code' },
      tags: [{ zh: '免费额度', en: 'Free tier' }, { zh: '代码', en: 'Code' }], featured: true,
    },
    {
      id: 'gemini', name: 'Gemini', url: 'https://gemini.google.com',
      desc: { zh: 'Google 的多模态助手，深度接入搜索与 Workspace', en: 'Google’s multimodal assistant, wired into Search and Workspace' },
      tags: [{ zh: '免费额度', en: 'Free tier' }, { zh: '多模态', en: 'Multimodal' }],
    },
    {
      id: 'deepseek', name: 'DeepSeek', url: 'https://chat.deepseek.com',
      desc: { zh: '深度求索的对话产品，推理与代码表现出色', en: 'DeepSeek’s chat product with strong reasoning and code' },
      tags: [{ zh: '免费', en: 'Free' }],
    },
    {
      id: 'kimi', name: 'Kimi', url: 'https://www.kimi.com',
      desc: { zh: '月之暗面出品，以超长上下文和网页解析见长', en: 'Moonshot’s assistant known for long context and web parsing' },
      tags: [{ zh: '免费', en: 'Free' }, { zh: '长文本', en: 'Long context' }],
    },
    {
      id: 'doubao', name: '豆包', url: 'https://www.doubao.com',
      desc: { zh: '字节跳动的 AI 助手，语音对话体验顺滑', en: 'ByteDance’s assistant with smooth voice interaction' },
      tags: [{ zh: '免费', en: 'Free' }, { zh: '语音', en: 'Voice' }],
    },
    {
      id: 'qwen', name: '通义千问', url: 'https://www.tongyi.com',
      desc: { zh: '阿里通义系列旗舰对话产品', en: 'Alibaba’s flagship Qwen chat product' },
      tags: [{ zh: '免费', en: 'Free' }],
    },
    {
      id: 'ernie', name: '文心一言', url: 'https://yiyan.baidu.com',
      desc: { zh: '百度文心大模型驱动的对话助手', en: 'Baidu’s assistant powered by the ERNIE model family' },
      tags: [{ zh: '免费额度', en: 'Free tier' }],
    },
    {
      id: 'grok', name: 'Grok', url: 'https://grok.com',
      desc: { zh: 'xAI 出品，与 X 平台实时信息打通', en: 'xAI’s assistant with real-time access to X' },
      tags: [{ zh: '实时信息', en: 'Real-time' }],
    },
    {
      id: 'copilot-ms', name: 'Microsoft Copilot', url: 'https://copilot.microsoft.com',
      desc: { zh: '微软免费 AI 助手，整合必应搜索', en: 'Microsoft’s free assistant built on Bing search' },
      tags: [{ zh: '免费', en: 'Free' }],
    },
    {
      id: 'mistral', name: 'Le Chat', url: 'https://chat.mistral.ai',
      desc: { zh: 'Mistral 的对话助手，欧洲模型代表', en: 'Mistral’s assistant, Europe’s flagship LLM' },
      tags: [{ zh: '免费额度', en: 'Free tier' }],
    },
    {
      id: 'poe', name: 'Poe', url: 'https://poe.com',
      desc: { zh: '一个应用聚合多家模型按需切换', en: 'One app, many models — switch on demand' },
      tags: [{ zh: '聚合', en: 'Aggregator' }],
    },
  ],
};
