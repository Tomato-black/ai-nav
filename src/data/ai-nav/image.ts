import type { NavCategory } from './types';

export const image: NavCategory = {
  id: 'image',
  icon: 'image',
  name: { zh: '图像生成', en: 'Image generation' },
  desc: { zh: '文生图、图像编辑与设计提效工具', en: 'Text-to-image, editing, and design accelerators' },
  sites: [
    {
      id: 'midjourney', name: 'Midjourney', url: 'https://www.midjourney.com',
      desc: { zh: '以艺术风格和画面质感著称的文生图服务', en: 'Text-to-image service famous for its painterly quality' },
      tags: [{ zh: '付费', en: 'Paid' }, { zh: '艺术', en: 'Artistic' }], featured: true,
    },
    {
      id: 'jimeng', name: '即梦', url: 'https://jimeng.jianying.com',
      desc: { zh: '字节跳动的图像与视频生成平台，中文提示词友好', en: 'ByteDance’s image/video studio, friendly to Chinese prompts' },
      tags: [{ zh: '免费额度', en: 'Free tier' }, { zh: '中文', en: 'Chinese' }],
    },
    {
      id: 'sd', name: 'Stable Diffusion', url: 'https://stability.ai',
      desc: { zh: '开源文生图模型，生态与社区最庞大', en: 'The open text-to-image model with the largest community' },
      tags: [{ zh: '开源', en: 'Open source' }],
    },
    {
      id: 'flux', name: 'FLUX', url: 'https://bfl.ai',
      desc: { zh: 'Black Forest Labs 的图像模型，写实与文字渲染强', en: 'Black Forest Labs’ model with strong realism and text rendering' },
      tags: [{ zh: '开源权重', en: 'Open weights' }],
    },
    {
      id: 'firefly', name: 'Adobe Firefly', url: 'https://firefly.adobe.com',
      desc: { zh: '面向商业安全的创意生成，接入 Adobe 全家桶', en: 'Commercially safe generative tools across Adobe apps' },
      tags: [{ zh: '商用授权', en: 'Commercial-safe' }],
    },
    {
      id: 'leonardo', name: 'Leonardo.Ai', url: 'https://leonardo.ai',
      desc: { zh: '面向游戏与设计的生成工作台，可控性高', en: 'A generation workbench for game art and design' },
      tags: [{ zh: '免费额度', en: 'Free tier' }],
    },
    {
      id: 'ideogram', name: 'Ideogram', url: 'https://ideogram.ai',
      desc: { zh: '擅长图内文字排版的文生图工具', en: 'Text-to-image with best-in-class in-image typography' },
      tags: [{ zh: '文字排版', en: 'Typography' }],
    },
    {
      id: 'recraft', name: 'Recraft', url: 'https://www.recraft.ai',
      desc: { zh: '矢量图与品牌风格生成的设计向工具', en: 'Design-first generator for vectors and brand styles' },
      tags: [{ zh: '矢量', en: 'Vector' }],
    },
    {
      id: 'wanxiang', name: '通义万相', url: 'https://tongyi.aliyun.com/wanxiang',
      desc: { zh: '阿里通义系图像生成，中文语境理解好', en: 'Alibaba’s image model with solid Chinese-language understanding' },
      tags: [{ zh: '免费额度', en: 'Free tier' }, { zh: '中文', en: 'Chinese' }],
    },
    {
      id: 'liblib', name: 'LiblibAI', url: 'https://www.liblib.art',
      desc: { zh: '国内模型分享与在线出图社区', en: 'A Chinese hub for model sharing and online generation' },
      tags: [{ zh: '社区', en: 'Community' }, { zh: '中文', en: 'Chinese' }],
    },
    {
      id: 'civitai', name: 'Civitai', url: 'https://civitai.com',
      desc: { zh: '全球最大的 SD 模型与 LoRA 分享站', en: 'The world’s largest SD model and LoRA library' },
      tags: [{ zh: '社区', en: 'Community' }],
    },
    {
      id: 'designer', name: 'Microsoft Designer', url: 'https://designer.microsoft.com',
      desc: { zh: '微软免费设计生成器，出图即得社交尺寸', en: 'Microsoft’s free generator with ready-to-post sizes' },
      tags: [{ zh: '免费', en: 'Free' }],
    },
  ],
};
