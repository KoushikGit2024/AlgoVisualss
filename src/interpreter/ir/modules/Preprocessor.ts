/**
 * Preprocessor: Lightweight, line-preserving C++ preprocessor for #define
 * object-like and function-like macros, #undef, and #ifdef/#ifndef/#else/#endif
 * guards. Every directive line is replaced with an empty line so Tree-sitter
 * line numbers remain 1-to-1 with the user's editor.
 */

interface MacroDef {
  params?: string[];
  body: string;
}

function splitMacroArgs(raw: string): string[] {
  const args: string[] = [];
  let depth = 0;
  let inStr: string | null = null;
  let current = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (inStr) {
      current += ch;
      if (ch === "\\" && i + 1 < raw.length) {
        current += raw[++i];
      } else if (ch === inStr) {
        inStr = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      inStr = ch;
      current += ch;
    } else if (ch === "(" || ch === "[" || ch === "{") {
      depth++;
      current += ch;
    } else if (ch === ")" || ch === "]" || ch === "}") {
      depth--;
      current += ch;
    } else if (ch === "," && depth === 0) {
      args.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  if (current.trim().length > 0 || args.length > 0) {
    args.push(current.trim());
  }
  return args;
}

function expandLineMacros(line: string, macros: Map<string, MacroDef>): string {
  if (macros.size === 0 && !line.includes("->*")) return line;

  // Mask string/char literals and // line comments so we never expand inside them
  const literals: string[] = [];
  let masked = "";
  let i = 0;
  while (i < line.length) {
    if (line[i] === "/" && line[i + 1] === "/") {
      const idx = literals.length;
      literals.push(line.slice(i));
      masked += `__PP_LIT_${idx}__`;
      break;
    }
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === "\\") {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j++;
          break;
        }
        j++;
      }
      const idx = literals.length;
      literals.push(line.slice(i, j));
      masked += `__PP_LIT_${idx}__`;
      i = j;
      continue;
    }
    masked += line[i++];
  }

  // Up to 6 expansion passes to support nested macros without infinite recursion
  for (let pass = 0; pass < 6; pass++) {
    let changed = false;

    for (const [name, def] of macros.entries()) {
      if (def.params) {
        const fnRegex = new RegExp(`\\b${name}\\s*\\(`, "g");
        let match: RegExpExecArray | null;
        let out = "";
        let lastIndex = 0;
        while ((match = fnRegex.exec(masked)) !== null) {
          const openParenIdx = match.index + match[0].length - 1;
          let depth = 1;
          let j = openParenIdx + 1;
          while (j < masked.length && depth > 0) {
            if (masked[j] === "(") depth++;
            else if (masked[j] === ")") depth--;
            j++;
          }
          if (depth !== 0) continue;
          const argStr = masked.slice(openParenIdx + 1, j - 1);
          const args = splitMacroArgs(argStr);
          if (args.length !== def.params.length) continue;

          let expanded = def.body;
          def.params.forEach((param, pIdx) => {
            expanded = expanded.replace(new RegExp(`\\b${param}\\b`, "g"), () => args[pIdx]);
          });
          out += masked.slice(lastIndex, match.index) + expanded;
          lastIndex = j;
          fnRegex.lastIndex = j;
          changed = true;
        }
        if (lastIndex > 0) {
          masked = out + masked.slice(lastIndex);
        }
      } else {
        const objRegex = new RegExp(`\\b${name}\\b`, "g");
        const next = masked.replace(objRegex, () => {
          changed = true;
          return def.body;
        });
        masked = next;
      }
    }

    if (!changed) break;
  }

  masked = masked.replace(/->\*/g, ".*");
  return masked.replace(/__PP_LIT_(\d+)__/g, (_, idx) => literals[Number(idx)] ?? "");
}

export function preprocessCppSource(source: string): string {
  const lines = source.split("\n");
  const macros = new Map<string, MacroDef>();
  const condStack: boolean[] = [];
  const isActive = () => condStack.every(Boolean);

  const output: string[] = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    // Conditional compilation directives
    const ifdefMatch = trimmed.match(/^#\s*ifdef\s+([A-Za-z_]\w*)/);
    if (ifdefMatch) {
      condStack.push(isActive() && macros.has(ifdefMatch[1]));
      output.push("");
      continue;
    }
    const ifndefMatch = trimmed.match(/^#\s*ifndef\s+([A-Za-z_]\w*)/);
    if (ifndefMatch) {
      condStack.push(isActive() && !macros.has(ifndefMatch[1]));
      output.push("");
      continue;
    }
    if (/^#\s*else\b/.test(trimmed)) {
      if (condStack.length > 0) {
        const parentActive = condStack.slice(0, -1).every(Boolean);
        condStack[condStack.length - 1] = parentActive && !condStack[condStack.length - 1];
      }
      output.push("");
      continue;
    }
    if (/^#\s*endif\b/.test(trimmed)) {
      condStack.pop();
      output.push("");
      continue;
    }

    if (!isActive()) {
      output.push("");
      continue;
    }

    // #undef
    const undefMatch = trimmed.match(/^#\s*undef\s+([A-Za-z_]\w*)/);
    if (undefMatch) {
      macros.delete(undefMatch[1]);
      output.push("");
      continue;
    }

    // Function-like #define NAME(a, b) body (no space between NAME and '(')
    const fnDefineMatch = trimmed.match(/^#\s*define\s+([A-Za-z_]\w*)\(([^)]*)\)\s*(.*)$/);
    if (fnDefineMatch) {
      const [, name, paramsRaw, body] = fnDefineMatch;
      const params = paramsRaw
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean);
      macros.set(name, { params, body: body.trim() });
      output.push("");
      continue;
    }

    // Object-like #define NAME body
    const objDefineMatch = trimmed.match(/^#\s*define\s+([A-Za-z_]\w*)(?:\s+(.*))?$/);
    if (objDefineMatch) {
      const [, name, body = ""] = objDefineMatch;
      macros.set(name, { body: body.trim() });
      output.push("");
      continue;
    }

    // Preserve #include / #pragma lines untouched (Tree-sitter ignores them)
    if (trimmed.startsWith("#")) {
      output.push(rawLine);
      continue;
    }

    output.push(expandLineMacros(rawLine, macros));
  }

  return output.join("\n");
}
