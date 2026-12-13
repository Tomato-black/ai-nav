import type { L10n } from '../i18n/ui';

/**
 * 工具页 FAQ（GEO 资产）：问题式标题 + 直接答案，供 Google AI Overviews 等
 * 生成式引擎引用。每工具 2~3 条，答案保持 1~2 句（可引用的密度）。
 */
export interface FaqItem {
  q: L10n;
  a: L10n;
}

export const TOOL_FAQS: Record<string, FaqItem[]> = {
  'json-formatter': [
    {
      q: { zh: 'JSON 格式化时报 Unexpected token 怎么办？', en: 'What to do about "Unexpected token" when formatting JSON?' },
      a: {
        zh: '工具会把报错位置换算成精确的行号与列号并高亮标记，从那里检查缺失的逗号、括号或引号即可。',
        en: 'The tool converts the parse error into an exact line and column and highlights it — check for a missing comma, brace, or quote at that spot.',
      },
    },
    {
      q: { zh: '几 MB 的大 JSON 卡不卡？', en: 'Does a multi-MB JSON slow it down?' },
        a: {
        zh: '不卡。编辑器用虚拟滚动渲染几万行只需几十毫秒，行号旁的折叠槽还能把大对象逐层收起。',
        en: 'No. The editor renders tens of thousands of lines in milliseconds with virtual scrolling, and the fold gutter collapses big objects layer by layer.',
      },
    },
    {
      q: { zh: '我的 JSON 数据会被上传吗？', en: 'Is my JSON uploaded anywhere?' },
      a: {
        zh: '不会。所有解析都在你的浏览器里完成，数据不经过任何服务器。',
        en: 'No. Parsing happens entirely in your browser — nothing touches a server.',
      },
    },
  ],
  'json-yaml': [
    {
      q: { zh: 'YAML 转 JSON 时 yes/no 会变布尔值吗？', en: 'Do yes/no become booleans when converting YAML to JSON?' },
      a: {
        zh: '会。工具按 YAML 1.2 core 规范解析，yes/no 会被推断为布尔值，转换后请留意类型变化。',
        en: 'Yes. The tool parses with the YAML 1.2 core schema, where yes/no infer as booleans — double-check types after converting.',
      },
    },
    {
      q: { zh: '支持 YAML 锚点和别名（& 和 *）吗？', en: 'Are YAML anchors and aliases (& and *) supported?' },
      a: {
        zh: '支持解析，但转换结果是展开后的普通结构，锚点引用会丢失。',
        en: 'They parse fine, but the output is the expanded plain structure — anchor references do not survive conversion.',
      },
    },
  ],
  'json-xml': [
    {
      q: { zh: 'XML 转 JSON 时属性会怎么处理？', en: 'How are XML attributes handled when converting to JSON?' },
      a: {
        zh: '属性会成为 @ 开头的键（如 @id），文本内容放在 #text 键里；反向转换时这些约定会还原为属性。',
        en: 'Attributes become @-prefixed keys (like @id), text goes to a #text key; converting back restores attributes from those conventions.',
      },
    },
    {
      q: { zh: 'CDATA 和命名空间（xmlns）支持吗？', en: 'Are CDATA and namespaces (xmlns) supported?' },
      a: {
        zh: 'CDATA 会被解析为普通文本；带命名空间的标签名会保留原样转换。',
        en: 'CDATA is parsed as plain text; namespaced tag names convert with their prefixes intact.',
      },
    },
  ],
  'json-to-typescript': [
    {
      q: { zh: '生成的 TypeScript 类型能直接用吗？', en: 'Are the generated TypeScript interfaces production-ready?' },
      a: {
        zh: '能直接放进项目编译，嵌套对象会拆成独立 interface 并互相引用；字段的业务含义仍建议补注释。',
        en: 'They compile as-is, with nested objects split into referencing interfaces; adding business-meaning comments is still on you.',
      },
    },
    {
      q: { zh: '数组里元素类型不一致怎么办？', en: 'What if array elements have different types?' },
      a: {
        zh: '元素类型取并集，例如 (number | string)[]；对象数组会合并字段生成一个类型。',
        en: 'Element types are unified, e.g. (number | string)[]; arrays of objects merge fields into a single type.',
      },
    },
  ],
  'json-to-code': [
    {
      q: { zh: '支持哪些目标语言？', en: 'Which target languages are supported?' },
      a: {
        zh: 'Java、Go、Python、Kotlin、Rust、C# 和 TypeScript，嵌套对象自动拆为独立数据类并保留 JSON 键名映射。',
        en: 'Java, Go, Python, Kotlin, Rust, C#, and TypeScript — nested objects become named data classes with JSON key mappings preserved.',
      },
    },
    {
      q: { zh: 'Go struct 的 json tag 和 Rust 的 serde 注解会生成吗？', en: 'Do Go json tags and Rust serde attributes get generated?' },
      a: {
        zh: '会。Go 字段带 `json:"键名"` tag，Rust 字段在键名不一致时自动加 #[serde(rename)]。',
        en: 'Yes. Go fields get `json:"key"` tags, and Rust fields add #[serde(rename)] whenever the field name differs.',
      },
    },
  ],
  base64: [
    {
      q: { zh: '中文内容 Base64 解码后乱码怎么办？', en: 'Why does Chinese text turn to mojibake after Base64 decoding?' },
      a: {
        zh: '换本工具试一次：它按 UTF-8 编解码，中文、日文等多字节字符不会乱码。',
        en: 'Use this tool instead — it encodes and decodes as UTF-8, so multi-byte characters like Chinese or Japanese stay intact.',
      },
    },
    {
      q: { zh: 'URL 安全的 Base64（- 和 _）支持吗？', en: 'Is URL-safe Base64 (with - and _) supported?' },
      a: {
        zh: '支持。勾选「URL 安全字符」后编码输出 -/_ 字母表，解码也会自动识别两种字母表。',
        en: 'Yes. Tick "URL-safe alphabet" to encode with -/_, and decoding recognizes both alphabets automatically.',
      },
    },
  ],
  'url-codec': [
    {
      q: { zh: 'encodeURI 和 encodeURIComponent 该用哪个？', en: 'Which should I use: encodeURI or encodeURIComponent?' },
      a: {
        zh: '编码单个参数值用 encodeURIComponent（转义更彻底）；编码完整 URL 用 encodeURI（保留 ://?& 结构）。',
        en: 'Use encodeURIComponent for a single parameter value (escapes more) and encodeURI for a whole URL (keeps ://?& intact).',
      },
    },
    {
      q: { zh: '解码报错"URI malformed"是什么原因？', en: 'What causes "URI malformed" when decoding?' },
      a: {
        zh: '原文里有不完整的百分号编码（如 %E4%B8 半截），先补全或删除损坏的转义序列再试。',
        en: 'The input has truncated percent-escapes (like a half-finished %E4%B8) — complete or remove the broken escape first.',
      },
    },
  ],
  'url-params': [
    {
      q: { zh: '同名参数出现多次会怎么显示？', en: 'How are repeated parameter names displayed?' },
      a: {
        zh: '每个值单独占一行；复制为 JSON 时同名参数会合并为数组。',
        en: 'Each value gets its own row; copying as JSON merges repeated names into an array.',
      },
    },
    {
      q: { zh: '带 # 号的锚点和路径会一起解析吗？', en: 'Are the # fragment and path parsed too?' },
      a: {
        zh: '会。协议、主机、路径、锚点全部拆开展示，query 参数值自动做百分号解码。',
        en: 'Yes. Scheme, host, path, and fragment all unfold into the overview, with query values percent-decoded.',
      },
    },
  ],
  timestamp: [
    {
      q: { zh: '10 位和 13 位时间戳有什么区别？', en: 'What is the difference between 10-digit and 13-digit timestamps?' },
      a: {
        zh: '10 位是秒级、13 位是毫秒级；本工具自动识别两种精度，不需要手动切换。',
        en: '10 digits means seconds, 13 digits means milliseconds; the tool detects both automatically.',
      },
    },
    {
      q: { zh: '转换结果是本地时区还是 UTC？', en: 'Are results in local time or UTC?' },
      a: {
        zh: '两种都显示：本地时间、UTC 和 ISO 8601 一屏对比，日期转时间戳也按两种精度输出。',
        en: 'Both: local time, UTC, and ISO 8601 side by side, with date-to-timestamp output in both precisions.',
      },
    },
  ],
  uuid: [
    {
      q: { zh: 'UUID v4 会重复吗？', en: 'Can UUID v4 collide?' },
      a: {
        zh: '概率低到工程上可忽略（122 位随机数），本工具用浏览器的系统级安全随机源生成。',
        en: 'Collisions are negligible (122 random bits), generated with the OS-level secure random source.',
      },
    },
    {
      q: { zh: '短 ID 模式和 UUID 有什么不同？', en: 'How is short ID mode different from UUID?' },
      a: {
        zh: '短 ID 是 21 字符的有序串（时间戳前缀 + 随机后缀），字典序即时间序，适合做数据库主键。',
        en: 'Short IDs are 21-character sortable strings (timestamp prefix + random suffix) — lexicographic order equals time order, handy as database keys.',
      },
    },
  ],
  'regex-tester': [
    {
      q: { zh: '正则在本站通过但在服务端失败，为什么？', en: 'Why does my regex pass here but fail on the server?' },
      a: {
        zh: '本工具按 JavaScript 语义测试；Nginx、grep -P 等 PCRE 环境在断言和命名分组上有差异，请以目标运行时为准。',
        en: 'This tool tests JavaScript semantics; PCRE environments like Nginx or grep -P differ in lookarounds and named groups — trust the target runtime.',
      },
    },
    {
      q: { zh: '怎么提取括号里的分组内容？', en: 'How do I extract captured groups?' },
      a: {
        zh: '匹配结果里会逐条列出每个捕获组（$1、$2…）的内容和位置，无需再写代码验证。',
        en: 'Each match lists every capture group ($1, $2…) with its content and position — no extra code needed.',
      },
    },
  ],
  hash: [
    {
      q: { zh: 'MD5 和 SHA256 该用哪个？', en: 'MD5 or SHA256 — which should I use?' },
      a: {
        zh: 'MD5 已可被碰撞，仅用于校验去重；涉及安全的场景一律用 SHA-256 或更强的算法。',
        en: 'MD5 is collision-broken — checksums only. For anything security-related use SHA-256 or stronger.',
      },
    },
    {
      q: { zh: '能算文件的哈希吗？', en: 'Can I hash a file?' },
      a: {
        zh: '工具处理的是文本；小文件可粘贴其内容，二进制文件的完整哈希请用系统命令。',
        en: 'The tool hashes text; paste small files’ contents, and use system commands for full binary file hashes.',
      },
    },
  ],
  hmac: [
    {
      q: { zh: 'HMAC 和普通哈希有什么区别？', en: 'How is HMAC different from a plain hash?' },
      a: {
        zh: 'HMAC 用密钥参与运算，只有持有密钥的一方能生成和验证签名，用于 Webhook 验签和接口防篡改。',
        en: 'HMAC mixes a secret key into the digest, so only key holders can produce and verify it — used for webhook verification and API tamper-proofing.',
      },
    },
    {
      q: { zh: 'GitHub Webhook 的签名校验用哪个算法？', en: 'Which algorithm does GitHub webhook signature verification use?' },
      a: {
        zh: 'HMAC-SHA256：拿 Webhook Secret 对请求体签名，与 X-Hub-Signature-256 头部对比（Hex 格式）。',
        en: 'HMAC-SHA256: sign the raw body with your webhook secret and compare against the X-Hub-Signature-256 header (hex format).',
      },
    },
  ],
  aes: [
    {
      q: { zh: 'AES-CBC 和 AES-GCM 有什么区别？', en: 'What is the difference between AES-CBC and AES-GCM?' },
      a: {
        zh: 'GCM 自带完整性校验（密文被改会解密失败），是新系统的首选；CBC 只加密不验真，老协议仍常见。',
        en: 'GCM adds integrity checking (tampered ciphertext fails to decrypt) and is the modern choice; CBC only encrypts and remains common in legacy protocols.',
      },
    },
    {
      q: { zh: '密钥长度选 16 还是 32 字节？', en: 'Should the key be 16 or 32 bytes?' },
      a: {
        zh: '16 字节 = AES-128，32 字节 = AES-256；工具按 UTF-8 字节数自动匹配，强度都足够日常使用。',
        en: '16 bytes = AES-128, 32 bytes = AES-256; the tool matches by UTF-8 byte length, and both are strong enough for everyday use.',
      },
    },
  ],
  rc4: [
    {
      q: { zh: 'RC4 还安全吗？', en: 'Is RC4 still secure?' },
      a: {
        zh: '不安全，已被攻破多年。本工具仅供调试存量系统；新系统请用 AES-GCM 等现代方案。',
        en: 'No — it has been broken for years. This tool is for debugging legacy systems; use AES-GCM in new systems.',
      },
    },
    {
      q: { zh: '加密和解密是同一个按钮吗？', en: 'Do encryption and decryption share the same operation?' },
      a: {
        zh: '是。RC4 是流密码，加密解密都是异或同一段密钥流，方向按钮只是输入输出面板的镜像。',
        en: 'Yes. RC4 is a stream cipher — both directions XOR the same keystream; the direction buttons just mirror the input and output panes.',
      },
    },
  ],
  'jwt-decoder': [
    {
      q: { zh: '解码 JWT 能验证令牌真伪吗？', en: 'Can decoding a JWT verify its authenticity?' },
      a: {
        zh: '不能。解码只展示内容，签名验证必须在服务端用密钥完成——被篡改的令牌解码后看起来依然正常。',
        en: 'No. Decoding only reveals contents; signature verification must happen server-side with the key — tampered tokens decode just fine.',
      },
    },
    {
      q: { zh: 'token 过期时间是哪个字段？', en: 'Which field holds the token expiry?' },
      a: {
        zh: 'exp（过期时间）；工具会把它转为本地时间并直接标注「有效 / 已过期」，iat 和 nbf 也会一并展示。',
        en: 'exp (expiry time); the tool renders it as local time and flags the token Valid or Expired, alongside iat and nbf.',
      },
    },
  ],
  'text-diff': [
    {
      q: { zh: '一行里改了一个词为什么显示一删一增？', en: 'Why does a one-word edit show as one deletion and one addition?' },
      a: {
        zh: '这是行级 diff：整行被视为变化。需要更细粒度时请用字级对比工具。',
        en: 'This is a line-level diff: the whole line counts as changed. Use a character-level tool for finer granularity.',
      },
    },
    {
      q: { zh: '对比很大的文本会卡住吗？', en: 'Will very large texts hang the diff?' },
      a: {
        zh: '单侧超过 2000 行会截断对比并提示，保证浏览器不卡死；常规文本秒出结果。',
        en: 'Sides over 2,000 lines are truncated with a notice to keep the browser responsive; normal texts diff instantly.',
      },
    },
  ],
  'radix-convert': [
    {
      q: { zh: '负数在二进制里怎么显示？', en: 'How are negative numbers shown in binary?' },
      a: {
        zh: '各进制统一显示负号 + 绝对值（可原样回读），不再用补码歧义表示。',
        en: 'Every base shows a sign plus absolute value (round-trip safe) — no ambiguous two’s complement.',
      },
    },
    {
      q: { zh: '支持小数进制转换吗？', en: 'Are fractional values supported?' },
      a: {
        zh: '支持整数（64 位范围内）；小数请先自行确定精度转成整数再换算。',
        en: 'Integers within 64-bit range are supported; convert fractions to integers with your own precision first.',
      },
    },
  ],
  'case-convert': [
    {
      q: { zh: '混合命名（如 userID_card）能正确拆词吗？', en: 'Does it split mixed names like userID_card correctly?' },
      a: {
        zh: '能。按大写字母、下划线、中划线、空格切词，混用命名同样拆得干净。',
        en: 'Yes. Words split on capitals, underscores, hyphens, and spaces — even mixed-style names split cleanly.',
      },
    },
    {
      q: { zh: '支持批量多行转换吗？', en: 'Can it convert multiple lines at once?' },
      a: {
        zh: '支持，每行独立转换并保留行结构，适合整列变量名一起改。',
        en: 'Yes — each line converts independently with line structure preserved, handy for renaming a whole column of identifiers.',
      },
    },
  ],
  ascii: [
    {
      q: { zh: '为什么空格的码值是 32 而不是 0？', en: 'Why is the space character code 32 instead of 0?' },
      a: {
        zh: 'ASCII 里 32 是空格（显示为 ␣），0 是 NUL 控制字符；控制字符区（0-31 和 127）表中都有缩写说明。',
        en: 'ASCII defines 32 as space (shown as ␣) and 0 as the NUL control character; the table annotates all control codes (0–31 and 127).',
      },
    },
    {
      q: { zh: '点击表格行有什么用？', en: 'What happens when I click a table row?' },
      a: {
        zh: '直接复制该字符的十进制码值，排查编码问题时不用手抄。',
        en: 'It copies that character’s decimal code straight to the clipboard — no manual note-taking during encoding debug.',
      },
    },
  ],
  'html-escape': [
    {
      q: { zh: '什么时候需要 HTML 转义？', en: 'When do I need HTML escaping?' },
      a: {
        zh: '把 HTML 片段嵌进模板、JSON 或属性值时——否则 < 和 & 会被浏览器当作标签或实体的开头解析。',
        en: 'When embedding HTML snippets in templates, JSON, or attribute values — otherwise < and & get parsed as tags or entity starts.',
      },
    },
    {
      q: { zh: '反转义会还原引号吗？', en: 'Does unescape restore quotes too?' },
      a: {
        zh: '会。&quot; 与 &#39; 都会还原；转义时五个常用字符（& < > " \'）也都会覆盖。',
        en: 'Yes. Both &quot; and &#39; restore, and escaping covers all five essentials (& < > " \').',
      },
    },
  ],
  'js-escape': [
    {
      q: { zh: '%E4%B8%AD 和 \\u4e2d\\u6587 两种转义都能还原吗？', en: 'Can it restore both %E4%B8%AD and \\u4e2d\\u6587 style escapes?' },
      a: {
        zh: '都能。Unescape 兼容百分号编码与 \\uXXXX 两种残留，还能处理两者混排的双重编码。',
        en: 'Both. Unescape handles percent-escapes and \\uXXXX leftovers, including text double-encoded with a mix of the two.',
      },
    },
    {
      q: { zh: '什么时候会用到这个工具？', en: 'When would I use this tool?' },
      a: {
        zh: '排查日志和接口报文里的乱码文本时——先 Unescape 看看内容是不是被双重编码了。',
        en: 'When debugging garbled text in logs and payloads — run unescape first to see if it was double-encoded.',
      },
    },
  ],
  'color-convert': [
    {
      q: { zh: '8 位 HEX（#RRGGBBAA）最后一段是什么？', en: 'What is the last part of 8-digit hex (#RRGGBBAA)?' },
      a: {
        zh: '透明度通道（AA）；rgba / hsla 的第四个参数也是透明度，三种格式的透明度会一起换算。',
        en: 'The alpha channel (AA); the fourth value of rgba / hsla is also alpha, and alpha converts across all three formats.',
      },
    },
    {
      q: { zh: 'HSL 和 RGB 哪个更好用？', en: 'Which is better, HSL or RGB?' },
      a: {
        zh: '调色阶和主题色时 HSL 更直观（色相/饱和度/亮度独立调整）；具体颜色匹配时 HEX 最常用。',
        en: 'HSL is more intuitive for ramps and themes (hue/saturation/lightness adjust independently); HEX is the norm for exact colors.',
      },
    },
  ],
  'text-stats': [
    {
      q: { zh: '中文按什么口径计数？', en: 'How are Chinese characters counted?' },
      a: {
        zh: '中文按字、英文按词，口径与 Word 等编辑器一致，可直接对照投稿字数要求。',
        en: 'Chinese counts by character and English by word — matching common editors, so it aligns with submission length limits.',
      },
    },
    {
      q: { zh: '标点符号算字符数吗？', en: 'Do punctuation marks count toward characters?' },
      a: {
        zh: '总字符含标点和空格；统计里另列「标点符号」和「非空白字符」，按投稿口径各取所需。',
        en: 'Total characters include punctuation and spaces; punctuation and non-whitespace counts are listed separately for whichever convention you need.',
      },
    },
  ],
  'text-dedupe': [
    {
      q: { zh: '「按行去重」和「整篇去重」怎么选？', en: 'Which mode should I pick: by line or whole text?' },
      a: {
        zh: '名单、关键词按行去重（保留行结构）；打散的标签集合用整篇去重合并重复词。',
        en: 'Use by-line for name and keyword lists (keeps line structure); use whole-text to merge repeated words in scattered tag sets.',
      },
    },
    {
      q: { zh: '会保留原来的顺序吗？', en: 'Is the original order preserved?' },
      a: {
        zh: '会。去重后保留每项首次出现的位置，并显示共去除了多少条。',
        en: 'Yes. First occurrences keep their position, and the tool reports how many entries were removed.',
      },
    },
  ],
  'random-gen': [
    {
      q: { zh: '生成的密码够安全吗？', en: 'Are the generated passwords secure?' },
      a: {
        zh: '使用 crypto.getRandomValues 系统级安全随机源，强度取决于字符集和长度——16 位混合字符约 100 位熵。',
        en: 'They use the OS-level secure RNG (crypto.getRandomValues); strength depends on charset and length — 16 mixed characters is about 100 bits of entropy.',
      },
    },
    {
      q: { zh: '随机整数是均匀分布吗？', en: 'Are random integers uniformly distributed?' },
      a: {
        zh: '是。用拒绝采样消除取模偏差，区间内每个数概率严格相等。',
        en: 'Yes. Rejection sampling eliminates modulo bias, so every number in range is equally likely.',
      },
    },
  ],
  'qr-code': [
    {
      q: { zh: '容错级别 L/M/Q/H 有什么区别？', en: 'What is the difference between L/M/Q/H error levels?' },
      a: {
        zh: '容错率越高码越复杂但越耐磨损遮挡：L(7%) 印刷品够用，要贴在户外或担心污损用 H(30%)。',
        en: 'Higher levels survive more damage at the cost of density: L (7%) is fine for print, H (30%) suits outdoor or easily-smudged codes.',
      },
    },
    {
      q: { zh: '生成的二维码会被上传吗？内容安全吗？', en: 'Are generated QR codes uploaded? Is my content safe?' },
      a: {
        zh: '二维码完全在你的浏览器里渲染和下载，内容不经过任何服务器。',
        en: 'QR codes render and download entirely in your browser — content never touches a server.',
      },
    },
  ],
  barcode: [
    {
      q: { zh: 'Code128、EAN-13、UPC 该怎么选？', en: 'When should I use Code128 vs EAN-13 vs UPC?' },
      a: {
        zh: '商品零售用 EAN-13（国际）或 UPC-A（北美）；库存单据等通用场景用 Code128 最灵活。',
        en: 'Retail products use EAN-13 (international) or UPC-A (North America); Code128 is the flexible choice for inventory and internal labels.',
      },
    },
    {
      q: { zh: 'EAN-13 校验位是什么？', en: 'What is the EAN-13 checksum digit?' },
      a: {
        zh: '末位由前 12 位按规则算出；输入 12 位会自动补校验位，输 13 位会校验是否合法。',
        en: 'The last digit is computed from the first 12; enter 12 digits to auto-fill it, or 13 to validate.',
      },
    },
  ],
  'image-convert': [
    {
      q: { zh: 'PNG、JPEG、WebP 该选哪个格式？', en: 'Should I choose PNG, JPEG, or WebP?' },
      a: {
        zh: '截图和图标用 PNG，照片用 JPEG，要体积最小用 WebP；不确定就选 WebP（兼容性已很好）。',
        en: 'PNG for screenshots and icons, JPEG for photos, WebP for smallest size; when unsure pick WebP (support is now widespread).',
      },
    },
    {
      q: { zh: '图片会被上传吗？', en: 'Are my images uploaded?' },
      a: {
        zh: '不会。压缩和转格式全在浏览器 canvas 里完成，处理完直接下载。',
        en: 'No. Compression and conversion run in your browser’s canvas — download the result directly.',
      },
    },
  ],
  'image-base64': [
    {
      q: { zh: 'Base64 图片比原文件大多少？', en: 'How much bigger is a Base64 image?' },
      a: {
        zh: '约 +33%。小图标内嵌划算，大图建议还是用文件引用；工具会显示膨胀比例帮你判断。',
        en: 'About +33%. Inlining is worthwhile for small icons; link large images as files instead. The tool shows the inflation ratio to help you judge.',
      },
    },
    {
      q: { zh: 'Data URL 和纯 Base64 有什么区别？', en: 'What is the difference between Data URL and raw Base64?' },
      a: {
        zh: 'Data URL 带 data:image/...;base64, 前缀，可直接放进 img src 或 CSS；纯 Base64 只有编码本体。',
        en: 'Data URL carries the data:image/...;base64, prefix and drops straight into img src or CSS; raw Base64 is just the encoded body.',
      },
    },
  ],
  'image-watermark': [
    {
      q: { zh: '水印会被工具压缩掉吗？', en: 'Can the watermark be easily removed?' },
      a: {
        zh: '水印是像素级渲染进图片的，不是浮层；但任何水印都挡不住有决心的抠图，重要素材请配合版权声明。',
        en: 'Watermarks are rendered pixel-level into the image, not overlaid — though determined retouching can still remove them; pair with a copyright notice for critical assets.',
      },
    },
    {
      q: { zh: '能给一批图片批量加水印吗？', en: 'Can I batch-watermark many images?' },
      a: {
        zh: '当前一次处理一张；参数设置好后逐张选图导出即可，全程本地完成。',
        en: 'One image at a time for now; keep your settings and repeat per image — all processed locally.',
      },
    },
  ],
  'image-favicon': [
    {
      q: { zh: '网站需要哪些尺寸的 favicon？', en: 'Which favicon sizes does my site need?' },
      a: {
        zh: '至少 16×16（标签页）和 32×32（书签栏），桌面快捷方式要 48+；本工具一次生成 16-256 全套。',
        en: 'At minimum 16×16 (tabs) and 32×32 (bookmarks), with 48+ for desktop shortcuts; this tool generates the full 16–256 set.',
      },
    },
    {
      q: { zh: '.ico 文件里能放 PNG 吗？', en: 'Can .ico files contain PNG images?' },
      a: {
        zh: '能，且是现代标准（PNG-in-ICO），Windows 与各浏览器都识别；生成的 .ico 自动打包多尺寸。',
        en: 'Yes — PNG-in-ICO is the modern standard, recognized by Windows and all major browsers; the generated .ico packs multiple sizes.',
      },
    },
  ],
  'token-counter': [
    {
      q: { zh: 'Token 估算和官方 tokenizer 差多少？', en: 'How close is the estimate to official tokenizers?' },
      a: {
        zh: '启发式估算（中文约 0.7/字、英文约 1.3/词）与精确结果偏差通常在 10% 以内，适合做预算，精确计数请用厂商 tokenizer。',
        en: 'The heuristic (CJK ≈ 0.7/char, English ≈ 1.3/word) usually lands within 10% — good for budgeting; use vendor tokenizers for exact counts.',
      },
    },
    {
      q: { zh: '中文和英文的 token 密度一样吗？', en: 'Do Chinese and English have the same token density?' },
      a: {
        zh: '不一样：一个汉字通常 0.6~1 个 token，一个英文单词约 1~1.5 个；同义内容中文往往 token 更少。',
        en: 'No: a Chinese character is usually 0.6–1 token while an English word is 1–1.5; equivalent content often costs fewer tokens in Chinese.',
      },
    },
  ],
  'prompt-templates': [
    {
      q: { zh: '模板里的 {{变量}} 怎么用？', en: 'How do the {{variables}} in templates work?' },
      a: {
        zh: '把 {{变量}} 换成你的具体内容即可；变量名是提示，标明每处该填什么。',
        en: 'Replace each {{variable}} with your own content — the names are hints marking what goes where.',
      },
    },
    {
      q: { zh: '直接复制模板效果好吗？', en: 'Do copied templates work well as-is?' },
      a: {
        zh: '能用，但把角色和约束改成你的具体场景后效果更好——模板是起点不是终点。',
        en: 'They work, but tuning the role and constraints to your context performs better — templates are starting points.',
      },
    },
  ],
  'ai-price-calculator': [
    {
      q: { zh: '价格是实时官方价吗？', en: 'Are these live official prices?' },
      a: {
        zh: '参考价来自各厂商公开 API 定价，不含缓存/批量折扣；实际账单以厂商结算为准，价格变动可反馈更新。',
        en: 'Reference prices come from public API rates and exclude cache/bulk discounts; actual billing is the vendor’s. Report changes when you spot them.',
      },
    },
    {
      q: { zh: '为什么输入比输出便宜？', en: 'Why is input cheaper than output?' },
      a: {
        zh: '输入 token 处理可并行且可缓存，输出要逐 token 生成——所以几乎所有厂商的输出单价是输入的 4~10 倍。',
        en: 'Input processing parallelizes and caches, while output generates token by token — hence output costs 4–10× input at nearly every vendor.',
      },
    },
  ],
};
