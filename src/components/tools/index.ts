/**
 * 工具 slug → 组件映射：动态路由按此渲染工具 UI。
 * 新增工具：在 data/tools.ts 注册 + 加一个组件 + 在此登记。
 */
import JsonFormat from './JsonFormat.astro';
import JsonYaml from './JsonYaml.astro';
import JsonXml from './JsonXml.astro';
import Base64 from './Base64.astro';
import UrlCodec from './UrlCodec.astro';
import Timestamp from './Timestamp.astro';
import Uuid from './Uuid.astro';
import RegexTester from './RegexTester.astro';
import HashTool from './HashTool.astro';
import TokenCounter from './TokenCounter.astro';
import PromptLibrary from './PromptLibrary.astro';
import AiPriceCalc from './AiPriceCalc.astro';
import JwtDecoder from './JwtDecoder.astro';
import JsonToTs from './JsonToTs.astro';
import TextDiff from './TextDiff.astro';
import UrlParams from './UrlParams.astro';

/* eslint-disable @typescript-eslint/no-explicit-any */
export const TOOL_COMPONENTS: Record<string, any> = {
  'json-formatter': JsonFormat,
  'json-yaml': JsonYaml,
  'json-xml': JsonXml,
  'json-to-typescript': JsonToTs,
  base64: Base64,
  'url-codec': UrlCodec,
  'url-params': UrlParams,
  timestamp: Timestamp,
  uuid: Uuid,
  'regex-tester': RegexTester,
  hash: HashTool,
  'jwt-decoder': JwtDecoder,
  'text-diff': TextDiff,
  'token-counter': TokenCounter,
  'prompt-templates': PromptLibrary,
  'ai-price-calculator': AiPriceCalc,
};
