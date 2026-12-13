import type { L10n } from '../i18n/ui';

export type ToolCategory = 'json' | 'dev' | 'text' | 'gen' | 'image' | 'ai';

export interface ToolMeta {
  /** URL 段，中英文共享 */
  slug: string;
  category: ToolCategory;
  /** icons.astro 的图标键 */
  icon: string;
  title: L10n;
  /** 60~90 字短描述：卡片副标题 + meta description */
  desc: L10n;
  /** 工具页正文段落（GEO 资产，服务端渲染进 HTML） */
  intro: { zh: string[]; en: string[] };
  keywords: { zh: string[]; en: string[] };
  featured?: boolean;
}

export const TOOLS: ToolMeta[] = [
  {
    slug: 'json-formatter',
    category: 'json',
    icon: 'braces',
    title: { zh: 'JSON 格式化校验', en: 'JSON formatter & validator' },
    desc: {
      zh: 'VS Code 同款编辑器：格式化、压缩、实时校验，折叠槽收缩内容，小地图导航大 JSON',
      en: 'The VS Code editor: format, minify, live validation, code folding, and a minimap for large JSON',
    },
    intro: {
      zh: [
        'JSON 是前后端数据交换最常见的格式。把接口返回值或配置文件直接粘贴进编辑器：语法错误实时标红（悬停可看详情）、状态行给出精确的行号与列号，一键格式化或压缩。',
        '编辑器与 VS Code 同源：点击行号旁的折叠槽可以收缩任意一层对象或数组（大 JSON 逐层收纳，不再满屏滚动）；右侧小地图用于长文档快速定位；括号按层级着色，配对一目了然；长行自动换行不截断。',
        '全部处理在本页面完成，数据不会发送到任何服务器。Ctrl+Enter（Mac 上 Cmd+Enter）执行格式化，Shift+Alt+F 是编辑器原生的格式化快捷键。',
      ],
      en: [
        'JSON is the lingua franca of data exchange. Paste an API response right into the editor: syntax errors are flagged live (hover for details), the status line gives the exact line and column, and formatting or minifying is one click.',
        'The editor shares its engine with VS Code: click the fold gutter to collapse any object or array (tame big JSON layer by layer), the minimap navigates long documents, brackets are colored by depth, and long lines wrap instead of clipping.',
        'Everything runs on this page — nothing is uploaded. Ctrl+Enter (Cmd+Enter on Mac) formats; Shift+Alt+F is the editor\'s native format shortcut.',
      ],
    },
    keywords: {
      zh: ['json格式化', 'json校验', 'json压缩', 'json在线解析', 'json美化', 'json编辑器', 'monaco'],
      en: ['json formatter', 'json validator', 'json minify', 'json beautifier', 'json editor', 'monaco editor'],
    },
    featured: true,
  },
  {
    slug: 'json-yaml',
    category: 'json',
    icon: 'exchange',
    title: { zh: 'JSON ⇌ YAML 互转', en: 'JSON ⇌ YAML converter' },
    desc: {
      zh: 'JSON 与 YAML 双向转换，配置文件迁移（Kubernetes、CI、compose）即贴即得',
      en: 'Convert between JSON and YAML both ways — handy for Kubernetes, CI, and compose configs',
    },
    intro: {
      zh: [
        'JSON 和 YAML 是配置文件的两大主流格式：Kubernetes 清单、GitHub Actions、Docker Compose 用 YAML，多数程序语言与 API 用 JSON。在两种格式之间搬运配置是日常高频操作。',
        '本工具双向转换：粘贴任意一侧，点转换即得到另一侧。转换遵循 YAML 1.2 core 规范，输出的 YAML 默认两空格缩进，可直接粘贴回配置文件。',
        '注意 YAML 的类型推断比 JSON 更宽松（例如 yes/no 会被视作布尔值），从 YAML 转 JSON 时请留意类型变化。',
      ],
      en: [
        'JSON and YAML dominate configuration: Kubernetes manifests, GitHub Actions, and Docker Compose speak YAML, while most languages and APIs speak JSON. Moving config between the two is a daily chore.',
        'This tool converts both ways: paste either side, hit convert, and get the other. Parsing follows the YAML 1.2 core schema; output uses two-space indentation and is paste-ready.',
        'Heads-up: YAML type inference is looser than JSON (yes/no become booleans), so double-check types when converting YAML into JSON.',
      ],
    },
    keywords: {
      zh: ['json转yaml', 'yaml转json', 'yaml转换', 'json yaml 互转'],
      en: ['json to yaml', 'yaml to json', 'yaml converter'],
    },
  },
  {
    slug: 'json-xml',
    category: 'json',
    icon: 'xml',
    title: { zh: 'JSON ⇌ XML 互转', en: 'JSON ⇌ XML converter' },
    desc: {
      zh: 'JSON 与 XML 双向转换，解析用浏览器原生引擎，序列化遵循通用约定',
      en: 'Convert between JSON and XML — native browser parsing on one side, conventional serialization on the other',
    },
    intro: {
      zh: [
        '不少遗留系统与企业接口仍在使用 XML（SOAP、站点地图、Office 文档等）。需要在新旧格式之间对接时，把数据先转成 JSON 处理、再转回 XML 输出，是最省事的路径。',
        'XML 转 JSON 使用浏览器内置的 DOMParser，可靠且零依赖。JSON 转 XML 采用通用约定：对象键成为元素名，重复键合并为数组，以 @ 开头的键转为属性，#text 键表示文本内容。',
        '请留意 XML 元素名的合法字符集比 JSON 键更严格（不能以数字开头、不能含空格），转换前建议先规整键名。',
      ],
      en: [
        'Plenty of legacy systems and enterprise interfaces still speak XML (SOAP, sitemaps, Office files). When bridging old and new formats, converting to JSON for processing and back to XML for output is the path of least resistance.',
        'XML-to-JSON uses the browser’s built-in DOMParser — reliable and dependency-free. JSON-to-XML follows common conventions: object keys become element names, repeated keys fold into arrays, keys starting with @ become attributes, and #text holds text content.',
        'Note that XML element names are stricter than JSON keys (no leading digits, no spaces), so tidy your keys before converting.',
      ],
    },
    keywords: {
      zh: ['json转xml', 'xml转json', 'xml解析', 'json xml 互转'],
      en: ['json to xml', 'xml to json', 'xml converter'],
    },
  },
  {
    slug: 'json-to-typescript',
    category: 'json',
    icon: 'types',
    title: { zh: 'JSON 转 TypeScript', en: 'JSON to TypeScript' },
    desc: {
      zh: '从 JSON 生成 TypeScript interface 定义，嵌套对象自动拆分为独立类型，即贴即用',
      en: 'Generate TypeScript interfaces from JSON, with nested objects split into named types',
    },
    intro: {
      zh: [
        '调用没有文档的接口时，先拿返回的 JSON 生成一套 TypeScript 类型，是补齐类型定义的省力路径。粘贴 JSON，点转换，即可得到可直接放进项目的 interface 代码。',
        '生成规则：对象生成 interface；嵌套对象按字段名生成大驼峰命名的独立类型并相互引用；数组取元素类型，元素类型不一致时取并集；null / string / number / boolean 对应基本类型；不合法的标识符会自动加引号。',
        '生成结果是“最小可用”的定义——字段的具体业务含义仍需你结合接口场景补充注释。类型名冲突时自动追加序号。',
      ],
      en: [
        'When an API has no docs, generating TypeScript types from a sample response is the fastest way to get a typed client. Paste JSON, hit convert, and get interface code ready for your project.',
        'Rules: objects become interfaces; nested objects become separately named PascalCase types referencing each other; arrays use the element type, or a union when elements differ; null/string/number/boolean map to primitives; invalid identifiers get quoted.',
        'The output is a minimal usable definition — field-level business meaning still needs your comments. Name conflicts get a numeric suffix.',
      ],
    },
    keywords: {
      zh: ['json转typescript', 'json生成类型', 'ts类型生成', 'json转interface'],
      en: ['json to typescript', 'json to interface', 'generate ts types'],
    },
    featured: true,
  },
  {
    slug: 'base64',
    category: 'dev',
    icon: 'binary',
    title: { zh: 'Base64 编解码', en: 'Base64 encode/decode' },
    desc: {
      zh: '支持中文的 Base64 编码与解码，正确处理 UTF-8，转换结果可一键复制',
      en: 'Base64 encode and decode with proper UTF-8 handling for CJK text',
    },
    intro: {
      zh: [
        'Base64 把二进制数据编码成 64 个安全字符，广泛用于内联图片、HTTP Basic 认证、JWT 载荷与邮件附件。开发调试时常需要手工编码或解码一段内容。',
        '本工具使用 TextEncoder/TextDecoder 正确处理 UTF-8，中文内容不会出现乱码——直接调用 btoa/atob 处理多字节字符是常见的翻车点。',
        '解码结果若包含大量不可打印字符，多半原文并非 Base64 编码的文本，而是图片等二进制数据，请改用专门的二进制查看工具。',
      ],
      en: [
        'Base64 encodes binary data into 64 safe characters — you meet it in inline images, HTTP Basic auth, JWT payloads, and mail attachments. Hand-encoding or decoding a snippet is a routine debugging task.',
        'This tool uses TextEncoder/TextDecoder for correct UTF-8 handling, so CJK text never turns to mojibake — a classic pitfall when calling btoa/atob on multi-byte characters.',
        'If the decoded output is mostly unprintable, the source probably wasn’t Base64-encoded text but binary data such as an image; use a hex viewer for that.',
      ],
    },
    keywords: {
      zh: ['base64编码', 'base64解码', 'base64转换', '在线base64'],
      en: ['base64 encode', 'base64 decode', 'base64 online'],
    },
    featured: true,
  },
  {
    slug: 'url-codec',
    category: 'dev',
    icon: 'link',
    title: { zh: 'URL 编解码', en: 'URL encode/decode' },
    desc: {
      zh: 'URL 编码与解码，区分 encodeURIComponent 与 encodeURI 两种模式',
      en: 'URL encode/decode with both encodeURIComponent and encodeURI modes',
    },
    intro: {
      zh: [
        'URL 中不允许出现空格、中文与部分符号，传输前必须做百分号编码。排查链接参数乱码、还原被转义的地址，是前后端联调的家常便饭。',
        '工具提供两种模式：encodeURIComponent 用于编码单个参数值（保留字符最少）；encodeURI 用于编码完整 URL（保留 ://?& 等结构字符）。解码统一使用 decodeURIComponent。',
        '编码模式选择不当是参数丢失的常见原因：用 encodeURI 处理参数值时，其中的 & 与 = 不会被转义，服务端解析时参数边界就乱了。',
      ],
      en: [
        'URLs allow no spaces, CJK characters, or assorted symbols — percent-encoding is mandatory before transport. Unscrambling garbled query params and restoring escaped links is everyday frontend work.',
        'Two modes are offered: encodeURIComponent for a single parameter value (escapes almost everything), and encodeURI for a whole URL (keeps ://?& structure intact). Decoding always uses decodeURIComponent.',
        'Picking the wrong mode is a classic cause of lost parameters: encodeURI leaves & and = untouched inside a value, so the server’s parser sees the wrong boundaries.',
      ],
    },
    keywords: {
      zh: ['url编码', 'url解码', 'urlencode', 'urldecode', '百分号编码'],
      en: ['url encode', 'url decode', 'percent encoding'],
    },
  },
  {
    slug: 'url-params',
    category: 'dev',
    icon: 'params',
    title: { zh: 'URL 参数解析', en: 'URL parameter parser' },
    desc: {
      zh: '把 URL 拆解为协议、主机、路径与参数表，参数值自动解码，可一键复制为 JSON',
      en: 'Break a URL into scheme, host, path, and a decoded parameter table, copyable as JSON',
    },
    intro: {
      zh: [
        '排查带参数的链接时，肉眼读 query 串效率很低。把完整 URL 粘贴进来，协议、主机、路径、锚点与全部参数即刻拆成表格，参数值自动做百分号解码。',
        '重复出现的同名参数各占一行；表格右上方提供“复制为 JSON”，方便把解析结果直接放进代码或文档。',
        '解析基于浏览器原生 URL 构造器，与运行时行为一致；解析不了的地址会直接给出错误原因。',
      ],
      en: [
        'Reading a long query string by eye is slow. Paste the full URL and the scheme, host, path, fragment, and every parameter unfold into a table, values percent-decoded automatically.',
        'Repeated parameter names each get a row; “Copy as JSON” puts the parsed result straight into your code or docs.',
        'Parsing uses the browser’s native URL constructor — identical to runtime behavior; invalid URLs surface the actual error.',
      ],
    },
    keywords: {
      zh: ['url解析', '参数解析', 'query参数', 'url参数表'],
      en: ['url parser', 'query params', 'parse url online'],
    },
  },
  {
    slug: 'jwt-decoder',
    category: 'dev',
    icon: 'key',
    title: { zh: 'JWT 解码器', en: 'JWT decoder' },
    desc: {
      zh: '解码 JWT 的 Header 与 Payload，exp/iat 自动转为可读时间并给出过期状态',
      en: 'Decode a JWT’s header and payload, with exp/iat as readable times and expiry state',
    },
    intro: {
      zh: [
        'JSON Web Token 是无状态的授权凭证，由 Header、Payload、Signature 三段以点号连接的 Base64URL 文本构成。调试登录态时，把令牌粘贴进来即可看到实际生效的负载内容。',
        '工具实时解码：Header 与 Payload 美化为可读 JSON；Payload 中的 exp（过期时间）、nbf、iat 等标准声明会同时显示为本地时间，并标注当前令牌是否已过期。',
        '注意：本工具只做解码展示，不校验签名，无法判断令牌是否被篡改。生产环境请始终在服务端验证签名。',
      ],
      en: [
        'A JSON Web Token is a stateless auth credential: header, payload, and signature, dot-joined Base64URL. When debugging a login session, paste the token to see what the payload actually says.',
        'Decoding is live: header and payload pretty-print as JSON; standard claims like exp, nbf, and iat also render as local times, with the token’s expiry state called out.',
        'Note: this tool decodes only — it does not verify the signature, so it cannot tell if the token was tampered with. Always verify signatures server-side in production.',
      ],
    },
    keywords: {
      zh: ['jwt解码', 'jwt解析', 'jsonwebtoken', 'jwt在线解码'],
      en: ['jwt decoder', 'jwt parser', 'decode jwt online'],
    },
  },
  {
    slug: 'text-diff',
    category: 'dev',
    icon: 'diff',
    title: { zh: '文本对比', en: 'Text diff' },
    desc: {
      zh: '逐行对比两段文本的差异，删除标红、新增标绿，附增删行数统计',
      en: 'Line-by-line diff with deletions in red, additions in green, and change counts',
    },
    intro: {
      zh: [
        '排查配置改动、对比两版文案时，逐行 diff 是最直观的方式。把两段文本分别贴进左右输入框，差异即刻呈现：删除的行标红、新增的行标绿，并给出增删行数统计。',
        '算法为经典 LCS（最长公共子序列）行级对比，纯浏览器本地计算。任一侧超过 2000 行时会提示截断，避免页面卡顿。',
        '行级 diff 只关心整行的增删：一行里只改一个词，也会表现为一删一增。需要字级对比时请使用字级 diff 工具。',
      ],
      en: [
        'For config changes and copy revisions, a line diff is the most legible view. Paste two texts side by side and the differences appear instantly: removed lines in red, added lines in green, with change counts.',
        'The algorithm is a classic LCS line diff, computed entirely in the browser. Sides beyond 2,000 lines are truncated with a notice to keep the page responsive.',
        'A line diff only tracks whole lines: a one-word edit shows as one deletion plus one addition. Use a character-level tool when you need finer granularity.',
      ],
    },
    keywords: {
      zh: ['文本对比', 'diff在线', '文本差异比较', '文件比较'],
      en: ['text diff', 'diff online', 'compare text online'],
    },
  },
  {
    slug: 'radix-convert',
    category: 'dev',
    icon: 'swap',
    title: { zh: '进制转换', en: 'Radix converter' },
    desc: {
      zh: '二进制、八进制、十进制、十六进制互转，输入任意一侧即时换算其余三侧',
      en: 'Convert between binary, octal, decimal, and hex — enter one, get the other three',
    },
    intro: {
      zh: [
        '调试位掩码、颜色值、网络协议时经常要换算进制。在任意输入框填入数值，二进制、八进制、十进制、十六进制的结果即时同步，支持 64 位整数范围。',
        '十进制支持负数，负数在各进制均以负号 + 绝对值显示、可原样回读；十六进制不区分 0x 前缀与大小写。溢出或非法字符会直接提示出错的输入框。',
      ],
      en: [
        'Bit masks, color values, and protocol work constantly need base conversion. Type into any field and binary, octal, decimal, and hex update in sync; 64-bit integer range is supported.',
        'Negative decimals are supported and shown with a sign in every base, so values round-trip exactly; hex accepts 0x and any case. Overflow or invalid digits are flagged on the offending field.',
      ],
    },
    keywords: {
      zh: ['进制转换', '二进制转十进制', '十六进制转换', '八进制'],
      en: ['radix converter', 'binary to decimal', 'hex converter', 'octal'],
    },
  },
  {
    slug: 'case-convert',
    category: 'dev',
    icon: 'case',
    title: { zh: '大小写与命名转换', en: 'Case converter' },
    desc: {
      zh: '大写、小写、驼峰、下划线、中划线等命名风格一键互转，多行文本批量处理',
      en: 'Convert between upper, lower, camel, snake, kebab and more — batch-friendly for many lines',
    },
    intro: {
      zh: [
        '写代码时常要在 camelCase、snake_case、kebab-case 之间切换命名风格，手工改容易漏。粘贴文本即可同时得到大写、小写、首字母大写、大驼峰、小驼峰、下划线、中划线七种结果，逐行复制。',
        '风格拆分规则按单词边界（大写字母、下划线、中划线、空格）切词，对已经混用的命名同样有效。',
      ],
      en: [
        'Switching between camelCase, snake_case, and kebab-case by hand is error-prone. Paste text and get upper, lower, capitalized, PascalCase, camelCase, snake_case, and kebab-case results at once — copy any line.',
        'Words are split on capitals, underscores, hyphens, and spaces, so mixed-style names convert correctly too.',
      ],
    },
    keywords: {
      zh: ['大小写转换', '驼峰转换', '下划线命名', 'kebab-case', '命名转换'],
      en: ['case converter', 'camelCase', 'snake_case', 'kebab case'],
    },
  },
  {
    slug: 'ascii',
    category: 'dev',
    icon: 'ascii',
    title: { zh: 'ASCII 码对照表', en: 'ASCII table' },
    desc: {
      zh: '完整 ASCII 对照表，支持字符↔编码互查，可按码值或字符搜索',
      en: 'A full ASCII table with char↔code lookup, searchable by either side',
    },
    intro: {
      zh: [
        '0~127 的 ASCII 码表是字符处理的常识储备：控制字符、数字、大小写字母各占什么区间，某个字符的十进制/十六进制值是多少，查表最直观。',
        '表格展示十进制、十六进制、字符与说明；点击任意行即可复制码值。顶部搜索框支持输字符查码、输码值查字符。',
      ],
      en: [
        'The 0–127 ASCII table is everyday knowledge for text work: where digits, letters, and control characters live, and what decimal or hex value a character has.',
        'The table shows decimal, hex, character, and description; click any row to copy its code. Search by character or by code value.',
      ],
    },
    keywords: {
      zh: ['ascii码表', 'ascii对照表', '字符编码', 'ascii转换'],
      en: ['ascii table', 'ascii chart', 'char code'],
    },
  },
  {
    slug: 'html-escape',
    category: 'dev',
    icon: 'tag',
    title: { zh: 'HTML 转义工具', en: 'HTML escape tool' },
    desc: {
      zh: 'HTML 特殊字符转义与反转义，& < > " \' 一键实体编码/还原',
      en: 'Escape and unescape HTML special characters (& < > " \') to and from entities',
    },
    intro: {
      zh: [
        '把 HTML 片段嵌进模板或 JSON 时，< 与 & 这类字符必须转义为实体，否则会被浏览器当作标签解析。粘贴内容一键转义，也可以把 &amp;lt; 这类实体还原回原始字符。',
        '转义覆盖 & < > " \' 五个常用字符；同时提供完整 HTML 实体速查（© ® 空格 箭头 等），点击即复制。',
      ],
      en: [
        'When HTML snippets go into templates or JSON, characters like < and & must become entities or the browser will parse them as markup. Escape content in one click, or unescape entities back to plain characters.',
        'Escaping covers the five essentials (& < > " \'), plus a clickable reference table of common HTML entities (© ® spaces arrows, and more).',
      ],
    },
    keywords: {
      zh: ['html转义', 'html实体', '特殊字符转义', 'html encode'],
      en: ['html escape', 'html entities', 'html encode decode'],
    },
  },
  {
    slug: 'js-escape',
    category: 'dev',
    icon: 'percent',
    title: { zh: 'Escape / Unescape', en: 'Escape / Unescape' },
    desc: {
      zh: 'JavaScript 风格的 \\uXXXX 转义与还原，处理乱码、编码残留的场景',
      en: 'JavaScript-style \\uXXXX escape and unescape for garbled text and encoding leftovers',
    },
    intro: {
      zh: [
        '前端日志、接口报文里经常出现 %E4%B8%AD 或 \\u4e2d\\u6587 这类被转义过的文本。本工具用 JavaScript 的 escape/unescape 规则互转：%xx 与 \\uXXXX 形式都能正确还原为可读文本。',
        '处理历史系统传来的乱码文本时尤其有用——先 Unescape 看看是不是被双重编码了。',
      ],
      en: [
        'Logs and payloads often contain escaped text like %E4%B8%AD or \\u4e2d\\u6587. This tool converts both ways using JavaScript escape/unescape rules.',
        'Especially handy for garbled legacy text — run unescape first and see if it was double-encoded.',
      ],
    },
    keywords: {
      zh: ['escape', 'unescape', 'unicode转义', '乱码还原', '\\u转中文'],
      en: ['escape unescape', 'unicode escape', 'decode garbled text'],
    },
  },
  {
    slug: 'color-convert',
    category: 'dev',
    icon: 'droplet',
    title: { zh: '颜色转换', en: 'Color converter' },
    desc: {
      zh: 'HEX、RGB、HSL 三种格式互转，附实时预览色板，支持透明度',
      en: 'Convert between HEX, RGB, and HSL with live preview and alpha support',
    },
    intro: {
      zh: [
        '写 CSS 时在十六进制、RGB、HSL 之间换算是高频小需求。输入任意格式（#0c7a6f、rgb(12 122 111)、hsl(170 80% 25%)）即时得到其余格式与色板预览。',
        '支持 rgba/hsla 透明度通道与 8 位 HEX（#RRGGBBAA）。色板点击可复制任意格式。',
      ],
      en: [
        'CSS work constantly moves between hex, RGB, and HSL. Enter any format (#0c7a6f, rgb(12 122 111), hsl(170 80% 25%)) and get the rest plus a live swatch.',
        'Alpha channels and 8-digit hex (#RRGGBBAA) are supported; click the swatch to copy any format.',
      ],
    },
    keywords: {
      zh: ['颜色转换', 'hex转rgb', 'rgb转hsl', '颜色代码'],
      en: ['color converter', 'hex to rgb', 'rgb to hsl'],
    },
  },
  {
    slug: 'aes',
    category: 'dev',
    icon: 'lock',
    title: { zh: 'AES 加解密', en: 'AES encrypt / decrypt' },
    desc: {
      zh: 'AES-CBC / AES-GCM 在线加解密，密钥与 IV 自定义，输出 Base64 或 Hex',
      en: 'AES-CBC / AES-GCM with custom key and IV; Base64 or Hex output',
    },
    intro: {
      zh: [
        'AES 是应用最广的对称加密算法，JWT、TLS、数据落库都离不了它。本工具基于浏览器原生 Web Crypto 实现 AES-128/256 的 CBC 与 GCM 模式：粘贴明文、密钥与 IV，即可加密或反向解密。',
        '密钥按 UTF-8 字节截取（16/24/32 字节对应 128/192/256 位），IV 需 16 字节。注意密钥与 IV 的管理方式决定安全性——生产环境请用密钥派生函数，不要硬编码密钥。',
      ],
      en: [
        'AES is the workhorse symmetric cipher behind JWTs, TLS, and stored data. This tool uses the browser’s native Web Crypto for AES-128/256 in CBC and GCM modes: paste plaintext, key, and IV to encrypt or decrypt.',
        'Keys are taken as UTF-8 bytes (16/24/32 bytes for 128/192/256-bit); IVs must be 16 bytes. Key management decides real security — use a KDF in production, never hardcode keys.',
      ],
    },
    keywords: {
      zh: ['aes加密', 'aes解密', 'aes在线', '对称加密'],
      en: ['aes encrypt', 'aes decrypt', 'aes online'],
    },
  },
  {
    slug: 'rc4',
    category: 'dev',
    icon: 'shuffle',
    title: { zh: 'RC4 加解密', en: 'RC4 encrypt / decrypt' },
    desc: {
      zh: 'RC4 流密码在线加解密，兼容老系统的加解密调试，输出 Base64',
      en: 'RC4 stream cipher for legacy-system debugging; Base64 output',
    },
    intro: {
      zh: [
        'RC4 是一种简单的流密码，曾广泛用于 WEP、TLS 和各种老系统的数据混淆，如今虽不再推荐用于安全场景，但调试存量系统时仍要频繁对账加密结果。',
        '本工具按标准 RC4（KSA + PRGA）实现，加密与解密是同一运算。密钥与明文支持中文（UTF-8）。再次提醒：新系统请选择 AES 或现代 AEAD 方案。',
      ],
      en: [
        'RC4 is a simple stream cipher once common in WEP, TLS, and legacy data obfuscation. It is no longer recommended for security, but reconciling old systems still means matching RC4 output.',
        'The implementation follows standard RC4 (KSA + PRGA); encryption and decryption are the same operation. Keys and text accept UTF-8. For new systems, prefer AES or a modern AEAD.',
      ],
    },
    keywords: {
      zh: ['rc4加密', 'rc4解密', '流密码', 'rc4在线'],
      en: ['rc4 encrypt', 'rc4 decrypt', 'stream cipher'],
    },
  },
  {
    slug: 'hmac',
    category: 'dev',
    icon: 'shield',
    title: { zh: 'HMAC 加密', en: 'HMAC generator' },
    desc: {
      zh: 'HMAC-SHA256 / SHA512 / SHA1 / MD5 消息签名，Webhook 与接口验签常用',
      en: 'HMAC-SHA256 / SHA512 / SHA1 / MD5 message signing for webhooks and API verification',
    },
    intro: {
      zh: [
        'HMAC 用密钥给消息做签名，是 Webhook 验签、接口防篡改的标准做法（GitHub、微信支付的回调签名都是 HMAC 家族）。输入消息与密钥，即时得到 Base64 与 Hex 两种格式的签名。',
        '支持 HMAC-SHA256、SHA512、SHA1（浏览器原生 Web Crypto）与 HMAC-MD5（兼容老协议）。验签时注意对比用的编码格式（Base64 或 Hex）要和对方一致。',
      ],
      en: [
        'HMAC signs a message with a key — the standard for webhook verification and tamper-proof APIs (GitHub and WeChat Pay callbacks both use HMAC). Enter message and key to get Base64 and Hex digests.',
        'Supports HMAC-SHA256, SHA512, and SHA1 (native Web Crypto) plus HMAC-MD5 for legacy protocols. When verifying, match the encoding (Base64 or Hex) the other side uses.',
      ],
    },
    keywords: {
      zh: ['hmac', 'hmacsha256', 'webhook验签', '消息签名'],
      en: ['hmac', 'hmac sha256', 'webhook signature'],
    },
    featured: true,
  },
  {
    slug: 'json-to-code',
    category: 'json',
    icon: 'terminal',
    title: { zh: 'JSON 转多语言代码', en: 'JSON to code (multi-language)' },
    desc: {
      zh: '一份 JSON 生成 Java / Go / Python / Kotlin / Rust / C# / TypeScript 数据类定义',
      en: 'One JSON, seven outputs: Java, Go, Python, Kotlin, Rust, C#, and TypeScript data classes',
    },
    intro: {
      zh: [
        '对接新接口时，把返回的 JSON 转成目标语言的数据类是最省力的起步方式。粘贴 JSON，选择语言，即得可粘贴进项目的数据结构定义：Java POJO、Go struct（带 json tag）、Python dataclass、Kotlin data class、Rust struct（带 serde）、C# class、TypeScript interface。',
        '嵌套对象生成独立类型并相互引用，数组取元素类型并集；类型名由字段名转大驼峰，冲突自动加序号。字段命名保留原 JSON 键名并适配各语言的合法标识符规则。',
      ],
      en: [
        'When integrating a new API, generating data classes from the sample JSON is the fastest start. Paste JSON, pick a language, and get a paste-ready definition: Java POJO, Go struct with json tags, Python dataclass, Kotlin data class, Rust struct with serde, C# class, or TypeScript interface.',
        'Nested objects become named types referencing each other; arrays use the element type union. Type names come from field names in PascalCase with conflict suffixes; field names are preserved and made valid per language.',
      ],
    },
    keywords: {
      zh: ['json转java', 'json转golang', 'json转python', 'json转csharp', 'json转kotlin', 'json转rust', '数据类生成'],
      en: ['json to java', 'json to go', 'json to python', 'json to kotlin', 'json to rust', 'json to csharp'],
    },
  },
  {
    slug: 'timestamp',
    category: 'dev',
    icon: 'clock',
    title: { zh: 'Unix 时间戳转换', en: 'Unix timestamp converter' },
    desc: {
      zh: '时间戳与日期互转，支持秒/毫秒、本地与 UTC 时区，附实时时钟',
      en: 'Convert between Unix timestamps and dates — seconds, milliseconds, local or UTC',
    },
    intro: {
      zh: [
        'Unix 时间戳是从 1970-01-01 00:00:00 UTC 起计的秒数（或毫秒数），是数据库与日志里最常见的时间表示。日志排查时把时间戳还原成可读时间，或反过来，都用得上这个工具。',
        '支持秒级与毫秒级时间戳（自动识别），可同时查看本地时区与 UTC 的结果；日期转时间戳时也以这两种精度输出。',
        '顺手提供一个实时跳动的当前时间戳，复制即用，省去打开终端 date +%s 的步骤。',
      ],
      en: [
        'A Unix timestamp counts seconds (or milliseconds) since 1970-01-01 00:00:00 UTC — the most common time representation in databases and logs. Turning one back into a readable date, or the reverse, is exactly what this tool does.',
        'It auto-detects second vs. millisecond precision and shows both local-timezone and UTC results; date-to-timestamp outputs both precisions as well.',
        'There’s also a live ticking "current timestamp" — copy it and go, no terminal needed.',
      ],
    },
    keywords: {
      zh: ['时间戳转换', 'unix时间戳', '时间戳在线转换', 'timestamp'],
      en: ['unix timestamp', 'timestamp converter', 'epoch converter'],
    },
  },
  {
    slug: 'uuid',
    category: 'dev',
    icon: 'fingerprint',
    title: { zh: 'UUID 生成器', en: 'UUID generator' },
    desc: {
      zh: '批量生成 UUID v4（或短 ID），格式选项齐全，结果一键复制',
      en: 'Batch-generate UUID v4 or short IDs with format options and one-click copy',
    },
    intro: {
      zh: [
        'UUID（通用唯一识别码）v4 版本由 122 位随机数构成，重复概率在工程上可以忽略，常被用作数据库主键、请求追踪 ID 与分布式系统中的对象标识。',
        '工具使用浏览器原生的 crypto.randomUUID，随机源为操作系统级安全随机数。可一次批量生成多个，支持大写、带连字符与否、以及加引号包裹等格式选项。',
        '如需更短且有序的 ID（利于数据库索引局部性），可切换到短 ID 模式，生成 21 字符的 base62 编码字符串。',
      ],
      en: [
        'A UUID v4 is built from 122 random bits; collision odds are negligible in practice, which is why UUIDs serve as database keys, trace IDs, and object identifiers in distributed systems.',
        'The tool uses the browser-native crypto.randomUUID, backed by the OS’s secure random source. Generate many at once, with options for uppercase, hyphens on/off, and quote wrapping.',
        'For shorter, sortable IDs (better index locality), switch to short-ID mode for 21-character base62 strings.',
      ],
    },
    keywords: {
      zh: ['uuid生成', 'uuid在线生成', 'guid生成', 'uuid v4'],
      en: ['uuid generator', 'guid generator', 'uuid v4 online'],
    },
  },
  {
    slug: 'regex-tester',
    category: 'dev',
    icon: 'regex',
    title: { zh: '正则表达式测试', en: 'Regex tester' },
    desc: {
      zh: '实时测试 JavaScript 正则表达式，支持标志组合，匹配结果逐条列出并高亮',
      en: 'Test JavaScript regexes live — combine flags, list and highlight every match',
    },
    intro: {
      zh: [
        '正则表达式写完总要立刻验证：模式是否命中？命中了哪几段？加上 g/i/m 等标志后行为有何变化？把模式与样例文本粘贴进来，结果即时呈现。',
        '工具按 JavaScript RegExp 语义执行，逐条列出每个匹配的文本与位置；模式有语法错误时直接显示报错信息。常见正则速查（邮箱、手机号、URL 等）可直接插入试用。',
        '注意 JavaScript 正则与 PCRE（如 Nginx、grep -P）在断言、命名分组等细节上存在差异，验证结论请以目标运行时为准。',
      ],
      en: [
        'A regex is only done when it’s proven: does the pattern hit? which spans? what changes with g/i/m flags? Paste the pattern and sample text, and see results instantly.',
        'The tool runs JavaScript RegExp semantics, listing each match with its text and position, and surfaces syntax errors directly. A handful of common patterns (email, phone, URL) can be inserted to try.',
        'Keep in mind that JavaScript regex differs from PCRE (Nginx, grep -P) in lookbehind, named groups, and other details — always trust the target runtime.',
      ],
    },
    keywords: {
      zh: ['正则测试', '正则表达式在线测试', 'regex在线', 'javascript正则'],
      en: ['regex tester', 'regex online', 'javascript regex test'],
    },
  },
  {
    slug: 'hash',
    category: 'dev',
    icon: 'hash',
    title: { zh: 'MD5 / SHA 哈希', en: 'MD5 / SHA hash' },
    desc: {
      zh: '计算文本的 MD5、SHA-1、SHA-256/384/512 哈希值，一次输入全部算出',
      en: 'Compute MD5, SHA-1, and SHA-256/384/512 digests of any text in one shot',
    },
    intro: {
      zh: [
        '哈希函数把任意文本映射为固定长度的摘要，常用于校验文件完整性、生成缓存键与数据指纹。开发中需要“这段文本的 MD5 是多少”时，不必再起一行命令。',
        '本工具一次输入同时输出 MD5（128 位）、SHA-1（160 位）与 SHA-2 家族（SHA-256/384/512）的结果，均以十六进制小写给出。SHA 系列使用浏览器原生 Web Crypto，MD5 为内置实现。',
        '安全提示：MD5 与 SHA-1 已被证明可构造碰撞，只能用于校验与去重，请勿用于密码存储等安全场景——口令应使用 bcrypt/argon2 等慢哈希。',
      ],
      en: [
        'Hash functions map arbitrary text to fixed-length digests — used for integrity checks, cache keys, and data fingerprints. When you need "the MD5 of this string", skip the terminal.',
        'One input yields MD5 (128-bit), SHA-1 (160-bit), and the SHA-2 family (SHA-256/384/512) at once, all in lowercase hex. SHA digests use the native Web Crypto API; MD5 is built in.',
        'Security note: MD5 and SHA-1 have practical collisions — fine for checksums and dedup, never for passwords. Use a slow hash like bcrypt or argon2 for credentials.',
      ],
    },
    keywords: {
      zh: ['md5加密', 'md5在线', 'sha256在线', '哈希计算', 'hash计算'],
      en: ['md5 online', 'sha256 online', 'hash generator'],
    },
  },
  {
    slug: 'text-stats',
    category: 'text',
    icon: 'chart',
    title: { zh: '字数统计', en: 'Word & character count' },
    desc: {
      zh: '统计字符数、中文字数、英文单词、行数与非空字符，写文案投稿前先对字数',
      en: 'Count characters, CJK characters, English words, lines, and non-whitespace — pre-submission check',
    },
    intro: {
      zh: [
        '投稿、发推、写公告都有字数限制。粘贴文本即时统计：总字符、中文字符、英文单词、行数、非空白字符、标点数量，写作文案时对字数心里有数。',
        '中文按字计、英文按词计的统计口径与 Word 等编辑器一致，可直接对照。',
      ],
      en: [
        'Submissions, posts, and announcements all have length limits. Paste text to see totals at once: characters, CJK characters, English words, lines, non-whitespace, and punctuation.',
        'The CJK-by-character / English-by-word convention matches common editors, so the numbers line up.',
      ],
    },
    keywords: {
      zh: ['字数统计', '字符计数', '在线字数', 'word count'],
      en: ['word count', 'character counter', 'text statistics'],
    },
  },
  {
    slug: 'text-dedupe',
    category: 'text',
    icon: 'dedupe',
    title: { zh: '文字去重', en: 'Text dedupe' },
    desc: {
      zh: '逐行去重、整篇去重两种模式，保留原顺序，附去除数量统计',
      en: 'Dedupe by line or whole text, original order kept, with removal counts',
    },
    intro: {
      zh: [
        '整理关键词、名单、标签时混入重复行很常见。粘贴文本选择模式：按行去重保留首次出现的每一行；整篇去重则把重复的词/句全部合并，适合打散的标签集合。',
        '可选忽略大小写与首尾空格，输出保持原始顺序并显示去除了多少条。',
      ],
      en: [
        'Keyword lists, name lists, and tags collect duplicates. Choose a mode: keep the first occurrence of each line, or dedupe the whole text for scattered tag sets.',
        'Options include case-insensitive and trim matching; output keeps original order and reports how many entries were removed.',
      ],
    },
    keywords: {
      zh: ['文字去重', '行去重', '文本去重', '重复去除'],
      en: ['text dedupe', 'remove duplicates', 'deduplicate lines'],
    },
  },
  {
    slug: 'random-gen',
    category: 'gen',
    icon: 'dice',
    title: { zh: '随机数 / 密码生成', en: 'Random & password generator' },
    desc: {
      zh: '随机整数、随机字符串、安全密码一键生成，密码用系统级安全随机源',
      en: 'Generate random integers, strings, and secure passwords from the OS-level secure RNG',
    },
    intro: {
      zh: [
        '造测试数据、生成临时密码、抽签取随机数，都用得上随机生成器。支持随机整数区间、指定长度的随机字符串（可选字符集）与安全密码（大小写 + 数字 + 符号混合）。',
        '密码生成使用 crypto.getRandomValues 系统级安全随机源，可显示强度估计，一键批量生成多条。',
      ],
      en: [
        'Test data, temporary passwords, and random picks all need a generator. Supports integer ranges, fixed-length strings with custom character sets, and secure passwords mixing cases, digits, and symbols.',
        'Passwords use the OS-level secure RNG (crypto.getRandomValues), show a strength estimate, and can be generated in batches.',
      ],
    },
    keywords: {
      zh: ['随机数生成', '密码生成器', '随机字符串', '安全密码'],
      en: ['random number generator', 'password generator', 'random string'],
    },
  },
  {
    slug: 'qr-code',
    category: 'gen',
    icon: 'qr',
    title: { zh: '二维码生成器', en: 'QR code generator' },
    desc: {
      zh: '文本、网址、WiFi 信息生成二维码，可调容错级别与尺寸，下载 PNG',
      en: 'Turn text, URLs, or WiFi details into QR codes — adjustable error level and size, PNG download',
    },
    intro: {
      zh: [
        '二维码是链接与文本的离线入口：分享网址、拼 WiFi 提示、印在物料上都用得上。输入内容即时生成，可调容错级别（L/M/Q/H）与输出尺寸，中文内容完全支持。',
        '生成的二维码在浏览器本地渲染，点击下载 PNG 或复制内容，不经过任何服务器。',
      ],
      en: [
        'QR codes are the offline doorway to links and text — share URLs, post WiFi details, print on materials. Enter content to generate instantly, with adjustable error correction (L/M/Q/H) and output size; CJK content is fully supported.',
        'Rendering happens locally in your browser; download the PNG or copy the content — nothing touches a server.',
      ],
    },
    keywords: {
      zh: ['二维码生成', 'qr code', '二维码在线', '网址二维码'],
      en: ['qr code generator', 'qr code online', 'wifi qr'],
    },
    featured: true,
  },
  {
    slug: 'barcode',
    category: 'gen',
    icon: 'barcode',
    title: { zh: '条形码生成器', en: 'Barcode generator' },
    desc: {
      zh: '生成 Code128 / EAN-13 / UPC 等常用条码，可调尺寸，下载 PNG',
      en: 'Generate Code128, EAN-13, UPC and other common barcodes; PNG download',
    },
    intro: {
      zh: [
        '商品标签、库存管理、单据打印常用一维条形码。输入内容选择码制（Code128 最通用，商品条码用 EAN-13 / UPC-A），即时生成可扫描的条码图。',
        '条码按规范校验数位（EAN/UPC 会自动补校验位），尺寸与高度可调，支持下载 PNG 与 SVG。',
      ],
      en: [
        'Product labels, inventory, and printed forms all use 1D barcodes. Enter content, pick a symbology (Code128 for general use, EAN-13 / UPC-A for retail), and get a scannable barcode instantly.',
        'Checksums are validated and auto-filled for EAN/UPC; size and height are adjustable; PNG and SVG downloads supported.',
      ],
    },
    keywords: {
      zh: ['条形码生成', 'code128', 'ean13', 'barcode在线'],
      en: ['barcode generator', 'code128', 'ean13 barcode'],
    },
  },
  {
    slug: 'token-counter',
    category: 'ai',
    icon: 'counter',
    title: { zh: 'Token 计数器', en: 'Token counter' },
    desc: {
 zh: '估算一段文本在不同大模型下的 token 用量，中文英文分别计价，写提示词前先量尺寸',
      en: 'Estimate how many tokens your text costs across common LLMs, CJK and English separately',
    },
    intro: {
      zh: [
        '大模型按 token 计费与计量：输入输出都折算成 token，上下文窗口也以 token 计。写长提示词或拼接文档前，先估算 token 数，可以避免超窗或超预算。',
        '本工具给出启发式估算：中文按每字约 0.6~0.75 token、英文按约每 4 字符 1 token，并按不同模型家族的比率折算。这是估算值，与 tokenizer 精确结果可能有 10% 左右偏差。',
        '需要精确计数时，请使用模型厂商官方的 tokenizer 页面。本工具的价值在于快速心算替代方案——在你还不想打开另一个页面的时候。',
      ],
      en: [
        'LLMs meter everything in tokens: input, output, and the context window itself. Before assembling a long prompt or stuffing documents, a quick estimate avoids blown windows and budgets.',
        'This tool uses a heuristic — CJK text at roughly 0.6–0.75 tokens per character, English at about 1 token per 4 characters — with per-family ratios. Expect ~10% drift from an exact tokenizer.',
        'For exact counts use the vendor’s official tokenizer page. This tool is the fast mental-math substitute for when you’d rather not open another tab.',
      ],
    },
    keywords: {
      zh: ['token计数', 'token计算器', '大模型token', '提示词长度'],
      en: ['token counter', 'llm token count', 'prompt length'],
    },
    featured: true,
  },
  {
    slug: 'prompt-templates',
    category: 'ai',
    icon: 'template',
    title: { zh: '提示词模板库', en: 'Prompt template library' },
    desc: {
      zh: '整理好的中文提示词模板：改写、翻译、总结、代码审查等场景即取即用',
      en: 'Curated prompt templates for rewriting, translation, summarizing, and code review',
    },
    intro: {
      zh: [
        '好的提示词有稳定的结构：角色设定、任务描述、约束条件与输出格式。把常用的提示词沉淀成模板，用的时候替换变量即可，省去每次从零编写。',
        '本页收录若干常用场景的模板，覆盖写作改写、翻译、总结提炼、代码审查与头脑风暴。点击卡片展开完整模板，一键复制到剪贴板。',
        '模板是起点不是终点：在你的实际场景里微调角色与约束，效果往往更好。',
      ],
      en: [
        'A good prompt has a stable skeleton: role, task, constraints, and output format. Templatize the prompts you use often, swap variables, and skip the blank-page problem.',
        'This page collects templates for common jobs — rewriting, translation, summarizing, code review, and brainstorming. Click a card to expand the full template and copy it in one click.',
        'Treat templates as starting points: tuning the role and constraints to your actual context usually beats copying verbatim.',
      ],
    },
    keywords: {
      zh: ['提示词模板', 'prompt模板', 'ai提示词', '提示词工程'],
      en: ['prompt templates', 'prompt library', 'prompt engineering'],
    },
  },
  {
    slug: 'ai-price-calculator',
    category: 'ai',
    icon: 'calculator',
    title: { zh: 'AI 模型价格计算器', en: 'AI model price calculator' },
    desc: {
      zh: '按输入输出量计算主流大模型的调用成本，多模型横向对比，美元人民币双币种',
      en: 'Estimate API cost across mainstream LLMs by input/output volume, with side-by-side comparison',
    },
    intro: {
      zh: [
        '调用大模型 API 前，先算一笔账：每天 10 万 token 的输入，用不同模型一个月要花多少钱？把用量与倍数填进来，各模型的成本立刻排成一列。',
        '价格数据收录主流厂商的公开 API 定价（美元/百万 token 输入与输出），可一键切换人民币估算（按可调整的汇率）。注意各厂商常有批量折扣与缓存命中低价，实际账单以厂商为准。',
        '本工具只做量级估算，帮你排除“贵得离谱”与“便宜到可疑”的选项；精确成本请以厂商的价格计算器为准。',
      ],
      en: [
        'Before wiring an LLM into your product, run the numbers: at 100k tokens of input a day, what does each model cost per month? Enter your volume and the options line up instantly.',
        'Pricing covers public API rates (USD per million input/output tokens) of mainstream providers, with a CNY estimate toggle (adjustable rate). Batch discounts and cache hits vary by provider — the final bill is theirs to compute.',
        'This is an order-of-magnitude tool to rule out the absurdly expensive and the suspiciously cheap; for exact costs, use each provider’s own calculator.',
      ],
    },
    keywords: {
      zh: ['ai价格计算', '大模型价格对比', 'api成本计算', 'llm价格'],
      en: ['llm price calculator', 'ai api cost', 'model pricing compare'],
    },
    featured: true,
  },
  {
    slug: 'image-convert',
    category: 'image',
    icon: 'swap',
    title: { zh: '图片压缩与格式转换', en: 'Image compress & convert' },
    desc: {
      zh: 'PNG / JPEG / WebP 互转，可调质量与尺寸压缩体积，处理完直接下载',
      en: 'Convert between PNG, JPEG, and WebP with quality and size controls — download directly',
    },
    intro: {
      zh: [
        '上传图片太占体积时，转格式或降质量是最有效的瘦身方式。选择图片后设置目标格式（PNG / JPEG / WebP）、质量与最大宽度，压缩前后的体积对比一目了然。',
        '全部处理在浏览器 canvas 本地完成，图片不会上传；处理完可直接下载，支持批量逐张处理。',
      ],
      en: [
        'When an image is too heavy, converting format or lowering quality shrinks it fastest. Pick a target format (PNG / JPEG / WebP), quality, and max width; before/after sizes are shown side by side.',
        'All processing happens in your browser’s canvas — images never upload. Download the result directly; files are processed one at a time.',
      ],
    },
    keywords: {
      zh: ['图片压缩', '图片格式转换', 'jpg转png', 'webp转换', '图片瘦身'],
      en: ['image compressor', 'image converter', 'jpg to png', 'webp converter'],
    },
  },
  {
    slug: 'image-base64',
    category: 'image',
    icon: 'binary',
    title: { zh: '图片转 Base64', en: 'Image to Base64' },
    desc: {
      zh: '图片编码为 Data URL / 纯 Base64，内嵌 CSS、HTML 即贴即用',
      en: 'Encode images as Data URL or raw Base64 — paste-ready for CSS and HTML',
    },
    intro: {
      zh: [
        '小图标、邮件模板、单文件网页常要把图片内联成 Base64。选择图片即时得到 Data URL（data:image/...;base64,）与纯 Base64 两种形式，点击复制或下载。',
        '工具同时显示文件大小与 Base64 膨胀比例（约 +33%），帮你判断内嵌是否划算。',
      ],
      en: [
        'Icons, email templates, and single-file pages often inline images as Base64. Pick an image to get both the Data URL (data:image/...;base64,) and raw Base64 forms, copyable in one click.',
        'File size and the Base64 inflation ratio (about +33%) are shown so you can judge whether inlining is worth it.',
      ],
    },
    keywords: {
      zh: ['图片转base64', 'base64图片', 'data url', '图片内联'],
      en: ['image to base64', 'data url image', 'inline image'],
    },
  },
  {
    slug: 'image-watermark',
    category: 'image',
    icon: 'pen',
    title: { zh: '图片加水印', en: 'Image watermark' },
    desc: {
      zh: '给图片批量铺平铺文字水印，可调文字、字号、颜色、角度与透明度',
      en: 'Tile text watermarks over images — adjustable text, size, color, angle, and opacity',
    },
    intro: {
      zh: [
        '分享设计稿或截图前打上防盗水印，是最朴素的保护方式。选择图片输入水印文字，可调字号、颜色、透明度、旋转角度与平铺密度，实时预览效果后下载。',
        '水印用 canvas 平铺渲染，一次导出一张成品图；处理在本地完成，图片不出浏览器。',
      ],
      en: [
        'Tiling a watermark over drafts and screenshots is the simplest protection. Choose an image, type the watermark text, and tune size, color, opacity, angle, and tiling density with live preview.',
        'Watermarks are tiled via canvas and exported as a single image; everything stays local to your browser.',
      ],
    },
    keywords: {
      zh: ['图片加水印', '水印制作', '防盗水印', '批量水印'],
      en: ['image watermark', 'photo watermark', 'watermark tool'],
    },
  },
  {
    slug: 'image-favicon',
    category: 'image',
    icon: 'grid',
    title: { zh: 'Favicon / ICO 生成', en: 'Favicon & ICO generator' },
    desc: {
      zh: '一张图生成 16/32/48/64/128/256 全套 favicon 与 ICO 文件，附 HTML 引用代码',
      en: 'One image → 16/32/48/64/128/256 favicon set and a ready-made .ico with HTML snippets',
    },
    intro: {
      zh: [
        '建站收尾常卡在 favicon：浏览器标签、书签栏、桌面快捷方式各要不同尺寸。上传一张图，自动生成 16 到 256 六个尺寸的 PNG 与打包好的 .ico 文件，并给出可直接粘进 <head> 的引用代码。',
        '.ico 打包支持现代的 PNG-in-ICO 格式，Windows 与各浏览器均可识别。生成全部在本地完成。',
      ],
      en: [
        'Favicons are a classic finishing chore: tabs, bookmarks, and desktop shortcuts each want a different size. Upload one image and get PNGs from 16 to 256, a packed .ico file, and HTML snippets ready for your <head>.',
        'The .ico uses the modern PNG-in-ICO format, recognized by Windows and all major browsers. Generation stays local.',
      ],
    },
    keywords: {
      zh: ['favicon生成', 'ico生成', '网站图标', 'favicon制作'],
      en: ['favicon generator', 'ico generator', 'site icon'],
    },
  },
];

export const TOOL_COUNT = TOOLS.length;

export function findTool(slug: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
