import type { NavCategory } from './types';

export const coding: NavCategory = {
  id: 'coding',
  icon: 'code',
  name: { zh: '编程 AI', en: 'Coding AI' },
  desc: { zh: '代码补全、AI IDE 与智能体式编程', en: 'Completion, AI IDEs, and agentic coding' },
  sites: [
    {
      id: 'cursor', name: 'Cursor', url: 'https://cursor.com',
      desc: { zh: 'AI 优先的代码编辑器，智能体改码体验标杆', en: 'The AI-first editor that set the bar for agentic coding' },
      tags: [{ zh: '付费', en: 'Paid' }, { zh: 'IDE', en: 'IDE' }], featured: true,
    },
    {
      id: 'copilot', name: 'GitHub Copilot', url: 'https://github.com/features/copilot',
      desc: { zh: '最早的代码补全助手，深度集成 GitHub', en: 'The original completion assistant, woven into GitHub' },
      tags: [{ zh: '免费额度', en: 'Free tier' }],
    },
    {
      id: 'claude-code', name: 'Claude Code', url: 'https://www.anthropic.com/claude-code',
      desc: { zh: '终端里的智能体编程工具，擅长大改动', en: 'A terminal-native coding agent built for large changes' },
      tags: [{ zh: '终端', en: 'CLI' }, { zh: '智能体', en: 'Agent' }],
    },
    {
      id: 'windsurf', name: 'Windsurf', url: 'https://windsurf.com',
      desc: { zh: 'Codeium 出品的 AI IDE，代理流体验流畅', en: 'Codeium’s agentic IDE with a smooth cascade flow' },
      tags: [{ zh: 'IDE', en: 'IDE' }, { zh: '免费额度', en: 'Free tier' }],
    },
    {
      id: 'codex', name: 'Codex', url: 'https://openai.com/codex',
      desc: { zh: 'OpenAI 的云端编程智能体，并行执行任务', en: 'OpenAI’s cloud coding agent running tasks in parallel' },
      tags: [{ zh: '智能体', en: 'Agent' }],
    },
    {
      id: 'v0', name: 'v0', url: 'https://v0.dev',
      desc: { zh: 'Vercel 出品，从提示生成前端界面', en: 'Vercel’s prompt-to-UI frontend generator' },
      tags: [{ zh: '前端', en: 'Frontend' }],
    },
    {
      id: 'bolt', name: 'Bolt.new', url: 'https://bolt.new',
      desc: { zh: '浏览器里从零构建全栈应用', en: 'Build full-stack apps from zero, right in the browser' },
      tags: [{ zh: '全栈', en: 'Full-stack' }],
    },
    {
      id: 'lingma', name: '通义灵码', url: 'https://tongyi.aliyun.com/lingma',
      desc: { zh: '阿里的编程助手，免费且中文文档友好', en: 'Alibaba’s coding assistant — free and CJK-friendly' },
      tags: [{ zh: '免费', en: 'Free' }, { zh: '中文', en: 'Chinese' }],
    },
    {
      id: 'aider', name: 'Aider', url: 'https://aider.chat',
      desc: { zh: '开源命令行结对编程工具，可接任意模型', en: 'Open-source CLI pair programmer, bring any model' },
      tags: [{ zh: '开源', en: 'Open source' }, { zh: '终端', en: 'CLI' }],
    },
    {
      id: 'devin', name: 'Devin', url: 'https://devin.ai',
      desc: { zh: '自主软件工程智能体的早期代表', en: 'The early autonomous software-engineering agent' },
      tags: [{ zh: '智能体', en: 'Agent' }],
    },
    {
      id: 'tabnine', name: 'Tabnine', url: 'https://www.tabnine.com',
      desc: { zh: '注重隐私的企业级代码补全', en: 'Privacy-first completion for enterprise teams' },
      tags: [{ zh: '企业', en: 'Enterprise' }],
    },
  ],
};
