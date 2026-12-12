/** 对 `yaml` 包的统一入口：JSON ⇌ YAML 互转 */
import { parse, stringify } from 'yaml';

export function jsonToYaml(value: unknown): string {
  return stringify(value, { lineWidth: 120 });
}

export function yamlToJson(text: string): unknown {
  // core 规范：避免 yes/no 等被推断成布尔之外的意外类型转换
  return parse(text, { schema: 'core' });
}
