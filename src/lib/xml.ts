/**
 * JSON ⇌ XML 转换。
 * XML→JSON：浏览器原生 DOMParser，可靠零依赖。
 * JSON→XML：约定 —— 对象键成为元素名；重复键折叠为数组；
 * "@" 开头的键转为属性；"#text" 表示文本内容。
 */

/** XML 元素/属性名的合法化（不能数字开头、不能含空格等） */
function safeName(name: string): string {
  let n = name.replace(/[^A-Za-z0-9_.-]/g, '_');
  if (/^[0-9.-]/.test(n)) n = '_' + n;
  return n || '_';
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** JSON → XML 字符串（两空格缩进，UTF-8 声明头） */
export function jsonToXml(value: unknown, rootName = 'root'): string {
  const lines: string[] = ['<?xml version="1.0" encoding="UTF-8"?>'];

  function emitScalar(tag: string, val: string | number | boolean, indent: number): void {
    const pad = '  '.repeat(indent);
    lines.push(`${pad}<${safeName(tag)}>${escapeXml(String(val))}</${safeName(tag)}>`);
  }

  function emit(tag: string, val: unknown, indent: number): void {
    if (val === null || val === undefined) {
      lines.push(`${'  '.repeat(indent)}<${safeName(tag)}/>`);
      return;
    }
    if (Array.isArray(val)) {
      for (const item of val) emit(tag, item, indent);
      return;
    }
    if (typeof val === 'object') {
      const entries = Object.entries(val as Record<string, unknown>);
      const attrs = entries
        .filter(([k]) => k.startsWith('@'))
        .map(([k, v]) => ` ${safeName(k.slice(1))}="${escapeXml(String(v))}"`)
        .join('');
      const textEntry = entries.find(([k]) => k === '#text');
      const children = entries.filter(([k]) => !k.startsWith('@') && k !== '#text');
      const name = safeName(tag);
      const pad = '  '.repeat(indent);
      if (children.length === 0 && textEntry === undefined) {
        lines.push(`${pad}<${name}${attrs}/>`);
        return;
      }
      if (children.length === 0) {
        lines.push(`${pad}<${name}${attrs}>${escapeXml(String(textEntry![1]))}</${name}>`);
        return;
      }
      lines.push(`${pad}<${name}${attrs}>`);
      if (textEntry !== undefined) lines.push(`${pad}  ${escapeXml(String(textEntry[1]))}`);
      for (const [k, v] of children) emit(k, v, indent + 1);
      lines.push(`${pad}</${name}>`);
      return;
    }
    emitScalar(tag, val as string | number | boolean, indent);
  }

  emit(rootName, value, 0);
  return lines.join('\n');
}

/** XML 字符串 → JSON 值（按上文约定还原） */
export function xmlToJson(xmlStr: string): unknown {
  const doc = new DOMParser().parseFromString(xmlStr.trim(), 'application/xml');
  const err = doc.querySelector('parsererror');
  if (err) {
    // Firefox/Chrome 的 parsererror 文本带说明与示例渲染，只留错误主行
    const raw = err.textContent ?? '';
    const m = /error on line \d+ at column \d+:[^\n]*/.exec(raw);
    let msg = m ? m[0] : raw.split('\n')[0]?.trim() || 'XML 解析失败';
    const cut = msg.indexOf('Below is a rendering');
    if (cut > 0) msg = msg.slice(0, cut).trim();
    throw new Error(msg);
  }
  const root = doc.documentElement;
  if (!root) throw new Error('XML 中没有根元素');
  return nodeToJson(root);
}

function nodeToJson(node: Element): unknown {
  const obj: Record<string, unknown> = {};
  for (const attr of Array.from(node.attributes)) {
    obj[`@${attr.name}`] = attr.value;
  }
  const children = Array.from(node.children);
  // 只取直属文本子节点（textContent 会拼上后代文本，导致往返多出 #text）
  const ownText = Array.from(node.childNodes)
    .filter((n) => n.nodeType === Node.TEXT_NODE)
    .map((n) => n.textContent ?? '')
    .join('')
    .trim();
  if (children.length === 0) {
    if (Object.keys(obj).length === 0) return ownText;
    if (ownText) obj['#text'] = ownText;
    return obj;
  }
  for (const child of children) {
    const key = child.nodeName;
    const val = nodeToJson(child);
    const prev = obj[key];
    if (prev === undefined) {
      obj[key] = val;
    } else if (Array.isArray(prev)) {
      (prev as unknown[]).push(val);
    } else {
      obj[key] = [prev, val];
    }
  }
  if (ownText) obj['#text'] = ownText;
  return obj;
}
