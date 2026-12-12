import type { L10n } from '../i18n/ui';

export type ToolCategory = 'json' | 'dev' | 'ai';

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
      zh: '在线格式化、压缩与校验 JSON，语法错误直接定位到行列，数据全程留在浏览器本地',
      en: 'Format, minify, and validate JSON in your browser, with precise line/column error positions',
    },
    intro: {
      zh: [
        'JSON 是前后端数据交换最常见的格式。把接口返回值或配置文件粘贴进来，即可一键格式化（美化）、压缩或校验合法性，无需安装任何软件。',
        '校验失败时，工具会解析浏览器的报错信息，把出错位置换算为具体的行号与列号并高亮标记，比控制台里干巴巴的 "Unexpected token" 直观得多。',
        '格式化时可以选择缩进宽度；压缩模式会去掉全部空白，适合体积敏感的传输或存储场景。所有解析都在本页面完成，数据不会发送到任何服务器。',
      ],
      en: [
        'JSON is the lingua franca of data exchange between frontends and backends. Paste an API response or a config file to prettify, minify, or validate it — no install required.',
        'When validation fails, the tool converts the browser’s raw parse error into a concrete line and column, and highlights the offending spot — far friendlier than a bare "Unexpected token".',
        'Pick your indent width when formatting; minify mode strips all whitespace for size-sensitive transport or storage. Everything is parsed on this page — nothing is uploaded.',
      ],
    },
    keywords: {
      zh: ['json格式化', 'json校验', 'json压缩', 'json在线解析', 'json美化'],
      en: ['json formatter', 'json validator', 'json minify', 'json beautifier'],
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
];

export const TOOL_COUNT = TOOLS.length;

export function findTool(slug: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
