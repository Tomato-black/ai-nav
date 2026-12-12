/**
 * 主流大模型 API 公开定价参考（单位：美元 / 每百万 token）。
 * 价格随厂商调整而变化，页面上已注明“参考值”，以各厂商官网为准；
 * 更新价格只需改这个文件。
 */
export interface AiModel {
  id: string;
  name: string;
  provider: string;
  /** 输入价 USD / 1M tokens */
  inputPer1M: number;
  /** 输出价 USD / 1M tokens */
  outputPer1M: number;
  /** 上下文窗口（千 token），仅展示用 */
  contextK: number;
}

export const AI_MODELS: AiModel[] = [
  { id: 'gpt-5.1', name: 'GPT-5.1', provider: 'OpenAI', inputPer1M: 1.25, outputPer1M: 10, contextK: 400 },
  { id: 'gpt-5-mini', name: 'GPT-5 mini', provider: 'OpenAI', inputPer1M: 0.25, outputPer1M: 2, contextK: 400 },
  { id: 'claude-opus-4.5', name: 'Claude Opus 4.5', provider: 'Anthropic', inputPer1M: 25, outputPer1M: 125, contextK: 200 },
  { id: 'claude-sonnet-4.5', name: 'Claude Sonnet 4.5', provider: 'Anthropic', inputPer1M: 3, outputPer1M: 15, contextK: 200 },
  { id: 'claude-haiku-4.5', name: 'Claude Haiku 4.5', provider: 'Anthropic', inputPer1M: 1, outputPer1M: 5, contextK: 200 },
  { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', inputPer1M: 2, outputPer1M: 12, contextK: 1000 },
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', provider: 'Google', inputPer1M: 0.3, outputPer1M: 2.5, contextK: 1000 },
  { id: 'deepseek-v3.2', name: 'DeepSeek V3.2', provider: 'DeepSeek', inputPer1M: 0.28, outputPer1M: 0.42, contextK: 128 },
  { id: 'kimi-k2', name: 'Kimi K2', provider: 'Moonshot', inputPer1M: 0.6, outputPer1M: 2.5, contextK: 256 },
  { id: 'qwen3-max', name: 'Qwen3 Max', provider: 'Alibaba', inputPer1M: 1.2, outputPer1M: 6, contextK: 262 },
  { id: 'glm-4.6', name: 'GLM-4.6', provider: 'Zhipu', inputPer1M: 0.6, outputPer1M: 2.2, contextK: 200 },
  { id: 'grok-4', name: 'Grok 4', provider: 'xAI', inputPer1M: 3, outputPer1M: 15, contextK: 256 },
  { id: 'mistral-large', name: 'Mistral Large', provider: 'Mistral', inputPer1M: 2, outputPer1M: 6, contextK: 128 },
];

/** 人民币估算汇率（页面可调） */
export const DEFAULT_USD_CNY = 7.2;
