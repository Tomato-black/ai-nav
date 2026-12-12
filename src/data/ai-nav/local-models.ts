import type { NavCategory } from './types';

export const localModels: NavCategory = {
  id: 'local-models',
  icon: 'server',
  name: { zh: '本地部署', en: 'Local deployment' },
  desc: { zh: '在自己设备上跑模型，数据不出门', en: 'Run models on your own hardware — data stays put' },
  sites: [
    {
      id: 'ollama', name: 'Ollama', url: 'https://ollama.com',
      desc: { zh: '一行命令本地跑大模型，生态最全', en: 'Run LLMs locally with one command — richest ecosystem' },
      tags: [{ zh: '开源', en: 'Open source' }], featured: true,
    },
    {
      id: 'lmstudio', name: 'LM Studio', url: 'https://lmstudio.ai',
      desc: { zh: '图形界面下载并运行本地模型', en: 'A GUI to download and run local models' },
      tags: [{ zh: '桌面应用', en: 'Desktop' }],
    },
    {
      id: 'openwebui', name: 'Open WebUI', url: 'https://openwebui.com',
      desc: { zh: '给本地模型一个 ChatGPT 式界面', en: 'A ChatGPT-style front end for local models' },
      tags: [{ zh: '开源', en: 'Open source' }],
    },
    {
      id: 'llamacpp', name: 'llama.cpp', url: 'https://github.com/ggml-org/llama.cpp',
      desc: { zh: '纯 C/C++ 推理内核，量化与性能标杆', en: 'The C/C++ inference core and quantization benchmark' },
      tags: [{ zh: '开源', en: 'Open source' }, { zh: '底层', en: 'Low-level' }],
    },
    {
      id: 'vllm', name: 'vLLM', url: 'https://docs.vllm.ai',
      desc: { zh: '高吞吐推理引擎，生产部署首选之一', en: 'High-throughput serving — a production favorite' },
      tags: [{ zh: '生产级', en: 'Production' }],
    },
    {
      id: 'comfyui', name: 'ComfyUI', url: 'https://www.comfy.org',
      desc: { zh: '节点式图像生成工作流引擎', en: 'Node-based workflow engine for image generation' },
      tags: [{ zh: '开源', en: 'Open source' }, { zh: '工作流', en: 'Workflow' }],
    },
    {
      id: 'anythingllm', name: 'AnythingLLM', url: 'https://anythingllm.com',
      desc: { zh: '桌面版私有知识库问答应用', en: 'A desktop app for private document Q&A' },
      tags: [{ zh: '知识库', en: 'Docs' }],
    },
    {
      id: 'jan', name: 'Jan', url: 'https://jan.ai',
      desc: { zh: '开源离线 AI 助手客户端', en: 'An open-source, offline AI assistant' },
      tags: [{ zh: '开源', en: 'Open source' }],
    },
  ],
};
