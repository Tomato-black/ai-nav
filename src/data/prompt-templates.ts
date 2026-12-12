import type { L10n } from '../i18n/ui';

export interface PromptTemplate {
  id: string;
  category: L10n;
  title: L10n;
  /** 模板正文，{{变量}} 为占位符 */
  body: L10n;
  variables: string[];
}

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'polish',
    category: { zh: '写作', en: 'Writing' },
    title: { zh: '文章润色改写', en: 'Polish and rewrite' },
    variables: ['原文', '语气', '目标读者'],
    body: {
      zh: `你是一名资深中文编辑。请润色改写下面的文字，要求：
1. 保留原意与关键信息，不新增事实；
2. 语气：{{语气}}（如：专业 / 轻松 / 正式）；
3. 面向读者：{{目标读者}}；
4. 修正语病与错别字，句子长短交错，删掉冗余词。

输出：先给出改写后的全文，再用 3 条以内要点列出主要修改说明。

原文：
{{原文}}`,
      en: `You are a seasoned editor. Polish and rewrite the text below:
1. Keep the original meaning and key facts; add nothing new.
2. Tone: {{语气}} (e.g. professional / casual / formal).
3. Audience: {{目标读者}}.
4. Fix grammar and typos; vary sentence length; cut filler.

Output: the rewritten text first, then up to 3 bullets summarizing key changes.

Text:
{{原文}}`,
    },
  },
  {
    id: 'translate',
    category: { zh: '翻译', en: 'Translation' },
    title: { zh: '中英互译（信达雅）', en: 'CN⇄EN translation' },
    variables: ['原文', '用途'],
    body: {
      zh: `你是一名专业译者。请将下面的文本翻译为英文（若原文是英文则译为中文）：
1. 忠实传达原意，符合目标语言的表达习惯，不逐字硬译；
2. 专有名词与技术术语保留原文或使用通行译名；
3. 用途：{{用途}}（如：技术文档 / 营销文案 / 邮件），据此调整语域。

输出：只输出译文，不要解释。

原文：
{{原文}}`,
      en: `You are a professional translator. Translate the text below into English (or into Chinese if the source is English):
1. Convey the meaning faithfully in natural target-language idiom; avoid word-for-word transfer.
2. Keep proper nouns and technical terms in their established forms.
3. Purpose: {{用途}} (e.g. technical docs / marketing / email) — match the register accordingly.

Output: the translation only, no commentary.

Text:
{{原文}}`,
    },
  },
  {
    id: 'summarize',
    category: { zh: '总结', en: 'Summarizing' },
    title: { zh: '长文结构化总结', en: 'Structured long-text summary' },
    variables: ['原文', '期望长度'],
    body: {
      zh: `请对下面的内容做结构化总结：
1. 一句话核心结论（不超过 40 字）；
2. 3~5 条关键要点，每条一句话；
3. 列出内容中值得注意的数字、日期或前提条件；
4. 总结长度约 {{期望长度}}（如：100 字 / 300 字）。
忽略寒暄与重复内容，不添加原文没有的信息。

内容：
{{原文}}`,
      en: `Summarize the content below in a structured form:
1. One-sentence core takeaway (max 20 words).
2. 3–5 key points, one sentence each.
3. List notable numbers, dates, or assumptions.
4. Target length: {{期望长度}} (e.g. 100 words / 300 words).
Skip pleasantries and repetition; add nothing the source doesn’t say.

Content:
{{原文}}`,
    },
  },
  {
    id: 'code-review',
    category: { zh: '编程', en: 'Coding' },
    title: { zh: '代码审查清单', en: 'Code review checklist' },
    variables: ['代码', '语言/框架'],
    body: {
      zh: `你是一名严格的代码审查者。审查下面的 {{语言/框架}} 代码，按以下维度逐项检查：
1. 正确性：逻辑错误、边界条件、空值处理；
2. 安全：注入、越权、敏感信息泄露；
3. 性能：明显低效的循环、重复计算、内存泄漏；
4. 可读性：命名、函数长度、重复代码。

输出格式：按严重程度分组（🔴 必须修复 / 🟡 建议改进 / 🟢 可以更好），每条给出行号或位置、问题描述与修改建议。最后用一句话给出总体结论。

代码：
{{代码}}`,
      en: `You are a strict code reviewer. Review the {{语言/框架}} code below along these axes:
1. Correctness: logic errors, edge cases, null handling.
2. Security: injection, privilege issues, secret leakage.
3. Performance: wasteful loops, repeated work, leaks.
4. Readability: naming, function length, duplication.

Output: group findings by severity (🔴 must fix / 🟡 should improve / 🟢 nice to have), each with location, problem, and suggested fix. End with a one-line overall verdict.

Code:
{{代码}}`,
    },
  },
  {
    id: 'weekly-report',
    category: { zh: '办公', en: 'Office' },
    title: { zh: '周报生成', en: 'Weekly report generator' },
    variables: ['本周工作记录', '下周计划'],
    body: {
      zh: `请把下面零散的工作记录整理成一份周报：
1. 按“本周完成 / 数据与结果 / 问题与风险 / 下周计划”四个板块组织；
2. 每条工作写成“动作 + 结果/进展”的形式，突出可量化的产出；
3. 语气客观务实，不夸大，不使用感叹号；
4. 总长度控制在 400 字以内。

工作记录：
{{本周工作记录}}

下周计划：
{{下周计划}}`,
      en: `Turn the scattered notes below into a weekly report:
1. Sections: Done this week / Metrics & results / Issues & risks / Next week.
2. Phrase each item as “action + outcome”, surfacing measurable output.
3. Objective, unembellished tone; no exclamation marks.
4. Keep it under 300 words.

Notes:
{{本周工作记录}}

Next week:
{{下周计划}}`,
    },
  },
  {
    id: 'brainstorm',
    category: { zh: '创意', en: 'Ideation' },
    title: { zh: '头脑风暴（先发散后收敛）', en: 'Brainstorm: diverge then converge' },
    variables: ['主题', '约束'],
    body: {
      zh: `围绕“{{主题}}”做一轮头脑风暴，约束条件：{{约束}}。

第一步（发散）：列出 10 个方向不同的想法，哪怕看起来不靠谱也先写下来，每个一句话；
第二步（收敛）：从可行性 × 新颖度两个维度挑出 3 个最优想法；
第三步：为这 3 个想法各写一段 2~3 句的展开说明：它是什么、为什么可行、第一步做什么。
不要输出与主题无关的寒暄。`,
      en: `Run a brainstorm around “{{主题}}” with constraints: {{约束}}.

Step 1 (diverge): list 10 ideas pointing in different directions — half-baked is fine, one line each.
Step 2 (converge): pick the 3 best by feasibility × novelty.
Step 3: for each of the 3, write a 2–3 sentence expansion: what it is, why it could work, and the first step.
No pleasantries, no off-topic filler.`,
    },
  },
  {
    id: 'email',
    category: { zh: '办公', en: 'Office' },
    title: { zh: '商务邮件撰写', en: 'Business email drafting' },
    variables: ['背景', '诉求', '语气'],
    body: {
      zh: `请帮我起草一封商务邮件：
背景：{{背景}}
我的诉求：{{诉求}}
语气：{{语气}}（如：礼貌而坚定 / 友好随意 / 正式）

要求：主题行 10 字以内说明来意；正文控制在 150 字以内，一段背景、一段诉求、一句明确的下一步（含时间点）；不堆砌客套话。输出邮件全文。`,
      en: `Draft a business email for me:
Context: {{背景}}
My ask: {{诉求}}
Tone: {{语气}} (e.g. polite but firm / friendly / formal)

Requirements: a subject line under 10 words; body under 120 words — one paragraph of context, one of the ask, and one clear next step with a date. No boilerplate courtesy padding. Output the full email.`,
    },
  },
  {
    id: 'text-to-sql',
    category: { zh: '编程', en: 'Coding' },
    title: { zh: '自然语言转 SQL', en: 'Natural language to SQL' },
    variables: ['表结构', '需求'],
    body: {
      zh: `根据下面的表结构，把业务需求翻译成一条 SQL：
1. 只输出 SQL 与一行简要说明，不解释语法；
2. 使用标准 SQL 方言，如需特定方言（MySQL/PostgreSQL 等）请先说明假设；
3. 注意 NULL、去重与分页等细节，避免全表扫描的写法（能用索引就用索引）。

表结构（DDL 或字段清单）：
{{表结构}}

业务需求：
{{需求}}`,
      en: `Translate the business requirement into one SQL statement given the schema below:
1. Output only the SQL plus a one-line explanation; no grammar lesson.
2. Assume standard SQL; state any dialect assumption (MySQL/PostgreSQL etc.) first.
3. Mind NULLs, dedup, and pagination; prefer index-friendly predicates over full scans.

Schema (DDL or column list):
{{表结构}}

Requirement:
{{需求}}`,
    },
  },
];
