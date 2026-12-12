import type { NavCategory } from './types';

export const video: NavCategory = {
  id: 'video',
  icon: 'video',
  name: { zh: '视频生成', en: 'Video generation' },
  desc: { zh: '文生视频、图生视频与数字人平台', en: 'Text/image-to-video and digital human platforms' },
  sites: [
    {
      id: 'sora', name: 'Sora', url: 'https://sora.com',
      desc: { zh: 'OpenAI 的视频生成模型，物理表现自然', en: 'OpenAI’s video model with natural motion physics' },
      tags: [{ zh: '付费', en: 'Paid' }], featured: true,
    },
    {
      id: 'kling', name: '可灵', url: 'https://app.klingai.com',
      desc: { zh: '快手出品的视频生成，画面稳定性出色', en: 'Kuaishou’s video generator with excellent stability' },
      tags: [{ zh: '免费额度', en: 'Free tier' }, { zh: '中文', en: 'Chinese' }],
    },
    {
      id: 'runway', name: 'Runway', url: 'https://runwayml.com',
      desc: { zh: '影视向视频生成与编辑工具箱', en: 'A filmmaker-grade toolbox for generation and editing' },
      tags: [{ zh: '专业', en: 'Pro' }],
    },
    {
      id: 'hailuo', name: '海螺 AI', url: 'https://hailuoai.com/video',
      desc: { zh: 'MiniMax 视频生成，动作与运镜丰富', en: 'MiniMax’s video generator with rich motion and camera work' },
      tags: [{ zh: '免费额度', en: 'Free tier' }, { zh: '中文', en: 'Chinese' }],
    },
    {
      id: 'pika', name: 'Pika', url: 'https://pika.art',
      desc: { zh: '轻量创意视频生成，玩法多样', en: 'Lightweight, playful video generation' },
      tags: [{ zh: '创意特效', en: 'Effects' }],
    },
    {
      id: 'luma', name: 'Luma Dream Machine', url: 'https://lumalabs.ai/dream-machine',
      desc: { zh: 'Luma 的文/图生视频产品，出片快', en: 'Luma’s fast text/image-to-video product' },
      tags: [{ zh: '免费额度', en: 'Free tier' }],
    },
    {
      id: 'vidu', name: 'Vidu', url: 'https://www.vidu.cn',
      desc: { zh: '生数科技视频模型，动漫风格突出', en: 'Shengshu’s video model, standout anime styles' },
      tags: [{ zh: '中文', en: 'Chinese' }],
    },
    {
      id: 'heygen', name: 'HeyGen', url: 'https://www.heygen.com',
      desc: { zh: '数字人视频与视频翻译本地化', en: 'Digital-human avatars and video translation' },
      tags: [{ zh: '数字人', en: 'Avatars' }],
    },
    {
      id: 'synthesia', name: 'Synthesia', url: 'https://www.synthesia.io',
      desc: { zh: '面向企业培训的数字人视频平台', en: 'Enterprise training videos with AI presenters' },
      tags: [{ zh: '企业', en: 'Enterprise' }],
    },
  ],
};
