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
import RadixConvert from './RadixConvert.astro';
import CaseConvert from './CaseConvert.astro';
import AsciiTable from './AsciiTable.astro';
import HtmlEscape from './HtmlEscape.astro';
import JsEscape from './JsEscape.astro';
import ColorConvert from './ColorConvert.astro';
import AesTool from './AesTool.astro';
import Rc4Tool from './Rc4Tool.astro';
import HmacTool from './HmacTool.astro';
import JsonToCode from './JsonToCode.astro';
import TextStats from './TextStats.astro';
import TextDedupe from './TextDedupe.astro';
import RandomGen from './RandomGen.astro';
import QrCode from './QrCode.astro';
import Barcode from './Barcode.astro';
import ImageConvert from './ImageConvert.astro';
import ImageBase64 from './ImageBase64.astro';
import ImageWatermark from './ImageWatermark.astro';
import ImageFavicon from './ImageFavicon.astro';

/* eslint-disable @typescript-eslint/no-explicit-any */
export const TOOL_COMPONENTS: Record<string, any> = {
  'json-formatter': JsonFormat,
  'json-yaml': JsonYaml,
  'json-xml': JsonXml,
  'json-to-typescript': JsonToTs,
  'json-to-code': JsonToCode,
  base64: Base64,
  'url-codec': UrlCodec,
  'url-params': UrlParams,
  timestamp: Timestamp,
  uuid: Uuid,
  'regex-tester': RegexTester,
  hash: HashTool,
  hmac: HmacTool,
  aes: AesTool,
  rc4: Rc4Tool,
  'jwt-decoder': JwtDecoder,
  'text-diff': TextDiff,
  'radix-convert': RadixConvert,
  'case-convert': CaseConvert,
  ascii: AsciiTable,
  'html-escape': HtmlEscape,
  'js-escape': JsEscape,
  'color-convert': ColorConvert,
  'text-stats': TextStats,
  'text-dedupe': TextDedupe,
  'random-gen': RandomGen,
  'qr-code': QrCode,
  barcode: Barcode,
  'image-convert': ImageConvert,
  'image-base64': ImageBase64,
  'image-watermark': ImageWatermark,
  'image-favicon': ImageFavicon,
  'token-counter': TokenCounter,
  'prompt-templates': PromptLibrary,
  'ai-price-calculator': AiPriceCalc,
};
