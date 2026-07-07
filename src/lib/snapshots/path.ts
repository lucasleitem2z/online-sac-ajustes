import { toHtml } from "@/lib/html";

const SKIP_HTML_KEYS =
  /^(image|images|href|url|src|backgroundImage|videoUrl|email|phone|phones|socials|ctaFaleHref|ctaLogisticaHref|secondaryCtaHref|overlayVariant|overlayColor|overlayColor2|contentAlign|icon|iconColor|iconBgColor)$/i;

/** Converte recursivamente strings em HTML para EditableText (exceto URLs). */
export function deepToHtml<T>(value: T, key?: string): T {
  if (typeof value === "string") {
    if (key && SKIP_HTML_KEYS.test(key)) return value as T;
    return toHtml(value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item, i) =>
      typeof item === "string" && key === "images"
        ? item
        : deepToHtml(item, key),
    ) as T;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, val]) => [k, deepToHtml(val, k)]),
    ) as T;
  }
  return value;
}

export function getAtPath(obj: unknown, path: string): string {
  const parts = path.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current == null || typeof current !== "object") return "";
    const match = part.match(/^(\w+)(?:\[(\d+)\])?$/);
    if (!match) return "";
    const [, key, index] = match;
    current = (current as Record<string, unknown>)[key!];
    if (index !== undefined) {
      if (!Array.isArray(current)) return "";
      current = current[Number(index)];
    }
  }
  return typeof current === "string" ? current : "";
}

export function setAtPath<T extends object>(
  obj: T,
  path: string,
  value: string,
): T {
  const parts = path.split(".");
  const clone = structuredClone(obj);
  let current: Record<string, unknown> = clone as Record<string, unknown>;

  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i]!;
    const match = part.match(/^(\w+)(?:\[(\d+)\])?$/);
    if (!match) return clone;
    const [, key, index] = match;

    if (index !== undefined) {
      const arr = current[key!] as unknown[];
      current = arr[Number(index)] as Record<string, unknown>;
    } else {
      current = current[key!] as Record<string, unknown>;
    }
  }

  const last = parts[parts.length - 1]!;
  const lastMatch = last.match(/^(\w+)(?:\[(\d+)\])?$/);
  if (!lastMatch) return clone;
  const [, lastKey, lastIndex] = lastMatch;

  if (lastIndex !== undefined) {
    const arr = current[lastKey!] as unknown[];
    const item = arr[Number(lastIndex)] as Record<string, unknown>;
    item[lastKey!] = value;
    if (typeof arr[Number(lastIndex)] === "object") {
      (arr[Number(lastIndex)] as Record<string, unknown>)[Object.keys(item).find(k => k !== lastKey) ?? lastKey!] = value;
    }
    // Simpler: path always ends with field name
  }

  const fieldMatch = last.match(/^(\w+)$/);
  if (fieldMatch) {
    current[fieldMatch[1]!] = value;
  }

  return clone;
}

/** Path como `hero.title` ou `items[0].text` */
export function setAtPathSimple<T extends object>(
  obj: T,
  path: string,
  value: string,
): T {
  const segments: Array<string | number> = [];
  for (const segment of path.split(".")) {
    const re = /(\w+)|\[(\d+)\]/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(segment)) !== null) {
      if (m[1]) segments.push(m[1]);
      if (m[2]) segments.push(Number(m[2]));
    }
  }

  if (segments.length === 0) return obj;

  const clone = structuredClone(obj) as Record<string, unknown>;
  let current: Record<string, unknown> | unknown[] = clone;

  for (let i = 0; i < segments.length - 1; i++) {
    const seg = segments[i]!;
    const next = segments[i + 1];

    if (typeof seg === "number") {
      const arr = current as unknown[];
      if (arr[seg] == null || typeof arr[seg] !== "object") {
        arr[seg] = typeof next === "number" ? [] : {};
      }
      current = arr[seg] as Record<string, unknown> | unknown[];
      continue;
    }

    const record = current as Record<string, unknown>;
    if (record[seg] == null || typeof record[seg] !== "object") {
      record[seg] = typeof next === "number" ? [] : {};
    }
    current = record[seg] as Record<string, unknown> | unknown[];
  }

  const last = segments[segments.length - 1]!;
  if (typeof last === "number") {
    if (!Array.isArray(current)) return clone as T;
    const arr = current as unknown[];
    while (arr.length <= last) arr.push("");
    arr[last] = value;
  } else if (current != null && typeof current === "object" && !Array.isArray(current)) {
    (current as Record<string, unknown>)[last] = value;
  }

  return clone as T;
}

export function getAtPathSimple(obj: unknown, path: string): string {
  const current = getValueAtPath(obj, path);
  return typeof current === "string" ? current : "";
}

export function getStringArrayAtPath(obj: unknown, path: string): string[] {
  const current = getValueAtPath(obj, path);
  if (!Array.isArray(current)) return [];
  return current.map((item) => (typeof item === "string" ? item : ""));
}

/** Path como `items[0].items` — aceita string, array ou objeto no destino. */
export function setValueAtPathSimple<T extends object>(
  obj: T,
  path: string,
  value: unknown,
): T {
  const segments: Array<string | number> = [];
  for (const segment of path.split(".")) {
    const re = /(\w+)|\[(\d+)\]/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(segment)) !== null) {
      if (m[1]) segments.push(m[1]);
      if (m[2]) segments.push(Number(m[2]));
    }
  }

  if (segments.length === 0) return obj;

  const clone = structuredClone(obj) as Record<string, unknown>;
  let current: Record<string, unknown> | unknown[] = clone;

  for (let i = 0; i < segments.length - 1; i++) {
    const seg = segments[i]!;
    const next = segments[i + 1];

    if (typeof seg === "number") {
      const arr = current as unknown[];
      if (arr[seg] == null || typeof arr[seg] !== "object") {
        arr[seg] = typeof next === "number" ? [] : {};
      }
      current = arr[seg] as Record<string, unknown> | unknown[];
      continue;
    }

    const record = current as Record<string, unknown>;
    if (record[seg] == null || typeof record[seg] !== "object") {
      record[seg] = typeof next === "number" ? [] : {};
    }
    current = record[seg] as Record<string, unknown> | unknown[];
  }

  const last = segments[segments.length - 1]!;
  if (typeof last === "number") {
    if (!Array.isArray(current)) return clone as T;
    const arr = current as unknown[];
    while (arr.length <= last) arr.push("");
    arr[last] = value;
  } else if (current != null && typeof current === "object" && !Array.isArray(current)) {
    (current as Record<string, unknown>)[last] = value;
  }

  return clone as T;
}

function parsePathSegments(path: string): Array<string | number> {
  const segments: Array<string | number> = [];
  for (const segment of path.split(".")) {
    const re = /(\w+)|\[(\d+)\]/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(segment)) !== null) {
      if (m[1]) segments.push(m[1]);
      if (m[2]) segments.push(Number(m[2]));
    }
  }
  return segments;
}

export function getValueAtPath(obj: unknown, path: string): unknown {
  let current: unknown = obj;
  for (const seg of parsePathSegments(path)) {
    if (current == null) return undefined;
    if (typeof seg === "number") {
      if (!Array.isArray(current)) return undefined;
      current = current[seg];
    } else {
      if (typeof current !== "object") return undefined;
      current = (current as Record<string, unknown>)[seg];
    }
  }
  return current;
}

export function getObjectAtPath(obj: unknown, path: string): Record<string, unknown> {
  const current = getValueAtPath(obj, path);
  if (current && typeof current === "object" && !Array.isArray(current)) {
    return current as Record<string, unknown>;
  }
  return {};
}

export function patchObjectAtPath<T extends object>(
  obj: T,
  path: string,
  patch: Record<string, unknown>,
): T {
  const segments = parsePathSegments(path);
  if (segments.length === 0) return obj;

  const clone = structuredClone(obj) as Record<string, unknown>;
  let current: Record<string, unknown> | unknown[] = clone;

  for (let i = 0; i < segments.length - 1; i++) {
    const seg = segments[i]!;
    const next = segments[i + 1];

    if (typeof seg === "number") {
      const arr = current as unknown[];
      if (arr[seg] == null || typeof arr[seg] !== "object") {
        arr[seg] = typeof next === "number" ? [] : {};
      }
      current = arr[seg] as Record<string, unknown> | unknown[];
      continue;
    }

    const record = current as Record<string, unknown>;
    if (record[seg] == null || typeof record[seg] !== "object") {
      record[seg] = typeof next === "number" ? [] : {};
    }
    current = record[seg] as Record<string, unknown> | unknown[];
  }

  const last = segments[segments.length - 1]!;
  const existing =
    typeof last === "number"
      ? ((current as unknown[])[last] as Record<string, unknown> | undefined)
      : ((current as Record<string, unknown>)[last] as Record<string, unknown> | undefined);

  const nextValue = {
    ...(existing && typeof existing === "object" && !Array.isArray(existing) ? existing : {}),
    ...patch,
  };

  if (typeof last === "number") {
    const arr = current as unknown[];
    while (arr.length <= last) arr.push({});
    arr[last] = nextValue;
  } else {
    (current as Record<string, unknown>)[last] = nextValue;
  }

  return clone as T;
}
