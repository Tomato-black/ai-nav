import type { NavCategory } from './types';

export const devPlatforms: NavCategory = {
  id: 'dev-platforms',
  icon: 'cpu',
  name: { zh: '模型与开发平台', en: 'Model & dev platforms' },
  desc: { zh: '模型托管、推理 API 与开源社区', en: 'Model hosting, inference APIs, and open communities' },
  sites: [
    {
      id: 'huggingface', name: 'Hugging Face', url: 'https://huggingface.co',
      desc: { zh: '全球开源模型社区与推理服务', en: 'The global home of open models and inference' },
      tags: [{ zh: '开源', en: 'Open source' }], featured: true,
    },
    {
      id: 'openrouter', name: 'OpenRouter', url: 'https://openrouter.ai',
      desc: { zh: '一个 API 调用数百个模型，按量计费', en: 'One API, hundreds of models, pay as you go' },
      tags: [{ zh: 'API 聚合', en: 'API hub' }],
    },
    {
      id: 'replicate', name: 'Replicate', url: 'https://replicate.com',
      desc: { zh: '云端一键运行开源模型，含大量图像模型', en: 'Run open models in the cloud with one click' },
      tags: [{ zh: '托管推理', en: 'Hosted' }],
    },
    {
      id: 'siliconflow', name: '硅基流动', url: 'https://siliconflow.cn',
      desc: { zh: '国内模型推理云，价格友好速度快', en: 'China’s model cloud — fast and budget-friendly' },
      tags: [{ zh: '中文', en: 'Chinese' }, { zh: '推理', en: 'Inference' }],
    },
    {
      id: 'together', name: 'Together AI', url: 'https://www.together.ai',
      desc: { zh: '开源模型托管与微调平台', en: 'Open-model hosting and fine-tuning' },
      tags: [{ zh: '微调', en: 'Fine-tuning' }],
    },
    {
      id: 'groq', name: 'Groq', url: 'https://groq.com',
      desc: { zh: '自研芯片推理，开源模型极速响应', en: 'Custom-chip inference at extreme speed' },
      tags: [{ zh: '高速', en: 'Fast' }],
    },
    {
      id: 'fireworks', name: 'Fireworks AI', url: 'https://fireworks.ai',
      desc: { zh: '面向生产环境的高速推理服务', en: 'Production-grade inference at scale' },
      tags: [{ zh: '生产级', en: 'Production' }],
    },
    {
      id: 'modelscope', name: '魔搭社区', url: 'https://modelscope.cn',
      desc: { zh: '阿里达摩院的模型社区，中文模型齐', en: 'Alibaba’s model hub with a deep Chinese catalogue' },
      tags: [{ zh: '中文', en: 'Chinese' }, { zh: '开源', en: 'Open source' }],
    },
    {
      id: 'fal', name: 'fal.ai', url: 'https://fal.ai',
      desc: { zh: '图像与视频模型的推理加速平台', en: 'Accelerated inference for image and video models' },
      tags: [{ zh: '图像视频', en: 'Media' }],
    },
    {
      id: 'deepinfra', name: 'DeepInfra', url: 'https://deepinfra.com',
      desc: { zh: '低价开源模型 API 与托管', en: 'Low-cost open-model APIs and hosting' },
      tags: [{ zh: '低价', en: 'Low-cost' }],
    },
  ],
};
